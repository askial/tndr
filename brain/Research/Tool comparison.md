---
tags: [research, tools]
---
# Tool comparison

| Tool | Good for | Cost to set up | Speed | Verdict |
|------|----------|----------------|-------|---------|
| **HTML/SVG + headless Chrome** (our `studio/`) | Flat explainers, captions, diagrams, kinetic type | Tiny: Node + Playwright + FFmpeg | ~19 fps render at 1080×1920 | ✅ **Default.** Claude writes it fluently, zero framework lock-in |
| **Remotion** (React) | Same as above plus big component libraries, Studio preview UI | npm project + Remotion licence for companies >3 people | Fast | Upgrade path if we want a live scrubbable preview UI |
| **three.js** | 3D "In this town" style shorts | Same as HTML (it *is* HTML) | Software rendering is slow-ish | ✅ Plug into our engine when we do 3D |
| **Manim** | Maths/physics proofs, equations morphing | Python + LaTeX + Cairo | Slow (one benchmark: 41 min vs Remotion's 4.6 min for 8 min of video) | Only for heavy maths content |
| **Blender (Python)** | Real 3D lighting, cinematic | Heavy install, GPU helps | Slow | Later, if we go cinematic |
| **AI video models** (Higgsfield, Seedance…) | Photoreal B-roll | Credits | n/a | Not the "made with Claude" look. Optional B-roll only |

## Why our own tiny engine instead of Remotion right now
- Same core idea as Remotion (every frame is a pure function of time) in about 150 lines we fully control.
- No licence questions, no build step, works in Claude's cloud sandbox *and* on your laptop.
- Any HTML trick works: SVG, Canvas, CSS, three.js, Lottie.
- If we outgrow it, the scenes port to Remotion almost 1:1.

See: [[Production pipeline]]
