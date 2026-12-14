---
tags: [video, football]
status: v1 rendered, awaiting user feedback
format: 9:16 short, flat 2D
length: 62.3s
voice: kokoro am_fenrir @1.1 (free), user's pick
folder: studio/videos/002-haaland-36
---
# 002 Haaland 36: the record with seven fewer games

**Script:** `studio/videos/002-haaland-36/script.md` (with visual notes) · **Voice:** `voice.mp3` · **Timings:** `timeline.json`

## Final script (v3)
1. Did you know one player broke the Premier League scoring record in seven fewer games?
2. Can you guess who? Comment it before I tell you.
3. For almost thirty years, the record was thirty-four.
4. Andy Cole did it first, for Newcastle.
5. Then Alan Shearer matched it, and won the league with Blackburn.
6. But back then, seasons had forty-two games. Shearer played all of them.
7. Then seasons dropped to thirty-eight, and thirty-four looked impossible. Even Salah stopped at thirty-two.
8. Then in 2022, City signed a twenty-one-year-old from Dortmund.
9. Erling Haaland.
10. Thirty-six goals. In just thirty-five games.
11. That's a goal every seventy-seven minutes.
12. Ten of them were headers. Another record.
13. Fifty-two in all competitions. No Premier League player had ever passed forty-four.
14. And City won the treble.
15. But here's the crazy part. His dad played for Manchester City too.
16. So is thirty-six the best in Europe? Not even close.
17. In Germany, Lewandowski hit forty-one, breaking a forty-nine-year-old record.
18. And Messi? Fifty league goals in a single season. Seventy-three in all competitions.
19. So who's the next to break it? Drop your pick below.

## Fact check
| # | Claim | Status | Source |
|---|---|---|---|
| 1 | Record broken in 7 fewer games: Haaland 36 in 35 games vs Shearer 34 in 42 apps | ✅ | premierleague.com/news/3488764 · fourfourtwo.com Shearer 1994/95 (started all 42) |
| 3 | Record 34 for "almost 30 years" (Cole 1993/94, broken May 2023, about 29 years) | ✅ | olympics.com record article · Guinness (42-game record) |
| 4 | Cole 34 for Newcastle 1993/94 (in 40 apps) | ✅ | Wikipedia Andy Cole · theanalyst.com |
| 5 | Shearer 34, Blackburn won the league 1994/95 | ✅ | premierleague.com season review |
| 6 | 42-game seasons; Shearer played all 42 | ✅ | fourfourtwo.com · Guinness |
| 7 | Salah 32 in a 38-game season (2017/18), in 36 appearances | ✅ well-documented 38-game-season record before Haaland (no live source fetched this session; add a link when one is) | |
| 8 | Signed 2022 from Dortmund aged 21 (born 21 Jul 2000; joined June 2022) | ✅ | Wikipedia Erling Haaland |
| 10 | 36 goals in 35 games, 2022/23 | ✅ | premierleague.com · mancity.com |
| 11 | A goal every 77 minutes | ✅ | mancity.com 2022/23 milestones |
| 12 | 10 headers = most in a PL season | ✅ | mancity.com milestones |
| 13 | 52 all comps; previous PL-player best 44 (Salah 17/18, Van Nistelrooy 02/03) | ✅ | theanalyst.com 2022-23 records |
| 14 | City won the treble 2022/23 | ✅ well-known | |
| 15 | Father Alf-Inge Haaland played for Man City (2000 to 2003) | ✅ | goal.com fun facts · fourfourtwo.com |
| 17 | Lewandowski 41 Bundesliga 2020/21 broke Müller's 40 (1971/72): 49 years | ✅ | bundesliga.com · Guinness |
| 18 | Messi 50 La Liga + 73 all comps in 2011/12 | ✅ | Guinness · fcbarcelona.com · theanalyst.com |

## Engagement design
- Hook = quiz + "comment before I tell you" (comments from second 3)
- Reveal at ~24 s (37%), stat barrage, re-hook at ~43 s ("crazy part"), Europe zoom for saves, argument-bait CTA.

