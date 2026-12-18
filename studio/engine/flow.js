// FLOW: the "never still" motion system (learned from @anxme_v1bes, 2026-12-15).
// Every shot is a full card (its own themed background + content) so whole frames can whip, zoom,
// dissolve or wipe into each other. Every shot slowly pushes in. Soft bokeh + film grain float on top.
//
//   const F = flow(svg, shots, { kickRef })   shots: [{ id, at, theme, tr, html, anim(t, a, k), push, bg }]
//   bg: optional full-card markup (a real SETTING from sets2d.js: stands, dugout, office…) used instead of the theme card.
//   User 2026-12-17: prefer real settings over coloured studio cards whenever the story has a place.
//   F.frame(t)                                 call from renderFrame
// Transitions (tr): 'whipL' 'whipR' 'whipU' 'whipD' (motion-blurred pan), 'zoom' (punch through),
//   'dissolve' (match cut: keep shapes in the same place), 'wipe' (glowing line reveals the next card), 'cut'.
// Themes colour the STORYLINE, not the shot: pick one per thread and keep it.
//
// ORBIT additions (learned from @anxme_v1bes "Naruto/Pain" video, user 2026-12-18): a continuous camera.
//   cam: { from: [x, y, z], to: [x, y, z], rot: deg }  the camera frames point (x,y) at zoom z and moves across the shot
//        (start tight on a face, pull back to reveal; drift; slow roll). The background moves half as much (parallax).
//   'through' zoom INTO the outgoing shot's focus point, bloom to white, land in the next shot (no hard cut).
//   'pull'    the next shot starts zoomed into its `via` point [x,y] and pulls back to reveal (outgoing blurs away).
//   'bloom'   soft cross-dissolve through a light bloom.
//   Use engine/fx2d.js for the glow FX (orbs, spark trails, rings, rays, sparkles) and rack focus.

import { clamp, lerp, ease, rng, sfx } from './motion.js';

export const THEMES = {
  night: { top: '#15465A', bot: '#06141E', glow: '#3FA7B8', tex: 'stadium' },
  blue: { top: '#2152C8', bot: '#0A1642', glow: '#6E9BFF', tex: 'stadium' },
  green: { top: '#138A50', bot: '#04301A', glow: '#58E29A', tex: 'stadium' },
  paper: { top: '#B88A52', bot: '#5E3A1C', glow: '#FFD79A', tex: 'grid' },
  red: { top: '#9A1C2E', bot: '#2A0710', glow: '#FF5A6A', tex: 'rings' },
  purple: { top: '#4E3A9A', bot: '#150F33', glow: '#A88CFF', tex: 'rings' },
  gold: { top: '#C08A22', bot: '#3D2507', glow: '#FFE08A', tex: 'rays' },
};

const DUR = { whipL: 0.2, whipR: 0.2, whipU: 0.2, whipD: 0.2, zoom: 0.26, dissolve: 0.3, wipe: 0.34, cut: 0, through: 0.42, pull: 0.5, bloom: 0.4 };

