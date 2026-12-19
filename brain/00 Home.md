# 🧠 TNDR Brain

The memory of our explainer-video studio. Claude reads this at the start of every session and writes back what it learns. You add reference videos and feedback. Over time this is how the videos get better.

## 🎯 Current direction (2026-12-14)
**Channel: Case File FC (@casefilefc: free on TikTok on 2026-12-15, Instagram unchecked). Profile picture: `showcase/brand/avatar.png`. YouTube banner (2026-12-17): `showcase/brand/youtube-banner.png` (2560×1440, top-down pitch background, props only, no characters (user 2026-12-17); name + tagline inside the 1546×423 all-device safe area; source `studio/brand/banner.html`).**

**Football facts, stories & quizzes in flat 2D vector style** (like the viral anime-lore explainers). See [[Niche - Football facts]] · ideas [[Football idea backlog]] · first script [[002 Haaland 36]]

## Start here
- [[How viral Claude animations are made]]: what the research found
- [[Tool comparison]]: why we picked HTML/SVG + headless Chrome, and when we'd use Remotion, Manim or Blender
- [[Production pipeline]]: the step-by-step way to make a video
- [[Script formula]]: how to write a script that holds attention
- [[Explainer style guide]]: our look (colours, type, motion, captions)
- [[Reference analysis 2026-12]]: what the user's reference accounts have in common, and the proposed niche
- [[How we make the videos]]: our repo + three.js, and why
- [[Costs]]: from $20/month
- [[_Video Bank]]: the library of viral videos we study
- [[Lessons learned]]: **the most important note**. Every mistake and fix goes here

## Working folders
- `References/`: one note per reference video you send me (use the [[Reference video]] template)
- `Videos/`: one log per video we make (use the [[Video log]] template)
- `Ideas/`: [[Idea backlog]]
- `Attachments/`: screenshots and frames

## Videos made
| # | Title | Status | Log |
|---|-------|--------|-----|
| 000 | 3D character test (clay + low-poly) | Style test | [[000 Character test]] |
| 002 | Haaland 36 (football) | **v5**: clean captions, softer beat, clear hook, player likeness (v4: case files, logos, score; 45 shots): `showcase/002-haaland-36.mp4` · v1 kept as `-v1` | [[002 Haaland 36]] |
| 003 | Not the first Invincibles (football, hidden angle) | **v1**: 41 shots, 4K vertical, maths teaching beat: `showcase/003-invincibles-4k.mp4` | [[003 Not the first Invincibles]] |
| 004 | The own goal that won (Barbados 4–2 Grenada, hidden football) | **v1**: first FLOW-style video (whips, match cuts, name chips, keyword captions, steel pan), 43 shots, 4K: `showcase/004-barbados-grenada-4k.mp4` | [[004 The own goal that won]] |
| 005 | The referee who sold matches (Hoyzer, money scandal) | **v2** (money-first hook): FLOW style, 46 shots, money loop diagram, heist score, 4K: `showcase/005-hoyzer-4k.mp4` | [[005 The referee who sold matches]] |
| 006 | Paid millions to sit on the bench (Bogarde, money) | **v2** (bench + crest hook, full sentences): first video on realistic sets (`sets2d.js`), ~40 shots, heist score, 4K: `showcase/006-bogarde-4k.mp4` | [[006 Paid millions to sit on the bench]] |
| 007 | He bet against his own team (Tony Kay, player match-fixing) | **v2**: first ORBIT-style video (continuous camera, zoom-through blooms, rack focus, orbiting £ coins); v2 = voice back to 1× + real prison cell; v3 = real crests on the shirts, 4K: `showcase/007-tony-kay-4k.mp4` | [[007 He bet against his own team]] |
| 008 | They fixed the score, then bet on it (Man United v Liverpool 1915) | **v1**: ORBIT style at 1× voice, crests on shirts, league-table twist (Chelsea), 4K: `showcase/008-1915-fix-4k.mp4` | [[008 They fixed the score then bet on it]] |
| 001 | Why is the sky blue? | Draft v1, flat 2D (no voice yet) | [[001 Why is the sky blue]] |

## How the loop works
1. **You** drop references into `References/` (link + what you like about it).
2. **Claude** studies them and updates [[Explainer style guide]] and [[Script formula]].
3. We make a video. Claude logs it in `Videos/`.
4. **You** give feedback. It goes into the video log *and* gets distilled into [[Lessons learned]].
5. Next video starts by re-reading Lessons learned. Repeat.
