# TNDR: explainer video studio

We make short animated explainer videos (9:16, 30 to 45 s) entirely in code: HTML/SVG scenes rendered frame by frame with headless Chromium and stitched with FFmpeg.

## Every session, before making anything
1. Read `brain/Lessons/Lessons learned.md`. Do not repeat a logged mistake.
2. Read `brain/Style/Explainer style guide.md` and `brain/Playbook/Script formula.md`.
3. Skim any new notes in `brain/References/` and fill in the "Breakdown" section of any that are empty.

## Making a video
Follow `brain/Playbook/Production pipeline.md`. Non-negotiables:
- Every frame is a pure function of `t` (no timers, no unseeded randomness).
- Sync shots to `timeline.json` sentence starts, never to hard-coded seconds.
- **Always** render a contact sheet (`node render.mjs <dir> --stills 16`) and *look at it* before the full render. Fix what you see.
- Use `engine/motion.js` helpers; when you fix an engine bug, fix it in the engine, not just in the scene.

## After every video or piece of feedback (this is how we improve)
- Log the video in `brain/Videos/NNN Title.md` (template in `brain/Templates/`).
- Add dated one-line lessons to `brain/Lessons/Lessons learned.md`. User feedback goes under "From user feedback".
- When a lesson repeats, promote it into the style guide or script formula.
- Update the table in `brain/00 Home.md`.

## Environment notes
- Cloud sandbox: edge-tts is blocked (websockets). Use `tools/timeline.py` for estimated timings; voice is generated on the user's machine with `tools/voice.py`.
- Finished renders the user should see go in `showcase/`. `studio/out/` is scratch (gitignored).
