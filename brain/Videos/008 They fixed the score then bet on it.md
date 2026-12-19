---
tags: [video, football, orbit-style, scandal, money, match-fixing]
status: v1 rendered (4K)
format: 9:16 short
length: 62.9 s
folder: studio/videos/008-1915-fix
---
# 008 They fixed the score, then bet on it (Man United 2–0 Liverpool, 1915)

**Purpose:** "Next video" (2026-12-19), continuing the user's direction "more match fixing, from a player" (backlog M8). Second ORBIT video, first made at the restored 1× voice and with crests on shirts from the start.
**Story:** Good Friday 1915, Old Trafford. Players from both clubs agreed a 2–0 United win and bet on it at 7/1. Bookmakers refused to pay and offered a £50 reward; on 27 Dec 1915 the FA banned seven players for life (3 United, 4 Liverpool). The 2 points kept United up by one point over Chelsea, who were only saved when the league expanded in 1919. Bans were lifted for war service, except Enoch West's (lifted 1945, aged 59); Sandy Turnbull was killed at Arras in 1917.
**Hook:** "In 1915, Manchester United and Liverpool players bet money on a match they had already fixed. The odds were seven to one, and the score was two-nil to United. And the club that paid the price wasn't even playing." (bet slip + cash at 3.4 s; both crests on shirts from frame 1.)
**Re-hook:** the Chelsea twist ("sent Chelsea down instead", ~70%).
**Ending:** "Should they have been banned for life? Tell me below."

## Script: am_fenrir 1.1, 62.9 s, 199 words
See `studio/videos/008-1915-fix/script.md`. First draft was 231 words = 73.6 s; cut the "Good Friday / war had begun" line, the referee quote, and tightened two lines. Whisper: word-perfect.

## Fact check (2026-12-19)
| Claim in the video | Status | Source |
|---|---|---|
| Man United 2–0 Liverpool, Good Friday 2 April 1915, Old Trafford; Anderson scored both, 2–0 by half-time | ✅ | [Wikipedia: 1915 match-fixing scandal](https://en.wikipedia.org/wiki/1915_British_football_match-fixing_scandal), [FourFourTwo](https://www.fourfourtwo.com/features/how-man-united-and-liverpool-fixed-match-helping-arsenal-and-chelsea-not-spurs) |
| Bets on a 2–0 United win at odds of 7/1 | ✅ both sources (one secondary says 8/1) | Wikipedia, FourFourTwo |
| United fighting relegation, Liverpool safe mid-table (finished 13th) | ✅ | Wikipedia; [1914–15 season](https://en.wikipedia.org/wiki/1914%E2%80%9315_Manchester_United_F.C._season) |
| Jackie Sheldon, ex-United, led the plot | ✅ ("found to be the plot's ringleader") | Wikipedia |
| Second half almost nothing happened | ✅ ("virtually nothing of note") | FourFourTwo |
| Fred Pagnam hit the crossbar; teammates rebuked him | ✅ | Wikipedia, FourFourTwo |
| Bookmakers refused to pay out and offered a £50 reward for information | ✅ (Sporting Chronicle / a northern bookmaker) | [Spartacus Educational](https://spartacus-educational.com/MANUwestE.htm), [Irish Times](https://www.irishtimes.com/sport/the-day-the-battle-of-the-reds-was-all-squared-1.957365) |
| In December (27 Dec 1915) the FA banned seven players for life | ✅ (some say eight; 7 named: Turnbull, Whalley, West, Sheldon, Miller, Pursell, Fairfoul) | Wikipedia, FourFourTwo |
| United stayed up by one point; Chelsea (19th) went down | ✅ ("nominally relegated") | Wikipedia |
| Chelsea survived because the league expanded after the war (1919) | ✅ | Wikipedia, FourFourTwo |
| Bans lifted for war service | ✅ (1919, "in recognition of their service to the country") | Wikipedia |
| Sandy Turnbull killed in battle in 1917 (Arras, 3 May 1917) | ✅ | [manutd.com](https://www.manutd.com/en/players-and-staff/detail/SandyTurnbull), [Western Front Association](https://www.westernfrontassociation.com/world-war-i-articles/2021/may/the-manchester-united-v-liverpool-match-fixing-scandal-of-1915/) |
| Enoch West not cleared until 1945, aged 59 | ✅ | [Wikipedia: Enoch West](https://en.wikipedia.org/wiki/Enoch_West) |
Left out on purpose: who missed the penalty (sources disagree), the Arsenal/Spurs vote theory, the "eight players" count.

## How it was made
- ORBIT motion (continuous camera, through/pull/bloom), real settings: red stands, dressing room, Old Trafford pitch, office, press room (FA), London at night (reward), a new local WWI trench set.
- Crests on shirts from the start (`engine/crests.js`): Man United, Liverpool; Chelsea crest big in the hook. Both clubs wore red in 1915: the badges tell them apart.
- New local props: league table (rows slide, relegation line moves when the league grows), reward poster, goal frame for the crossbar, poppy.
- Audio: `score.py --flavor heist`, 59 cues.

## Checks
- Per-shot stills + contact sheet. Fixed: the 7-banned shot was crowded (ban sign over faces) → sign and "7" moved above two rows; the magnifier covered the bookmaker's eye.

## Feedback
- v1 delivered 2026-12-19 (62.9 s, 2160×3840, −15.9 LUFS, 82 MB). Waiting for the user.
