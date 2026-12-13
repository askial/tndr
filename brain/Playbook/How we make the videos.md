---
tags: [playbook, decision]
updated: 2026-12-13
---
# How we make the videos (decision)

**Our own GitHub repo, `askial/tndr`, is the studio.** Claude writes each video as code inside it, renders it, and commits it. We don't depend on someone else's repo.

## The stack
- **three.js** (free 3D library that runs in a browser) for the low-poly characters and sets. It's what the viral "In this town" creators used.
- **Our renderer** (`studio/render.mjs`) screenshots every frame in a headless browser and FFmpeg turns them into an MP4.
- **Voice:** edge-tts (free) or ElevenLabs (better). Word timings drive the mouth, the cuts and the captions.
- **The brain** (this vault) holds the style, the lessons and the video bank, so each video starts smarter.

## Why not use one of the community GitHub repos?
We looked at several (see [[How viral Claude animations are made]]). They're good to **learn from**, but:
- Most are one person's pipeline for one look, and we'd be fighting their choices.
- Quality and safety vary (they run code on your machine).
- Ours is ~500 lines, does the same job, and we control every pixel.
We'll borrow ideas and techniques from them freely.

## Why not Blender?
Blender gives nicer lighting but is heavy and slow, and harder for Claude to iterate on quickly. We can add it later for hero shots if three.js looks too plain. Low-poly is exactly where three.js shines.

## Making one video (once the style is locked)
1. Pick a topic/premise. 2. Claude writes the script ([[Script formula]]). 3. Voice + timings. 4. Claude builds the scenes with our character. 5. Stills review. 6. Render. 7. Post. 8. Log results in the brain.

## Still to build
- [ ] Lock the character design (low-poly, our own) and a name
- [ ] A small set library: room, street, classroom, space (reusable low-poly sets)
- [ ] Mouth shapes + more gestures (point, shrug, facepalm)
- [ ] Camera moves library (push-in, whip-pan, shake) matched to what the bank shows
