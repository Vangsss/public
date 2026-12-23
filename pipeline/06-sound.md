# Step 6 — Sound
Goal: dialogue clean, music under, SFX on the motion.

1. Dialogue: denoise if needed, normalise; music ducked under speech (-18 to -22 LUFS bed under -14 LUFS mix).
2. SFX: ONLY from `brain/sfx/approved.json` first (filter by category/tags/rating). If nothing fits, generate with
   `earshot make "<description>"` and add it to the review inbox for the user to approve later.
3. Place SFX at motion hits: use each look card's "Pairs with → SFX" and `hyperframes audio` to measure hits.
4. Write `sound.json` (track, file, start, gain_db, fade) and mix into the HyperFrames project.
5. Target: -14 LUFS integrated, -1 dBTP for YouTube/social. `hyperframes normalize-audio` / ffmpeg loudnorm.
`propose` → wait.
