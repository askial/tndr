---
tags: [research]
updated: 2026-12-13
---
# How viral Claude animations are made

## The big insight
**Claude has no video model.** Every viral "made with Claude" animation is **code**: Claude writes a program that draws each frame, a headless browser (or Blender/Manim) renders the frames, and FFmpeg stitches them into an MP4. That's why the results are crisp, editable and repeatable. A video is a template you can re-run.

## The two big trends (late 2026)
### 1. "In this town…" / "What if…" 3D shorts
- Roblox-style blocky characters in a little 3D town. An impossible premise ("In this town, everyone has a clock on their chest").
- Built with **three.js** in a single HTML page (or Blender via Python, or Roblox Studio MCP).
- Characters = a few boxes; faces drawn on a canvas texture.
- 9:16, 1080×1920, 30 to 60 fps, 45 to 65 s.
- Narrator who never stops talking + one-word pop captions + one upbeat track.
- Story recipe: impossible opening line → escalating scenes → laugh beat → a "You see…" explanation → closing line that flips the opener.

### 2. Animated explainers (our pick)
- Flat 2D motion graphics: diagrams, icons, labelled shapes, kinetic text.
- Built with **Remotion** (React to MP4), **Manim** (3Blue1Brown maths style), or plain **HTML/SVG** captured frame by frame.
- Pipeline in the popular Claude skills: storyboard → characters/scenes → voices → animation → audio check → picture check → deliver.

## The standard pipeline (every source agrees on the shape)
1. Script (~120 words per 45 s; one sentence = one shot)
2. Voiceover (ElevenLabs paid, or **edge-tts** free)
3. Word timestamps → `timeline.json` (drives cuts and captions)
4. Build scenes in code
5. **Contact sheet of 15 to 20 stills, reviewed before full render** (one creator needed 6 rounds)
6. Render frames in headless Chrome → pipe to FFmpeg
7. Music + SFX, ducked ~12 dB under voice → mux MP4

## Gotchas others hit
- three.js colours look washed out: turn on colour management (hex is treated as linear).
- Frame 9:16 shots by the *width* of world you want on screen.
- Floating heads/props, camera behind walls, mirrored text: only caught by **reviewing stills**, not by watching playback.
- One creator reports ~$6 of API usage and ~30 min per 65 s short.

## Repos worth knowing (named by sources; not all verified)
- `wilwaldon/Claude-Code-Video-Toolkit`: curated list (Remotion, Manim, FFmpeg, Playwright recording)
- `lubomier/explainer-video-skill`: Remotion explainer skill with voice levelling + audio checks
- `manoletre/explainer-video`: Manim 3Blue1Brown-style explainers with local TTS
- `zhuyansen/awesome-claude-video-skills`: 180 video repos, security-graded
- `Yusuke710/manim-skill`: Manim Claude Code plugin
- Remotion official skill: `npx skills add remotion`

⚠️ Community skills vary in quality *and safety*. Read before installing.

## Sources
- https://www.atlascloud.ai/blog/tips/can-claude-make-animations (vendor blog, most detailed pipeline)
- https://sozai.app/transcript/tried-making-viral-cartoon-shorts-using-only-claude/index.md
- https://github.com/wilwaldon/Claude-Code-Video-Toolkit
- https://github.com/jofi/explainer-video-skill
- https://codefreeiq.com/blog/make-animated-videos-by-describing-them-claude-code-remotion/

See also: [[Tool comparison]], [[Production pipeline]]
