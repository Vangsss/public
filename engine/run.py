"""The pipeline runner: every step gets its own agents, and a second pair of eyes checks the work before you see it.

  .venv/bin/python -m engine.run <project> --mode layers|agentic [--model opus] [--review-model sonnet] [--note "..."]

Per step:
  1. maker     a fresh Claude session that knows only this step: its playbook, the brief, your learned rules and the
               outputs of the steps it builds on (nothing else, no earlier chat). It makes the step and writes summary.md.
  2. reviewer  another fresh session (it never sees the maker's reasoning) checks the work against the playbook, the brief
               and your rules, looks at it (check, snapshot, ffprobe), and returns a verdict: pass, or issues to fix.
  3. fixer     the maker's session, resumed with the reviewer's issues, fixes them. Then the reviewer looks again
               (at most 2 rounds); what is still open goes into summary.md.
  4. propose   the runner (not an agent) snapshots the step with `engine propose`, after every fix, so your later
               changes against the proposal are the only thing the brain learns from.
Modes:
  layers   stop after every step and wait for your Approve or Send back in Studio.
  agentic  go on by itself: when the reviewer passes, the runner advances the step (event `auto_advanced`, nothing is
           learned from it) and starts the next one. It stops and waits for you when the reviewer still finds a blocker,
           when a maker reports it is blocked, and always at the final render (07), which only you approve.
No agent can approve or send back: `engine approve`/`revise` refuse inside a session (ENGINE_AGENT=1) and the runner puts
back any change a session makes to project.json or brain/learning/edits.jsonl.

State: projects/<p>/_run/state.json (mode, step, phase, round, pid). Events: projects/<p>/_run/log.jsonl and each step's
_agent/log.jsonl. Stop: SIGTERM to the pid in state.json (Studio's Stop button).
"""
import argparse, hashlib, json, os, signal, subprocess, sys, time
from pathlib import Path
from engine.claude_cli import ROOT, claude_bin, clean_env, stream, activity, detail, mcp_rules, agent_settings, signed_out, SIGN_IN, now
from engine import review

PROJECTS = ROOT / "projects"
PY = str(ROOT / ".venv/bin/python") if (ROOT / ".venv/bin/python").exists() else sys.executable
MAX_ROUNDS = 2

NEVER = [
    "Bash(git push:*)", "Bash(git commit:*)", "Bash(git reset:*)", "Bash(git checkout:*)", "Bash(git clean:*)", "Bash(rm -rf:*)",
    *[f"Bash({py} -m engine {c}:*)" for py in (".venv/bin/python", "python", "python3") for c in ("approve", "revise", "reopen", "propose")],
    *[f"Bash({py} -m engine.run:*)" for py in (".venv/bin/python", "python", "python3")],
]
MAKER_TOOLS = ["Read", "Glob", "Grep", "Write", "Edit", "Bash", "Skill", "TodoWrite"]
REVIEW_TOOLS = ["Read", "Glob", "Grep", "Skill", "ToolSearch", "Bash(npx hyperframes:*)", "Bash(node:*)", "Bash(ffprobe:*)", "Bash(ffmpeg:*)",
                "Bash(ls:*)", "Bash(cat:*)", "Bash(head:*)", "Bash(wc:*)", "Bash(mkdir:*)", "Bash(.venv/bin/python -m engine.looks:*)", "Bash(.venv/bin/python -m engine status:*)"]

