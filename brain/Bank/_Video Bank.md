---
tags: [bank, index]
---
# 🎞️ Video Bank

Our library of viral videos to study. Every video gets the same breakdown (hook frames, every shot, cut speed, talking speed, transcript), so we can compare and find the patterns that actually drive views.

**Goal:** 30+ videos to start. 3 to 5 from each reference account (their *most viewed*), plus any viral low-poly 3D video you come across.

## How to add videos (pick whichever is easiest)
0. **Just paste the link:** Claude gets the caption, views, likes, saves, length, sound and cover automatically. That's enough to rank videos, but not to study the pacing or script.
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
| Video | Account | Views | Cuts/10s | Words/s | Studied |
|---|---|---|---|---|---|
| [[prismewhite-eren-titan-transformation\|How Eren's Titan Transformation Works]] | @prismewhite | 1.3M | ? | ? | partial |
| [[anxme-jiraiya-secret\|What secret did Jiraiya discover?]] | @anxme_v1bes | 571.7K (1 day) | ? | ? | partial |
