---
tags: [video, football, flow-style, scandal, money]
status: v1 rendered (4K)
format: 9:16 short
length: 61.4 s
folder: studio/videos/006-bogarde
---
# 006 Paid millions to sit on the bench (Winston Bogarde, Chelsea 2000–04)

**Purpose:** the second money video. The user remembered a documentary about "a Chelsea player who pocketed money and never played". That is Winston Bogarde (backlog M10).
**Hook (approved by the user):** "Chelsea paid this man a reported forty thousand pounds a week, to sit in the stands." The money is on screen by 1.6 s (payslip £40,000 counts up), and he sits in the stands with popcorn. No quiz.
**Open loop:** "And when they tried to get rid of him, he said no." It pays off at ~57% (he refused).
**Re-hook:** "But here's the crazy part. He never skipped training." (~72%).
**Ending:** callback plus a choice question ("Forty grand a week to sit and watch. Would you have walked away?").

## Script (v1, 2026-12-17): am_fenrir 1.1, 61.4 s
See `studio/videos/006-bogarde/script.md`. Pronunciation fixes in `voice_kokoro.py`: Bogarde → "Bogaarde", Ranieri → "Ranyairy".

## Fact check (2026-12-17, subagent)
| Claim in the video | Status | Source |
|---|---|---|
| A reported £40,000 a week | ✅ "reported" (other figures: €57k/week UEFA; £2.1m a year WSC) | [en.wikipedia](https://en.wikipedia.org/wiki/Winston_Bogarde), [UEFA 8 Jan 2004](https://www.uefa.com) |
| Four-year contract, free transfer from Barcelona, 2000 | ✅ signed late Aug 2000 | Sky Sports "Bogarde signs for Chelsea" (1 Sep 2000) |
| The manager who signed him (Vialli) sacked about two weeks later | ✅ (12 Sep 2000) | UEFA, en.wikipedia |
| Ranieri didn't want him | ✅ | Sky "Bogarde reveals Chelsea nightmare", Football365 |
| Eleven games in 2000–01, then a knee injury; 12 in total; one in his last three and a half years (League Cup v Gillingham, 6 Nov 2002) | ✅ (9 PL games, 2 starts; last PL game 26 Dec 2000) | en.wikipedia, friardale match report |
| Won the Champions League with Ajax | ✅ in the 1995 squad (didn't play the final; script says "won with Ajax", not "in the final") | en.wikipedia |
| Then Milan and Barcelona | ✅ | en.wikipedia |
| Chelsea tried to sell him or pay him off; no club would match his wage | ✅ | Voetbal International 20 Aug 2002, nl.wikipedia |
| Dropped to the reserves, then trained with the youth team | ✅ | Football365 Hall of Shame, WSC |
| No squad number in his last season | ✅ | WSC Jan 2004 |
| Never skipped training (except injury) | ✅ | Football365 |
| Quote: "This world is about money, so when you are offered those millions you take them" | ✅ | Football365; en.wikipedia (via ESPN 2005) |
| Not used: the Amsterdam commute (he denied it), a separate dressing room, being left out of the squad photo (unverified), the "nearly £10m" total (sources differ: £8.3m–£10m, so the script says "millions") | ⛔ left out on purpose | — |

Contract ended July 2004; retired Nov 2005. Documentary: *Winston Bogarde* (2006, KRO).

## How it was made
- FLOW style, ~40 shots. **First video on realistic sets** (user request 2026-12-17): new `engine/sets2d.js` with stands, dugout, office, training ground, dressing room, press room, London at night and pitch view, through the new FLOW `bg:` option. Foreground pieces (`standsFront`, `dugoutFront`, `deskFront`, `pressTable`) put busts *inside* the set.
- Era: the club crest is a stylised "CFC" roundel because the current Chelsea crest is from 2005 (not era-correct). The 2000 London skyline includes the Eye (opened 2000).
- Props: payslip (count-up), calendar 2000 → 2004, contract with a drawn signature, shirts on pegs with a "?" shirt for "no squad number", popcorn.
- Audio: `score.py --flavor heist`, cash SFX.

## Checks
- Whisper on the voice: reads correctly (whisper spells the name "Beguard", which is the right sound).
- Per-shot stills and contact sheet. Fixed: d-11 count wiped its own text (count now targets the text id); the press-room backdrop had placeholder dots (now a CFC crest wall, `pressRoom({mark})`).

## Feedback
- 2026-12-17: v1 delivered (61.4 s, −15.6 LUFS, 82 MB).
- 2026-12-17 user: "I don't like our hook and visuals." Wants the Chelsea logo shown, him clearly on the **subs bench** (not the stands), and full sentences instead of "Four years. Millions of pounds. Just twelve games."
- **v2:** script rewritten in full sentences (64.7 s, whisper word-perfect). New hook: "Chelsea paid this man a reported forty thousand pounds a week, to sit on the bench. He stayed for four years, earned millions of pounds, and played just twelve games." Shots: him in the Chelsea dugout with the real crest popping big (0–1.5 s) → payslip £40,000 → wide shot seated alone on the bench with popcorn → calendar 2000→2004 → cash piling up on the bench seat beside him → 12. The real crest replaces the CFC roundel everywhere (kit badge, payslip, contract, press-room wall, dugout wall). Stands shots → dugout. Note: in reality he spent most of those years in the reserves, not literally on the bench (the script says so at "dropped him to the reserves"); "sit on the bench" is the common phrase for it.
- (waiting for the user)