# what each step builds on: a maker reads these and nothing else from earlier steps
NEEDS = {
    "01-setup": ["01-setup/footage.json", "01-setup/analysis.json", "01-setup/sheets/"],
    "02-rough-cut": ["01-setup/footage.json", "01-setup/analysis.json", "cache/transcripts/"],
    "03-storyboard": ["02-rough-cut/edl.json", "02-rough-cut/notes.md"],
    "04-edit": ["03-storyboard/storyboard.md", "02-rough-cut/edl.json", "01-setup/footage.json"],
    "05-vfx": ["04-edit/", "03-storyboard/storyboard.md"],
    "06-sound": ["04-edit/edl.json", "04-edit/", "03-storyboard/storyboard.md"],
    "07-final": ["04-edit/", "05-vfx/vfx.md", "06-sound/sound.json"],
}
BRAIN = {
    "01-setup": "the footage analysis (`.venv/bin/python -m engine.analyze <project>`: shots, shot sizes, quality flags, speech, take groups; LOOK at every contact sheet in 01-setup/sheets/)",
    "02-rough-cut": "",
    "03-storyboard": "brain/looks (search: `.venv/bin/python -m engine.looks search \"<words>\"`), brain/looks/mine",
    "04-edit": "brain/looks + brain/looks/mine (captions: `engine.captions`), the hyperframes skills",
    "05-vfx": "brain/looks, the hyperframes skills, brain/plugins.md",
    "06-sound": "the sound library (search: `.venv/bin/python -m engine.sfx search \"<words>\" --category <c>`; every hit is ready to use, never use files in library/sfx/rejected), brain/sfx/editor_analysis.md, earshot",
    "07-final": "the hyperframes skills (render), ffmpeg/ffprobe",
}
REVIEW_SCHEMA = {
    "type": "object", "required": ["verdict", "summary", "issues"],
    "properties": {
        "verdict": {"type": "string", "enum": ["pass", "fix"]},
        "summary": {"type": "string"},
        "issues": {"type": "array", "items": {"type": "object", "required": ["severity", "what", "fix"], "properties": {
            "severity": {"type": "string", "enum": ["blocker", "major", "minor"]},
            "what": {"type": "string"}, "where": {"type": "string"}, "fix": {"type": "string"}}}},
    },
}

def load(slug): return json.loads((PROJECTS / slug / "project.json").read_text())
def current(p): return next((s for s in p["steps"] if s["status"] != "approved"), None)

def context_lines(slug, step):
    sid = step["id"]; out = [
        "- CLAUDE.md (rules) and brain/learning/preferences.md (the user's learned taste: it outranks your defaults)",
        f"- pipeline/{sid}.md (this step's playbook)",
        f"- projects/{slug}/BRIEF.md and projects/{slug}/project.json",
    ]
    needs = [n for n in NEEDS.get(sid, []) if (PROJECTS / slug / n).exists()]
    if needs: out.append("- what this step builds on: " + ", ".join(f"projects/{slug}/{n}" for n in needs))
    if load(slug).get("template"): out.append(f"- the template: projects/{slug}/template/")
    return out

def maker_prompt(p, step, note, feedback):
    slug, sid = p["slug"], step["id"]
    lines = [f"You are the {step['name']} agent of the video editing engine. You do ONE step of project `{slug}`: {sid} ({step['name']}).",
             "You start fresh: everything you need is in these files. Read them first, and nothing else from other steps or projects:",
             *context_lines(slug, step)]
    if BRAIN.get(sid): lines += ["", f"Brain for this step: {BRAIN[sid]}."]
    lines += ["", "Rules:",
        f"- Write this step's outputs into projects/{slug}/{sid}/ (expected: {', '.join(step['outputs'])}). Renders go to projects/{slug}/renders/.",
        "- Original footage is never modified or moved.",
        "- Look at what you made (preview frames, snapshot, ffprobe) before you finish. Keep preview frames you make in this step's folder (previews/), they are shown live to the user.",
        f"- Finish by writing projects/{slug}/{sid}/_agent/summary.md: what you made, the key decisions and why, what to look at, open questions. Short, plain words.",
        "- A reviewer checks your work after you. Do not run `engine propose`, `engine approve` or `engine revise`, do not start other steps, do not commit or push.",
        f"- If something blocks you (missing footage, unclear brief), write the question in summary.md AND in projects/{slug}/{sid}/_agent/blocked.txt, then stop."]
    if feedback or note:
        lines += ["", "The user's feedback on earlier versions of this step (address every point):"] + [f"- {w}" for w in feedback] + ([f"- {note}"] if note else [])
    lines += comment_lines(slug)
    return "\n".join(lines)

def comment_lines(slug):
    c = review.open_lines(slug)
    if not c: return []
    return ["", "The user's open time-coded comments on the renders (the render named may be an earlier version; look at the frame",
            "to see what they meant). Address every one this step can affect, and say in summary.md how:"] + c

