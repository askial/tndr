---
tags: [lessons]
---
# Lessons learned

> Claude: read this before every video. Add a dated bullet whenever something breaks, the user gives feedback, or a trick works. Keep it short; promote repeated lessons into the [[Explainer style guide]] or [[Script formula]].

## Engine / technical
- 2026-12-13: **CSS transforms replace SVG `transform` attributes.** Put position on a parent `<g transform="translate()">` and animate (pop/scale) the inner group. `svg * { transform-box: fill-box; transform-origin: center }` makes scaling pivot on the element itself.
- 2026-12-13: **SVG arrowheads (markers) ignore stroke dashes**, so they appear at the tip before the line is drawn. `drawOn()` now hides `marker-end` until 92% drawn.
- 2026-12-13: Inline-block caption spans swallow spaces. Use margin between words.
- 2026-12-13: Caption chunks must not straddle sentences ("DIRECTION. AT" looks broken).
- 2026-12-13: edge-tts can't run in Claude's cloud sandbox (it uses websockets, which the proxy blocks). Generate voice on the user's computer; in the cloud use `tools/timeline.py` estimated timings.
- 2026-12-13: Render speed in the cloud sandbox: ~19 fps at 1080×1920, so a 37 s video takes ~1 min.

## Visual / editorial
- 2026-12-13: Keep labels clear of particle fields (exclude a box around text when scattering random objects).
- 2026-12-13: Long text in end cards overflows at 110 px. ~96 px max for 16-character lines inside a 940 px card.

## From user feedback
- *(none yet)*
