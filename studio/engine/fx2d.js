// ORBIT glow FX (learned from @anxme_v1bes, user 2026-12-18): glowing orbs that orbit a subject,
// spark trails spiralling around a character, expanding light rings, light bursts, twinkling sparkles,
// rack focus between depth layers. All pure functions of t.
//
//   fxDefs()                         put once in the scene (e.g. first shot's html or flow overlays)
//   orb(id, col, r, inner)           glowing swirl orb; inner = optional markup in the core (e.g. '£')
//   orbLive(id, t, seed)             spins the swirl, pulses the glow
//   orbit(ids, t, {cx, cy, rx, ry, speed, phase, tilt})  places orbs on an ellipse (depth: back ones smaller)
//   trail(id, {rx, ry, tilt, col, w, len})  a glowing arc that runs round an ellipse
//   trailLive(id, t, speed, phase)
//   ring(id, col, r)  ringLive(id, t, at, dur)      light ring that expands and fades
//   burst(id, col)    burstLive(id, t, at)           soft light rays that rotate
//   sparkles(id, n, seed, {w, h, col})  sparklesLive(id, n, t, seed)
//   focus(id, px)                    rack focus: blur a depth layer (0 = sharp)
import { clamp, ease, rng } from './motion.js';

const $ = (id) => document.getElementById(id);

export const fxDefs = () => `<defs>
  <filter id="fxglow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="fxsoft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22"/></filter>
  <radialGradient id="fxhalo"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="0.25" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  <linearGradient id="fxray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
</defs>`;