function defs() {
  const th = Object.entries(THEMES).map(([k, v]) => `
    <linearGradient id="thl-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v.top}"/><stop offset="1" stop-color="${v.bot}"/></linearGradient>
    <radialGradient id="thr-${k}" cx="540" cy="760" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${v.glow}" stop-opacity="0.55"/><stop offset="0.55" stop-color="${v.glow}" stop-opacity="0.12"/><stop offset="1" stop-color="${v.glow}" stop-opacity="0"/></radialGradient>`).join('');
  const R = rng(11);
  // stadium silhouette: stands + floodlight towers + crowd bumps
  const crowd = Array.from({ length: 46 }, (_, i) => `<circle cx="${i * 24 + R() * 10}" cy="${1395 + R() * 16}" r="${14 + R() * 6}"/>`).join('');
  const tower = (x, f) => `<g transform="translate(${x} 0)"><rect x="-8" y="250" width="16" height="1150" fill="rgba(0,0,0,0.35)"/>
      <rect x="-90" y="190" width="180" height="80" rx="8" fill="rgba(0,0,0,0.4)"/>
      ${[-60, -20, 20, 60].map((dx) => `<circle cx="${dx}" cy="230" r="16" fill="#FFFFFF" opacity="0.85"/>`).join('')}
      <circle cx="0" cy="230" r="220" fill="url(#lampglow)"/>
      <path d="M-80,260 L${f * 700 - 300},1500 L${f * 700 + 300},1500 L80,260 Z" fill="url(#beam)" opacity="0.5"/></g>`;
  const grid = [];
  for (let x = 0; x <= 1080; x += 60) grid.push(`<path d="M${x},0 L${x},1920"/>`);
  for (let y = 0; y <= 1920; y += 60) grid.push(`<path d="M0,${y} L1080,${y}"/>`);
  const rings = [220, 340, 470, 610, 760, 920].map((r, i) => `<circle cx="540" cy="760" r="${r}" fill="none" stroke="#FFFFFF" stroke-opacity="${0.16 - i * 0.02}" stroke-width="${i % 2 ? 2 : 5}" ${i % 2 ? '' : 'stroke-dasharray="40 26"'}/>`).join('');
  const rays = Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, b = a + Math.PI / 36; return `<path d="M0,0 L${Math.cos(a) * 1600},${Math.sin(a) * 1600} L${Math.cos(b) * 1600},${Math.sin(b) * 1600} Z"/>`; }).join('');
  return `<defs>
    ${th}
    <radialGradient id="lampglow"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
    <radialGradient id="vig" cx="540" cy="900" r="1150" gradientUnits="userSpaceOnUse"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient>
    <radialGradient id="bokeh"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/><stop offset="0.7" stop-color="#FFFFFF" stop-opacity="0.18"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
    <filter id="whipH" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur id="whipH-b" stdDeviation="0 0"/></filter>
    <filter id="whipV" x="0" y="-10%" width="100%" height="120%"><feGaussianBlur id="whipV-b" stdDeviation="0 0"/></filter>
    <g id="tex-stadium">${tower(110, 0.3)}${tower(970, 1.25)}
      <path d="M0,1330 C200,1300 880,1300 1080,1330 L1080,1920 L0,1920 Z" fill="rgba(0,0,0,0.28)"/>
      <g fill="rgba(0,0,0,0.3)">${crowd}</g>
      <path d="M0,1420 L1080,1420 L1080,1920 L0,1920 Z" fill="rgba(0,0,0,0.25)"/></g>
    <g id="tex-grid"><g stroke="rgba(60,30,10,0.22)" stroke-width="2">${grid.join('')}</g>
      <circle cx="200" cy="400" r="260" fill="rgba(255,240,200,0.07)"/><circle cx="880" cy="1400" r="340" fill="rgba(80,40,10,0.12)"/></g>
    <g id="tex-rings"><g id="tex-rings-rot">${rings}</g></g>
    <g id="tex-rays"><g transform="translate(540 760)"><g id="tex-rays-rot" fill="#FFFFFF" opacity="0.07">${rays}</g></g></g>
  </defs>`;
}

export function bgCard(theme) {
  const v = THEMES[theme] ? theme : 'night';
  return `<rect width="1080" height="1920" fill="url(#thl-${v})"/><rect width="1080" height="1920" fill="url(#thr-${v})"/>
    <use href="#tex-${THEMES[v].tex}"/><rect width="1080" height="1920" fill="url(#vig)"/>`;
}

// small two-line name chip: coloured role pill over the name in a dark box (top centre)
export function nameChip(id, role, name, { col = '#FFC726', y = 170 } = {}) {
  const w = Math.max(300, name.length * 36 + 90), rw = Math.max(150, role.length * 19 + 50);
  return `<g transform="translate(540 ${y})"><g id="${id}">
    <rect x="${-w / 2}" y="0" width="${w}" height="92" rx="20" fill="rgba(10,10,20,0.82)" stroke="rgba(255,255,255,0.85)" stroke-width="4"/>
    <text x="0" y="66" text-anchor="middle" style="font:900 56px Inter,sans-serif;letter-spacing:1px" fill="#FFFFFF">${name}</text>
    <rect x="${-rw / 2}" y="-30" width="${rw}" height="44" rx="12" fill="${col}"/>
    <text x="0" y="1" text-anchor="middle" style="font:900 28px Inter,sans-serif;letter-spacing:2px" fill="#15121C">${role}</text>
  </g></g>`;
}