## Voice
**Kokoro `am_fenrir` (user's pick, 2026-12-14), speed 1.1, gap 0.1 s → 62.3 s.** Transcription check passed after rewording lines 4 and 12 ("set it" was heard as "said it", and "Ten were" lost the "Ten").

## User feedback
- 2026-12-14 (on v1): "The visual pacing is far too slow. Be more creative with twice as many visuals, maybe some in-game match shots or them collecting awards. The background does not always need to be fixed." → v2.
- 2026-12-14: hook should be a quiz ("Can you guess who?"), then previous record holders, then the European record + extra facts to pass 1 minute, fast pacing. Applied.

## Animation v1 (2026-12-14)
**Output:** `showcase/002-haaland-36-v1.mp4` (62.3 s, 1080×1920, voice + music, −16 LUFS)
- Built from the new reusable kit `engine/football2d.js`: night-stadium bg, player busts (kit type/colours, hair, skin), silhouettes with rim light, trophies, balls, big outlined numbers.
- 9 scene groups synced to sentence starts: hook silhouette + 42→35 counter + GUESS bubble · 34 slam · Cole/Shearer busts · 42-square grid → 4 fall → 38, Salah counter stalls · 2022 transfer card · silhouette → flash → Haaland reveal · stat barrage (36 counter, 77' ring, 10 balls, 52 bar smashing through the 44 line, treble) · dad twist · Europe leaderboard (36/41/50 bars + 73) · WHO'S NEXT CTA.
- Camera shake on every slam, floating light specks, breathing + blinking characters.

### Review rounds
1. Engine bug: bare ids weren't resolved, so hidden elements showed from the start. Fixed in `motion.js` (`resolve()`).
2. Layout: stopwatch hand over number; 52 over Haaland's head; chip over bar; 73 into the captions; silhouettes invisible on dark bg (added rim light).
3. Europe rows jumped to the top: CSS transform replacing the `translate` again (already a logged lesson, missed). Wrapped rows in a parent `<g>`.

### Known weak spots (for v2)
- Player busts are generic; Haaland reads through hair + kit + 9, but more likeness detail would help.
- Some shots are mostly text/numbers. The references have more character acting (expressions, poses).

## v5 (2026-12-14): clean captions, softer beat, clear hook, likeness
- User feedback: remove caption punctuation and make captions smaller; the bass beat is repetitive and too much; the whistle covers the hook; players don't look like themselves (Salah especially).
- Captions: punctuation stripped, 84 → 70 px, wider word gap.
- Score: kick and bass about halved, 55 Hz high-pass, repeated slam booms softened.
- Whistle moved into the gap after "…seven fewer games?" (4.73 to 4.83 s). The end whistle comes after the last word. Whisper on the final mix reads the hook word for word.
- Likeness: Salah gets an afro, full beard and thick brows; Cole a buzz cut; Shearer and Lewandowski side parts; Messi (2011/12) a shaggy fringe and stubble; Alf-Inge a blond side part. Haaland keeps the bun.
- Loudness −15.9 LUFS. 45 shots, same edit.

## v4 (2026-12-14): logos + case files
- User: "Can we use the Premier League logo?" I advised against it (trademark, IP takedowns). User: "Still add it. Also add the team logos." Added the real PL logo (on a white badge, since the purple wordmark vanishes on dark backgrounds) and crests: Newcastle, Blackburn, Liverpool, Man City, Dortmund, Bayern, Barcelona. They appear on shirts (bust + figure), name shots, the transfer card, contract, scoreboard, leaderboard and record plaque. Files are from Wikimedia, in `studio/assets/logos/`. Newcastle is the current (2026) crest file; the 1988 version wasn't fetchable (rate limit). No crest on the dad's file, because City's current crest isn't era-correct for 2000–03.
- User: "I like the case file photos for introducing the players." Every player now gets a case file before their match moment: Cole, Shearer, Salah, Haaland (silhouette → flash reveal, stamped SIGNED), Alf-Inge (sepia), Lewandowski, Messi. 45 shots total.
- Case-file facts: Cole 40 games 1993/94; Shearer 42/42 1994/95; **Salah 32 in 36 games, 2017/18** (well-documented; a source link still needs adding); Lewandowski 41 in 29 games 2020/21; Messi 50 in 37 games 2011/12; Haaland 21 when signed from Dortmund; Alf-Inge at City 2000–03.

## Sound v3 (2026-12-14): relevant music + SFX
User: "Slightly better. Let's add relevant background music." The old soft explainer bed didn't fit football.
- **Score (`tools/score.py`):** original stadium anthem, A minor (Am–F–C–G), 120 bpm, cued to the story: half-time groove under the quiz/back-story → snare roll + riser over the signing → **drop on "Haaland"** (four-on-the-floor, brass stabs, our own "oh-oh" crowd chant) → **tape-stop + scratch on "the crazy part"** → heartbeat + clock tension for the dad → build over Europe → **second drop on Messi's 73** → chant outro + final whistle.
- **SFX (141 cues from the scene's `sfx()` calls):** kick-off whistle, ball strikes/header, net swish + crowd roar on all 8 goals, crowd murmur on pitch shots, whoosh on every cut, boom on 29 slams, ticks on counters, glass smash (44 line, 40 plaque), chains, pen scribble, plane, scoreboard horn, comment pops, applause on trophy stages.
- Mix: voice / music ducked at 0.3 / sfx at 0.5 → −15.8 LUFS. Whisper (small) on the final mix: same words as the voice-only track (only the old "Andy Cole → Nicole" mishearing remains).

## Animation v2 (2026-12-14): 41 shots
**Output:** `showcase/002-haaland-36.mp4` (62.3 s; v3 audio added on top, rendered in 2 min 10 s at ~15 fps)
- **9 groups → 41 shots** (about 1.5 s each). Every cut lands on a spoken word via `W(sentence, 'word')` in the scene, never on hard-coded seconds.
- **Four backgrounds, swapped every shot:** match pitch (dusk, stands, rippling net), night stadium, awards stage (spotlights + confetti), comic ray-burst in a per-shot colour (red for "−7" and the twist, gold for record numbers, green for the 77' clock, sepia for the 49-year-old record).
- **Match shots:** the new full-body rig (`figure` + `POSES` + `posePlayer`) runs in, kicks, ball flies, net ripples, celebrates. Used for Cole, Shearer, Salah, Haaland (goal + header), Alf-Inge (sepia flashback), Lewandowski and Messi.
- **Award shots:** Shearer and Haaland lift trophies on the stage with confetti; treble with three cups.
- **Props:** cracking record plaque, phone of comment guesses, spinning clock with years rolling, padlock + chains on 34, contract being signed, plane on the Dortmund → City card, LED scoreboard, retro photo frame for the dad, globe, smashed 40 plaque.
- **Camera:** 7 % punch-in on every cut (background moves half as much, for depth) plus shake on every slam and goal.

### Review rounds (v2)
1. Engine: the global CSS `transform-origin: center` rule also re-pivoted SVG transform *attributes*, so the rig's limbs spun about their own centres. Removed the rule; `set()` adds the centre pivot only when it writes a CSS transform.
2. Poses: the kick used the back leg (hidden behind the body), so it now uses the front leg. Celebrate arms came out over the face, so they are now a V.
3. Contact sheet: trophy lifts ran into the titles (scaled the figure down); plane covered "MAN CITY"; the X hid Salah's 32; flag touched "LEWANDOWSKI".
4. The white flash layer was only reset during the reveal shot, so a frame rendered out of order could stay washed out. It is now reset every frame (frame purity).

### Known weak spots (for v3)
- Figures are side-view only; no facing camera or turning.
- Captions sit over grass on pitch shots; still readable thanks to the ink stroke.
