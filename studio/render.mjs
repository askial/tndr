#!/usr/bin/env node
// Render a video folder to MP4, frame by frame.
//
//   node render.mjs videos/001-why-is-the-sky-blue            -> out/001-why-is-the-sky-blue.mp4
//   node render.mjs videos/001-why-is-the-sky-blue --stills 12 -> out/<name>-contact.jpg (review before full render)
//   node render.mjs videos/001-... --from 4 --to 9              -> render only a section
//   node render.mjs videos/001-... --scale 0.5                  -> half-res fast draft
//   node render.mjs videos/000-... --query style=lowpoly        -> scene variant via URL params
//   node render.mjs videos/002-... --remix [--music 0.3 --sfx 0.5] -> re-mix audio onto the last render
//   node render.mjs videos/002-... --cues                       -> write cues.json (sound events) for tools/score.py
//
// A video folder holds: scene.html (must set window.VIDEO, window.renderFrame, window.READY),
// timeline.json, and optionally voice.mp3 / music.wav which get mixed in.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
// CJS resolution so a globally installed playwright (NODE_PATH) also works; locally: npm install
const { chromium } = createRequire(import.meta.url)('playwright');

const args = process.argv.slice(2);
const dir = path.resolve(args[0] && !args[0].startsWith('--') ? args[0] : '');
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : Number(args[i + 1]);
};
if (!fs.existsSync(path.join(dir, 'scene.html'))) {
  console.error('usage: node render.mjs <video-folder> [--stills N] [--from s] [--to s] [--scale f]');
  process.exit(1);
}
// --query style=lowpoly  -> passed to the scene as ?style=lowpoly (variants of one scene), added to output name
const qi = args.indexOf('--query');
const query = qi === -1 ? '' : args[qi + 1];
const name = path.basename(dir) + (query ? '-' + query.replace(/[^a-z0-9]+/gi, '-') : '');
const root = path.dirname(new URL(import.meta.url).pathname);
const outDir = path.join(root, 'out');
fs.mkdirSync(outDir, { recursive: true });

