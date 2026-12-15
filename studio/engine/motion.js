// tndr motion engine — tiny, deterministic, frame-addressable animation helpers.
//
// The contract with render.mjs:
//   window.VIDEO = { width, height, fps, duration }   // seconds
//   window.renderFrame(t)                              // draw the exact state at time t (seconds)
//   window.READY = Promise                             // resolves when fonts/timeline are loaded
//
// Everything must be a pure function of t. No setTimeout, no CSS transitions,
// no Math.random() without a seed. That is what makes frame-by-frame rendering exact.

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;

export const ease = {
  linear: (p) => p,
  inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  out: (p) => 1 - Math.pow(1 - p, 3),
  in: (p) => p * p * p,
  // overshoot "pop" — the bread-and-butter explainer entrance
  back: (p) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  },
  elastic: (p) =>
    p === 0 || p === 1 ? p : Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
};

// progress of an animation that starts at `start` and lasts `dur` seconds, eased.
export const prog = (t, start, dur, fn = ease.inOut) => fn(clamp((t - start) / dur));

// 1 inside [a, b] with fade in/out of `f` seconds at each edge — for scene visibility.
export const window01 = (t, a, b, f = 0.3) =>
  Math.min(clamp((t - a) / f), clamp((b - t) / f));

// seeded RNG so "random" sparkle is identical on every render
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// accept an element, a CSS selector ('#id', '.cls') or a bare id ('id')
export const resolve = (el) =>
  typeof el !== 'string' ? el : document.getElementById(el) || document.querySelector(el);

// set a bunch of style / attribute values on an element in one go
export function set(el, props) {
  el = resolve(el);
  if (!el) return;
  if ('transform' in props && !el.style.transformBox) {
    // CSS scale/rotate should pivot on the element's own centre
    el.style.transformBox = 'fill-box';
    el.style.transformOrigin = 'center';
  }
  for (const [k, v] of Object.entries(props)) {
    if (k in el.style) el.style[k] = v;
    else el.setAttribute(k, v);
  }
}

// standard entrance: pop in with scale + fade starting at `start`.
// Scales around the element's own centre (see engine/style.css transform-box rule).
// `extra` is any additional CSS transform to apply (e.g. 'rotate(5deg)').
// Put positioning on a parent <g transform="translate(...)"> — CSS transforms replace SVG transform attributes.
export function pop(el, t, start, dur = 0.45, extra = '') {
  el = resolve(el);
  if (!el) return;
  const p = clamp((t - start) / dur);
  const s = p === 0 ? 0 : ease.back(p);
  set(el, { opacity: clamp(p * 2), transform: `${extra} scale(${s})` });
}

// draw an SVG path progressively (requires pathLength="1" on the element)
export function drawOn(el, t, start, dur = 0.8) {
  el = resolve(el);
  const p = prog(t, start, dur);
  el.style.strokeDasharray = '1';
  el.style.strokeDashoffset = String(1 - p);
  // arrowheads (markers) ignore dashes, so they'd float at the tip before the line arrives
  if (el.dataset.marker === undefined) el.dataset.marker = el.getAttribute('marker-end') || '';
  if (el.dataset.marker) {
    if (p > 0.92) el.setAttribute('marker-end', el.dataset.marker);
    else el.removeAttribute('marker-end');
  }
}

