# Vetted tools & plugins (researched 2026-12-17)

Evidence = GitHub stars / monthly downloads / last release at research time. Installed tools are marked ✅.

## Core (installed)
| tool | step | use |
|---|---|---|
| ✅ HyperFrames CLI + Claude skills | 4–7 | HTML → video motion graphics, captions, render, `check`, `snapshot`, `audio`, `beats` |
| ✅ ffmpeg 9 (`/opt/homebrew/bin/ffmpeg`) | all | cut, concat, loudnorm, lut3d, arnndn/afftdn, minterpolate |
| ✅ ffmpeg-full (`/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg`, keg-only) | 4, 7 | the regular build lacks `subtitles`/`ass`/`drawtext`/`vidstab` — use ffmpeg-full for burned captions, text, stabilisation |
| ✅ faster-whisper (venv) | 1–2 | word-timed transcripts (`python -m engine transcribe`) |
| ✅ Playwright (venv) | 4 | screenshot what we built and look at it |
| ✅ earshot (uv tool, MIT) | 6 | generated SFX from words: `earshot make "soft whoosh"`; 922 designs |

## Installed from research ("install now")
| tool | step | evidence | use |
|---|---|---|---|
| ✅ auto-editor (brew) | 2 | 6.5k★, 118k/mo, Unlicense | silence / dead-air cuts; exports Premiere/Resolve/FCP XML. `auto-editor clip.mp4 --edit audio:threshold=4% --export premiere` |
| ✅ PySceneDetect `scenedetect[opencv]` | 1–2 | 5.8k★, 1.5M/mo, BSD-3 | shot detection on import: `scenedetect -i clip.mp4 detect-adaptive list-scenes` |
| ✅ OpenTimelineIO | 4, 7 | 2.2k★, ASWF, Apache-2 | timeline interchange edl.json ↔ FCP XML / Premiere XML / EDL (adapters may be a separate package) |
| ✅ audio-separator[cpu] | 6 | 1.6k★, 359k/mo, MIT | voice/music stems (Demucs/MDX/RoFormer); models 50–600 MB download on demand |
| ✅ pedalboard (Spotify) | 6 | 6.6k★, 1M/mo, GPL-3 | EQ, compression, reverb, VST3/AU hosting |
| ✅ pyloudnorm | 6–7 | 3.7M/mo, MIT | LUFS checks (target −14 LUFS / −1 dBTP); fix with ffmpeg two-pass loudnorm |
| ✅ librosa | 6 | 12.9M/mo, ISC | beats/onsets for music cuts (0.11.x on Py 3.12) |
| ✅ mediapipe | 5 | 38k★, 3.75M/mo, Apache-2 | face tracking → auto-reframe 16:9 → 9:16 |
| ⚠ premiere-pro-mcp (npm, 1.26 installed; 1.33 latest) | 7 | 666★, 28k/mo, MIT, single maintainer | ~444 Premiere tools (Premiere 2020–2026 only). Needs `premiere-pro-mcp --install-cep` (writes into Adobe's CEP folder — run yourself when you want the Premiere hand-off). Register at project scope only. |

## Footage analysis (step 1), researched 2026-12-17
No single plugin sorts raw footage well AND can be scripted, so step 1 uses a local stack (`engine/analyze.py`), and
the step-1 Claude agent makes the final calls from the contact sheets (labels, tags, best take).
- **PySceneDetect** (BSD-3) AdaptiveDetector: shots and cut points. Installed.
- **Apple Vision** via `pyobjc-framework-Vision` (on-device, free): faces -> shot size; `CalculateImageAestheticsScoresRequest`
  (macOS 15+) -> aesthetics -1..1 and the "utility" flag (screens, documents). Installed.
- **OpenCV**: blur (Laplacian variance), exposure and clipping, camera motion/shake (phase correlation). Installed.
- **faster-whisper** words (+ its Silero VAD when untranscribed): speech share, pauses, fillers, restarts. Installed.
- Take groups: transcript similarity + keyframe hash; best take = most complete + cleanest (agent confirms).
- Next, if needed: **SigLIP 2** embeddings (Apache-2.0, `mlx-embeddings`, ~1B params) for search and finer take grouping;
  a local VLM (**Qwen3-VL 4B/8B** via `mlx-vlm` or Ollama, ~3-5 GB, Apache-2.0) for shot descriptions without Claude.
  Avoid: Moondream 3 (BSL licence), InsightFace weights (non-commercial), DOVER/FAST-VQA (need CUDA).
- Paid, if you want it inside the editor: **Jumper** (on-device, FCP/Premiere/Resolve/Avid plugins, Pro has an API and
  an MCP server). Cloud options: Twelve Labs (best video understanding API, MCP server, ~$0.04/min to index),
  Eddie AI (MCP, ~$5 per source hour). Built-ins (Premiere Media Intelligence, Resolve IntelliSearch) cannot be scripted.

## Install later, when a project needs it (heavy)
whisperX or mlx-whisper (better alignment / GPU) · rembg + BiRefNet (bg removal; HyperFrames `remove-background` first) ·
spandrel / Real-ESRGAN (upscale) · RIFE ncnn (interpolation; `minterpolate` fallback) · Ultralytics YOLO (tracking, AGPL) ·
beat_this (precise beats) · Matchering (master to reference) · DeepFilterNet (denoise; try `arnndn`/`afftdn`+`dialoguenhance` first) ·
mlx-audio (TTS) · colour-science / OpenColorIO (LUTs) · yt-dlp (pull reference videos) ·
browser-use/video-use (32k★ Claude skill for a similar workflow — reference only; needs paid ElevenLabs key).

## Skipped (and why)
Demucs standalone (archived → use audio-separator) · madmom (2018, broken) · ffmpeg-python (abandoned 2019) · Editly (stale) ·
MoviePy (slow) · Remotion (duplicates HyperFrames, licence limits) · stable-ts (archived) · resemble-enhance (stale, CUDA) ·
davinci-resolve-mcp (Resolve not installed) · after-effects-mcp (tiny; premiere-pro-mcp covers AE) · small ffmpeg MCP servers, pycaps (low adoption).
Official Anthropic plugin marketplace: no video/ffmpeg/Premiere plugins beyond `hyperframes` (already installed).

## Machine notes
M5 Pro, 24 GB RAM, ~60 GB free disk (93% full) — budget model downloads. Apps: Premiere Pro 2026/2027, After Effects 2026/2027,
Audition, Media Encoder, Final Cut Pro, CapCut. No DaVinci Resolve. Node 24 (fine: HyperFrames needs ≥ 22.19).
