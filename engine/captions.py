"""Burned-in captions in the user's approved "two-tier word pop" style.

Words in, two files out:
  captions-<id>.json            the spec's data contract (fps, groups[scene, startFrame, endFrame, words[text, startFrame, endFrame, style]])
  compositions/captions.html    a HyperFrames captions scene: every card and word written as elements, one GSAP timeline

    python -m engine.captions build <words.json> --out <hyperframes project dir> [--id reel] [--fps 30]

<words.json> is either
  {"scenes": [{"id": "hook", "accent": ["knocking"], "color": "#ffb020", "end": 3.2}, ...],
   "words":  [{"text": "Someone", "start": 0.21, "end": 0.6, "scene": "hook"}, ...],
   "rewrites": [["one hundred", "100"]]}          (rewrites are optional, spoken -> shown, §5)
or a plain word list from `npx hyperframes transcribe` / faster-whisper: [{"text", "start", "end"}, ...] (one scene, red accent).

Timing comes from the word times you pass (whisper word timestamps here); the spec's own audio-envelope fit (§7) is
for script-first reels recorded line by line and is not reimplemented.
"""
import argparse, html, json, math, re
from pathlib import Path

FPS = 30
LEAD = 4                      # frames the whole layer runs early
SIZE = {"strong": 104, "accent": 104, "quiet": 58}
WEIGHT = {"strong": 800, "accent": 800, "quiet": 600}
INK, INK_DIM = "#e8f0fa", "#9db4cc"
COLOR = {"red": "#ff3b5c", "green": "#3ddc97", "amber": "#ffb020"}
LAYOUT = dict(left=210, right=210, bottom=500, scale=0.84)   # 1080x1920, centred on x 540
MAX_WORDS, MAX_UNITS, BREATH, LINGER = 6, 18, 0.18, 0.35
QUIET = set("""ir o bet ar kad nes tai jei kai tik jau dar net be su iš už per nuo iki apie prie po į ant tarp
man tau jam jai jų mano tavo savo jo jos aš tu jis ji mes jūs jie ne yra taip čia ten tą tuo tos
to ką kas kaip tiek pačiu pačią vienu metu""".split())
# English function words, so the same look works on English talking heads
QUIET |= set("""a an the and or but if so of to in on at by for from with as is are was were be been it its this that
these those i you he she we they me him her us them my your his our their not no do does did have has had will
would can could just than then there here what which who""".split())
STRIP = ".,!?:;–—\"'„“”"

def key(t): return t.lower().strip(STRIP)

# ---------- the motion curves, sampled per frame ----------
def remotion_spring(frames=7, damping=200, stiffness=320, mass=0.5, fps=FPS):
    """Remotion spring() with durationInFrames: simulate, find the natural settle frame, stretch it onto `frames`."""
    dt = 1 / fps / 20; x = v = 0.0; xs = [0.0]; t = 0.0; settle = None
    for step in range(1, 20 * fps * 10):
        a = (-stiffness * (x - 1) - damping * v) / mass
        v += a * dt; x += v * dt; t += dt
        if step % 20 == 0:
            xs.append(x)
            if settle is None and abs(1 - x) < 0.005 and abs(v) < 0.005: settle = len(xs) - 1; break
    settle = settle or len(xs) - 1
    def at(f):  # f in output frames
        g = f * settle / frames
        if g >= len(xs) - 1: return 1.0
        i = int(g); return xs[i] + (xs[i + 1] - xs[i]) * (g - i)
    return at

def bezier(x1, y1, x2, y2):
    def bx(t): return 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t ** 2 * x2 + t ** 3
    def by(t): return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t ** 2 * y2 + t ** 3
    def f(x):
        lo, hi = 0.0, 1.0
        for _ in range(40):
            m = (lo + hi) / 2
            lo, hi = (m, hi) if bx(m) < x else (lo, m)
        return by((lo + hi) / 2)
    return f

def word_curve():
    """per-frame (opacity, scale) for frames 0..10 after a word's start"""
    pop, pop_ease = remotion_spring(), bezier(0.34, 1.56, 0.64, 1)
    out = []
    for i in range(11):
        ink = min(1.0, i / 3)
        settle = 1.1 + (1 - 1.1) * pop_ease(min(1.0, i / 10))
        out.append((round(ink, 4), round((0.84 + pop(min(i, 7)) * 0.16) * settle, 4)))
    return out

