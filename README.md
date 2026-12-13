# TNDR

Animated explainer videos, made with Claude, entirely in code.

```
brain/      Obsidian vault: research, style guide, playbook, lessons learned (open this folder in Obsidian)
studio/     The video engine
  render.mjs        frame-by-frame renderer (Playwright + FFmpeg), contact sheets
  engine/           motion helpers + house style CSS
  tools/            voice.py (free TTS + word timings), timeline.py (estimated timings), music.py (synth music bed)
  videos/NNN-slug/  one folder per video: script.md, timeline.json, scene.html
showcase/   finished renders
```

## Setup (your computer)
Needs Node 20+, Python 3.10+, FFmpeg, and [Obsidian](https://obsidian.md) (free).
```bash
cd studio
npm install && npx playwright install chromium
pip install edge-tts numpy
```

## Make the demo with a real voice
```bash
cd studio
python3 tools/voice.py videos/001-why-is-the-sky-blue     # voice.mp3 + real word timings
python3 tools/music.py videos/001-why-is-the-sky-blue
node render.mjs videos/001-why-is-the-sky-blue --stills 16 # review out/*-contact.jpg
node render.mjs videos/001-why-is-the-sky-blue             # out/001-why-is-the-sky-blue.mp4
```

## Open the brain
Obsidian, then **Open folder as vault**, then pick `brain/`. Start at `00 Home`.
