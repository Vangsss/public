"""The one place the engine talks to Claude: the `claude` CLI on this Mac, signed in with the user's Claude subscription.

Every agent (pipeline makers, reviewers, fixers, the Studio chat) is a `claude -p` session started here, so they all use
the same account and its plan's usage. ANTHROPIC_API_KEY is removed from their environment so a stray key never bills
the API instead.

Connectors: the CLI loads the servers its account has (claude.ai connectors such as ElevenLabs or Google Drive, and any
`claude mcp add` ones). Their names are read from the first event of a session (`system/init`) and kept in
brain/agents/connectors.json. Which ones a session may use is the user's switch in Studio (brain/agents/settings.json):
`chat` (the Studio chat, driven by the user's messages) and `agents` (unattended pipeline makers/fixers, which never get
tools that send, post, publish, share or delete).
"""
import json, os, re, signal, subprocess, threading, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AGENTS = ROOT / "brain/agents"
CONNECTORS = AGENTS / "connectors.json"
SETTINGS = AGENTS / "settings.json"
now = lambda: time.strftime("%Y-%m-%dT%H:%M:%S")

MODELS = [
    {"id": "", "label": "Default", "hint": "the account's default"},
    {"id": "opus", "label": "Opus 5.5", "hint": "best for editing decisions"},
    {"id": "sonnet", "label": "Sonnet 5.5", "hint": "fast, good all-round"},
    {"id": "haiku", "label": "Haiku 5.5", "hint": "fastest, light tasks"},
    {"id": "claude-fable-5-2", "label": "Fable 5.2", "hint": "most capable"},
]

def claude_bin():
    home = os.environ.get("HOME", "")
    if os.environ.get("ENGINE_CLAUDE_BIN"): return os.environ["ENGINE_CLAUDE_BIN"]     # tests point this at a stub
    for d in [*os.environ.get("PATH", "").split(":"), f"{home}/.local/bin", f"{home}/.claude/local", "/opt/homebrew/bin", "/usr/local/bin"]:
        f = Path(d) / "claude"
        if d and f.is_file(): return str(f)
    return "claude"