# ---------- words -> styled cards ----------
def load_words(path):
    d = json.loads(Path(path).read_text())
    if isinstance(d, list): d = {"words": d}
    for w in d["words"]: w.setdefault("scene", "main")
    d.setdefault("scenes", [{"id": s} for s in dict.fromkeys(w["scene"] for w in d["words"])])
    return d

def apply_rewrites(words, rewrites):
    """spoken -> shown (§5): merge the spoken run of words into one shown token, keeping the first start / last end"""
    for spoken, shown in rewrites or []:
        sp = spoken.lower().split(); i = 0
        while i <= len(words) - len(sp):
            if [key(w["text"]) for w in words[i:i + len(sp)]] == sp:
                tail = words[i + len(sp) - 1]["text"]; punct = tail[len(tail.rstrip(STRIP)):]
                words[i:i + len(sp)] = [dict(words[i], text=shown + punct, end=words[i + len(sp) - 1]["end"])]
            i += 1
    return words

def style_of(word, accent):
    k = key(word)
    if k in accent: return "accent"
    if k in QUIET: return "quiet"
    return "strong"

def units(w): return len(w["text"]) * (58 / 104 if w["style"] == "quiet" else 1)

def build_groups(d, fps=FPS):
    scenes = {s["id"]: s for s in d["scenes"]}
    words = [w for w in d["words"] if re.search(r"[\w\d]", w["text"])]           # a bare dash is never a word
    words = apply_rewrites(words, d.get("rewrites"))
    groups = []
    for sid in dict.fromkeys(w["scene"] for w in words):
        sw = [w for w in words if w["scene"] == sid]
        accent = {key(a) for a in scenes.get(sid, {}).get("accent", [])}
        cards, cur = [], []
        for i, w in enumerate(sw):
            w = dict(w, style=style_of(w["text"], accent))
            if cur:
                prev = cur[-1]
                new_phrase = prev["text"].rstrip()[-1:] in ".!?:;,–—"
                breath = w["start"] - prev["end"] >= BREATH
                full = len(cur) >= MAX_WORDS or sum(units(x) for x in cur) + 0.5 * len(cur) + units(w) > MAX_UNITS
                if new_phrase or breath or full: cards.append(cur); cur = []
            cur.append(w)
        if cur: cards.append(cur)
        scene_end = scenes.get(sid, {}).get("end")
        for ci, c in enumerate(cards):
            if all(x["style"] == "quiet" for x in c): max(c, key=lambda x: len(x["text"]))["style"] = "strong"
            start = c[0]["start"]
            if ci + 1 < len(cards): end = cards[ci + 1][0]["start"]
            else:
                end = c[-1]["end"] + LINGER
                if scene_end is not None: end = min(end, scene_end)
            ws = []
            for j, x in enumerate(c):
                nxt = c[j + 1]["start"] if j + 1 < len(c) else end
                ws.append(dict(text=x["text"], startFrame=round(x["start"] * fps), endFrame=round(nxt * fps), style=x["style"]))
            groups.append(dict(scene=sid, startFrame=round(start * fps), endFrame=max(round(end * fps), round(start * fps) + 2), words=ws))
    return groups

