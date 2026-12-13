---
tags: [style]
---
# Explainer style guide (v1)

Code lives in `studio/engine/style.css` and `studio/engine/motion.js`. If this note and the code disagree, update both.

## Look
- **Flat, friendly, thick outlines.** Every shape has an 8 px ink outline (`#1B1B2F`), rounded joins.
- Characters/objects get **simple faces** (two dots + a curve). It makes abstract things relatable (a smiling molecule).
- Background: warm paper `#FFF6E9`; full-bleed colour scenes for emotional beats (sky, sunset).

## Palette
| Role | Hex |
|------|-----|
| Ink | `#1B1B2F` |
| Paper | `#FFF6E9` |
| Blue (hero) | `#2F7BFF` |
| Red | `#FF4F4F` |
| Yellow (highlight) | `#FFC93C` |
| Green | `#4CC774` |
| Purple | `#7B61FF` |

## Type
- **Inter Black (900)**, tight tracking. Title 110 to 190 px, section heading 78 px, labels 52 px.
- Section heading at top (y ≈ 330) changes each beat, popping in, so muted viewers can follow.

## Captions
- Uppercase, white with a thick ink stroke, **current word in yellow + slight scale pop**.
- 3 words per chunk, never crossing a sentence boundary.
- Sit at y ≈ 1430 to 1600: inside the safe zone (bottom ~300 px and right edge get covered by TikTok/Shorts UI).

## Motion
- Entrances: `pop()` (back-ease overshoot, 0.45 s). Lines: `drawOn()`.
- Something is **always moving**: idle bob, rotating rays, drifting particles. Static frames feel dead on Shorts.
- Scene changes: 0.3 s crossfade, aligned to sentence starts from `timeline.json`.
- Thin progress bar at the very top.

## Format
- 1080×1920, 30 fps, H.264, AAC. 30 to 45 s.