def clean_env(agent=True):
    """a clean CLI: drop the variables of whatever Claude session started the Studio, and any API key (bill the plan)"""
    drop = ("CLAUDECODE", "CLAUDE_PID", "CLAUDE_EFFORT", "ANTHROPIC_BASE_URL", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN")
    env = {k: v for k, v in os.environ.items() if not (k.startswith("CLAUDE_CODE") or k in drop)}
    if agent: env["ENGINE_AGENT"] = "1"
    return env

# ---------- account ----------
_auth = {"t": 0, "v": None}
def auth_status(fresh=False):
    if not fresh and _auth["v"] and time.time() - _auth["t"] < 20: return _auth["v"]
    try:
        r = subprocess.run([claude_bin(), "auth", "status"], capture_output=True, text=True, env=clean_env(False), timeout=20, stdin=subprocess.DEVNULL)
        v = json.loads(r.stdout or "{}")
    except Exception as e:
        v = {"loggedIn": False, "error": str(e)[:200]}
    acct = v.get("account") if isinstance(v.get("account"), dict) else {}
    out = {"loggedIn": bool(v.get("loggedIn")), "method": v.get("authMethod"), "email": v.get("email") or acct.get("email"),
           "plan": v.get("subscriptionType") or v.get("plan"), "subscription": v.get("authMethod") not in ("api_key", "console", None) if v.get("loggedIn") else None}
    _auth.update(t=time.time(), v=out); return out

def login():
    """opens the browser sign-in for the Claude subscription; the user finishes it there"""
    log = open(AGENTS / "login.out", "a")
    subprocess.Popen([claude_bin(), "auth", "login", "--claudeai"], env=clean_env(False), stdout=log, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, start_new_session=True)
    _auth["t"] = 0

# ---------- connectors ----------
def _read(p, default):
    try: return json.loads(p.read_text())
    except Exception: return default

def settings():
    s = _read(SETTINGS, {})
    s.setdefault("connectors", {}); return s

def save_settings(s):
    AGENTS.mkdir(parents=True, exist_ok=True); SETTINGS.write_text(json.dumps(s, indent=1, ensure_ascii=False))

def norm(name): return re.sub(r"[^A-Za-z0-9_-]", "_", name)

def _merge(seen, model=None):
    """seen: [{key, name, status, tools}]. Adds and updates servers; never drops one a report left out
    (a session's init often lists claude.ai connectors only once they have finished connecting)."""
    cur = _read(CONNECTORS, {"servers": []}); by = {x["key"]: x for x in cur["servers"]}
    for s in seen:
        o = by.get(s["key"])
        if o: o["status"] = s["status"] or o["status"]; o["tools"] = sorted(set(o.get("tools", [])) | set(s.get("tools", [])))
        else: by[s["key"]] = s
    if not by: return
    AGENTS.mkdir(parents=True, exist_ok=True)
    CONNECTORS.write_text(json.dumps({"t": now(), "servers": list(by.values()), "model": model or cur.get("model")}, indent=1, ensure_ascii=False))

def pretty(name): return name.replace("claude.ai ", "").replace("plugin:", "")

def remember_init(m):
    """keep the servers and tools a session reported, so Studio can list connectors and allow them next time"""
    by = {}
    for t in (m.get("tools") or []):
        if isinstance(t, str) and t.startswith("mcp__"): by.setdefault(t.split("__")[1], []).append(t)
    seen = [{"key": norm(x.get("name", "")), "name": pretty(x.get("name", "")), "status": x.get("status"), "tools": sorted(by.pop(norm(x.get("name", "")), []))}
            for x in (m.get("mcp_servers") or [])]
    seen += [{"key": k, "name": k.replace("claude_ai_", "").replace("_", " "), "status": "connected", "tools": sorted(v)} for k, v in by.items()]
    _merge(seen, m.get("model"))

def connectors():
    if not CONNECTORS.exists() and auth_status().get("loggedIn"): probe()      # first open after sign-in
    c = _read(CONNECTORS, {"servers": []}); st = settings()["connectors"]
    for s in c["servers"]:
        on = st.get(s["key"], {})
        s["chat"] = on.get("chat", s["status"] in ("connected", "pending", None)); s["agents"] = on.get("agents", False)
        s["sends"] = len([t for t in s["tools"] if SENDS.search(t.split("__")[-1])])
    return c

# tools that act outside the machine on the user's behalf: never for unattended pipeline agents
SENDS = re.compile(r"send|post|publish|share|reply|forward|delete|trash|remove|schedule|activate|outbound|invite|merge|purchase|pay|transfer|campaign|webhook|update_(email|workflow|campaign)", re.I)

def mcp_rules(scope):
    """(allowed, disallowed) tool rules for the connectors switched on for this scope ('chat' or 'agents').
    Connector tools load on demand (ToolSearch), so they are allowed per server; for agents, send-like tools are blocked
    by the hook from agent_settings(), which sees every tool name before it runs."""
    allow, deny = ["ToolSearch"], []
    for s in connectors()["servers"]:
        (allow if s.get(scope) else deny).append(f"mcp__{s['key']}")
    return allow, deny

def agent_settings():
    """--settings for unattended agents: a PreToolUse hook refuses any connector tool that sends, posts, shares or deletes"""
    pat = "mcp__.*(" + SENDS.pattern + ")"
    msg = "Refused: pipeline agents may not use connector tools that send, post, share or delete. Leave that to the user."
    return json.dumps({"hooks": {"PreToolUse": [{"matcher": pat, "hooks": [{"type": "command", "command": f"echo '{msg}' >&2; exit 2"}]}]}})

def remember_tool(name):
    """connector tools are only known once a session uses them: keep their names for the Studio list"""
    if not name.startswith("mcp__"): return
    c = _read(CONNECTORS, None)
    if not c: return
    key = name.split("__")[1]
    for s in c["servers"]:
        if s["key"] == key and name not in s["tools"]:
            s["tools"] = sorted(s["tools"] + [name]); CONNECTORS.write_text(json.dumps(c, indent=1, ensure_ascii=False))

def probe():
    """read every connector the CLI has (`claude mcp list`: your claude.ai connectors, plugins and local servers)"""
    t0 = time.time()
    try: out = subprocess.run([claude_bin(), "mcp", "list"], cwd=ROOT, env=clean_env(), capture_output=True, text=True, timeout=90).stdout
    except Exception as e: return {"ok": False, "error": str(e)}
    seen = []
    for line in out.splitlines():
        m = re.match(r"^(.+?): (.+) - (.+)$", line.strip())
        if not m: continue
        st = m.group(3); status = "connected" if "Connected" in st else "needs-auth" if "auth" in st.lower() else "failed"
        seen.append({"key": norm(m.group(1)), "name": pretty(m.group(1)), "status": status, "tools": []})
    if not seen: return {"ok": False, "error": (out or "claude mcp list gave nothing")[-400:]}
    keys = {x["key"] for x in seen}
    cur = _read(CONNECTORS, {"servers": []})
    if cur["servers"]:                                        # forget servers that are no longer configured at all
        cur["servers"] = [x for x in cur["servers"] if x["key"] in keys]; CONNECTORS.write_text(json.dumps(cur, indent=1, ensure_ascii=False))
    _merge(seen)
    return {"ok": True, "servers": len(seen), "seconds": round(time.time() - t0, 1)}

# ---------- what a tool call means, in plain words ----------
def activity(name, i):
    i = i or {}
    cmd = str(i.get("command") or ""); path = str(i.get("file_path") or i.get("path") or "")
    base = Path(path).name if path else ""
    if name == "ToolSearch": return "Finding the right connector tools"
    if name == "Write": return f"Writing {base}"
    if name in ("Edit", "MultiEdit"): return f"Editing {base}"
    if name == "Read": return f"Reading {base}"
    if name in ("Glob", "Grep"): return f"Looking for {i.get('pattern', '')}"[:80]
    if name == "Skill": return f"Loading the {i.get('skill') or i.get('name') or ''} skill"
    if name in ("WebSearch",): return f"Searching the web: {i.get('query', '')}"[:90]
    if name in ("WebFetch",): return "Reading a web page"
    if name == "TodoWrite": return "Planning the work"
    if name == "Bash":
        rules = [(r"hyperframes\S* render|plugin-cli\.mjs render", "Rendering the video"), (r"snapshot", "Taking preview frames"),
                 (r"hyperframes\S* check|plugin-cli\.mjs check", "Checking the composition"), (r"hyperframes\S* (add|init)", "Setting up HyperFrames"),
                 (r"engine\.looks", "Searching the looks"), (r"engine\.captions", "Building captions"), (r"engine propose", "Proposing the step"),
                 (r"engine (status|list)", "Reading the project state"), (r"ffprobe", "Measuring the media"), (r"ffmpeg", "Processing media"),
                 (r"earshot", "Generating a sound"), (r"transcribe|whisper", "Transcribing speech"), (r"engine\.run", "Starting the pipeline"),
                 (r"preview", "Starting a preview"), (r"\bls\b|\bfind\b|\bcat\b|\bhead\b", "Looking through files")]
        for pat, say in rules:
            if re.search(pat, cmd): return say
        return "Running " + (cmd.split()[0] if cmd.split() else "a command")
    if name.startswith("mcp__"):
        parts = name.split("__"); srv = parts[1].replace("claude_ai_", "").replace("_", " "); tool = parts[-1].replace("_", " ").replace("-", " ")
        return f"{srv}: {tool}"
    return name

def detail(i):
    i = i or {}
    return str(i.get("command") or i.get("file_path") or i.get("pattern") or i.get("skill") or i.get("query") or i.get("prompt") or i.get("text") or "")[:300]

# ---------- run one session, streaming its events ----------
def stream(args, on, cwd=ROOT, env=None, procbox=None):
    """run `claude ...` and call on(kind, payload) for: init, text (a finished text block), delta (streamed text),
    tool (name, input, id), tool_result (id, error), result (the last message). Returns (result, returncode, stderr)."""
    proc = subprocess.Popen(args, cwd=cwd, env=env or clean_env(), stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, text=True, bufsize=1, start_new_session=True)
    if procbox is not None: procbox.append(proc)
    err = []; threading.Thread(target=lambda: err.extend(proc.stderr), daemon=True).start()
    result = None
    for line in proc.stdout:
        try: m = json.loads(line)
        except Exception: continue
        t = m.get("type")
        if t == "system" and m.get("subtype") == "init":
            remember_init(m); on("init", m)
        elif t == "stream_event":
            e = m.get("event", {})
            if e.get("type") == "content_block_delta" and e.get("delta", {}).get("type") == "text_delta": on("delta", e["delta"]["text"])
        elif t == "assistant":
            for c in m.get("message", {}).get("content", []):
                if c.get("type") == "text" and c["text"].strip(): on("text", c["text"].strip())
                elif c.get("type") == "tool_use": remember_tool(c.get("name", "")); on("tool", c)
        elif t == "user":
            for c in (m.get("message", {}).get("content") or []):
                if isinstance(c, dict) and c.get("type") == "tool_result": on("tool_result", c)
        elif t == "result":
            result = m; on("result", m)
    proc.wait()
    return result, proc.returncode, "".join(err)

def signed_out(text):
    t = (text or "").lower()
    return "authenticate" in t or "not logged in" in t or "/login" in t or "oauth" in t

SIGN_IN = "Claude Code is signed out on this Mac. Press Sign in at the top of Studio (or run `claude auth login` in Terminal), then try again."