def review_prompt(p, step, rnd):
    slug, sid = p["slug"], step["id"]
    return "\n".join([
        f"You are the reviewer for step {sid} ({step['name']}) of project `{slug}`. Another agent made it; you check it with fresh eyes.",
        "Read:", *context_lines(slug, step), f"- the work: projects/{slug}/{sid}/ (summary: projects/{slug}/{sid}/_agent/summary.md)",
        "",
        "Check it the way the user would: does it follow the playbook and the brief, does it keep every learned rule in preferences.md,",
        "is it complete (all expected outputs, nothing broken or empty), and does it actually look and sound right? Run the checks that",
        "apply (`npx hyperframes check --json`, a snapshot, ffprobe) and look at the frames. Do not change any file: you only report.",
        "Severity: blocker = wrong or broken, the user would reject it; major = clearly worse than it should be; minor = polish.",
        "verdict = pass when there is no blocker and no major issue. Each issue says what is wrong, where (file / time / scene) and the exact fix.",
        f"Shell: only single read-only commands are allowed (ffprobe, ffmpeg, npx hyperframes, ls, cat, head, wc, mkdir), with absolute paths:",
        f"no `cd`, `&&`, `;` or pipes, or they are refused. Write frames you extract only into {ROOT}/projects/{slug}/cache/review/.",
        f"This is review round {rnd}." + (" The maker already fixed the last round's issues: check those fixes first." if rnd > 1 else ""),
        *comment_lines(slug), *(["Each of those comments this step can affect and the maker ignored is a major issue."] if review.open_lines(slug) else []),
    ])

def fix_prompt(p, step, issues):
    slug, sid = p["slug"], step["id"]
    lines = [f"The reviewer checked your work on {sid} and found these issues. Fix every blocker and major one (minors when cheap):"]
    lines += [f"- [{i['severity']}] {i['what']}" + (f" (at {i['where']})" if i.get("where") else "") + f". Fix: {i['fix']}" for i in issues]
    lines += ["", f"Look at the result again, then update projects/{slug}/{sid}/_agent/summary.md (add what you fixed). Do not run propose. Then stop."]
    return "\n".join(lines)

def fresh_fix_prompt(p, step, issues):
    return maker_prompt(p, step, "", []) + "\n\nThe work already exists. Do not start over: " + fix_prompt(p, step, issues)

