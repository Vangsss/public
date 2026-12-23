# Step 2 — Rough cut
Goal: the story in order, dead air out, best takes chosen. No effects yet.

1. Read transcripts (`cache/transcripts/*.json`, word timings). Pick best takes; drop false starts, repeats, filler.
2. Cut points: on word boundaries from word timings, ~60-120 ms padding; never cut mid-breath unless the user prefers tight.
   Silence trimming helper (if installed): `auto-editor <clip> --edit audio:threshold=4% --export json`.
3. Write `02-rough-cut/edl.json`:
   `{"fps":30,"format":"16:9","tracks":[{"name":"A","clips":[{"clip":"C001","in":12.34,"out":25.10,"why":"strong hook"}]}]}`
4. Render a quick preview: concat segments with ffmpeg at low res into `renders/rough_v<N>.mp4`.
5. Write `notes.md`: runtime, what was cut and why, open questions.
6. Check `brain/learning/preferences.md` for pacing rules before proposing. `propose` → wait.