# ---------- HyperFrames scene ----------
def scene_html(groups, accent_by_scene, fps=FPS, width=1080, height=1920, layout=LAYOUT):
    sc = layout["scale"]; curve = word_curve()
    css = f"""
    #root {{ position: absolute; inset: 0; overflow: visible; }}
    .cap-card {{ position: absolute; left: {layout['left']}px; right: {layout['right']}px; bottom: {layout['bottom']}px; overflow: visible; }}
    .cap-line {{ display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; column-gap: {18 * sc:.1f}px; row-gap: 2px; }}
    .cap-w {{ display: none; font-family: Inter, system-ui, sans-serif; line-height: 1.02; white-space: pre; opacity: 0;
             transform-origin: center bottom; text-shadow: 0 4px 26px rgba(0,0,0,0.92), 0 1px 3px rgba(0,0,0,0.8); }}
    .cap-strong, .cap-accent {{ font-size: {SIZE['strong'] * sc:.1f}px; font-weight: 800; letter-spacing: -0.028em; color: {INK}; }}
    .cap-quiet {{ font-size: {SIZE['quiet'] * sc:.1f}px; font-weight: 600; letter-spacing: -0.01em; color: {INK_DIM}; }}"""
    cards, js = [], []
    total = max((g["endFrame"] for g in groups), default=1)
    for gi, g in enumerate(groups):
        s0 = max(0, g["startFrame"] - LEAD) / fps; s1 = max(s0 + 2 / fps, (g["endFrame"] - LEAD) / fps)
        col = accent_by_scene.get(g["scene"], COLOR["red"])
        spans = []
        for wi, w in enumerate(g["words"]):
            colour = f' style="color: {col}"' if w["style"] == "accent" else ""
            spans.append(f'<span id="cap-{gi}-{wi}" class="cap-w cap-{w["style"]}"{colour}>{html.escape(w["text"])}</span>')
            t = round((max(0, w["startFrame"] - LEAD)) / fps - s0, 4)      # local to the card clip
            n = max(1, min(10, round((s1 - s0 - t) * fps)))   # the curve stops where the card ends
            # unspoken words take no space (the original returns null before a word starts), so the block stays centred as it fills
            js.append(f'tl.set("#cap-{gi}-{wi}", {{ display: "inline-block" }}, {s0 + t:.4f});')
            js.append(f'tl.to("#cap-{gi}-{wi}", {{ keyframes: {{ opacity: OP.slice(0, {n + 1}), scale: SC.slice(0, {n + 1}), easeEach: "none" }}, duration: {n / fps:.4f}, ease: "none" }}, {s0 + t:.4f});')
        cards.append(f'    <div id="cap-{gi}" class="clip cap-card" data-start="{s0:.4f}" data-duration="{s1 - s0:.4f}" data-scene="{g["scene"]}">\n'
                     f'      <div id="cap-{gi}-in" class="cap-line">{"".join(spans)}</div>\n    </div>')
        js.append(f'tl.fromTo("#cap-{gi}-in", {{ opacity: 1 }}, {{ opacity: 0, duration: {4 / fps:.4f}, ease: "none", immediateRender: false }}, {s1 - 4 / fps:.4f});')
    ops = json.dumps([c[0] for c in curve]); scs = json.dumps([c[1] for c in curve])
    return f"""<template>
  <style>{css}
  </style>
  <div id="root" data-composition-id="captions" data-width="{width}" data-height="{height}" data-duration="{(total - LEAD) / fps + 0.5:.3f}"
       data-layout-allow-overflow>
{chr(10).join(cards)}
  </div>
  <script>
    // Two-tier word pop. Generated by `python -m engine.captions build`.
    // Per word, frames 0..10 after it is spoken: opacity linear over 3 frames; scale = (0.84 + spring pop x 0.16) x settle 1.1->1.
    const OP = {ops};
    const SC = {scs};
    const tl = gsap.timeline({{ paused: true }});
    tl.set(".cap-w", {{ display: "none", opacity: 0, scale: SC[0] }}, 0);
    {(chr(10) + '    ').join(js)}
    window.__timelines["captions"] = tl;
  </script>
</template>
"""

def main():
    ap = argparse.ArgumentParser(); sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build"); b.add_argument("words"); b.add_argument("--out", required=True); b.add_argument("--id", default="reel")
    b.add_argument("--fps", type=int, default=FPS); b.add_argument("--width", type=int, default=1080); b.add_argument("--height", type=int, default=1920)
    a = ap.parse_args()
    d = load_words(a.words); groups = build_groups(d, a.fps)
    accent = {s["id"]: COLOR.get(s.get("color", "red"), s.get("color", COLOR["red"])) for s in d["scenes"]}
    out = Path(a.out); (out / "compositions").mkdir(parents=True, exist_ok=True); (out / "assets").mkdir(exist_ok=True)
    (out / "assets" / f"captions-{a.id}.json").write_text(json.dumps({"fps": a.fps, "groups": groups}, ensure_ascii=False, indent=1))
    (out / "compositions" / "captions.html").write_text(scene_html(groups, accent, a.fps, a.width, a.height))
    for g in groups:   # the builder's audit print: UPPER = strong/accent, lower = quiet
        print(f"{g['startFrame']:5d}-{g['endFrame']:5d} [{g['scene']}] " + " ".join(w["text"].upper() if w["style"] != "quiet" else w["text"].lower() for w in g["words"]))
    print(f"{len(groups)} cards -> {out / 'compositions/captions.html'} and assets/captions-{a.id}.json")

if __name__ == "__main__":
    main()
