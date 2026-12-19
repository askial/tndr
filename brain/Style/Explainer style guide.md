---
tags: [style]
---
# Explainer style guide

## Football flat 2D (current, 2026-12-14)
Code: `studio/engine/football2d.js` · example `studio/videos/002-haaland-36/`
- **Background:** night stadium: navy gradient, two floodlight beams (gently pulsing), crowd silhouette band, pitch strip, drifting light specks.
- **Characters:** busts with 9 px ink outlines, one cel-shadow tone, almond eyes, angled brows. Recognition comes from **hair + kit colours + number + club crest**. **User decision 2026-12-14: use the real Premier League logo and club crests** (files in `studio/assets/logos/`, `logo()` helper, `crest:` option on `bust()`/`figure()`). Still no sponsors or broadcast footage. Use era-correct crests when the moment is historical (e.g. City's 2000s eagle crest for Alf-Inge), or leave the crest off.
- **Numbers are the heroes:** Inter Black, gold `#FFC93C` with a thick ink stroke, **slam in** (2.4× → 1× in 0.22 s) + camera shake. Counters rattle up.
- **Layout (9:16):** stats/numbers in the top 0 to 700 px; character bust from ~780 to 1440; captions at 1440+.
- **Animation rule:** every animated element is an inner `<g id>` inside a positioned `<g transform>`. CSS transforms replace SVG transforms.
- Silhouettes for mystery/quiz moments get a blue rim-light glow.
- **PACING RULE (user feedback 2026-12-14): a new shot about every 1.5 s (max ~2.5 s), cut on a spoken keyword.** About 40 shots per 60 s video. Each shot shows one idea.
- **Backgrounds rotate; never one fixed backdrop:** `pitchBg` (match action), `stadiumBg` (stats/boards), `stageBg` (awards + confetti), `burstBg` (number slams; pick the colour per mood: gold = record, red = twist/loss, club colour for a player). Use sepia for flashbacks.
- **Show, don't just state:** each player gets a match moment (figure runs → kicks → net ripples → celebrates); titles and trophies get a stage lift with confetti; numbers get a prop (plaque, scoreboard, clock, padlock, contract).
- **Every cut:** 7 % punch-in (background half as much) + shake on slams and goals.
- **Player intros = CASE FILE** (user favourite, 2026-12-14): big name on top, manila folder with a paper-clipped polaroid (bust), typed CLUB / SEASON / GAMES, crest top-right, red rubber stamp with the key stat (e.g. "34 GOALS"). Mystery player = silhouette photo that flashes to the face. Sepia photo for family/past. Then cut to the player's match moment. ~0.8–1.8 s; raise `cps` so typing finishes inside short shots.
- **Sound:** every visible action makes a sound (`sfx()` in the scene); the music has a drop on the reveal and a stop on the twist. Pipeline step 6.
- **FLOW style = house style from 004 on** (user: "replicate their style… for our niche"). Build with `engine/flow.js` + `hero2d.js` + `props2d.js`; template: `videos/004-barbados-grenada/scene.html`. Use `shot(id, at, theme, tr, html, anim)`, choose `tr` from whipL/R/U/D (default), zoom (impacts and goals), dissolve (same prop, time moving on), wipe (versus or split). The old `football2d` busts/figures are still fine inside cards.
- **Learned from @anxme_v1bes (2026-12-15), applied in 004:**
  - **Transitions:** whip-pan (horizontal blur, ~0.1 s) or match cut (same shape in the same place, e.g. ball → trophy, eye → eye) instead of hard cuts. Every shot has a slow push-in.
  - **Name chip:** a small coloured role pill ("THE KEEPER") over the name in a dark rounded box, top centre. Use it for side characters; the case file is for the main one.
  - **Caption keyword colours:** yellow = player/club, cyan = number, red = loss/danger, gold = trophy/record.
  - **One recurring diagram per video** that comes back and changes. **One hero prop** that carries the story.
  - Busts fill the frame (head ≥ 60% of the width) in close-ups.
  - Background colour follows the storyline.
  - End on a twin-callback line.
- Scene pattern: `shot(id, W(sentence, 'word'), [bg, colour], markup, anim)`; see `videos/002-haaland-36/scene.html`.


> **2026-12-14: DIRECTION SET: flat 2D vector, football niche.** The user chose the anime-lore explainer look (see [[Niche - Football facts]]). The 3D section below is parked, not deleted.
>
> **Earlier, 2026-12-13 (proposed, pending user confirmation):** references show 3D character-hosted videos dominate. See [[Reference analysis 2026-12]]. **v2 = 3D clay presenter + 2D graphic cards.** v1 (flat 2D) below stays valid for the diagram cards and captions.

## v2: 3D presenter, **low-poly** (user confirmed low-poly 2026-12-13; character design not locked yet)
Code: `studio/engine/character3d.js`, example `studio/videos/000-character-test/`.
- **Character:** `style: 'lowpoly'`: few segments + flat shading so facets catch the light (Semigenius/Maya look, but our own design). The clay option is kept for reference: smooth clay toy (MeshStandardMaterial, roughness ~0.55), big round head, dot eyes with catch-lights, small rounded mouth, blush, simple hair cap. Always moving: breathing bob, sway, blinks every 2.5 to 4.5 s, mouth driven by word timings.
- **Background:** one flat bold colour per video (orange `#FF8A3D` in the test). No environments unless the topic needs one.
- **Lighting:** hemisphere fill + warm key with soft shadows + rim light. `renderer.outputColorSpace = SRGB`.
- **Framing (9:16):** top ~35% free for graphic cards and icons; face in the middle band (y ≈ 700 to 1150); captions on the chest (y ≈ 1430+). **Captions must never cover the face.**
- **Graphics:** 2D SVG cards with thick ink outline + rounded corners pop in above the head, synced to sentences.

# v1: flat 2D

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
- **No punctuation** (`captionText()` strips it) and 70 px font (user feedback 2026-12-14).
- **Likeness:** every real player gets their signature hair, beard and brows from their era (bust + figure styles in `football2d.js`). Generic heads are not acceptable.
- **On-screen text budget:** captions carry the words. Other text ≤ 1 short word or number per shot (case files excepted). Prefer symbols: ban sign, ?, !, arrows, crests.
- **Realistic settings first (promoted 2026-12-17, repeated user feedback):** every shot that can sit in a real place does: office, stands, dugout, training ground, dressing room, press room, the city at night, the pitch. Use `engine/sets2d.js` through the FLOW `bg:` option, plus the foreground pieces (`standsFront`, `dugoutFront`, `deskFront`, `pressTable`) so busts sit *in* the set. Coloured theme cards only for pure diagrams/numbers, and even then prefer `dim(set)`. No random purple stage or comic burst behind facts.
- **Prison / jail beats:** use `prisonCell()` (brick cell, barred window, bunk) with `prisonBars()` over the *whole* frame, drawn at (0,0) because it is a full-frame prop. Plain prison shirt, no club kit, no smile (user 2026-12-19: "behind bars is not correct").
- **Real crests on the shirts (promoted 2026-12-19, repeated user feedback):** every club or national kit carries its real badge on the chest: `engine/crests.js` (`loadCrests`, `shirtBadge`) with SVGs in `studio/assets/logos/` (fetch from upload.wikimedia.org by md5 path). Big, on a white patch. Recognition beats era-correctness for crests; also show the club crest big in the hook.
- **Team stories open on the team** (user feedback 2026-12-15): a lineup sheet (headshots in formation with name tags), then a squad moment (trophy lift on the pitch). Show the people before the numbers.
- **Hook audio:** no SFX on top of the hook's words; whistles and hits go in voice gaps.
- Sit at y ≈ 1430 to 1600: inside the safe zone (bottom ~300 px and right edge get covered by TikTok/Shorts UI).

## Motion
- Entrances: `pop()` (back-ease overshoot, 0.45 s). Lines: `drawOn()`.
- Something is **always moving**: idle bob, rotating rays, drifting particles. Static frames feel dead on Shorts.
- Scene changes: 0.3 s crossfade, aligned to sentence starts from `timeline.json`.
- Thin progress bar at the very top.

## Format
- 9:16 vertical, 30 fps, H.264 (High), AAC. Work at 1080×1920; **deliver in 4K, 2160×3840** (`--scale 2`) for TikTok and Reels (user request 2026-12-15).

## ORBIT motion (house motion from 007, user 2026-12-18)
Learned from the @anxme_v1bes "Naruto vs Pain" video (one continuous camera, 0 hard cuts in 62 s). Builds on FLOW; all in `engine/flow.js` + `engine/fx2d.js`.
- **Camera never cuts:** give most shots a `cam: { from: [x, y, zoom], to: [...], rot }` (tight on a face → pull back; drift; slow roll). Background moves half as much (parallax).
- **Transitions:** `through` (zoom into the outgoing shot's `exit` point, white bloom, land in the next shot), `pull` (next shot starts zoomed into its `via` point and pulls back), `bloom` (dissolve through light). Keep whips for punchy beats only.
- **Depth + rack focus:** put the man behind the scheme behind/in front of the player as layers (`L(id, …)`), and shift focus on the keyword (`rack(front, back, t, at)`).
- **Glow FX on money and key beats:** gold £ coins orbiting the subject (`orb`, `orbit`), spark trails round the body (`trail`), light rings on slams (`ring`), rotating light rays behind reveals (`burst`), twinkling sparkles. SFX: `whoosh` + `shimmer` come with through/pull/bloom.
- Still: real settings (`sets2d.js`), money in the first 3 s, ≤ 1 short word/number of on-screen text per shot.
