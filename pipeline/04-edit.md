# Step 4 — Edit
Goal: build the real edit as a HyperFrames project in `04-edit/edit/`.

1. Load the `hyperframes` skill. `cd projects/<p>/04-edit && hyperframes init edit --video <A-roll> --non-interactive`
   (or init blank and place clips from edl.json).
2. Install the looks chosen in the storyboard: `npx hyperframes add <slug>` and wire each with its
   `data-composition-src` snippet at the storyboard timecodes. Captions: a Text & captions look + transcript words.
3. `hyperframes check` must pass. `hyperframes snapshot` key frames and LOOK at them (Playwright/Read) before proposing.
4. Draft render: `hyperframes render -q draft -o ../../renders/edit_v<N>.mp4`. `propose` → wait.
