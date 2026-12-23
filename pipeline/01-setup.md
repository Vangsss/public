# Step 1 — Setup
Goal: every raw file is registered to a project, understood, and labelled.

1. `python -m engine new "<Project name>" --format 16:9|9:16|1:1 [--template <t>] --brief "<goal>"`
2. `python -m engine import <slug> <files or folders> --transcribe` (symlinks; `--copy` to copy).
3. Analyse (done by Import in Studio; else run it): `.venv/bin/python -m engine.analyze <slug>`. It writes
   `01-setup/analysis.json` (per clip: shots with cut points, shot size, faces, blur, exposure, shake, Apple Vision
   aesthetics; speech share, pauses, fillers, restarts; take groups with a suggested best take) and a contact sheet per
   clip in `01-setup/sheets/`. LOOK at every sheet. Then, per clip in `footage.json`, fill `label`
   (A-roll / B-roll / screen-rec / music / VO; `analysis.label_guess` is a guess, correct it), `notes` (what is in it,
   the usable moments with times, quality problems from `analysis.flags` you confirm), `tags` (people, places, objects,
   actions: what you would search for) and, for clips in a take group, `best_take: true|false` + `take_note` (why).
   The user's approval diff on these fields is how the brain learns which takes they really prefer.
4. Flag problems early: VFR phone footage (convert to CFR), mixed frame rates, clipped audio, 4K → proxy need.
5. Fill BRIEF.md gaps (platform, length, tone, CTA) — ask the user what you can't infer.
6. `python -m engine propose <slug>` → show the clip table + brief → wait for approval.
