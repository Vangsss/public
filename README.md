# Video Editing Engine

A Claude Code–driven video editing engine with a **brain**: 7 approval-gated steps, a library of 448 analysed
HyperFrames motion "looks", an SFX brain you curate by ear, templates, and a learning log of every change you make.

```
01 setup → 02 rough cut → 03 storyboard → 04 edit → 05 vfx → 06 sound → 07 final
           (Claude proposes each step · you approve or revise · the engine learns from the diff + your "why")
```

## Quick start
```bash
uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python -r requirements.txt
npm i -g hyperframes            # Node ≥ 22.19
.venv/bin/python -m engine new "My Video" --format 16:9 --template youtube-talking-head
.venv/bin/python -m engine import my-video ~/Movies/raw/ --transcribe
.venv/bin/python -m engine status my-video
```
Then in Claude Code: *"work on my-video"* — Claude follows `CLAUDE.md` and stops for your approval after each step.

## SFX review
```bash
.venv/bin/python -m engine.sfx_review_server     # http://localhost:8765
```
Space play · A approve · D delete (moves to `library/sfx/rejected/`, recoverable) · S skip · U undo · 1–9 category · ★ rating.
Only approved sounds enter `brain/sfx/approved.json`.

## Layout
| path | what |
|---|---|
| `CLAUDE.md` | rules Claude follows (step gates, learning loop) |
| `pipeline/` | playbook per step |
| `engine/` | CLI (`python -m engine`), SFX ingest/review, looks search |
| `brain/looks/` | 448 HyperFrames looks: cards (look / build / use-for / SFX pairing), raw docs + source, contact sheets |
| `brain/docs/hyperframes/` | full HyperFrames documentation |
| `brain/sfx/` | catalog (all), approved (the SFX brain), sources + licences |
| `brain/learning/` | preferences.md, edits.jsonl, sfx_decisions.jsonl |
| `brain/plugins.md` | vetted tools and when to use them |
| `templates/` | reusable video recipes |
| `projects/` | your projects (media gitignored) |
| `library/` | audio files (the shipped set is versioned; sounds you add stay local) |

Your media never goes to git: footage, renders and sounds you add stay local.

## Studio (the brain in one app)
```bash
cd tools/studio && npm install && npm run build && cd ../..
.venv/bin/python -m engine.studio        # http://localhost:8765
```
Projects run step by step: **Run agent** -> the agent proposes and stops -> you **Approve** (with why) or **Send back**.
The agent needs the `claude` command signed in (`claude`, then `/login`).

## What is not included
No projects, footage or learned preferences: those start empty and fill up as you work.

## Sounds
4,230 sounds ship in `library/sfx/` (about 1.1 GB), all MIT, CC0 or CC BY 4.0. They start unreviewed: approve the ones you like in Studio,
and only those are used in edits. Packs whose licence forbids re-sharing (Adobe, Ovani, Sonniss) are not included; `brain/sfx/sources.md` says where to get them.
Add sounds with `python -m engine.sfx_ingest --source <label> --from <folder> --licence "<licence>"`.
Third-party material: see `NOTICE.md`.