// --- tiny static server: serves the studio root so scenes can import ../../engine/*.js
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/${path.relative(root, dir)}/scene.html${query ? '?' + query : ''}`;

// GPU-less WebGL (three.js) needs SwiftShader; harmless for plain SVG scenes.
const launchArgs = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
let browser;
try {
  browser = await chromium.launch({ args: launchArgs });
} catch (e) {
  // Playwright version and installed browser don't match (e.g. a sandbox with a preinstalled Chromium):
  // fall back to a known Chromium binary. Set CHROMIUM_PATH to override.
  const fallback = process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium';
  if (!fs.existsSync(fallback)) throw e;
  browser = await chromium.launch({ executablePath: fallback, args: [...launchArgs, '--headless', '--no-sandbox'] });
}
// --scale N draws frames at N device pixels per CSS pixel (true hi-res, e.g. 2 = 2160x3840 4K vertical)
const scale = opt('scale', 1);
const page = await browser.newPage({ deviceScaleFactor: scale });
page.on('pageerror', (e) => console.error('[scene error]', e.message));
page.on('console', (m) => m.type() === 'error' && console.error('[scene console]', m.text()));
await page.goto(url);
await page.waitForFunction(() => window.VIDEO && window.renderFrame && window.READY);
await page.evaluate(() => window.READY);
const V = await page.evaluate(() => window.VIDEO);
await page.setViewportSize({ width: V.width, height: V.height });
const fps = opt('fps', V.fps);
const t0 = opt('from', 0), t1 = opt('to', V.duration);
const shoot = async (t) => {
  await page.evaluate((t) => window.renderFrame(t), t);
  return page.screenshot({ type: 'jpeg', quality: 92, scale: scale === 1 ? 'css' : 'device', clip: { x: 0, y: 0, width: V.width, height: V.height } });
};

// run ffmpeg; returns a promise with .proc attached (so frames can be piped to stdin)
const ff = (argv) => {
  const proc = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...argv], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((resolve, reject) =>
    proc.on('close', (c) => (c === 0 ? resolve() : reject(new Error('ffmpeg exited ' + c)))));
  done.proc = proc;
  return done;
};

const stills = opt('stills', 0);
if (args.includes('--remix')) {
  // new music/sfx/levels on the last full render, without redrawing frames
  const out = path.join(outDir, `${name}.mp4`), tmp = path.join(outDir, `.${name}-remix.mp4`);
  fs.copyFileSync(out, tmp);
  await mixAudio(tmp, out);
  fs.rmSync(tmp);
} else if (args.includes('--cues')) {
  // sound cues for tools/score.py (scene must expose window.collectCues)
  const cues = await page.evaluate(() => window.collectCues ? window.collectCues() : null);
  if (!cues) throw new Error('scene has no window.collectCues');
  fs.writeFileSync(path.join(dir, 'cues.json'), JSON.stringify(cues, null, 1));
  console.log(`cues -> ${path.relative(process.cwd(), path.join(dir, 'cues.json'))} (${cues.length})`);
} else if (stills) {
  // contact sheet — review composition/timing before spending time on a full render
  const tmp = fs.mkdtempSync(path.join(outDir, '.stills-'));
  for (let i = 0; i < stills; i++) {
    const t = t0 + ((t1 - t0) * (i + 0.5)) / stills;
    fs.writeFileSync(path.join(tmp, `s${String(i).padStart(3, '0')}.jpg`), await shoot(t));
    console.log(`still ${i + 1}/${stills} @ ${t.toFixed(2)}s`);
  }
  const cols = Math.ceil(Math.sqrt(stills * (V.height / V.width) * 0.6)) || 4;
  const rows = Math.ceil(stills / cols);
  const sheet = path.join(outDir, `${name}-contact.jpg`);
  const thumbW = Math.round(V.width / (V.width > V.height ? 3 : 4));
  await ff(['-i', path.join(tmp, 's%03d.jpg'), '-vf', `scale=${thumbW}:-1,tile=${cols}x${rows}:padding=8:color=white`, '-frames:v', '1', sheet]);
  fs.rmSync(tmp, { recursive: true });
  console.log('contact sheet ->', path.relative(process.cwd(), sheet));
} else {
  const silent = path.join(outDir, `.${name}-video.mp4`);
  const outW = Math.round((V.width * scale) / 2) * 2, outH = Math.round((V.height * scale) / 2) * 2;
  const done = ff(['-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-vf', `scale=${outW}:${outH}`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', ...(scale > 1 ? ['-profile:v', 'high', '-level', '5.1'] : []), silent]);
  const enc = done.proc;
  const n = Math.round((t1 - t0) * fps);
  const started = Date.now();
  for (let i = 0; i < n; i++) {
    const buf = await shoot(t0 + i / fps);
    if (!enc.stdin.write(buf)) await new Promise((r) => enc.stdin.once('drain', r));
    if (i % fps === 0 || i === n - 1) {
      const rate = (i + 1) / ((Date.now() - started) / 1000);
      process.stdout.write(`\rframe ${i + 1}/${n}  ${rate.toFixed(1)} fps  eta ${Math.round((n - i) / rate)}s   `);
    }
  }
  enc.stdin.end();
  await done;
  console.log();

  const out = path.join(outDir, `${name}.mp4`);
  await mixAudio(silent, out);
  fs.rmSync(silent);
}

// mix audio: voice at full level, music.wav ducked underneath (sidechain), sfx.wav on top (not ducked).
// Levels: --music 0.3 --sfx 0.5 (linear gain). --remix re-mixes onto the last render without redrawing frames.
async function mixAudio(videoIn, out) {
  const voice = path.join(dir, 'voice.mp3'), music = path.join(dir, 'music.wav'), fxw = path.join(dir, 'sfx.wav');
  const ss = t0 ? ['-ss', String(t0)] : [];
  const inputs = ['-i', videoIn];
  const has = { v: fs.existsSync(voice), m: fs.existsSync(music), x: fs.existsSync(fxw) };
  const idx = {};
  let n = 1;
  for (const [k, f] of [['v', voice], ['m', music], ['x', fxw]]) if (has[k]) { inputs.push(...ss, '-i', f); idx[k] = n++; }
  const parts = [], mixIn = [];
  if (has.v) { parts.push(`[${idx.v}:a]asplit=2[v1][v2]`); mixIn.push('[v1]'); }
  if (has.m) {
    parts.push(`[${idx.m}:a]volume=${opt('music', 0.3)}[m]`);
    if (has.v) { parts.push('[m][v2]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[md]'); mixIn.push('[md]'); }
    else mixIn.push('[m]');
  }
  if (has.x) { parts.push(`[${idx.x}:a]volume=${opt('sfx', 0.5)}[x]`); mixIn.push('[x]'); }
  if (has.v && !has.m) parts.push('[v2]anullsink');
  let amap = [];
  if (mixIn.length) {
    parts.push(`${mixIn.join('')}amix=inputs=${mixIn.length}:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100[a]`);
    amap = ['-filter_complex', parts.join(';'), '-map', '0:v', '-map', '[a]'];
    await ff([...inputs, ...amap, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(t1 - t0), '-movflags', '+faststart', out]);
  } else fs.copyFileSync(videoIn, out);
  console.log(`video -> ${path.relative(process.cwd(), out)}  (${['voice', 'music', 'sfx'].filter((_, i) => has['vmx'[i]]).join(' + ') || 'silent'})`);
}

await browser.close();
server.close();
