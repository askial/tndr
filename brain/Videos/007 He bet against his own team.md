---
tags: [video, football, orbit-style, scandal, money, match-fixing]
status: v1 rendered (4K)
format: 9:16 short
length: 62.3 s
folder: studio/videos/007-tony-kay
---
# 007 He bet against his own team (Tony Kay, 1962–65)

**Purpose:** user direction 2026-12-18: "more match fixing, but this time from a player", plus "incorporate the motion animation" of the @anxme_v1bes Naruto video ([[anxme-7720009872007286049]]) and **1.25× faster voice**.
**Story:** the 1964 British betting scandal. Sheffield Wednesday's Tony Kay, Peter Swan and David Layne bet £50 each on their own team to lose at Ipswich (1 Dec 1962, 2–0). Kay was named man of the match, joined Everton for a record fee weeks later, won the league and an England cap. The fixer, Jimmy Gauld, had taped them and sold the story to the Sunday People in April 1964. In 1965 ten men were convicted; the three were jailed for four months and banned for life by the FA.
**Hook:** "In 1962, this footballer bet fifty pounds that his own team would lose. That same day, he was named man of the match. And that one bet cost him a record transfer, his freedom, and his whole career." (£50 on screen at 1.9 s.)
**Re-hook:** "The man who set up the bet was the man who exposed it" (~66%).
**Ending:** "He risked everything for fifty pounds. Would you have taken that bet? Tell me below."

## Script (v1, 2026-12-18): am_fenrir **1.375**, 62.3 s, 277 words (4.5 w/s). v2 (2026-12-19): speed 1.1, 216 words, 65.3 s; see `studio/videos/007-tony-kay/script.md`
See `studio/videos/007-tony-kay/script.md`. Whisper: correct except it spells Gauld "Gall" and Layne "Lane" (right sounds).

## Fact check (2026-12-18, subagent)
| Claim in the video | Status | Source |
|---|---|---|
| Ipswich 2–0 Sheffield Wednesday, 1 Dec 1962 | ✅ (Crawford 2) | [Wikipedia: 1964 British betting scandal](https://en.wikipedia.org/wiki/1964_British_betting_scandal) |
| Swan, Kay and Layne bet £50 each on their own team to lose | ✅ (what the court found) | Wikipedia; [gambling.com on Gauld](https://www.gambling.com/uk/news/how-notorious-match-fixer-jimmy-gauld-duped-english-football-2211300) |
| Kay named man of the match that day | ✅ (paper not named on purpose) | [Wikipedia: Tony Kay](https://en.wikipedia.org/wiki/Tony_Kay), Everton Encyclopedia |
| Gauld, a former player, organised it | ✅ ("central figure", judge) | [Wikipedia: Jimmy Gauld](https://en.wikipedia.org/wiki/Jimmy_Gauld) |
| Everton paid a record fee of around £60,000 (Dec 1962) | ✅ medium: £60,000 "Britain's most expensive" (Wikipedia, FourFourTwo, EFC Statto) vs £55,000 "record for a wing-half" (Everton Encyclopedia) → "around" | [EFC Statto](https://www.efcstatto.com/?p=4319), [ToffeeWeb](https://www.toffeeweb.com/players/record-transfers.php) |
| League title 1962–63; scored on England debut (8–1 v Switzerland, 1963) | ✅ | Wikipedia |
| Swan already played for England | ✅ (19 caps, 1960–62) | [Wikipedia: Peter Swan](https://en.wikipedia.org/wiki/Peter_Swan_(footballer,_born_1936)) |
| Gauld secretly taped conversations; tapes used in court | ✅ | Wikipedia |
| Sold the story to a Sunday paper (Sunday People, 12 Apr 1964) for about £7,000 | ✅ (£7,000 / £7,420) | Wikipedia |
| 1965 (Nottingham Assizes, 26 Jan): 10 men convicted; Kay, Swan, Layne 4 months each; FA life bans | ✅ (Gauld 4 years) | Wikipedia |
| Swan and Layne came back (1972); Kay's top-flight career was over | ✅ (Kay's ban lifted 1973, never back at the top level) | Wikipedia |
| "I won only £150 from the bet, but my whole career was destroyed" | ✅ Kay, Observer 2004 | Wikipedia (Tony Kay) |
| Not used: odds 2–1 and "£100 each" (unsourced); "threw the match" (not what the court found; Swan: "we lost fair and square"); Kay's later diamond case (living person, weakly sourced); a death date (he is alive) | ⛔ | — |

## How it was made
- **First ORBIT-style video:** continuous camera on almost every shot, `through`/`pull`/`bloom` transitions, rack focus (Kay ↔ teammates, Gauld ↔ coupon, Gauld ↔ tape recorder), gold £ coins orbiting Kay, spark trails, light rings and rays. New engine: `engine/fx2d.js`, flow `cam` + 3 transitions, score SFX `whoosh`/`shimmer`.
- New: hero2d `kit.stripes` (Wednesday's blue/white stripes), sets2d `courtroom()` + `dockFront()`. Scene props: betting coupon, reel-to-reel recorder, Sunday paper, calendar, MOTM star.
- Era: no club badges on 1962 shirts (true to the time); Everton royal blue, England white. Kay drawn with his red hair.
- Audio: `score.py --flavor heist`.

## Checks
- Voice: whisper pass; soft-onset clipping found and fixed in the engine (trim pre-roll).
- Per-shot stills + contact sheet. Fixed: a "£5" note under the "£50" label, the red cross and the MOTM star clipping the frame edge, £150 off the right edge, the coupon half off-screen.

## Feedback
- v1 delivered 2026-12-18 (62.3 s, 2160×3840, −16.0 LUFS, 82 MB).
- 2026-12-19, user on v1: "Go back to just 1x speed, also check some of the visuals as the behind bars is not correct."
- **v2** (2026-12-19): voice back to `--speed 1.1`; script trimmed 277 → 216 words (65.3 s) by cutting Swan's England caps, "his tapes ended up in court", "Swan and Layne came back" and "He risked everything for fifty pounds" (shots `w-eng` and `f-back` removed). Jail fixed: bars were offset by half a frame (`P(…, 540, 960, prisonBars)` → `(0, 0)`), the jail shot moved from the courtroom to the new `prisonCell()` set with Kay in a plain prison shirt, and in the hook he switches from a smile to a frown as the bars drop on "freedom". Whisper check: word-perfect. Delivered: `showcase/007-tony-kay-4k.mp4`, 65.3 s, 2160×3840, −15.8 LUFS, 85 MB.
- 2026-12-19, user on v2: "I want the team logos on the shirts."
- **v3** (2026-12-19): real Sheffield Wednesday, Everton and England crests on every kit (new `engine/crests.js`, logos from Wikimedia), white chest patch; the England debut ball moved off the chest.
