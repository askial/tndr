# TNDR: explainer video studio

We make short animated videos entirely in code: HTML/SVG scenes rendered frame by frame with headless Chromium and stitched with FFmpeg.

**Current niche (2026-12-14): football facts, stories and quizzes in flat 2D vector style, 61 to 65 s, 9:16.** See `brain/Research/Niche - Football facts.md`. Every stat must be fact-checked with sources logged in the video note.

## Every session, before making anything
1. Read `brain/Lessons/Lessons learned.md`. Do not repeat a logged mistake.
2. Read `brain/Style/Explainer style guide.md` and `brain/Playbook/Script formula.md`.
3. Skim the Video Bank (`brain/Bank/_Video Bank.md`); new links go in with `node studio/tools/bank-add.mjs <links>`.
4. Skim any new notes in `brain/References/` and fill in the "Breakdown" section of any that are empty.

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
- Voice: `tools/voice_kokoro.py --voice am_fenrir --speed 1.1 --gap 0.1` (free Kokoro, channel voice chosen by user; **1.1 is the channel's 1×**: the user tried 1.375 on 007 v1 and asked to go back, 2026-12-19; works in the cloud sandbox). Always transcribe the result to check it. edge-tts is blocked in the cloud.
- Music + SFX: `node render.mjs videos/NNN --cues` then `python3 tools/score.py videos/NNN` (original football score + synced effects, free). `--remix` re-mixes audio without re-rendering frames.
- Scripts: engagement first. Follow the football formula in `brain/Playbook/Script formula.md`.
- Finished renders the user should see go in `showcase/`. `studio/out/` is scratch (gitignored).