class Runner:
    def __init__(self, slug, mode, model="", review_model="", effort=""):
        self.slug, self.mode, self.model, self.review_model, self.effort = slug, mode, model, review_model or model, effort
        self.d = PROJECTS / slug; self.rd = self.d / "_run"; self.rd.mkdir(exist_ok=True)
        self.state = {"pid": os.getpid(), "mode": mode, "state": "running", "started": now(), "model": model, "review_model": self.review_model,
                      "step": None, "phase": None, "round": 0, "steps": {}, "cost_usd": 0.0}
        self.procs = []; self.stopping = False
        signal.signal(signal.SIGTERM, self.stop); signal.signal(signal.SIGINT, self.stop)

    # ----- bookkeeping
    def save(self): (self.rd / "state.json").write_text(json.dumps(self.state, ensure_ascii=False, indent=1))
    def ev(self, kind, text="", step=None, role=None, **kw):
        step = step or self.state["step"]
        row = {"t": now(), "kind": kind, "text": text, "step": step, "role": role or self.state.get("phase"), **kw}
        line = json.dumps(row, ensure_ascii=False) + "\n"
        with (self.rd / "log.jsonl").open("a") as f: f.write(line)
        if step:
            ad = self.d / step / "_agent"; ad.mkdir(parents=True, exist_ok=True)
            with (ad / "log.jsonl").open("a") as f: f.write(line)
    def phase(self, sid, ph, **kw):
        self.state.update(step=sid, phase=ph); st = self.state["steps"].setdefault(sid, {})
        st.update(phase=ph, **kw); self.save()
        self.step_run(sid, "running" if ph in ("making", "reviewing", "fixing") else ph)
        self.ev("phase", {"making": "Making", "reviewing": "Reviewing", "fixing": "Fixing", "proposed": "Proposed", "auto_advanced": "Advanced", "waiting": "Waiting for you"}.get(ph, ph), step=sid, role="engine", phase=ph, **kw)
    def step_run(self, sid, state):
        ad = self.d / sid / "_agent"; ad.mkdir(parents=True, exist_ok=True)
        r = json.loads((ad / "run.json").read_text()) if (ad / "run.json").exists() else {}
        if state == "running" and r.get("state") != "running": r = {"started": now()}
        r.update(pid=os.getpid(), step=sid, state=state, model=self.model, mode=self.mode)
        if state != "running": r["ended"] = now()
        r["cost_usd"] = round(self.state["steps"].get(sid, {}).get("cost_usd", 0), 4)
        (ad / "run.json").write_text(json.dumps(r))
    def stop(self, *_):
        self.stopping = True
        for pr in self.procs:
            try: os.killpg(pr.pid, signal.SIGINT)
            except Exception: pass
        time.sleep(2)
        for pr in self.procs:
            try: pr.poll() is None and os.killpg(pr.pid, signal.SIGTERM)
            except Exception: pass

    # ----- one session
    def session(self, sid, role, prompt, tools, deny, model, resume=None, schema=None):
        args = [claude_bin(), "-p", prompt, "--output-format", "stream-json", "--verbose", "--permission-mode", "acceptEdits",
                "--allowedTools", *tools, "--disallowedTools", *deny,
                "--append-system-prompt", f"You are the {role} agent for one pipeline step. Work only on that step. The user cannot answer you during the run."]
        args += ["--settings", agent_settings()]
        if model: args += ["--model", model]
        if self.effort: args += ["--effort", self.effort]
        if resume: args += ["--resume", resume]
        if schema: args += ["--json-schema", json.dumps(schema)]
        box = {"sid": None, "text": ""}
        def on(kind, m):
            if kind == "init": box["sid"] = m.get("session_id"); self.ev("start", f"{role.capitalize()} agent started", step=sid, role=role, model=m.get("model"))
            elif kind == "text": box["text"] = m; self.ev("say", m[:2000], step=sid, role=role)
            elif kind == "tool": self.ev("tool", activity(m["name"], m.get("input")), step=sid, role=role, detail=detail(m.get("input")), tool=m["name"])
            elif kind == "tool_result" and m.get("is_error"): self.ev("tool_error", str(m.get("content"))[:300], step=sid, role=role)
        before = [(s["id"], s["status"]) for s in load(self.slug)["steps"]]; pj_before = (self.d / "project.json").read_text()
        edits = ROOT / "brain/learning/edits.jsonl"; edits_before = edits.read_bytes() if edits.exists() else None
        self.procs = []
        result, code, err = stream(args, on, procbox=self.procs)
        self.procs = []
        # the guard: a session may not change step states or the learning log
        bad = []
        if [(s["id"], s["status"]) for s in load(self.slug)["steps"]] != before:
            (self.d / "project.json").write_text(pj_before); bad.append("step states in project.json")
        now_edits = edits.read_bytes() if edits.exists() else None
        if now_edits != edits_before:
            (edits.unlink() if edits_before is None else edits.write_bytes(edits_before)); bad.append("brain/learning/edits.jsonl")
        if bad: self.ev("error", "The agent changed what only you may change, so it was put back: " + ", ".join(bad), step=sid, role=role)
        cost = (result or {}).get("total_cost_usd") or 0
        st = self.state["steps"].setdefault(sid, {}); st["cost_usd"] = st.get("cost_usd", 0) + cost; self.state["cost_usd"] += cost; self.save()
        msg = str((result or {}).get("result", "")) + err
        if not result or (result.get("is_error") and not self.stopping):
            self.ev("error", SIGN_IN if signed_out(msg) else (msg[-1200:] or f"{role} session ended (exit {code})"), step=sid, role=role)
            return None
        return {"session": box["sid"] or result.get("session_id"), "result": result, "structured": result.get("structured_output")}

    def files_hash(self, sid):
        h = hashlib.sha1(); sd = self.d / sid
        for f in sorted(sd.rglob("*")):
            if f.is_file() and "_agent" not in f.parts and "_proposal" not in f.parts: h.update(str(f).encode()); h.update(str(f.stat().st_mtime_ns).encode())
        return h.hexdigest()

    # ----- one step
    def run_step(self, p, step, note=""):
        sid = step["id"]; ad = self.d / sid / "_agent"; ad.mkdir(parents=True, exist_ok=True)
        (ad / "blocked.txt").unlink(missing_ok=True)
        allow, deny = mcp_rules("agents")
        feedback = [h.get("why") for h in step.get("history", []) if h.get("event") in ("revise", "reopened", "relocked") and h.get("why")]
        self.phase(sid, "making", round=0, issues_open=0, verdict=None)
        mk = self.session(sid, "maker", maker_prompt(p, step, note, feedback), MAKER_TOOLS + allow, NEVER + deny, self.model)
        if self.stopping or not mk: return "failed"
        maker_sid = mk["session"]; issues = []; verdict = None
        if (ad / "blocked.txt").exists():
            self.ev("error", "The maker is blocked: " + (ad / "blocked.txt").read_text()[:600], step=sid, role="maker")
        else:
            for rnd in range(1, MAX_ROUNDS + 2):
                self.phase(sid, "reviewing", round=rnd)
                h0 = self.files_hash(sid)
                rv = self.session(sid, "reviewer", review_prompt(p, step, rnd), REVIEW_TOOLS, NEVER + deny + ["Write", "Edit"], self.review_model, schema=REVIEW_SCHEMA)
                if self.stopping: return "failed"
                if self.files_hash(sid) != h0: self.ev("error", "The reviewer changed files in this step (it should only report).", step=sid, role="reviewer")
                r = (rv or {}).get("structured")
                if not r and rv:
                    try: r = json.loads(rv["result"].get("result", ""))
                    except Exception: r = None
                if not r: self.ev("error", "The reviewer gave no verdict; the step goes to you unreviewed.", step=sid, role="reviewer"); verdict = "unreviewed"; break
                (ad / f"review-{rnd}.json").write_text(json.dumps(r, ensure_ascii=False, indent=1)); (ad / "review.json").write_text(json.dumps(r, ensure_ascii=False, indent=1))
                issues = [i for i in r.get("issues", []) if i.get("severity") in ("blocker", "major")]
                verdict = "pass" if r.get("verdict") == "pass" and not issues else "fix"
                self.ev("review", r.get("summary", ""), step=sid, role="reviewer", verdict=verdict, issues=r.get("issues", []), round=rnd)
                self.state["steps"][sid].update(verdict=verdict, issues_open=len(issues)); self.save()
                if verdict == "pass" or rnd > MAX_ROUNDS: break
                self.phase(sid, "fixing", round=rnd)
                fx = self.session(sid, "fixer", fix_prompt(p, step, r.get("issues", [])) if maker_sid else fresh_fix_prompt(p, step, r.get("issues", [])),
                                  MAKER_TOOLS + allow, NEVER + deny, self.model, resume=maker_sid)
                if self.stopping: return "failed"
                if fx and fx.get("session"): maker_sid = fx["session"]
        # what the reviewer left open goes where the user reads first
        summ = ad / "summary.md"; text = summ.read_text() if summ.exists() else "(the maker wrote no summary)\n"
        text = text.split("\n## Review")[0].rstrip() + "\n\n## Review\n"
        if verdict == "pass": text += "Passed review" + (f" after {self.state['steps'][sid].get('round', 1) - 1} fix round(s)." if self.state['steps'][sid].get('round', 1) > 1 else ".") + "\n"
        elif verdict == "fix": text += "Still open after the fix rounds:\n" + "".join(f"- [{i['severity']}] {i['what']} ({i.get('where', '')}): {i['fix']}\n" for i in issues)
        else: text += "Not reviewed.\n"
        summ.write_text(text)
        r = subprocess.run([PY, "-m", "engine", "propose", self.slug], cwd=ROOT, capture_output=True, text=True, env={k: v for k, v in os.environ.items() if k != "ENGINE_AGENT"})
        if r.returncode: self.ev("error", (r.stdout + r.stderr)[-600:], step=sid, role="engine"); return "failed"
        self.phase(sid, "proposed", verdict=verdict)
        if (ad / "blocked.txt").exists(): return "blocked"
        return "pass" if verdict == "pass" else "open"

    def main(self, note=""):
        self.save(); first = True
        try:
            while not self.stopping:
                p = load(self.slug); step = current(p)
                if not step: self.state["state"] = "done"; self.ev("end", "The pipeline is done.", role="engine"); break
                if step["status"] == "locked": step["status"] = "in_progress"
                if step["status"] == "awaiting_approval":
                    self.wait(step["id"], "Waiting for your approval."); break
                if step["id"] == "01-setup" and not (self.d / "01-setup/footage.json").exists():
                    self.wait(step["id"], "Import your footage first (step 1), then run again."); break
                outcome = self.run_step(p, step, note if first else ""); first = False
                if outcome == "failed": self.state["state"] = "stopped" if self.stopping else "failed"; self.step_run(step["id"], self.state["state"]); break
                if self.mode == "layers": self.wait(step["id"], "Proposal ready. Waiting for your approval."); break
                if outcome == "blocked": self.wait(step["id"], "The agent is blocked and needs you: see its summary."); break
                if outcome == "open": self.wait(step["id"], "The reviewer still found problems after the fix rounds. Look at them, then approve or send back."); break
                if step["id"] == "07-final": self.wait(step["id"], "The final render is ready. Only you approve it."); break
                from engine.__main__ import auto_advance
                auto_advance(self.slug, f"agentic mode: reviewer passed ({self.review_model or 'default model'})")
                self.phase(step["id"], "auto_advanced"); self.ev("say", f"{step['name']} passed review: advancing to the next step.", step=step["id"], role="engine")
        except Exception as e:
            self.state["state"] = "failed"; self.ev("error", f"runner crashed: {e!r}", role="engine"); raise
        finally:
            if self.state["state"] == "running": self.state["state"] = "stopped" if self.stopping else "done"
            if self.stopping: self.ev("end", "Stopped.", role="engine")
            self.state["ended"] = now(); self.save()

    def wait(self, sid, why):
        self.state.update(state="waiting", step=sid, phase="waiting", waiting=why); self.save()
        self.step_run(sid, "proposed" if load(self.slug)["steps"][[s["id"] for s in load(self.slug)["steps"]].index(sid)]["status"] == "awaiting_approval" else "stopped")
        self.ev("end", why, step=sid, role="engine", state="waiting")

