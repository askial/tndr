#!/usr/bin/env node
// Add TikTok videos to the brain's Video Bank from their links: no download needed.
//
//   node tools/bank-add.mjs https://vm.tiktok.com/XXXX/ https://www.tiktok.com/@x/video/123 ...
//   node tools/bank-add.mjs --file links.txt        (one link per line)
//
// For each link it opens the public video page (a normal page load, logged out), reads the
// caption, views, likes, saves, shares, length, sound and AI label, saves the cover image, and
// writes brain/Bank/<account>-<id>.md. Then it rebuilds the table in brain/Bank/_Video Bank.md,
// sorted by views. Existing notes keep their Breakdown and only get their numbers refreshed.
//
// The pacing/script study still needs the actual video file: tools/study.py <file.mp4>.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const BANK = path.join(root, 'brain', 'Bank');
fs.mkdirSync(BANK, { recursive: true });

let links = process.argv.slice(2).filter((a) => a.startsWith('http'));
const fi = process.argv.indexOf('--file');
if (fi !== -1) links.push(...fs.readFileSync(process.argv[fi + 1], 'utf8').split(/\s+/).filter((l) => l.startsWith('http')));
links = [...new Set(links)];
if (!links.length) { console.error('usage: node tools/bank-add.mjs <tiktok links...> | --file links.txt'); process.exit(1); }

const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : String(n));
const day = (s) => new Date(s * 1000).toISOString().slice(0, 10);

let browser;
try { browser = await chromium.launch(); }
catch (e) {
  const fb = process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium';
  if (!fs.existsSync(fb)) throw e;
  browser = await chromium.launch({ executablePath: fb, args: ['--headless', '--no-sandbox'] });
}
const page = await browser.newPage();

for (const link of links) {
  try {
    await page.goto(link, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(2500);
    const data = await page.evaluate(() => {
      const el = document.getElementById('__UNIVERSAL_DATA_FOR_REHYDRATION__');
      return el ? JSON.parse(el.textContent) : null;
    });
    const it = data?.__DEFAULT_SCOPE__?.['webapp.video-detail']?.itemInfo?.itemStruct;
    if (!it) { console.log(`✗ ${link}: no video data (private, deleted, or a photo post?)`); continue; }
    const a = it.author || {}, s = it.stats || {}, v = it.video || {}, mu = it.music || {};
    const views = Number(s.playCount || 0), likes = Number(s.diggCount || 0), saves = Number(s.collectCount || 0);
    const shares = Number(s.shareCount || 0), comments = Number(s.commentCount || 0);
    const ageDays = Math.max(1, (Date.now() / 1000 - it.createTime) / 86400);
    const slug = `${a.uniqueId}-${it.id}`.toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
    const dir = path.join(BANK, slug);
    fs.mkdirSync(dir, { recursive: true });
    const cover = v.originCover || v.cover;
    if (cover) {
      try { const r = await fetch(cover); if (r.ok) fs.writeFileSync(path.join(dir, 'cover.jpg'), Buffer.from(await r.arrayBuffer())); } catch {}
    }
    const meta = {
      account: '@' + a.uniqueId, url: `https://www.tiktok.com/@${a.uniqueId}/video/${it.id}`, views, likes, saves, shares, comments,
      duration: v.duration, posted: day(it.createTime), views_per_day: Math.round(views / ageDays),
      like_rate: +(likes / Math.max(1, views) * 100).toFixed(2), save_rate: +(saves / Math.max(1, views) * 100).toFixed(2),
      followers_at_check: it.authorStats?.followerCount ?? null, sound: mu.original ? 'original' : `${mu.title} · ${mu.authorName}`,
      ai_label: !!it.aigcLabelType, checked: new Date().toISOString().slice(0, 10), caption: it.desc || '',
    };
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 1));
    const note = path.join(BANK, `${slug}.md`);
    const front = `---
tags: [bank]
account: "${meta.account}"
url: "${meta.url}"
views: ${views}
views_per_day: ${meta.views_per_day}
likes: ${likes}
saves: ${saves}
shares: ${shares}
comments: ${comments}
like_rate: ${meta.like_rate}
save_rate: ${meta.save_rate}
duration: ${meta.duration}
posted: ${meta.posted}
ai_label: ${meta.ai_label}
checked: ${meta.checked}
---`;
    if (fs.existsSync(note)) {
      const body = fs.readFileSync(note, 'utf8').replace(/^---[\s\S]*?\n---/, front);
      fs.writeFileSync(note, body);
    } else {
      fs.writeFileSync(note, `${front}
# ${(meta.caption.replace(/#\S+/g, '').trim() || it.id).slice(0, 90)}

![[${slug}/cover.jpg|300]]

**Account:** ${meta.account} (${fmt(meta.followers_at_check || 0)} followers) · [link](${meta.url})
**Caption:** ${meta.caption}
**Sound:** ${meta.sound}${meta.ai_label ? ' · ⚠️ TikTok AI-generated label' : ''}

## Numbers (auto, ${meta.checked})
- **${fmt(views)} views** · ${fmt(meta.views_per_day)}/day since ${meta.posted}
- ${fmt(likes)} likes (${meta.like_rate}%) · **${fmt(saves)} saves (${meta.save_rate}%)** · ${fmt(shares)} shares · ${fmt(comments)} comments
- Length: ${meta.duration}s

## Study (needs the video file: \`python3 studio/tools/study.py <file.mp4>\`)
- *pending*

## Breakdown (Claude fills in)
- Hook type:
- Story structure:
- Art style:
- What we'd remake for our football channel:
`);
    }
    console.log(`✓ ${meta.account} ${fmt(views)} views (${fmt(meta.views_per_day)}/day), ${meta.duration}s, saves ${meta.save_rate}%: ${meta.caption.slice(0, 60)}`);
  } catch (e) {
    console.log(`✗ ${link}: ${e.message.split('\n')[0]}`);
  }
}
await browser.close();

// rebuild the index table, sorted by views
const rows = fs.readdirSync(BANK).filter((d) => fs.existsSync(path.join(BANK, d, 'meta.json'))).map((d) => ({ d, ...JSON.parse(fs.readFileSync(path.join(BANK, d, 'meta.json'))) }))
  .sort((x, y) => y.views - x.views);
const table = ['| Video | Account | Views | /day | Saves % | Length | Studied |', '|---|---|---|---|---|---|---|',
  ...rows.map((r) => {
    const studied = fs.existsSync(path.join(BANK, r.d, 'stats.json')) ? '✅' : 'metadata';
    const title = (r.caption.replace(/#\S+/g, '').trim() || r.d).slice(0, 50).replace(/\|/g, '/');
    return `| [[${r.d}\\|${title}]] | ${r.account} | ${fmt(r.views)} | ${fmt(r.views_per_day)} | ${r.save_rate} | ${r.duration}s | ${studied} |`;
  })].join('\n');
const idx = path.join(BANK, '_Video Bank.md');
const txt = fs.readFileSync(idx, 'utf8');
const marker = '## Studied so far';
fs.writeFileSync(idx, txt.slice(0, txt.indexOf(marker)) + `${marker}\n${table}\n`);
console.log(`index: ${rows.length} videos in brain/Bank/_Video Bank.md`);
