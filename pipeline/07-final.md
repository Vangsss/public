# Step 7 — Final render
1. `hyperframes check` clean. `hyperframes render -q delivery -o ../../renders/<slug>_final.mp4`
   (9:16 / 1:1 variants if the brief asks).
2. Verify: ffprobe duration/fps/resolution, loudness (`ffmpeg -af ebur128`), spot-check 5 frames.
3. Write `render.json` (files, specs, loudness). `propose` → wait → approve.
4. After approval: summarise the project's learnings into `brain/learning/preferences.md`; if this video should be
   reusable, turn it into a template in `templates/<name>/` (see templates/README.md).
