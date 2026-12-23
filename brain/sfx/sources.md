# SFX sources & licences

The sources marked "yes" or "with credit" below ship in `library/sfx/`. The others are not included: get them yourself.
Sounds you add stay local (gitignored).
Status flow: inbox (pending) → review UI → approved (`brain/sfx/approved.json`) or rejected (`library/sfx/rejected/`).

| source label | what | licence | redistribute? | AI training? |
|---|---|---|---|---|
| local | your own sound folder, if you import one | per pack: check each | no | — |
| earshot | 922 designs rendered by earshot (github.com/Leonxlnx/earshot), code-generated | MIT | yes | yes |
| kenney | 9 Kenney audio packs | CC0 | yes | yes |
| opengameart | 10 CC0 packs + Free Firearm Sound Library | CC0 | yes | yes |
| ovani | Ovani Sound FX Starter Pack Vol. 1 (144 SFX) | royalty-free commercial, credit optional | no | **no** |
| adobe-* | Adobe Audition SFX: impacts, cartoon, multimedia, technology, science_fiction, foley, human_elements, imaging_elements, production_elements | royalty-free under Adobe EULA "Content Files"; check EULA for your commercial case | no (not standalone) | — |

## Not downloaded (and why)
- **Sonniss GDC 2026** (best free bundle, ~8 GB): official links are behind a Cloudflare challenge / Drive quota right now.
  Download it yourself from https://gdc.sonniss.com/ in a browser, then `python -m engine.sfx_ingest --source sonniss-2026 --from <folder> --licence "Sonniss GDC: royalty-free, no redistribution, no AI training"`.
  Suggested editor subset (~392 MB): Cinematic Sound Design folders, The Noisery Rich Glitch, Epic Stock Media Elemental Whooshes,
  Federico Soler Trailer Booms/Alarms, Jake Fielding Horn Braams, 344 Audio Bass Drops & Downers.
- **Mixkit**: free commercial, but its terms forbid scripted bulk downloads — pick by hand from https://mixkit.co/free-sound-effects/.
- **Adobe** ambience_1/2, drones, transportation, underwater, weather, fire_explosions, industry (~6+ GB): add later one by one if wanted.
- Rejected: BBC (non-commercial), Freesound/Zapsplat/99Sounds/Free To Use Sounds (account/email required), Pixabay (no bulk, blocks scripts), SoundBible (mixed licences, low quality).

## Added 2026-12-17 — tonal ("Candy-style") set
| source label | what | licence | redistribute? | AI training? |
|---|---|---|---|---|
| earshot-tonal / earshot-candy | earshot renders: tonal figures in 10 voices + 16 Candy-matched targets | MIT | yes | yes |
| candy-fx | 123 wet Candy-style sounds made by engine/tonal_fx.py from earshot notes | MIT (generated) | yes | yes |
| wyzowl | wyzowl/sfx-kit (logo stings, shimmers, risers, tones, notifications) | CC0 | yes | yes |
| meta-oculus | Oculus Audio Pack 1, tonal subset (88: stingers, magic, bells) | CC BY 4.0, credit "Oculus Audio Pack 01" by Oculus VR, LLC | with credit | — |
| vcsl / vsco2 | Versilian VCSL + VSCO 2 CE: glockenspiel, chimes, mark tree, kalimba, vibraphone, tubular bells, harp, glock glisses | CC0 | yes | yes |
| opengameart-tonal | 82 tonal picks (bells, chimes, magic, fanfares, plucks) | CC0 **or CC-BY per item**: credit CC-BY authors (see `original` URL) | per item | — |
| sonniss-2016…2020 | official-mirror samplers of tonal packs (UI Musical, Crystal Glasses, Piano Zone, Rise & Swell, Dreamstates, Heaven Ethereal …) | Sonniss GDC EULA: royalty-free, no redistribution, no AI training | no | **no** |
Ocular Sounds "Candy" itself is paid (€59.95 sale / €99.95), so it was not downloaded. Ocular's two free packs (Hearth Christmas,
The Provence ambiences) need an account; sign up at ocularsounds.com yourself if you want them.

## editor-fx (2026-12-17)
279 "SFX breakdown"-style editor sounds made here by `engine/editor_fx.py` from earshot parts (MIT) + own DSP.
Free to use and redistribute. Analysis and families: `brain/sfx/editor_analysis.md`.
