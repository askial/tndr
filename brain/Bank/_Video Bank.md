---
tags: [bank, index]
---
# 🎞️ Video Bank

Our library of viral videos to study. Every video gets the same breakdown (hook frames, every shot, cut speed, talking speed, transcript), so we can compare and find the patterns that actually drive views.

**Goal:** 30+ videos to start. 3 to 5 from each reference account (their *most viewed*), plus any viral low-poly 3D video you come across.

## How to add videos (pick whichever is easiest)
0. **Just paste links** (any number, in chat or a `links.txt`). Claude runs `node studio/tools/bank-add.mjs <links>`, which gets the caption, views, likes, saves, length, sound and cover automatically. That's enough to rank videos, but not to study the pacing or script.
1. **Upload in chat:** screen-record or save the video on your phone, then send it to Claude. Add the link and view count.
2. **Google Drive:** drop videos into a Drive folder called `TNDR Video Bank`. Claude pulls them from there (Drive is connected).
3. **Do it yourself:** put files in `bank/inbox/` and run
   `python3 studio/tools/study.py bank/inbox/*.mp4 --account @name --url <link> --views 1.2M`

Tip: put the view count and link in the filename or message. Views are how we tell what *works* from what just *exists*.

## What Claude does with each one
`study.py` writes the numbers + images + transcript. Claude then fills in the **Breakdown**: premise, story beats, character design, camera, captions, voice, why it worked, and what we'd remake with our own character. Then patterns go into [[Reference analysis 2026-12]], [[Script formula]] and [[Explainer style guide]].

## Remaking ≠ copying
We remake the **format**: structure, pacing, hook type, camera moves. We use our **own characters, scripts and art**. Copying someone's character or video one-for-one risks copyright strikes and doesn't build *our* brand.

## Studied so far
| Video | Account | Views | /day | Saves % | Length | Studied |
|---|---|---|---|---|---|---|
| [[prismewhite-7710027350640987424\|How Erens Titan Transformation Actually Works]] | @prismewhite | 1.3M | 53.4K | 1.08 | 63s | metadata |
| [[anxme_v1bes-7718900279323790631\|What secret did Jiraiya discover before he died?]] | @anxme_v1bes | 585.2K | 585.2K | 1.47 | 63s | metadata |
| [[anxme_v1bes-7719271350547926311\|How did Sasuke trick Danzo into his own death?]] | @anxme_v1bes | 381.4K | 381.4K | 0.81 | 65s | metadata |
| [[anxme_v1bes-7720009872007286049\|How did Naruto turn Pain into a stone toad?]] | @anxme_v1bes | 106.9K | 68.7K | 1.03 | 61s | metadata |