export function flow(svg, shots, { overlays = '' } = {}) {
  shots.sort((a, b) => a.at - b.at);
  shots.forEach((s, i) => { s.end = shots[i + 1]?.at ?? 1e9; s.tr = i === 0 ? 'cut' : s.tr || 'whipL'; s.push ??= 0.06; });
  const R = rng(5);
  const bok = Array.from({ length: 26 }, () => ({ x: R() * 1080, y: R() * 1920, r: 18 + R() * 60, v: 10 + R() * 30, ph: R() * 6, o: 0.25 + R() * 0.5 }));
  const specks = Array.from({ length: 50 }, () => ({ x: R() * 1080, y: R() * 1920, r: 1.5 + R() * 3, v: 30 + R() * 60, ph: R() * 6 }));
  svg.innerHTML = `${defs()}
    <g id="cam">${shots.map((s) => `<g id="${s.id}" style="display:none"><g id="${s.id}-bg">${s.bg ?? bgCard(s.theme)}</g><g id="${s.id}-c">${s.html}</g></g>`).join('')}</g>
    <g id="fx-bokeh" style="mix-blend-mode:screen">${bok.map((b, i) => `<circle id="bk${i}" r="${b.r.toFixed(0)}" fill="url(#bokeh)"/>`).join('')}
      ${specks.map((b, i) => `<circle id="spk${i}" r="${b.r.toFixed(1)}" fill="#FFFFFF"/>`).join('')}</g>
    ${overlays}
    <rect id="wipe-line" x="0" width="1080" height="10" fill="#FFF6D8" opacity="0" style="filter:drop-shadow(0 0 14px #FFE6A0) drop-shadow(0 0 40px #FFC94A)"/>
    <rect id="flash" width="1080" height="1920" fill="#FFFFFF" opacity="0"/>
    <image id="grain" width="1080" height="1920" preserveAspectRatio="none" opacity="0.07" style="mix-blend-mode:overlay"/>`;
  // film grain: a seeded noise texture, drawn once
  const cv = document.createElement('canvas'); cv.width = 540; cv.height = 960;
  const cx = cv.getContext('2d'), im = cx.createImageData(540, 960), G = rng(3);
  for (let i = 0; i < im.data.length; i += 4) { const g = 90 + G() * 170; im.data[i] = im.data[i + 1] = im.data[i + 2] = g; im.data[i + 3] = 255; }
  cx.putImageData(im, 0, 0);
  document.getElementById('grain').setAttribute('href', cv.toDataURL('image/png'));

  const $ = (id) => document.getElementById(id);
  const els = Object.fromEntries(shots.map((s) => [s.id, { g: $(s.id), bg: $(s.id + '-bg'), c: $(s.id + '-c') }]));
  let shown = new Set();
  const state = { kicks: [], flashAt: -9 };

  // camera for a shot at time t: focus point (x,y), zoom z, roll r
  function camOf(s, t) {
    const k = Math.max(0, t - s.at), len = Math.max(0.6, Math.min(s.end, s.at + 6) - s.at);
    if (!s.cam) { const z = 1 + s.push * ease.inOut(clamp(k / (len + 0.4))); return [540, 900, z, 0]; }
    const p = ease.inOut(clamp(k / len)), A = s.cam.from || [540, 900, 1], B = s.cam.to || A;
    return [lerp(A[0], B[0], p), lerp(A[1], B[1], p), lerp(A[2], B[2], p), (s.cam.rot || 0) * (p - 0.5)];
  }
  function placeShot(s, t, extra = '', opacity = 1, filter = '') {
    const e = els[s.id];
    const [x, y, z, r] = camOf(s, t);
    e.c.setAttribute('transform', `translate(540 900) rotate(${r.toFixed(3)}) scale(${z.toFixed(4)}) translate(${-x.toFixed(2)} ${-y.toFixed(2)})`);
    const zb = 1 + (z - 1) * 0.5, xb = 540 + (x - 540) * 0.5, yb = 900 + (y - 900) * 0.5;
    e.bg.setAttribute('transform', `translate(540 900) rotate(${(r * 0.5).toFixed(3)}) scale(${zb.toFixed(4)}) translate(${-xb.toFixed(2)} ${-yb.toFixed(2)})`);
    e.g.setAttribute('transform', extra);
    e.g.style.opacity = opacity;
    e.g.style.filter = filter;
    e.g.removeAttribute('clip-path');
  }
  // zoom the whole card about point (x,y) by factor z (used by the ORBIT transitions)
  const about = (x, y, z) => `translate(${x} ${y}) scale(${z.toFixed(4)}) translate(${-x} ${-y})`;
  let flashOv = -1;

  function frame(t) {
    state.kicks = []; state.flashAt = -9; flashOv = -1;
    const i = Math.max(0, shots.findIndex((s) => t >= s.at && t < s.end));
    const cur = shots[i], prev = shots[i - 1];
    const d = DUR[cur.tr] ?? 0.2, k = t - cur.at, inTr = prev && k < d;
    const vis = new Set([cur.id]); if (inTr) vis.add(prev.id);
    for (const s of shots) if (vis.has(s.id) !== shown.has(s.id)) els[s.id].g.style.display = vis.has(s.id) ? 'inline' : 'none';
    shown = vis;
    // order: incoming above outgoing
    if (inTr) $('cam').appendChild(els[cur.id].g);

    $('whipH-b').setAttribute('stdDeviation', '0 0'); $('whipV-b').setAttribute('stdDeviation', '0 0');
    $('wipe-line').setAttribute('opacity', 0);
    if (!inTr) { placeShot(cur, t); }
    else {
      const p = ease.inOut(clamp(k / d));
      const tr = cur.tr;
      if (tr.startsWith('whip')) {
        const dir = { whipL: [-1, 0], whipR: [1, 0], whipU: [0, -1], whipD: [0, 1] }[tr];
        const blur = (Math.sin(Math.PI * p) * 70).toFixed(1);
        const H = dir[0] !== 0;
        $(H ? 'whipH-b' : 'whipV-b').setAttribute('stdDeviation', H ? `${blur} 0` : `0 ${blur}`);
        const f = `url(#${H ? 'whipH' : 'whipV'})`;
        placeShot(prev, t, `translate(${(dir[0] * 1080 * p).toFixed(1)} ${(dir[1] * 1920 * p).toFixed(1)})`, 1, f);
        placeShot(cur, t, `translate(${(-dir[0] * 1080 * (1 - p)).toFixed(1)} ${(-dir[1] * 1920 * (1 - p)).toFixed(1)})`, 1, f);
      } else if (tr === 'zoom') {
        placeShot(prev, t, `translate(540 900) scale(${(1 + 1.4 * p).toFixed(3)}) translate(-540 -900)`, 1 - p);
        placeShot(cur, t, `translate(540 900) scale(${(0.82 + 0.18 * p).toFixed(3)}) translate(-540 -900)`, p);
        state.flashAt = cur.at; // soft light bloom
      } else if (tr === 'dissolve') {
        placeShot(prev, t, '', 1);
        placeShot(cur, t, '', p);
      } else if (tr === 'wipe') {
        placeShot(prev, t, '', 1);
        placeShot(cur, t, '', 1);
        const y = 1920 * p;
        let cp = $('wipe-clip');
        if (!cp) { svg.querySelector('defs').insertAdjacentHTML('beforeend', '<clipPath id="wipe-clip"><rect id="wipe-rect" x="-200" y="-200" width="1480"/></clipPath>'); }
        $('wipe-rect').setAttribute('height', (y + 200).toFixed(1));
        els[cur.id].g.setAttribute('clip-path', 'url(#wipe-clip)');
        set1($('wipe-line'), { y: y - 5, opacity: Math.sin(Math.PI * clamp(p * 1.1)) });
      } else if (tr === 'through') {
        const [fx, fy] = prev.exit || cur.via || [540, 900];
        const po = ease.in(clamp(k / d / 0.6)), pi = ease.out(clamp((k / d - 0.4) / 0.6));
        placeShot(prev, t, about(fx, fy, 1 + 3.5 * po), 1 - clamp((k / d - 0.5) / 0.3), `blur(${(po * 14).toFixed(1)}px)`);
        placeShot(cur, t, about(540, 900, 1.6 - 0.6 * pi), clamp((k / d - 0.35) / 0.25), `blur(${((1 - pi) * 12).toFixed(1)}px)`);
        flashOv = 0.85 * Math.sin(Math.PI * clamp(k / d));
      } else if (tr === 'pull') {
        const [vx, vy] = cur.via || [540, 700];
        const pi = ease.out(clamp(k / d));
        placeShot(prev, t, '', 1, `blur(${(clamp(k / d * 2) * 16).toFixed(1)}px)`);
        placeShot(cur, t, about(vx, vy, 1 + 1.8 * (1 - pi)), clamp(k / d / 0.35), `blur(${((1 - pi) * 6).toFixed(1)}px)`);
        flashOv = 0.4 * Math.sin(Math.PI * clamp(k / d / 0.6));
      } else if (tr === 'bloom') {
        placeShot(prev, t, '', 1, `blur(${(p * 8).toFixed(1)}px)`);
        placeShot(cur, t, '', p, `blur(${((1 - p) * 8).toFixed(1)}px)`);
        flashOv = 0.7 * Math.sin(Math.PI * p);
      } else placeShot(cur, t);
      sfx(tr === 'through' || tr === 'pull' || tr === 'bloom' ? 'whoosh' : 'cut', cur.at);
    }
    if (!inTr && cur.tr === 'cut' && cur.at > 0) sfx('cut', cur.at);
    if (inTr && prev) prev.anim?.(t, prev.at, t - prev.at);
    cur.anim?.(t, cur.at, k);

    // overlays: bokeh drifts up, specks twinkle
    bok.forEach((b, j) => set1($('bk' + j), { cx: b.x + Math.sin(t * 0.4 + b.ph) * 30, cy: (((b.y - b.v * t) % 2100) + 2100) % 2100 - 90, opacity: b.o * (0.6 + 0.4 * Math.sin(t * 1.1 + b.ph)) }));
    specks.forEach((b, j) => set1($('spk' + j), { cx: b.x + Math.sin(t + b.ph) * 10, cy: (((b.y - b.v * t) % 1940) + 1940) % 1940 - 10, opacity: 0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 3 + b.ph)) }));
    $('tex-rings-rot').setAttribute('transform', `rotate(${(t * 8) % 360} 540 760)`);
    $('tex-rays-rot').setAttribute('transform', `rotate(${(t * 6) % 360})`);

    // bloom flash + camera shake
    const fk = t - state.flashAt;
    $('flash').setAttribute('opacity', flashOv >= 0 ? flashOv.toFixed(3) : fk >= 0 && fk < 0.3 ? (0.35 * (1 - fk / 0.3)).toFixed(2) : 0);
    let sx = 0, sy = 0;
    for (const st of state.kicks) { const q = t - st; if (q >= 0 && q < 0.3) { const am = (1 - q / 0.3) * 18; sx += Math.sin(q * 90) * am; sy += Math.cos(q * 77) * am; } }
    $('cam').setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
  }
  return { frame, kick: (at) => state.kicks.push(at), flash: (at) => { state.flashAt = at; }, state };
}

function set1(el, p) { for (const [k, v] of Object.entries(p)) el.setAttribute(k, typeof v === 'number' ? +v.toFixed(2) : v); }
