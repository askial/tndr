---
tags: [lessons]
---
# Lessons learned

> Claude: read this before every video. Add a dated bullet whenever something breaks, the user gives feedback, or a trick works. Keep it short; promote repeated lessons into the [[Explainer style guide]] or [[Script formula]].

## Engine / technical
- 2026-12-16: Wikimedia returned 429 for the Paderborn crest five times over ~4 minutes, while HSV came first try. Keep a stylised crest fallback in the scene (`crest()` in 005) so a missing logo never blocks a render.
- 2026-12-15: GitHub refuses files over 100 MB. The 004 4K render at CRF 18 was 148 MB, so showcase copies are re-encoded at `-b:v 10500k -preset slow` (~80 MB for 62 s, no visible loss). FLOW 4K renders run at ~1.3 fps (~23 min) because of the whip blur filters and grain.
- 2026-12-15: espeak (inside Kokoro) says "Grenada" like the Spanish city. Check any place name with `Tokenizer().phonemize()`, and add respellings to `PRONOUNCE` in `voice_kokoro.py` (captions are unaffected).
- 2026-12-15: Whisper heard "in either net" as "ethernet". Avoid phrases that blur into one word, and always transcribe the voice.
- 2026-12-15: FLOW engine: every shot must be a full card (its own background), or whips slide content over a fixed background and look cheap. Keep `filter`/`clip-path` resets per frame inside `flow.js`.
- 2026-12-15: Emoji don't render in headless Chromium (no emoji font). Keep them out of on-screen text.
- 2026-12-15: `study.py` found "1 shot" in a 63 s video that changes picture every ~1.8 s, because whips and dissolves don't trip scene detection. It now also writes `seconds.jpg` (1 frame/s). Always look at that sheet.
- 2026-12-13: **CSS transforms replace SVG `transform` attributes.** Put position on a parent `<g transform="translate()">` and animate (pop/scale) the inner group. `svg * { transform-box: fill-box; transform-origin: center }` makes scaling pivot on the element itself.
- 2026-12-13: **SVG arrowheads (markers) ignore stroke dashes**, so they appear at the tip before the line is drawn. `drawOn()` now hides `marker-end` until 92% drawn.
- 2026-12-13: Inline-block caption spans swallow spaces. Use margin between words.
- 2026-12-13: Caption chunks must not straddle sentences ("DIRECTION. AT" looks broken).
- 2026-12-13: edge-tts can't run in Claude's cloud sandbox (it uses websockets, which the proxy blocks). Generate voice on the user's computer; in the cloud use `tools/timeline.py` estimated timings.
- 2026-12-13: Render speed in the cloud sandbox: ~19 fps at 1080×1920, so a 37 s video takes ~1 min.

- 2026-12-13: **TikTok blocks automated browsers** from profile video grids. Don't try to get around it. Ask the user for individual video links or screen recordings. Profile bio/stats/avatar do load.
- 2026-12-13: `npm install` in studio pulls a Playwright newer than the sandbox's browser. `render.mjs` now falls back to `/opt/pw-browsers/chromium` (override with `CHROMIUM_PATH`).
- 2026-12-13: three.js in headless Chrome needs SwiftShader flags (in `render.mjs`). 3D renders ~6 fps in the cloud vs ~19 fps for SVG, so budget ~1 min per 10 s.

- 2026-12-13: faster-whisper's own decoder crashed on this PyAV version. `study.py` decodes audio with FFmpeg to a numpy array instead.
- 2026-12-13: Scene-cut detection (threshold 0.3) misses soft crossfades. It's fine for TikToks (mostly hard cuts); lower `--threshold` if a video looks under-counted.

- 2026-12-14: No browser signed in to the user's TikTok is available in the cloud session, and auto-scrolling a real account with a bot risks a ban. Collect links instead: `tools/bank-add.mjs` gets the numbers and covers from public pages.

- 2026-12-14: **Kokoro (kokoro-onnx) is our free voice and works in the cloud sandbox** (model from GitHub releases). The main `kokoro` pip package fails on Python 3.13; use `kokoro-onnx`. Tool: `tools/voice_kokoro.py`.
- 2026-12-14: Check voiceovers by transcribing them with faster-whisper ("fifty in one" came out as "50-1").

- 2026-12-14: `pop()/set()/drawOn()` now accept bare ids ('cole'), not just selectors. A bare id used to silently match nothing, so elements never hid.
- 2026-12-14: **REPEATED MISTAKE:** CSS-transform-on-positioned-group hit again (Europe rows). Rule: **any element you pop/slam/animate must be an inner `<g id>` inside a positioned parent `<g transform>`.** Promoted to the style guide.

