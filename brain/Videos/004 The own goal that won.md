---
tags: [video, football, flow-style]
status: v1 rendered (4K)
format: 9:16 short
length: 61.5 s
folder: studio/videos/004-barbados-grenada
---
# 004 The own goal that won the game (Barbados 4–2 Grenada, 1994)

**Purpose:** a "hidden football" topic (backlog H1), and the **first video in the FLOW style** copied from @anxme_v1bes's motion at the user's request: "replicate their style of video, but for our niche". See [[anxme-7718900279323790631]].
**Angle:** a team scored in its own net on purpose and it won them the game. It teaches how rules create incentives (the golden goal counted double).
**Open loop:** "Can you guess why?" The answer (the maths) comes at ~45%. The re-hook at 64% is that Grenada could then score at *either* end.

## Script (v1, 2026-12-15): 186 words, am_fenrir 1.1, 61.5 s
1. In nineteen ninety-four, Barbados scored in their own net on purpose. / And it won them the game. / Can you guess why? Comment it before I tell you.
2. Barbados played Grenada for a place in the Caribbean Cup. / Barbados had to win by two goals. Anything less, and Grenada went through. / But the organisers had added a strange rule. / No draws. Extra time, and a golden goal that counted double.
3. Barbados went two-nil up. Job done. / Then, with seven minutes left, Grenada scored. Two-one. / Barbados couldn't find another goal. So they did the maths. / A draw means extra time. And a golden goal is worth two.
4. Eighty-seventh minute. Terry Sealey and his keeper pass it between them. / Then Sealey smashes it into his own net. Two-two.
5. But here's the crazy part. Now Grenada needed one goal. At either end. / So Barbados had to defend both goals at once. For three whole minutes.
6. In extra time, Trevor Thorne scored the golden goal. Four-two. / Grenada's coach said he felt cheated. Whoever made these rules belonged in a madhouse. / FIFA cleared Barbados. The rule was scrapped. / Genius or cheating? Tell me below.

## Fact check (2026-12-15)
| Claim | Status | Source |
|---|---|---|
| 27 Jan 1994, Caribbean Cup qualifying (group 1), Barbados National Stadium | ✅ | [Wikipedia](https://en.wikipedia.org/wiki/Barbados_4%E2%80%932_Grenada), [RSSSF](https://www.rsssf.org/tabless/shell-car94.html) |
| Barbados needed to win by 2 to qualify over Grenada | ✅ | Wikipedia |
| Golden goal in extra time won the game AND counted as two goals | ✅ | Wikipedia; RSSSF ("sudden-death goals count double") |
| 2–0, then Grenada scored in the 83rd minute ("seven minutes left") | ✅ | [Planet Football](https://www.planetfootball.com/nostalgia/when-barbados-grenada-both-tried-to-score-deliberate-own-goals) |
| 87': Terry Sealey (also spelled Sealy) passed with keeper Horace Stoute, then scored in his own net | ✅ | Wikipedia, Planet Football |
| Grenada then needed a goal at either end; Barbados defended both nets **for three minutes** | ✅ Wikipedia says 3; some secondary sites say 5, so we use 3 | Wikipedia |
| Trevor Thorne scored the golden goal in extra time; recorded as 4–2 | ✅ (about 4 min into ET per swissinfo; RSSSF lists 3–2 with the double in goals-for) | Wikipedia, [swissinfo](https://www.swissinfo.ch/eng/the-weirdest-match-ever-/6553644) |
| Coach James Clarkson: "I feel cheated… must be a candidate for a madhouse" (paraphrased in the voice) | ✅ | Planet Football |
| FIFA cleared Barbados; the rule was scrapped after the tournament | ✅ | Wikipedia, Planet Football |
| Kit colours | ❓ unknown, so they are **stylised from the flags** (Barbados blue/gold, Grenada green/yellow). Faces are generic, as no likeness reference was used. | — |

## How it was made (FLOW style, v1)
- **New engine:**
  - `engine/flow.js`: per-shot themed cards, whip/zoom/dissolve/wipe transitions, push-in on every shot, bokeh, film grain, name chips.
  - `engine/hero2d.js`: big expressive busts.
  - `engine/props2d.js`: scoreboard, tactics board, net close-up, stopwatch, rulebook, flags.
  - `makeCaptions2` in `engine/motion.js`: 1–2 words per caption, keyword colours.
- **Hero prop:** the scoreboard (2–0 → 83' → 2–1 → 87' → 2–2 → 4–2 ×2). **Recurring diagram:** the chalk tactics board (own-goal arrow → the pass → arrows to both ends → defending both boxes). **Second prop:** the rulebook (? → ×2 → madhouse → crossed out).
- **Storyline colours:** blue = Barbados, green = Grenada, paper = rules/maths, red = danger, gold = golden goal / win, purple = quiz/CTA, night = scoreboard.
- **Audio:** `score.py --flavor steelpan` (new): calypso steel-pan arpeggios + pan melody + shaker. Kokoro said "Grenada" like the Spanish city, so `PRONOUNCE` in `voice_kokoro.py` respells it.
- 43 shots in 61.5 s (one every ~1.4 s), with no plain hard cuts after the first frame.

## Checks
- Every-shot stills + contact sheet reviewed. Fixed: the narrow-eye lash lines met at the nose and looked like glasses (eyes moved apart), the golden ball was lost on gold (made bigger, with a glow), the coach in the CTA split sat too high.
- Whisper on the voice heard "in either net" as "ethernet", so the line was changed to "at either end".

## Feedback
- Render: 2160×3840, 61.5 s, −15.8 LUFS, hook transcribes word for word. 4K at ~1.3 fps (blur filters on whips + grain), so it takes ~23 min.
- 2026-12-15 user: "the Caribbean Cup shot has the trophy off the screen". Fixed: trophy placed by its base (y 1180, scale 2.6) with a glow behind it, then re-rendered.
- 2026-12-16 user: hook visual too slow, so cut to the own-goal ball sooner; the man in the hook should look at the camera and smile. Fixed: the bust now lasts 0–1.4 s (cut on "Barbados"), the board own goal runs 1.4–2.8 s, the net shot from "own". Sealey: eyes normal, brows neutral, grin, look 0.
- (waiting for the user)
