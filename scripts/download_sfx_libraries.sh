#!/bin/zsh
# Download the free SFX starter set (official sources only) into library/downloads/<source>/,
# stage audio into the review inbox (python -m engine.sfx_ingest), then delete the archives.
set -u
cd "$(dirname "$0")/.."
D=library/downloads; mkdir -p $D
PY=.venv/bin/python
get() { [ -s "$2" ] || curl -fsSL --retry 3 -A "Mozilla/5.0" -o "$2" "$1" || { echo "FAIL $1"; rm -f "$2"; }; }

# Kenney (CC0) — signed links via their download-link endpoint
mkdir -p $D/kenney
for s in interface-sounds impact-sounds ui-audio digital-audio rpg-audio casino-audio sci-fi-sounds music-jingles voiceover-pack; do
  id=$(printf "assets/$s" | xxd -p | tr -d '\n'); cj=$(mktemp)
  curl -s -c $cj -b $cj -A Mozilla/5.0 "https://kenney.nl/assets/$s" >/dev/null
  url=$(curl -s -c $cj -b $cj -A Mozilla/5.0 -e "https://kenney.nl/assets/$s" "https://kenney.nl/download-link/$id" | python3 -c "import json,sys;print(json.load(sys.stdin).get('url',''))" 2>/dev/null)
  [ -n "$url" ] && curl -fsSL -b $cj -A Mozilla/5.0 -e "https://kenney.nl/assets/$s" -o $D/kenney/$s.zip "$url" || echo "FAIL kenney $s"
  rm -f $cj
done
$PY -m engine.sfx_ingest --source kenney --from $D/kenney --licence "CC0 (kenney.nl)"

# OpenGameArt CC0 packs
mkdir -p $D/opengameart; B=https://opengameart.org/sites/default/files
for f in 100-CC0-SFX_0.zip sfx_100_v2.zip 80-CC0-creature-SFX_0.zip 50-CC0-retro-synth-SFX.zip 100-CC0-wood-metal-SFX.zip 25-CC0-bang-sfx.zip sci-fi-sfx.zip UI_SFX_Set.zip beeps.zip "The%20Essential%20Retro%20Video%20Game%20Sound%20Effects%20Collection%20%5B512%20sounds%5D.zip"; do
  get "$B/$f" "$D/opengameart/$(python3 -c "import urllib.parse,sys;print(urllib.parse.unquote(sys.argv[1]))" "$f")"
done
get "$B/Prepared%20SFX%20Library.7z" "$D/opengameart/firearms.7z"
[ -s $D/opengameart/firearms.7z ] && mkdir -p $D/opengameart/firearms && tar -xf $D/opengameart/firearms.7z -C $D/opengameart/firearms && rm $D/opengameart/firearms.7z
$PY -m engine.sfx_ingest --source opengameart --from $D/opengameart --licence "CC0 (opengameart.org)"

# Ovani Sound FX Starter Pack (royalty-free commercial, no redistribution, no AI training)
mkdir -p $D/ovani
get "https://store.godotengine.org/asset/ovani-sound/sound-fx-starter-pack-vol/download/213/" $D/ovani/ovani-starter.zip
$PY -m engine.sfx_ingest --source ovani --from $D/ovani --licence "Ovani royalty-free; no redistribution; no AI training"

# Adobe Audition SFX — editor-relevant categories, one at a time (ingest, then delete zip)
A=https://download.adobe.com/pub/adobe/audition/offers/adobeauditiondlcsfx
for c in impacts cartoon multimedia technology science_fiction foley human_elements imaging_elements production_elements; do
  mkdir -p $D/adobe/$c; get "$A/$c.zip" "$D/adobe/$c/$c.zip"
  $PY -m engine.sfx_ingest --source adobe-$c --from $D/adobe/$c --licence "Adobe Audition SFX (royalty-free, Adobe EULA; no standalone redistribution)"
  rm -f $D/adobe/$c/$c.zip
done
rm -rf $D/kenney/*.zip $D/opengameart/*.zip $D/ovani/*.zip
echo ALL DONE; du -sh library/sfx/inbox