# ---------- learning after the user's own approval (CLAUDE.md rule 4) ----------
LEARN_PROMPT = """You keep the video editing engine's learned taste. The user just approved or sent back a step.
Read the LAST record of brain/learning/edits.jsonl (their words in `why`, and `changes`: what they changed against the
agent's proposal), then brain/learning/preferences.md.
If the record teaches a rule that would generalise to future edits, add or sharpen ONE bullet in the right section of
preferences.md, citing the project, step and date, e.g. "- Cuts land on the consonant, not after the breath (proj-x, 02-rough-cut, 2026-12-17)".
Replace a "(none yet)" line when you add the first rule of a section. If nothing generalises, change nothing.
Edit only brain/learning/preferences.md. Then reply with one line: the rule you added, or "no new rule"."""

def learn(project):
    d = PROJECTS / project / "_learn"; d.mkdir(parents=True, exist_ok=True)
    args = [claude_bin(), "-p", LEARN_PROMPT, "--output-format", "json", "--permission-mode", "acceptEdits",
            "--allowedTools", "Read", "Edit(brain/learning/preferences.md)", "--disallowedTools", "Bash", "Write", "--model", "sonnet"]
    r = subprocess.run(args, cwd=ROOT, env=clean_env(), capture_output=True, text=True, stdin=subprocess.DEVNULL)
    out = r.stdout.strip()
    try: out = json.loads(out).get("result", out)
    except Exception: pass
    with (d / "log.jsonl").open("a") as f: f.write(json.dumps({"t": now(), "exit": r.returncode, "result": str(out)[:800], "err": r.stderr[-400:]}, ensure_ascii=False) + "\n")
    print(out)

