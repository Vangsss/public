# Step 6 — Sound
Goal: dialogue clean, music under, SFX on the motion.

1. Dialogue: denoise if needed, normalise; music ducked under speech (-18 to -22 LUFS bed under -14 LUFS mix).
2. SFX: from the sound library first: `python -m engine.sfx search "<words>" --category <c>`. Every sound in it is ready to use. If nothing
   fits, generate with `earshot make "<description>"` and add it with `python -m engine.sfx_ingest`.
3. Place SFX at motion hits: use each look card's "Pairs with → SFX" and `hyperframes audio` to measure hits.
4. Write `sound.json` (track, file, start, gain_db, fade) and mix into the HyperFrames project.
5. Target: -14 LUFS integrated, -1 dBTP for YouTube/social. `hyperframes normalize-audio` / ffmpeg loudnorm.
`propose` → wait.
