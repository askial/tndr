---
tags: [playbook]
---
# Production pipeline

All commands run from `studio/`. Each video lives in `studio/videos/NNN-slug/`.

| Step | What | Command / file |
|------|------|----------------|
| 0. Study | Add viral references to the [[_Video Bank]]: `python3 tools/study.py <video.mp4> --account @x --views 1M` | `brain/Bank/` |
| 1. Topic | Pick from [[Idea backlog]]. One question, one answer | n/a |
| 2. Script | Write `script.md` using [[Script formula]]. One sentence per line = one shot. `[notes]` = visuals | `videos/NNN/script.md` |
| 3. Timing | **Voice (default, free, works anywhere):** `python3 tools/voice_kokoro.py videos/NNN --voice am_michael --speed 1.2 --gap 0.1`, which writes `voice.mp3` + `timeline.json`. Check by transcribing. Older option: `tools/voice.py` (edge-tts, your computer only). **Without voice**: `python3 tools/timeline.py videos/NNN` estimates timings | `timeline.json` |
| 4. Scenes | Claude writes `scene.html` (SVG + `renderFrame(t)`), synced to sentence starts `S(i)` | `scene.html` |
| 5. **Stills review** | `node render.mjs videos/NNN --stills 16`, then look at `out/NNN-contact.jpg`. Fix, repeat. **Never skip.** | contact sheet |
| 6. Music + SFX | In the scene, call `sfx(type, at)` where things happen (slam, goal, strike, cut, ticks, smash…) and list story sections in `SCORE` (intro/build/drop/stop/tension/outro). Then `node render.mjs videos/NNN --cues` and `python3 tools/score.py videos/NNN`. Football anthem that follows the story + synced sound effects, all synthesized (no licences). Add `--flavor steelpan` for Caribbean stories (calypso pans + shaker). Old soft bed: `tools/music.py`. | `cues.json`, `music.wav`, `sfx.wav` |
| 7. Render | `node render.mjs videos/NNN` writes `out/NNN.mp4` (voice + ducked music + sfx, loudness-normalised to −15 LUFS). Changed only the audio? `--remix [--music 0.3 --sfx 0.5]` re-mixes in seconds. Check the voice still transcribes cleanly over the mix. **Final export: `--scale 2`** = true 4K vertical (2160×3840; Chromium draws at 2× device pixels, no upscaling). It takes about 4× as long, so review at 1080p and export 4K last. | MP4 |
| 8. Log | Fill `brain/Videos/NNN ….md`, add lessons to [[Lessons learned]] | vault |

## Handy flags
- `--from 10 --to 16`: render one section only
- `--scale 0.5`: fast half-res draft
- `--stills 24`: denser contact sheet

## One-time setup on your own computer
```bash
# needs Node 20+, Python 3.10+, FFmpeg
cd studio
npm install
npx playwright install chromium
pip install edge-tts numpy
```