def running(slug):
    st = PROJECTS / slug / "_run/state.json"
    if not st.exists(): return None
    s = json.loads(st.read_text())
    try: os.kill(int(s["pid"]), 0)
    except Exception: return None
    return s if s.get("state") == "running" else None

def main():
    if sys.argv[1:2] == ["--learn"]: return learn(sys.argv[2])
    ap = argparse.ArgumentParser(); ap.add_argument("project"); ap.add_argument("--mode", choices=["layers", "agentic"], default="layers")
    ap.add_argument("--model", default=""); ap.add_argument("--review-model", default=""); ap.add_argument("--effort", default=""); ap.add_argument("--note", default="")
    a = ap.parse_args()
    if not (PROJECTS / a.project / "project.json").exists(): sys.exit(f"no project {a.project}")
    if running(a.project): sys.exit(f"{a.project} already has a run going")
    p = load(a.project); step = current(p)
    if not step: sys.exit("all steps approved")
    if step["status"] == "awaiting_approval":
        if not a.note: sys.exit(f"{step['id']} is waiting for your approval. Approve it, or send it back with a note.")
        if os.environ.get("ENGINE_AGENT") == "1": sys.exit("refused: only the user sends a step back")
        subprocess.run([PY, "-m", "engine", "revise", a.project, "--why", a.note], cwd=ROOT, check=True); a.note = ""
    Runner(a.project, a.mode, a.model, a.review_model, a.effort).main(a.note)

if __name__ == "__main__":
    main()