- 2026-12-14: **Do not put `transform-origin`/`transform-box` on all SVG elements in CSS.** It also changes the pivot of SVG `transform` attributes (`rotate(a)` spun limbs about their bbox centre). `set()` now adds the centre pivot only to elements it moves with CSS.
- 2026-12-14: Anything a single shot touches (flash, filters, shared layers) must be reset at the top of every `renderFrame`, or frames rendered out of order (contact sheets, `--from`) inherit stale state.

- 2026-12-14: Normalising a sound-effects stem by its peak lets one big hit (the reveal boom) make every other effect quiet. Drive it through tanh (×3) first, and don't stack two booms on the same frame.
- 2026-12-14: Never use a famous chant riff (e.g. Seven Nation Army) for the crowd chant, even synthesized; it's a copyrighted melody. Write our own.

- 2026-12-14: Wikimedia rate-limits fast (HTTP 429 after ~4 requests). Fetch logos once, spaced ~20 s apart, and keep them in `assets/logos/`. A file URL path is `/wikipedia/<en|commons>/<md5[0]>/<md5[0:2]>/<File_name>`.
- 2026-12-14: SVG `<image>` inside `display:none` shots may not load before the frame is shot. Inline logos as data URIs and `decode()` them before `READY`.

## Visual / editorial
- 2026-12-16: Scandal videos: say only what courts or the governing body found. Leave out disputed twists (Zwayer's €300 is denied) and anyone never charged. Props must not invent figures (a betting slip showed a made-up stake, now "€€€").
- 2026-12-16: A rotated hero bust is a quick cartoon "dive". Rotate so the head leads the motion (+78° for left-to-right) and scale it ≤ 0.8, or it fills the card.
- 2026-12-15 (user feedback on 004): the Caribbean Cup trophy went off the top of the screen. `trophy()` is drawn upwards from its **base** (y 0 to −300), so place it by the base: at scale s the top is at y − 300·s. Check props' origins before scaling them up.
- 2026-12-15: hero2d busts: the eyes need ≥ 20 px of gap at the nose. Narrow/angry lash lines that meet look like glasses.
- 2026-12-15: Gold props on a gold background vanish. Give them a glow and more size, or change the card's theme.
- 2026-12-15: Studied @anxme_v1bes (381K/day, flat 2D). **It has no hard cuts at all.** It uses whip-pans, match cuts and dissolves with a constant slow push-in, about one beat every 1.8 s. Our flash + hard cut looks cheaper. See [[anxme-7718900279323790631]].
- 2026-12-15: The same video tells the story with **one hero prop**, a number code that keeps changing, and **one recurring diagram**, six heads orbiting a "?". Viewers learn each once and then read it instantly, so text stays minimal.
- 2026-12-15: Colour the background by **storyline**, not by shot: teal = fight, purple = villain, amber grid paper = memory/decoding, red = danger.
- 2026-12-14: Side-view rig: kick with the FRONT leg (the back leg hides behind the body); celebrate with arms in a V (uF 125 / uB −125, elbows nearly straight), or the arms cover the face.
- 2026-12-14: Held trophies add ~0.6 of the figure's height above the head. On the stage use figure scale ≤ 1.7 with titles above y 260.
- 2026-12-14: Dark backgrounds: silhouettes need a rim-light glow (drop-shadow) or they vanish. Keep big numbers off the character's head; the top 0 to 700 px is the stats zone when a bust is on screen.
- 2026-12-13: 3D framing: first try had the camera too close (head huge, cards overlapping), second try put captions over the face. Use camera `(0, 1.4, 13)` looking at `(0, 1.0, 0)` for a waist-up 9:16 shot.
- 2026-12-13: Keep labels clear of particle fields (exclude a box around text when scattering random objects).
- 2026-12-13: Low-poly: drop blush spheres (faceted blush looks like bruises); keep eyes smooth so they still read as eyes.
- 2026-12-13: Long text in end cards overflows at 110 px. ~96 px max for 16-character lines inside a 940 px card.

- 2026-12-19 (008): A first draft at 231 words ran 73.6 s at Kokoro 1.1; 199 words = 62.9 s. The ~205-word budget holds: write to it, then cut side-facts (quotes, scene-setting) before key beats.
- 2026-12-19 (008): When both clubs wear the same colour (United and Liverpool in red), the shirt crests are what tell the players apart: always badge every player.

## From user feedback
- 2026-12-16 (005 v1): **Hook = money in the first 3 seconds, no quiz question.** "Can you guess how? Comment it before I tell you" was unnecessary: get straight into the meat. Say or show the money/wealth (€67,000 + a plasma TV) by ~1 s. Comments come from the CTA at the end. **Promoted to the script formula.**
- 2026-12-16 (005 v1): **Make the hook character's role obvious at a glance:** the referee gets a whistle in his mouth and a red card in his hand (`mouthProp` in hero2d). A plain bust in a black shirt didn't say "referee".
- 2026-12-19 (007 v2): **Team logos on the shirts.** The user wants the real crests on the kits. `engine/crests.js`: `loadCrests([...])` + `shirtBadge(uri)` passed as hero `badge`, big (≈150 px at bust scale) on a white patch so it reads on stripes; none on prison/old-age/jacket outfits. Keep props (balls etc.) off the chest. Repeats the 2026-12-17 crest lesson, so it is promoted to the style guide.
- 2026-12-19 (007 v1): **Voice back to 1× (Kokoro `--speed 1.1`).** The 1.25× voice (1.375) was too fast; the user asked to slow it down. 1.1 runs ~2.9 words/s with gaps, so a 61–65 s script is **~205 words, about 18 sentences**. Trimming the 277-word script meant dropping whole side-facts (Swan's England caps, "Swan and Layne came back"), not just words.
- 2026-12-19 (007 v1): **Behind bars must look like prison.** The bars only covered the bottom-right of the frame (props drawn in full-frame 1080×1920 coordinates were offset by `P(id, 540, 960, …)`), and he was in a courtroom wearing his club kit. Fix: full-frame props go in at (0,0); jail = the new `prisonCell()` set (brick, barred window, bunk) + bars over the whole frame + a plain prison shirt, and no smile behind bars (swap to a frown as the bars land).
- 2026-12-18 (superseded 12-19): voice 1.25× faster, Kokoro `--speed 1.375`, ~4.5 words/s. The user later asked to slow it back down.
- 2026-12-18: **Kokoro clips soft starts at high speed** ("This…" heard as "His…", "Then…" as "And…"). Fixed the trim pre-roll in `voice_kokoro.py` (30 → 90 ms); still avoid opening a sentence on a weak "Th"/"Then" word at fast speeds. Whisper-check every voice.
- 2026-12-18: **New motion system ORBIT** (user asked to use the motion from the @anxme_v1bes Naruto video): continuous camera (`cam`), `through`/`pull`/`bloom` transitions, rack focus between depth layers, glowing orbs/spark trails (`engine/fx2d.js`). Use it with real settings.
- 2026-12-18: **Match fixing, but from a player** (user direction). Legal: for betting scandals say what the court found ("convicted of conspiring to defraud by betting on their own team to lose"), never "threw the match". A living person gets no unproven extras.
- 2026-12-17 (006 v1): **Say it in full sentences, not fragment lists.** "Four years. Millions of pounds. Just twelve games." felt choppy; now "He stayed for four years, earned millions of pounds, and played just twelve games." Short punchy sentences are fine; noun-phrase lists are not.
- 2026-12-17 (006 v1): **Show the real club crest, big, in the hook** (the user wants the Chelsea logo; recognition beats era-correctness for the club badge). Era-correct still applies to faces and kits.
- 2026-12-17 (006 v1): **Put him in the exact place the story says.** "Paid to sit on the bench" needs a subs bench (dugout), not the stands. For seated wide shots, clip the bust at the dugout's front wall (`dugoutFront(mark, wall)`) so he reads as sitting, not a floating giant.
- 2026-12-17 (before 006): **Prioritise realistic settings over coloured studio cards** ("office, stadium dugouts etc."). Repeats the 2026-12-15 lesson, so it is now in the style guide. Built `sets2d.js` (8 sets) and the FLOW `bg` option.
- 2026-12-16: **Storylines must be more exciting; money sells.** Next direction: football scandals with money at the centre (bribes, betting gangs, fakes). Still "hidden football": pick ones most fans don't know.
- 2026-12-16: **Hook opener: about 1.2 s, then straight to the action.** The 004 hook held the player bust for 2.7 s before the own goal; cut to the key visual on the first key noun ("Barbados"). The hook face looks **straight at the camera and smiles** (look 0, grin), not a side glance or smirk.
- 2026-12-15: **Less text on screen.** Captions already carry the words, and fast cuts leave no time to read. Use icons and symbols (ban sign, "?", warning sign, a single number) instead of titles and stamps with sentences. Max one short word or number per shot besides captions; case files are the exception.
- 2026-12-15: **Backgrounds must fit the story** (stadium, pitch, dressing room, tunnel…). The purple stage and comic ray-bursts read as random. `roomBg()` added to the engine.
- 2026-12-15: **Team line-ups = a lineup sheet** (headshots in formation with name tags), like real matchday graphics, not side-on figures.
- 2026-12-15: Big counters/years in plain weight (Inter 800, no thick outline) when the digits change fast; the outlined display style makes rolling digits overlap.
- 2026-12-15: **Our topics were too obvious** (even Haaland 36). New bar: every video teaches something most fans don't know (history, maths, psychology, rule design). Keep a known hook, but make the payoff hidden. 003 does this: "Arsenal weren't the first Invincibles" plus the maths of why unbeaten is rare.
- 2026-12-15: **Deliver in 4K vertical (2160×3840).** Our frames are vector, so re-render with `--scale 2` (true device-pixel rendering) and never upscale a 1080p file. Fixed in the engine: `--scale` used to only resize 1080p frames in FFmpeg.
- 2026-12-14: **Captions: no punctuation, slightly smaller.** `captionText()` in `engine/motion.js` strips everything but letters, digits and apostrophes (hyphens become spaces). Font is 70 px now (was 84). Widen the word gap when the active word pops, or words merge ("COMPETITIONSNO").
- 2026-12-14: **The bass/kick beat was too repetitive and loud.** Kick and bass are now about half as loud in every section, with a high-pass at 55 Hz, and back-to-back slam booms are softened. The music must sit under the voice, not pump over it.
- 2026-12-14: **Nothing may cover the hook.** The kick-off whistle was louder than the first words. SFX that compete with speech go in a real voice gap (found from `timeline.json`), e.g. right after the hook question. Check the hook with whisper on the final mix every time.
- 2026-12-14: **Players must resemble the real people.** Generic hair read as "anyone". Give each player their signature: Salah's afro, full beard and thick brows; Cole's buzz cut; Shearer's and Lewandowski's side parts; Messi's 2011/12 shaggy fringe and stubble; Haaland's bun. Match the era of the stat. Check with a likeness sheet (`videos/_lab/busts.html`) before rendering.
- 2026-12-14: **User likes the "case file" photo look for introducing players** (it started as the dad's retro photo frame). Now a standard: `caseFile()` + `cfShot()`: manila folder, paper-clipped polaroid of the bust, typed details, club crest, rubber-stamped stat. Then cut to their match moment.
- 2026-12-14: **User wants the real Premier League logo and club crests** in videos, after hearing the risks (trademark/IP takedowns, Creator Rewards review). Their call. Logos live in `studio/assets/logos/` (from Wikipedia/Wikimedia). If a video gets an IP report, log it here.
- 2026-12-14: **Music must fit the topic** ("add relevant background music"). A soft explainer bed under football felt wrong. Use a stadium-anthem score that hits the story beats (drop on the reveal, stop on the twist) plus sound effects on every on-screen action. Tool: `tools/score.py`, cues from the scene via `sfx()`.
- 2026-12-14: **"Visual pacing is far too slow… twice as many visuals… in-game match shots or them collecting awards… background does not always need to be fixed."** v1 had 9 scene groups in 62 s (~7 s each). v2 has 41 shots (~1.5 s each) cut on spoken words, with 4 rotating backgrounds, match action and trophy lifts. **Promoted to the style guide as the pacing rule.**
- 2026-12-13: User wants **low-poly 3D** (faceted, flat-shaded), the style getting the most views now. The smooth clay test was "not exactly it". Low-poly mode added to `character3d.js` (`style: 'lowpoly'`).
- 2026-12-14: **Channel voice = Kokoro `am_fenrir` (deeper US male), speed ~1.1.** Fenrir reads ~7% faster than Michael, so re-check the length after switching voices. Short clipped phrases ("set it", "Ten were") get swallowed; use fuller wording.
- 2026-12-14: **Engagement is the goal; scripts set us apart.** Hook = quiz + "comment before I tell you". Then old record holders, reveal, stat barrage, re-hook, wider context (Europe), argument-bait CTA. 61 to 65 s, fast pacing. Formula in [[Script formula]].
- 2026-12-14: **Niche decided: football facts/stories/quizzes in flat 2D** (anime-lore explainer style). Basketball maybe later. Low-poly 3D parked.
- 2026-12-14: Facts channel: check every stat and keep comparisons fair (the user's "better than Messi" hook didn't hold up as worded, because Messi never played in the PL).
- 2026-12-13: User wants a **bank of viral videos** to study and remake (format, not copies). See [[_Video Bank]].
- 2026-12-15: The Wikipedia API (`api.php`) hit 429 again. Skip it: build the upload URL directly, `upload.wikimedia.org/wikipedia/en/{md5[0]}/{md5[:2]}/{File_name.svg}` (club crests live on `en`, not `commons`). All four crests came back first try.
- 2026-12-15: A first voiceover from a 23-line script came out at 75.8 s. Budget ~170 words for 62 s at speed 1.1, and cut whole lines rather than squeezing the pace.
- 2026-12-15: Don't set CSS `transform` on an SVG `<g>` that already has a transform attribute (the CSS replaces it and the element jumps to the origin). Shake with `kick()` instead.