export function orb(id, col = '#5BE36A', r = 70, inner = '') {
  const sw = [0, 120, 240].map((a) => `<path d="M0,0 C${r * 0.5},${-r * 0.2} ${r * 0.7},${r * 0.35} ${r * 0.2},${r * 0.75}" transform="rotate(${a})" stroke="rgba(255,255,255,0.75)" stroke-width="${r * 0.11}" fill="none" stroke-linecap="round"/>`).join('');
  return `<g id="${id}">
    <circle id="${id}-halo" r="${r * 2.6}" fill="${col}" opacity="0.35" filter="url(#fxsoft)"/>
    <circle r="${r}" fill="${col}" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="${r * 0.07}"/>
    <circle r="${r * 0.78}" fill="rgba(0,0,0,0.18)"/>
    <g id="${id}-sw">${sw}</g>
    <circle cx="${-r * 0.35}" cy="${-r * 0.4}" r="${r * 0.22}" fill="#FFFFFF" opacity="0.8"/>
    ${inner ? `<g>${inner}</g>` : ''}
    <circle r="${r * 0.45}" fill="url(#fxhalo)" opacity="0.7"/></g>`;
}
export function orbLive(id, t, seed = 0) {
  $(id + '-sw')?.setAttribute('transform', `rotate(${((t * 220 + seed * 90) % 360).toFixed(1)})`);
  const h = $(id + '-halo'); if (h) h.setAttribute('opacity', (0.28 + 0.14 * Math.sin(t * 5 + seed * 4)).toFixed(3));
}
// place orbs evenly on a (tilted) ellipse; the ones "behind" are smaller and dimmer
export function orbit(ids, t, { cx = 540, cy = 900, rx = 260, ry = 90, speed = 0.6, phase = 0, tilt = 0, scale = 1 } = {}) {
  const c = Math.cos(tilt * Math.PI / 180), s = Math.sin(tilt * Math.PI / 180);
  ids.forEach((id, i) => {
    const a = t * speed * Math.PI * 2 + phase + (i / ids.length) * Math.PI * 2;
    const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry, depth = (Math.sin(a) + 1) / 2; // 0 back .. 1 front
    const x = cx + ex * c - ey * s, y = cy + ex * s + ey * c;
    const el = $(id); if (!el) return;
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(scale * (0.7 + 0.3 * depth)).toFixed(3)})`);
    el.style.opacity = (0.65 + 0.35 * depth).toFixed(2);
  });
}

export function trail(id, { rx = 320, ry = 110, tilt = -12, col = '#8FF3FF', w = 7, len = 0.32 } = {}) {
  const d = `M${rx},0 A${rx},${ry} 0 1 1 ${-rx},0 A${rx},${ry} 0 1 1 ${rx},0`;
  return `<g transform="rotate(${tilt})"><g id="${id}" filter="url(#fxglow)">
    <path id="${id}-a" d="${d}" pathLength="1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${len} ${1 - len}"/>
    <path id="${id}-b" d="${d}" pathLength="1" fill="none" stroke="#FFFFFF" stroke-width="${w * 0.4}" stroke-linecap="round" stroke-dasharray="${len * 0.5} ${1 - len * 0.5}"/>
    <circle id="${id}-head" r="${w * 1.6}" fill="#FFFFFF"/></g></g>`;
}
export function trailLive(id, t, speed = 0.7, phase = 0, { rx = 320, ry = 110 } = {}) {
  const off = -(t * speed + phase);
  $(id + '-a')?.setAttribute('stroke-dashoffset', off.toFixed(4));
  $(id + '-b')?.setAttribute('stroke-dashoffset', off.toFixed(4));
  // head sits at the leading end of the dash
  const f = ((t * speed + phase) % 1 + 1) % 1, a = f * Math.PI * 2;
  $(id + '-head')?.setAttribute('transform', `translate(${(Math.cos(a) * rx).toFixed(1)} ${(-Math.sin(a) * ry).toFixed(1)})`);
}

export const ring = (id, col = '#FFE9A8', r = 200) => `<circle id="${id}" r="${r}" fill="none" stroke="${col}" stroke-width="10" opacity="0" filter="url(#fxglow)"/>`;
export function ringLive(id, t, at, dur = 0.8, grow = 2.2) {
  const p = clamp((t - at) / dur), el = $(id); if (!el) return;
  el.setAttribute('transform', `scale(${(0.3 + grow * ease.out(p)).toFixed(3)})`);
  el.setAttribute('opacity', p <= 0 || p >= 1 ? 0 : (Math.sin(Math.PI * Math.min(1, p * 1.4)) * 0.9).toFixed(3));
  el.setAttribute('stroke-width', (14 * (1 - p) + 2).toFixed(1));
}

export function burst(id, col = '#FFE7A0', n = 14) {
  const rays = Array.from({ length: n }, (_, i) => `<path d="M0,-12 L1100,-${40 + (i % 3) * 30} L1100,${40 + (i % 3) * 30} L0,12 Z" fill="url(#fxray)" transform="rotate(${(i / n) * 360})"/>`).join('');
  return `<g id="${id}" opacity="0" style="mix-blend-mode:screen"><g id="${id}-rot">${rays}</g><circle r="220" fill="${col}" opacity="0.55" filter="url(#fxsoft)"/></g>`;
}
export function burstLive(id, t, at, peak = 0.9, fade = 1.6) {
  const k = t - at, el = $(id); if (!el) return;
  el.setAttribute('opacity', k < 0 ? 0 : (peak * Math.min(1, k / 0.15) * Math.max(0.35, 1 - k / fade)).toFixed(3));
  $(id + '-rot')?.setAttribute('transform', `rotate(${(t * 12).toFixed(1)})`);
}

export function sparkles(id, n = 16, seed = 1, { w = 1080, h = 1920, x0 = 0, y0 = 0, col = '#FFFFFF' } = {}) {
  const R = rng(seed);
  return `<g id="${id}">${Array.from({ length: n }, (_, i) => {
    const x = x0 + R() * w, y = y0 + R() * h, s = 0.5 + R() * 1.2;
    return `<path id="${id}${i}" d="M0,-26 L5,-5 L26,0 L5,5 L0,26 L-5,5 L-26,0 L-5,-5 Z" fill="${col}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})" data-s="${s.toFixed(2)}" data-x="${x.toFixed(0)}" data-y="${y.toFixed(0)}" filter="url(#fxglow)"/>`;
  }).join('')}</g>`;
}
export function sparklesLive(id, n, t, seed = 1) {
  for (let i = 0; i < n; i++) {
    const el = $(id + i); if (!el) continue;
    const ph = (i * 0.618 + seed * 0.37) % 1, v = Math.max(0, Math.sin((t * 1.7 + ph) * Math.PI * 2));
    el.setAttribute('transform', `translate(${el.dataset.x} ${el.dataset.y}) rotate(${(t * 40 + i * 30).toFixed(0)}) scale(${(el.dataset.s * v).toFixed(3)})`);
  }
}

// rack focus: blur a depth layer (CSS blur on an SVG group)
export function focus(id, px) { const el = $(id); if (el) el.style.filter = px > 0.05 ? `blur(${px.toFixed(2)}px)` : ''; }