// ---------- captions ----------
// timeline.json format (written by tools/voice.py or tools/timeline.py):
// { "duration": 24.1, "sentences": [{ "text": "...", "start": 0.0, "end": 3.1 }],
//   "words": [{ "word": "Why", "start": 0.12, "end": 0.33 }, ...] }
//
// Shows short chunks of words with the spoken word highlighted — the style that
// performs on Shorts/TikTok/Reels.
// captions show words without punctuation ("GAMES?" -> "GAMES", "THIRTY-FOUR." -> "THIRTY FOUR");
// apostrophes inside words stay (WHO'S, THAT'S). User feedback 2026-12-14.
export const captionText = (w) => w.replace(/[-–—]/g, ' ').replace(/[^\p{L}\p{N}' ]/gu, '').replace(/^'+|'+$/g, '').trim();

export function makeCaptions(container, timeline, { wordsPerChunk = 3 } = {}) {
  const words = timeline.words || [];
  const chunks = [];
  // never let a chunk straddle two sentences — a caption reading "DIRECTION. AT" looks broken
  const sentenceOf = (w) => (timeline.sentences || []).findIndex((s) => w.start >= s.start - 0.05 && w.start < s.end + 0.05);
  let cur = [];
  const flush = () => { if (cur.length) chunks.push({ start: cur[0].start, end: cur[cur.length - 1].end, words: cur }); cur = []; };
  for (const w of words) {
    if (cur.length && (cur.length >= wordsPerChunk || sentenceOf(w) !== sentenceOf(cur[0]))) flush();
    cur.push(w);
  }
  flush();
  let shown = null;
  return function renderCaptions(t) {
    const c = chunks.find((c, i) => t >= c.start && t < (chunks[i + 1]?.start ?? c.end + 0.4));
    if (c !== shown) {
      container.innerHTML = c
        ? c.words.map((w) => `<span class="w">${captionText(w.word)}</span>`).join(' ')
        : '';
      shown = c;
    }
    if (!c) return;
    const spans = container.querySelectorAll('.w');
    c.words.forEach((w, i) => {
      const active = t >= w.start && t < (c.words[i + 1]?.start ?? c.end + 0.4);
      const p = clamp((t - w.start) / 0.12);
      spans[i].classList.toggle('on', active);
      spans[i].style.transform = active ? `scale(${1 + 0.12 * ease.back(p)})` : 'scale(1)';
    });
    const p = clamp((t - c.start) / 0.15);
    container.style.transform = `translateY(${(1 - ease.out(p)) * 20}px)`;
    container.style.opacity = p;
  };
}

// Captions v2 (style from @anxme_v1bes, 2026-12-15): 1-2 words at a time, upcoming word dimmed,
// spoken word pops; keywords coloured by MEANING. colors: { word(lowercase, no punctuation): '#hex' }
export function makeCaptions2(container, timeline, { wordsPerChunk = 2, colors = {} } = {}) {
  const words = timeline.words || [];
  const sentenceOf = (w) => (timeline.sentences || []).findIndex((s) => w.start >= s.start - 0.05 && w.start < s.end + 0.05);
  const chunks = [];
  let cur = [];
  const flush = () => { if (cur.length) chunks.push({ start: cur[0].start, end: cur[cur.length - 1].end, words: cur }); cur = []; };
  for (const w of words) {
    // never straddle a sentence, and break after a word that ends a clause
    if (cur.length && (cur.length >= wordsPerChunk || sentenceOf(w) !== sentenceOf(cur[0]) || /[.,?!]$/.test(cur[cur.length - 1].word))) flush();
    cur.push(w);
  }
  flush();
  const key = (w) => captionText(w).toLowerCase();
  let shown = null;
  return function render(t) {
    const c = chunks.find((c, i) => t >= c.start - 0.05 && t < (chunks[i + 1]?.start ?? c.end + 0.5) - 0.05);
    if (c !== shown) {
      container.innerHTML = c ? c.words.map((w) => `<span class="w2" style="--kc:${colors[key(w.word)] || '#FFFFFF'}">${captionText(w.word)}</span>`).join(' ') : '';
      shown = c;
    }
    if (!c) return;
    const spans = container.querySelectorAll('.w2');
    c.words.forEach((w, i) => {
      const p = clamp((t - w.start + 0.03) / 0.14);
      spans[i].style.color = p > 0 ? 'var(--kc)' : '#FFFFFF';
      spans[i].style.opacity = (0.38 + 0.62 * p).toFixed(2);
      spans[i].style.transform = `scale(${(0.92 + 0.08 * ease.back(p)).toFixed(3)})`;
    });
    const p = clamp((t - c.start + 0.05) / 0.12);
    container.style.transform = `translateY(${((1 - ease.out(p)) * 14).toFixed(1)}px)`;
    container.style.opacity = p;
  };
}

// look up the start time of the Nth sentence — lets scenes sync to the voiceover
export const at = (timeline, i) => timeline.sentences[i]?.start ?? 0;
export const until = (timeline, i) => timeline.sentences[i]?.end ?? timeline.duration;

export async function loadTimeline(url = './timeline.json') {
  const res = await fetch(url);
  return res.json();
}

// ---------- sound cues ----------
// Scenes call sfx('goal', at) wherever a visual event happens (at = its start time, not t).
// `node render.mjs <dir> --cues` sweeps every frame, collects the unique cues and writes
// <dir>/cues.json for tools/score.py, so the sound design follows the picture automatically.
const CUES = new Map();
export function sfx(type, at, extra = {}) {
  const k = `${type}@${at.toFixed(3)}`;
  if (!CUES.has(k)) CUES.set(k, { type, at: +at.toFixed(3), ...extra });
}
export function collectCues(renderFrame, duration, fps = 30) {
  CUES.clear();
  for (let i = 0; i <= duration * fps; i++) renderFrame(i / fps);
  return [...CUES.values()].filter((c) => c.at >= 0 && c.at < duration).sort((a, b) => a.at - b.at);
}
