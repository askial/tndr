---
tags: [video, football, flow-style, scandal]
status: v2 rendered (4K)
format: 9:16 short
length: 64.5 s
folder: studio/videos/005-hoyzer
---
# 005 The referee who sold matches (Robert Hoyzer, 2004–05)

**Purpose:** the first **money scandal** (user direction 2026-12-16: "things people watch are usually money related… football scandals"). The user picked "Match fixing ref" (backlog M5).
**Angle:** a referee turned 2–0 into 4–2 and a betting gang got rich. Hidden for most English-speaking fans.
**Open loop:** "Can you guess how?" The answer (the gang at the Café King) comes at ~20%. The match plays out like a heist, then the money. Re-hook at ~71%: the four referees who reported him, prison, and the leader doing it again across Europe.
**Ending:** a twin callback ("Sixty-seven thousand euros and a TV. Would you have said no?").

## Script (v1, 2026-12-16): am_fenrir 1.1, 63.6 s
See `studio/videos/005-hoyzer/script.md`.

## Fact check (2026-12-16, subagent + court ruling)
| Claim in the video | Status | Source |
|---|---|---|
| 2004: Paderborn (3rd tier) beat Hamburger SV 4–2 in the DFB-Pokal first round (21 Aug 2004) after HSV led 2–0 | ✅ | [Wikipedia](https://en.wikipedia.org/wiki/2005_German_football_match-fixing_scandal), [Sport1](https://www.sport1.de/news/emerald-default-temp/2015/03/artikel_944509) |
| Hoyzer was 24 at that match (born 28 Aug 1979), a DFB referee (2. Bundesliga, cup, Regionalliga) | ✅ | [de.wikipedia Robert Hoyzer](https://de.wikipedia.org/wiki/Robert_Hoyzer) |
| Café King, Berlin: sports-betting café linked to the Šapina brothers (Ante, Milan, Filip), Croatian | ✅ | BGH ruling 5 StR 181/06 ([PDF](https://www.hrr-strafrecht.de/hrr/5/06/5-181-06.pdf)), [VOA](https://www.voanews.com/a/a-13-2005-11-17-voa49/301243.html) |
| Two penalties for Paderborn (the first after an obvious dive by the captain), a red card for Émile Mpenza (later pardoned by the DFB) | ✅ (order: pen, red, pen = medium) | [Tagesspiegel](https://www.tagesspiegel.de/sport/chronik-1266721.html), [Blick](https://www.blick.ch/sport/fussball/mittendrin-ein-schweizer-als-der-fall-hoyzer-vor-20-jahren-den-deutschen-fussball-erschuetterte-id20515046.html) |
| "Hoyzer's cut, over several matches: about €67,000 and a plasma TV" | ✅ medium-high (VOA: he admitted $78,000 + a big-screen TV; World Soccer €67,000) | VOA |
| The gang took bookmakers for "almost two million" | ✅ (court: just under €2 million damage to bookmakers) | BGH ruling |
| Four referees (Fröhlich, Gräfe, Blumenstein, Zwayer) reported him | ✅ | Wikipedia, Tagesspiegel |
| 2 years 5 months in prison (17 Nov 2005, upheld by the BGH Dec 2006); DFB lifetime ban (2011 pardon lets him play as an amateur only, never referee) | ✅ | BGH, de.wikipedia |
| Ante Šapina got out and fixed matches across Europe (Bochum case 2009; 5½ years in 2011, 5 years on retrial in 2014) | ✅ | de.wikipedia |
| Not used: minutes of goals/penalties (unverified), the Zwayer €300 twist (he denies it), names of players held without proof | ⛔ left out on purpose | — |

Legal rule followed: only what courts or the DFB found. Faces are stylised (no likeness reference). Kits: referee black; HSV white with blue; Paderborn blue/black.

## How it was made
- FLOW style, 46 shots. Hero prop: the **scoreboard** (0–2 → 4–2, with crests). Recurring diagram: the **money loop** (chess king = gang → whistle = ref → ball = match → back to the gang), drawn in two stages.
- New engine pieces: hero2d `spiky`/`slick` hair and `ref`/`suit` kits; props2d `banknote`, `cashStack`, `envelope`, `betSlip`, `plasmaTV`, `refCard`, `whistle`, `prisonBars`, `chessKing`, `magnifier`, `moneyLoop`; scoreboard takes crest markup (`lh`/`la`).
- Audio: `score.py --flavor heist` (new): Karplus-Strong plucked noir bass, finger snaps, muted-brass melody. New SFX `cash` (ka-ching) and `whistle`.
- Crests: HSV real logo (Wikimedia). The Paderborn crest kept returning HTTP 429, so a stylised blue/black "07" shield stands in.

## Checks
- Whisper: the script reads correctly. Whisper writes "Heuser"/"Patterborn", but espeak phonemes are right (hˈɔɪzɚ, pˈædɚbˌɔːɹn).
- Per-shot stills + contact sheet. Fixed: referee shirt pockets looked like empty boxes, the diver flew backwards and off screen, the HSV crest sat under the captions, the gold "CUP" caption vanished on gold, the TV in the CTA split sat under the captions, the bet slip showed an invented stake (now €€€).

## Feedback
- 2026-12-16 user: "video's good". Hook changes: make the referee obvious (whistle in his mouth, card in his hand); drop "Can you guess how? Comment…"; get money into the first 3 s. **v2:** new hook "This referee took sixty-seven thousand euros and a plasma TV to fix matches. In one game, he turned a two-nil lead into a four-two defeat. And the betting gang behind him made millions." Shots: ref with whistle + red card (0–1.0 s) → €67,000 counter with falling notes (1.0 s) → TV with a bow → smirk + cash envelope → 0–2 → red card → 4–2 → the gang → cash. Trimmed "football", "betting", "over several matches" to stay at 64.5 s.
- (waiting for the user)
