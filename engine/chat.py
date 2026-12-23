"""The Studio chat: talk to Claude about the engine, a project, or anything, with your connectors (ElevenLabs, Drive...).

  .venv/bin/python -m engine.chat send <chat-id> --text-file <file> [--model opus]

One chat = one Claude Code session (resumed on every message), signed in with your Claude subscription. It runs in this
repo, so it knows CLAUDE.md, the brain and your projects; it can run engine commands and start pipeline runs
(`engine.run`), and use the connectors you switched on for chat in Studio. It cannot approve or send back a step: those
stay your buttons (ENGINE_AGENT=1 makes `engine approve`/`revise` refuse).

Files: chats/<id>/meta.json (title, project, model, session id, running pid) and chats/<id>/log.jsonl (the messages).
"""
import argparse, json, os, signal, sys, time, uuid
from pathlib import Path
from engine.claude_cli import ROOT, claude_bin, clean_env, stream, activity, detail, mcp_rules, signed_out, SIGN_IN, now

CHATS = ROOT / "chats"
TOOLS = ["Read", "Glob", "Grep", "Write", "Edit", "Bash", "Skill", "TodoWrite", "WebSearch", "WebFetch", "ToolSearch"]
NEVER = ["Bash(git push:*)", "Bash(git reset:*)", "Bash(git clean:*)", "Bash(rm -rf:*)",
         *[f"Bash({py} -m engine {c}:*)" for py in (".venv/bin/python", "python", "python3") for c in ("approve", "revise", "reopen")]]

def system(meta):
    proj = meta.get("project")
    return "\n".join([
        "You are the Studio chat of the user's video editing engine (this repo; read CLAUDE.md for its rules when the work touches it).",
        "The user writes to you from the Studio app. Answer plainly and briefly; use markdown.",
        "You can: read and explain the brain (looks, sounds, learned preferences), run engine commands, make or change files,",
        "generate media with the user's connectors (ElevenLabs voice, SFX, music; Google Drive files...) and start pipeline runs:",
        "  .venv/bin/python -m engine.run <project> --mode layers|agentic [--model <m>]   (run it in the background: append `> /dev/null 2>&1 &`)",
        "Start a run only when the user asks. Never approve or send back a step: those are the user's buttons in Studio.",
        "Connector generations spend the user's credits: make one take unless asked for more.",
        "Before any connector tool that sends, posts, replies, shares, invites, publishes, deletes or trashes anything, stop: say exactly",
        "what you will do (to whom / which file / the text), ask, and do it only after the user's next message says yes.",
        "Reading, searching and listing need no confirmation.",
        f"Save files you make for the user in chats/{meta['id']}/files/" + (f" or in projects/{proj}/ when they belong to it." if proj else "."),
        *( [f"This chat is attached to project `{proj}`: read projects/{proj}/project.json and BRIEF.md when the question is about it.",
            f"The user reviews its renders in Studio and leaves time-coded comments: projects/{proj}/_review/comments.json (each has the render,",
            "the time in seconds, the text, open/done, and a frame image at that time you can look at). When they say 'my comments', read that.",
            f"To act on comments in the video, the user's way is a pipeline step: tell them which step it belongs to; you may start a run if they ask.",
            "Only the user marks a comment done (in Studio)."] if proj else [] ),
    ])

def meta_path(cid): return CHATS / cid / "meta.json"
def read_meta(cid): return json.loads(meta_path(cid).read_text())
def write_meta(m): meta_path(m["id"]).write_text(json.dumps(m, ensure_ascii=False, indent=1))

def new(project="", model=""):
    cid = time.strftime("%Y%m%d-%H%M%S-") + uuid.uuid4().hex[:4]
    (CHATS / cid / "files").mkdir(parents=True)
    m = {"id": cid, "title": "New chat", "project": project or None, "model": model, "session": None, "created": now(), "updated": now(), "pid": None, "cost_usd": 0}
    write_meta(m); return m

def send(cid, text, model=""):
    m = read_meta(cid); log = (CHATS / cid / "log.jsonl").open("a")
    def ev(kind, txt="", **kw): log.write(json.dumps({"t": now(), "kind": kind, "text": txt, **kw}, ensure_ascii=False) + "\n"); log.flush()
    if m["title"] == "New chat": m["title"] = text.strip().splitlines()[0][:60] or "Chat"
    if model: m["model"] = model
    m.update(pid=os.getpid(), updated=now()); write_meta(m)
    ev("user", text, model=m.get("model") or "")
    allow, deny = mcp_rules("chat")
    args = [claude_bin(), "-p", text, "--output-format", "stream-json", "--verbose", "--include-partial-messages",
            "--permission-mode", "acceptEdits", "--allowedTools", *TOOLS, *allow, "--disallowedTools", *NEVER, *deny,
            "--append-system-prompt", system(m)]
    if m.get("model"): args += ["--model", m["model"]]
    if m.get("session"): args += ["--resume", m["session"]]
    buf = {"d": "", "t": 0.0}
    def flush(force=False):
        if buf["d"] and (force or time.time() - buf["t"] > 0.12): ev("delta", buf["d"]); buf.update(d="", t=time.time())
    def on(kind, x):
        if kind == "init":
            m["session"] = x.get("session_id") or m.get("session"); write_meta(m)
            ev("init", "", model=x.get("model"), connectors=[s.get("name") for s in x.get("mcp_servers") or [] if s.get("status") == "connected"])
        elif kind == "delta": buf["d"] += x; flush()
        elif kind == "text": flush(True); ev("say", x)
        elif kind == "tool": flush(True); ev("tool", activity(x["name"], x.get("input")), tool=x["name"], detail=detail(x.get("input")), id=x.get("id"))
        elif kind == "tool_result": ev("tool_done", "", id=x.get("tool_use_id"), error=bool(x.get("is_error")))
    procs = []
    def stop(*_):
        for pr in procs:
            try: os.killpg(pr.pid, signal.SIGINT)
            except Exception: pass
    signal.signal(signal.SIGTERM, stop)
    result, code, err = stream(args, on, env=clean_env(), procbox=procs)
    flush(True)
    msg = str((result or {}).get("result", "")) + err
    if not result or result.get("is_error"):
        ev("error", SIGN_IN if signed_out(msg) else (msg[-1200:] or f"the session ended (exit {code})"))
    m = read_meta(cid)
    cost = (result or {}).get("total_cost_usd") or 0
    m.update(pid=None, updated=now(), cost_usd=round(m.get("cost_usd", 0) + cost, 4))
    if result and result.get("session_id"): m["session"] = result["session_id"]
    write_meta(m)
    u = (result or {}).get("usage") or {}
    ev("end", "", cost_usd=cost, turns=(result or {}).get("num_turns"), ms=(result or {}).get("duration_ms"),
       tokens=(u.get("input_tokens") or 0) + (u.get("output_tokens") or 0) + (u.get("cache_read_input_tokens") or 0))
    log.close()

def main():
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    x = sp.add_parser("send"); x.add_argument("chat"); x.add_argument("--text-file", required=True); x.add_argument("--model", default="")
    x = sp.add_parser("new"); x.add_argument("--project", default=""); x.add_argument("--model", default="")
    a = ap.parse_args()
    if a.cmd == "new": print(json.dumps(new(a.project, a.model)))
    else: send(a.chat, Path(a.text_file).read_text(), a.model)

if __name__ == "__main__":
    main()
