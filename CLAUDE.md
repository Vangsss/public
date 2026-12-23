# Video Editing Engine — operating rules for Claude

This repo is a step-gated video editing engine plus a "brain" (knowledge + learned taste).
Read this file, then `brain/learning/preferences.md`, before doing any editing work.

## The 7 steps — ONE AT A TIME, user approval between each
| # | step | playbook | main output (in `projects/<slug>/<step>/`) |
|---|------|----------|-----------------------------------------------|
| 1 | setup | pipeline/01-setup.md | footage.json (clips, labels, transcripts) |
| 2 | rough cut | pipeline/02-rough-cut.md | edl.json + notes.md |
| 3 | storyboard | pipeline/03-storyboard.md | storyboard.md |
| 4 | edit | pipeline/04-edit.md | edit/ (HyperFrames project) + edl.json |
| 5 | VFX (if needed) | pipeline/05-vfx.md | vfx.md (+ assets) |
| 6 | sound | pipeline/06-sound.md | sound.json |
| 7 | final render | pipeline/07-final.md | render.json + renders/*.mp4 |

Hard rules:
1. Never start step N+1 until `python -m engine status <p>` shows step N approved (or auto-advanced by an Agentic run the user started). Never approve on the user's behalf.
2. When a step's work is ready: run `python -m engine propose <p>` (snapshots your proposal), show the user what you made
   (preview frames / render / summary), then STOP and ask for approval.
3. The user may edit the files themselves. When they approve, run `python -m engine approve <p> --why "<their words>"`.
   That diffs your proposal vs what they approved and logs it to `brain/learning/edits.jsonl`.
4. After every approval: read the new edits.jsonl record and update `brain/learning/preferences.md` with any
   generalisable rule ("cuts land on the consonant, not after the breath"; "no zoom-ins on talking head > 110%").
   Cite the project + date. Ask the user "why?" if a change is big and they gave no reason.
5. If the user rejects: `python -m engine revise <p> --why "..."`, fix, propose again.
   To go back to an earlier, already approved step (a restyle): `python -m engine reopen <p> --to <step> --why "..."`
   (that step goes back to in progress, later ones are locked; their old work is kept in `projects/<p>/cache/v<n>/`). User only.
6. Original footage is never modified or moved. Import symlinks by default. Renders go to `projects/<p>/renders/`.

## Studio, the agents and the two modes
- `.venv/bin/python -m engine.studio` -> http://localhost:8765: one app for the whole brain (Overview, Agent, Projects,
  Looks, Sounds review, Pipeline, Learning). UI in `tools/studio` (Cortex kit and style; `npm install && npm run build`).
- **Project page › Review**: the render player with the user's time-coded comments (`projects/<p>/_review/comments.json`,
  a frame per comment in `_review/frames/`) and the project's own agent chat beside it. Every pipeline maker and reviewer of
  the project gets the open comments in its prompt; only the user marks them done.
- **Agent page**: a chat with Claude (model picker, your connectors such as ElevenLabs and Google Drive) that can also
  run a project's pipeline, with a live view of every step. Every session is the `claude` CLI signed in with the user's
  Claude subscription (`engine/claude_cli.py`; no API key). Connectors are switched per scope in Studio:
  chat, and agents (pipeline agents never get tools that send, post, share or delete).
- **Pipeline runner** `.venv/bin/python -m engine.run <p> --mode layers|agentic`: per step a fresh **maker** agent that
  reads only that step's playbook, brief, rules and the outputs it builds on; a fresh **reviewer** agent that checks
  it and returns a verdict; the maker resumed as **fixer** on the reviewer's issues (max 2 rounds); then the runner
  itself runs `engine propose`.
  - **Layers**: stops after every step for the user's Approve / Send back (rule 1 below, as always).
  - **Agentic**: the user chose to let it run A-Z. When the reviewer passes, the runner (not an agent) advances the step
    (`auto_advanced`, marked Auto in Studio, nothing learned from it) and goes on. It stops for the user on an open
    blocker, a blocked agent, and always at 07-final, which only the user approves.
- No agent session can approve: `engine approve`/`revise` refuse when ENGINE_AGENT=1, and the runner restores any change a
  session makes to project.json or edits.jsonl. When you ARE one of those sessions: do only your role on your step, then stop.

## The brain (`brain/`)
- `brain/looks/hyperframes/cards/<slug>.md` — 448 HyperFrames catalog components: how it looks, how it's built,
  where to use it, SFX pairing. Search: `python -m engine.looks search "<words>"`. Raw docs + source: `raw/<slug>.md`.
  Contact sheets (6 frames over time): `sheets/<slug>.jpg`. Install into a project: `npx hyperframes add <slug>`.
- `brain/looks/mine/` — your OWN looks (same layout; Studio shows them under Looks › Mine). Empty to start. Captions:
  `python -m engine.captions build <words.json> --out <edit project>`.
- `brain/docs/hyperframes/` — the full HyperFrames docs (135 pages). Load the `hyperframes` skill before authoring.
- `brain/sfx/approved.json` — the SFX brain: ONLY user-approved sounds, with category, tags, analysis, notes.
  Use these first. `catalog.json` holds everything incl. pending/rejected — never use rejected sounds.
- `brain/sfx/sources.md` — where each library came from + licence.
- `brain/plugins.md` — vetted tools and when to use them.
- `brain/learning/` — preferences.md (learned rules), edits.jsonl (every approval diff), sfx_decisions.jsonl.
- `templates/` — reusable video recipes. `python -m engine new "<name>" --template <t>`.

## Tools on this machine
Python 3.12 venv `.venv` (faster-whisper, playwright, librosa), Node 24 (HyperFrames needs ≥22.19), ffmpeg 9,
HyperFrames CLI (`hyperframes`), earshot (`earshot make "..."` — generated SFX, MIT), Playwright for screenshots
(check what you made: `hyperframes snapshot` or Playwright on the preview).

## SFX review
`.venv/bin/python -m engine.sfx_review_server` → http://localhost:8765. Keys: space play, A approve, D delete,
S skip, U undo, 1-9 category. Delete moves the file to `library/sfx/rejected/` (recoverable).
New sounds: `python -m engine.sfx_ingest --source <label> --from <folder> --licence "<licence>"`.

## Git
Media (footage, renders, audio files) is gitignored — only metadata, docs, code and the brain go to GitHub.
