// SETS: realistic places as full 1080x1920 background cards for flow shots (pass as `bg`).
// User 2026-12-17: "prioritise realistic settings (office, stadium dugouts…)" over coloured studio cards.
// Flat 2D with ink outlines like the characters; far things are paler and simpler, near things bolder.
// Each set leaves the middle band (y ≈ 700-1300) readable for a bust placed at translate(540 930).
// Foreground pieces (standsFront, deskFront, pressTable) are drawn in the shot html AFTER the bust,
// so the character sits behind a seat row / desk / table.
import { rng } from './motion.js';
import { HINK } from './hero2d.js';

const ol = (w = 6) => `stroke="${HINK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const vg = (id) => `<radialGradient id="${id}" cx="540" cy="900" r="1250" gradientUnits="userSpaceOnUse"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>`;
const shade = (id) => `<rect width="1080" height="1920" fill="url(#${id})"/>`;
const sky = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

// ---------- stadium seats (empty stand), looking up the rake ----------
function seatRow(y, h, seat, alt, R, empty = 1) {
  const w = h * 0.95, gap = h * 0.18, n = Math.ceil(1080 / (w + gap)) + 2, off = (y * 13) % (w + gap);
  let s = `<rect x="0" y="${y}" width="1080" height="${h * 1.25}" fill="#8E96A6"/><rect x="0" y="${y + h * 1.05}" width="1080" height="${h * 0.2}" fill="#6E7586"/>`;
  for (let i = 0; i < n; i++) {
    const x = -off + i * (w + gap);
    if (x > 120 && x < 200) continue; // aisle
    if (x > 880 && x < 960) continue;
    const c = R() < empty ? seat : alt;
    s += `<rect x="${x.toFixed(1)}" y="${(y + h * 0.05).toFixed(1)}" width="${w.toFixed(1)}" height="${(h * 0.75).toFixed(1)}" rx="${(h * 0.16).toFixed(1)}" fill="${c}" ${ol(Math.max(2, h * 0.05))}/>
      <rect x="${(x + w * 0.12).toFixed(1)}" y="${(y + h * 0.12).toFixed(1)}" width="${(w * 0.18).toFixed(1)}" height="${(h * 0.5).toFixed(1)}" rx="${(h * 0.06).toFixed(1)}" fill="rgba(255,255,255,0.22)"/>`;
  }
  return s;
}
export function stands({ id = 'st', seat = '#1E4FBF', alt = '#1A3F9E' } = {}) {
  const R = rng(21);
  let rows = '', y = 330;
  for (let i = 0; y < 1920; i++) { const h = 30 + i * 9; rows += seatRow(y, h, seat, alt, R, 0.85); y += h * 1.25; }
  return `<defs>${vg(id + '-v')}${sky(id + '-r', '#1A1E2A', '#2C3242')}</defs>
    <rect width="1080" height="1920" fill="#2C3242"/>
    <rect width="1080" height="340" fill="url(#${id}-r)"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-60 + i * 220},0 L${80 + i * 220},330" stroke="#3E4558" stroke-width="16"/>`).join('')}
    <path d="M0,300 L1080,300" stroke="#4A5266" stroke-width="22"/>
    ${[200, 540, 880].map((x) => `<rect x="${x - 70}" y="250" width="140" height="34" rx="8" fill="#FFF6D8"/><circle cx="${x}" cy="270" r="200" fill="url(#lampglow)"/>`).join('')}
    ${rows}
    <rect x="125" y="330" width="70" height="1590" fill="#7A8192"/><rect x="885" y="330" width="70" height="1590" fill="#7A8192"/>
    ${Array.from({ length: 40 }, (_, i) => `<path d="M125,${360 + i * 42} L195,${360 + i * 42} M885,${360 + i * 42} L955,${360 + i * 42}" stroke="#FFD23F" stroke-width="4" opacity="0.6"/>`).join('')}
    ${shade(id + '-v')}`;
}
// one big seat row to draw OVER a bust so it looks seated (top edge at y)
export function standsFront(y = 1420, seat = '#1E4FBF') {
  const R = rng(7);
  return `<g>${seatRow(y, 200, seat, seat, R)}</g><rect x="0" y="${y + 250}" width="1080" height="${1920 - y - 250}" fill="#5E6576"/>`;
}

// ---------- the dugout, seen from the touchline ----------
export function dugout({ id = 'dg', seat = '#1E4FBF', mark = '' } = {}) {
  // mark = club crest markup centred on 0,0 (~130px): hung on the back wall either side of the bust
  const R = rng(31);
  const crowd = Array.from({ length: 160 }, () => `<circle cx="${(R() * 1080).toFixed(0)}" cy="${(120 + R() * 380).toFixed(0)}" r="${(9 + R() * 7).toFixed(0)}" fill="${['#3A4A7A', '#5A6A9A', '#2A3660', '#8A96B8'][Math.floor(R() * 4)]}"/>`).join('');
  const seats = Array.from({ length: 6 }, (_, i) => `<rect x="${60 + i * 165}" y="980" width="135" height="250" rx="26" fill="${seat}" ${ol(6)}/><rect x="${78 + i * 165}" y="1000" width="30" height="190" rx="12" fill="rgba(255,255,255,0.22)"/>`).join('');
  return `<defs>${vg(id + '-v')}${sky(id + '-s', '#0E1626', '#24304A')}
      <linearGradient id="${id}-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF" stop-opacity="0.35"/><stop offset="1" stop-color="#BFE8FF" stop-opacity="0.08"/></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#${id}-s)"/>${crowd}
    <rect y="500" width="1080" height="60" fill="#1A2236"/>
    <rect y="560" width="1080" height="1360" fill="#141A28"/>
    <path d="M0,700 C200,560 880,560 1080,700 L1080,1500 L0,1500 Z" fill="#0F1420" ${ol(8)}/>
    <rect x="0" y="880" width="1080" height="420" fill="#1C2333"/>
    ${mark ? [170, 910].map((x) => `<g transform="translate(${x} 800)">${mark}</g>`).join('') : ''}
    ${seats}
    <rect x="0" y="1220" width="1080" height="90" fill="#2A3246" ${ol(6)}/>
    <path d="M0,700 C200,560 880,560 1080,700 L1080,760 C880,630 200,630 0,760 Z" fill="url(#${id}-p)" stroke="#D8F0FF" stroke-width="6" stroke-opacity="0.6"/>
    <path d="M120,660 C300,600 500,590 640,600" stroke="#FFFFFF" stroke-width="10" stroke-opacity="0.35" fill="none" stroke-linecap="round"/>
    <rect y="1500" width="1080" height="420" fill="#2E8B4A"/>${Array.from({ length: 5 }, (_, i) => `<rect y="${1540 + i * 80}" width="1080" height="40" fill="#34974F"/>`).join('')}
    <path d="M0,1560 L1080,1560" stroke="#FFFFFF" stroke-width="12" stroke-opacity="0.85"/>
    <path d="M0,1500 L1080,1500" stroke="${HINK}" stroke-width="8"/>
    ${shade(id + '-v')}`;
}
// perspex side panel + front rail over the bust (so he sits INSIDE the dugout)
// wall = y of an opaque front wall (wide shots: hides the bust's body so he reads as SEATED)
export const dugoutFront = (mark = '', wall = 0) => `<path d="M0,1500 L0,700 L70,690 L70,1500 Z" fill="rgba(200,235,255,0.18)" stroke="#D8F0FF" stroke-width="5" stroke-opacity="0.6"/>
  <path d="M1080,1500 L1080,700 L1010,690 L1010,1500 Z" fill="rgba(200,235,255,0.18)" stroke="#D8F0FF" stroke-width="5" stroke-opacity="0.6"/>
  ${wall ? `<rect x="-10" y="${wall}" width="1100" height="${1500 - wall}" fill="#1A2030" ${ol(6)}/><rect x="-10" y="${wall - 14}" width="1100" height="30" rx="8" fill="#3A445E" ${ol(6)}/>`
    : `<rect x="0" y="1440" width="1080" height="70" fill="#2A3246" ${ol(6)}/>`}${mark ? `<g transform="translate(${wall ? 150 : 540} ${wall ? (wall + 1500) / 2 : 1475}) scale(${wall ? 1.2 : 0.75})">${mark}</g>` : ''}`;

// ---------- chairman's office at night (London through the window) ----------
export function office({ id = 'of' } = {}) {
  const R = rng(41);
  const blds = Array.from({ length: 14 }, (_, i) => { const w = 40 + R() * 50, h = 120 + R() * 260, x = 120 + i * 30 + R() * 10; return { x, w, h }; });
  const win = (b) => Array.from({ length: Math.floor(b.h / 34) }, (_, r) => Array.from({ length: Math.floor(b.w / 20) }, (_, c) => R() < 0.45 ? `<rect x="${(b.x + 6 + c * 20).toFixed(0)}" y="${(780 - b.h + 10 + r * 34).toFixed(0)}" width="9" height="14" fill="#FFD98A" opacity="0.8"/>` : '').join('')).join('');
  return `<defs>${vg(id + '-v')}${sky(id + '-n', '#0B1230', '#3A2A5A')}
      <linearGradient id="${id}-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5A3A24"/><stop offset="0.5" stop-color="#6E4A2E"/><stop offset="1" stop-color="#5A3A24"/></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#${id}-w)"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 160 + 80},0 L${i * 160 + 80},1920" stroke="rgba(0,0,0,0.18)" stroke-width="4"/>`).join('')}
    <rect x="80" y="260" width="560" height="560" rx="10" fill="url(#${id}-n)" ${ol(10)}/>
    <circle cx="540" cy="360" r="46" fill="#FFF3C8" opacity="0.9"/>
    ${blds.map((b) => `<rect x="${b.x.toFixed(0)}" y="${(780 - b.h).toFixed(0)}" width="${b.w.toFixed(0)}" height="${b.h.toFixed(0)}" fill="#1A1A30"/>`).join('')}${blds.map(win).join('')}
    <rect x="80" y="780" width="560" height="40" fill="#121224"/>
    <path d="M360,260 L360,820 M80,540 L640,540" stroke="${HINK}" stroke-width="10"/>
    <rect x="60" y="820" width="600" height="30" rx="6" fill="#8A6040" ${ol(6)}/>
    <g transform="translate(860 470)"><rect x="-130" y="-170" width="260" height="320" rx="8" fill="#C9A24A" ${ol(8)}/><rect x="-108" y="-148" width="216" height="276" fill="#F4F1EA"/>
      <path d="M-70,-110 L-30,-130 L30,-130 L70,-110 L90,-60 L60,-50 L60,90 L-60,90 L-60,-50 L-90,-60 Z" fill="#1E4FBF" ${ol(5)}/><text y="40" text-anchor="middle" style="font:900 70px Inter,sans-serif" fill="#FFF">2</text></g>
    <g transform="translate(860 980)"><rect x="-140" y="-20" width="280" height="420" fill="#4A2E1C" ${ol(7)}/>
      ${[0, 1, 2].map((r) => `<rect x="-140" y="${60 + r * 120}" width="280" height="12" fill="#2E1C10"/>${Array.from({ length: 8 }, (_, c) => `<rect x="${-125 + c * 32}" y="${r * 120 + (c % 3) * 6}" width="24" height="${60 - (c % 3) * 6}" fill="${['#B03A2E', '#2E5BB0', '#D8A21E', '#3A7A4A'][(c + r) % 4]}"/>`).join('')}`).join('')}</g>
    <g transform="translate(200 1060)"><path d="M-30,0 L30,0 L50,260 L-50,260 Z" fill="#B07A3A" ${ol(6)}/><circle cx="0" cy="-40" r="90" fill="#2F8A4A" ${ol(6)}/><circle cx="-60" cy="10" r="60" fill="#38A058" ${ol(6)}/><circle cx="60" cy="0" r="66" fill="#2F8A4A" ${ol(6)}/></g>
    <circle cx="700" cy="900" r="420" fill="url(#lampglow)" opacity="0.5"/>
    ${shade(id + '-v')}`;
}
// the desk in front of the character (top edge at y)
export const deskFront = (y = 1430) => `<rect x="-20" y="${y}" width="1120" height="70" rx="10" fill="#7A4E2C" ${ol(8)}/><rect x="0" y="${y + 70}" width="1080" height="${1920 - y - 70}" fill="#5A3820" ${ol(8)}/>
  <rect x="110" y="${y - 20}" width="220" height="24" rx="4" fill="#F4F1EA" ${ol(4)} transform="rotate(-3 220 ${y})"/>
  <g transform="translate(860 ${y})"><rect x="-14" y="-110" width="28" height="110" fill="#C9A24A" ${ol(4)}/><path d="M-80,-110 L80,-110 L50,-190 L-50,-190 Z" fill="#2E6B4A" ${ol(5)}/></g>`;

// ---------- training ground in daylight ----------
export function training({ id = 'tr' } = {}) {
  const R = rng(51);
  const trees = Array.from({ length: 14 }, (_, i) => `<circle cx="${i * 85 + R() * 30}" cy="${700 + R() * 40}" r="${80 + R() * 40}" fill="${R() < 0.5 ? '#3E8A4E' : '#357A44'}"/>`).join('');
  const cone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30,0 L0,-70 L30,0 Z" fill="#FF7A1A" ${ol(4)}/><path d="M-20,-24 L20,-24" stroke="#FFF" stroke-width="8"/><rect x="-40" y="-6" width="80" height="12" rx="4" fill="#FF7A1A" ${ol(4)}/></g>`;
  const dummy = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-230" width="60" height="230" rx="20" fill="#FFD23F" ${ol(5)}/><circle cy="-260" r="34" fill="#FFD23F" ${ol(5)}/><rect x="-6" y="0" width="12" height="40" fill="#555"/></g>`;
  return `<defs>${vg(id + '-v')}${sky(id + '-s', '#8FD0FF', '#DDF2FF')}</defs>
    <rect width="1080" height="1920" fill="url(#${id}-s)"/>
    <circle cx="840" cy="260" r="80" fill="#FFF6C8"/><circle cx="840" cy="260" r="200" fill="#FFF6C8" opacity="0.25"/>
    ${[[180, 300], [520, 220], [760, 420]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="110" ry="40" fill="#FFF"/><ellipse cx="60" cy="-20" rx="70" ry="40" fill="#FFF"/></g>`).join('')}
    ${trees}
    <rect y="760" width="1080" height="1160" fill="#3E9E55"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect y="${780 + i * i * 22}" width="1080" height="${12 + i * 10}" fill="#46AA5E"/>`).join('')}
    <path d="M0,820 L1080,820" stroke="#FFFFFF" stroke-width="6" opacity="0.8"/>
    ${Array.from({ length: 28 }, (_, i) => `<path d="M${i * 40},700 L${i * 40},790" stroke="#6A7A70" stroke-width="3"/>`).join('')}<path d="M0,700 L1080,700" stroke="#6A7A70" stroke-width="5"/>
    <g transform="translate(860 880)"><rect x="-110" y="-110" width="220" height="110" fill="none" stroke="#FFF" stroke-width="10"/><path d="M-110,-110 L-80,-80 L80,-80 L110,-110" stroke="#DDD" stroke-width="4" fill="none"/></g>
    ${cone(160, 1000, 1)}${cone(330, 1030, 1.1)}${cone(500, 1060, 1.2)}${cone(250, 1240, 1.5)}${dummy(700, 1040, 0.9)}${dummy(820, 1080, 1.0)}
    ${shade(id + '-v')}`;
}

// ---------- dressing room: shirts on pegs, bench ----------
export function dressingRoom({ id = 'dr', shirt = '#1E4FBF', trim = '#FFFFFF', nums = [3, 6, 2, 9, 11] } = {}) {
  const sh = (x, n) => `<g transform="translate(${x} 560)"><circle cy="-140" r="10" fill="#C9CED8" ${ol(4)}/>
    <path d="M-70,-110 L-30,-130 L30,-130 L70,-110 L100,-40 L66,-26 L66,130 L-66,130 L-66,-26 L-100,-40 Z" fill="${shirt}" ${ol(6)}/>
    <path d="M-30,-130 L0,-100 L30,-130" stroke="${trim}" stroke-width="8" fill="none"/>
    <text y="70" text-anchor="middle" style="font:900 90px Inter,sans-serif" fill="${trim}">${n}</text></g>`;
  return `<defs>${vg(id + '-v')}</defs>
    <rect width="1080" height="1920" fill="#D8DEE8"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 90},0 L${i * 90},1920" stroke="#C4CBD6" stroke-width="3"/>`).join('')}
    ${Array.from({ length: 22 }, (_, i) => `<path d="M0,${i * 90} L1080,${i * 90}" stroke="#C4CBD6" stroke-width="3"/>`).join('')}
    <rect y="0" width="1080" height="320" fill="#1E3A7A"/><rect y="300" width="1080" height="24" fill="#FFFFFF"/>
    <rect x="40" y="380" width="1000" height="40" rx="10" fill="#8A6040" ${ol(6)}/>
    ${nums.map((n, i) => sh(140 + i * 200, n)).join('')}
    <rect x="0" y="1180" width="1080" height="60" rx="8" fill="#B07A3A" ${ol(7)}/><rect x="40" y="1240" width="40" height="160" fill="#7A4E2C"/><rect x="1000" y="1240" width="40" height="160" fill="#7A4E2C"/>
    <rect y="1400" width="1080" height="520" fill="#9AA3B2"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 160},1400 L${i * 220 - 200},1920" stroke="#8A93A2" stroke-width="4"/>`).join('')}
    <circle cx="540" cy="180" r="300" fill="url(#lampglow)" opacity="0.6"/>
    ${shade(id + '-v')}`;
}

// ---------- press room: sponsor-free backdrop with a repeating crest/ball pattern ----------
export function pressRoom({ id = 'pr', crest = '', mark = '' } = {}) {
  // crest = image href; mark = inline SVG markup centred on 0,0 (~90px)
  const tile = (x, y) => mark ? `<g transform="translate(${x} ${y})" opacity="0.85">${mark}</g>` : crest ? `<image href="${crest}" x="${x - 45}" y="${y - 45}" width="90" height="90" opacity="0.9"/>` : `<circle cx="${x}" cy="${y}" r="34" fill="#FFFFFF" opacity="0.9"/>`;
  let pat = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 5; c++) pat += tile(130 + c * 210 + (r % 2) * 105, 160 + r * 170);
  return `<defs>${vg(id + '-v')}</defs>
    <rect width="1080" height="1920" fill="#0C2A6A"/>${pat}
    <rect width="1080" height="1920" fill="rgba(5,15,40,0.25)"/>
    ${[200, 880].map((x) => `<circle cx="${x}" cy="200" r="260" fill="url(#lampglow)" opacity="0.7"/>`).join('')}
    ${shade(id + '-v')}`;
}
export const pressTable = (y = 1450) => `<rect x="-20" y="${y}" width="1120" height="${1940 - y}" fill="#141A2A" ${ol(8)}/><rect x="-20" y="${y}" width="1120" height="26" fill="#2A3350"/>
  ${[380, 540, 700].map((x, i) => `<g transform="translate(${x} ${y})"><rect x="-8" y="-150" width="16" height="150" fill="#333" ${ol(4)}/><rect x="-26" y="-210" width="52" height="80" rx="22" fill="#444" ${ol(5)}/><rect x="-40" y="-150" width="80" height="34" rx="6" fill="${['#E8293B', '#2E6BE8', '#F0B020'][i]}" ${ol(4)}/></g>`).join('')}`;

// ---------- London at night (the Eye opened in 2000) ----------
export function londonNight({ id = 'ln' } = {}) {
  const R = rng(61);
  const stars = Array.from({ length: 50 }, () => `<circle cx="${(R() * 1080).toFixed(0)}" cy="${(R() * 600).toFixed(0)}" r="${(1 + R() * 2.5).toFixed(1)}" fill="#FFF" opacity="${(0.3 + R() * 0.6).toFixed(2)}"/>`).join('');
  const blocks = Array.from({ length: 20 }, (_, i) => { const w = 50 + R() * 50, h = 120 + R() * 220; return `<rect x="${(i * 56 - 20).toFixed(0)}" y="${(1100 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#17142E"/>`; }).join('');
  const spokes = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `<path d="M0,0 L${(Math.cos(a) * 230).toFixed(1)},${(Math.sin(a) * 230).toFixed(1)}" stroke="#4A4A7A" stroke-width="4"/>`; }).join('');
  const pods = Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 240).toFixed(1)}" cy="${(Math.sin(a) * 240).toFixed(1)}" r="10" fill="#FFD98A"/>`; }).join('');
  return `<defs>${vg(id + '-v')}${sky(id + '-s', '#0A0F2E', '#4A2A6A')}</defs>
    <rect width="1080" height="1920" fill="url(#${id}-s)"/>${stars}
    <g transform="translate(760 800)"><circle r="240" fill="none" stroke="#5A5A8A" stroke-width="12"/>${spokes}${pods}<path d="M-120,300 L0,0 L120,300" stroke="#4A4A7A" stroke-width="14" fill="none"/></g>
    ${blocks}
    <g transform="translate(250 1100)"><rect x="-45" y="-520" width="90" height="520" fill="#221C3E"/><rect x="-60" y="-600" width="120" height="100" fill="#221C3E"/>
      <circle cy="-550" r="38" fill="#FFE7A0"/><path d="M0,-550 L0,-578 M0,-550 L18,-550" stroke="#221C3E" stroke-width="6"/><path d="M-60,-600 L0,-720 L60,-600 Z" fill="#221C3E"/></g>
    <rect y="1100" width="1080" height="820" fill="#0E1430"/>
    ${Array.from({ length: 40 }, () => `<rect x="${(R() * 1080).toFixed(0)}" y="${(1120 + R() * 700).toFixed(0)}" width="${(30 + R() * 90).toFixed(0)}" height="5" rx="2" fill="${R() < 0.5 ? '#FFD98A' : '#8A7AFF'}" opacity="${(0.2 + R() * 0.4).toFixed(2)}"/>`).join('')}
    ${shade(id + '-v')}`;
}

// ---------- matchday stadium from pitch level ----------
export function pitchView({ id = 'pv', home = '#1E4FBF', away = '#E8E8E8' } = {}) {
  const R = rng(71);
  let crowd = '';
  for (let r = 0; r < 9; r++) for (let i = 0; i < 46; i++) crowd += `<circle cx="${(i * 24 + (r % 2) * 12 + R() * 6).toFixed(0)}" cy="${(380 + r * 46 + R() * 6).toFixed(0)}" r="${(10 + R() * 3).toFixed(0)}" fill="${R() < 0.75 ? home : R() < 0.5 ? away : '#2A3350'}" opacity="${(0.55 + r * 0.05).toFixed(2)}"/>`;
  return `<defs>${vg(id + '-v')}${sky(id + '-s', '#0A1020', '#1C2640')}</defs>
    <rect width="1080" height="1920" fill="url(#${id}-s)"/>
    <path d="M0,260 L1080,220 L1080,330 L0,360 Z" fill="#2A3246" ${ol(6)}/>
    ${[160, 540, 920].map((x) => `<rect x="${x - 80}" y="${235 - (x / 1080) * 40}" width="160" height="34" rx="8" fill="#FFF6D8"/><circle cx="${x}" cy="${250 - (x / 1080) * 40}" r="230" fill="url(#lampglow)"/>`).join('')}
    <rect y="360" width="1080" height="440" fill="#1A2236"/>${crowd}
    <rect y="800" width="1080" height="90" fill="#0E1626" ${ol(6)}/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${i * 270 + 10}" y="815" width="250" height="60" rx="6" fill="${['#1E4FBF', '#FFD23F', '#1E4FBF', '#E8293B'][i]}" opacity="0.85"/>`).join('')}
    <rect y="890" width="1080" height="1030" fill="#2E8B4A"/>${Array.from({ length: 9 }, (_, i) => `<rect y="${890 + i * i * 13}" width="1080" height="${10 + i * 8}" fill="#34974F"/>`).join('')}
    <path d="M0,960 L1080,940" stroke="#FFF" stroke-width="6" opacity="0.8"/>
    ${shade(id + '-v')}`;
}

// ---------- 1960s English courtroom (assizes): oak panels, judge's bench, arms over it ----------
// Use dockFront() after a bust so he stands in the dock.
export function courtroom({ id = 'ct' } = {}) {
  const panels = Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 175}" y="420" width="145" height="330" rx="6" fill="rgba(0,0,0,0.14)" ${ol(4)}/><rect x="${30 + i * 175}" y="1040" width="145" height="260" rx="6" fill="rgba(0,0,0,0.14)" ${ol(4)}/>`).join('');
  return `<defs>${vg(id + '-v')}
      <linearGradient id="${id}-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4A2C18"/><stop offset="0.5" stop-color="#6A4224"/><stop offset="1" stop-color="#4A2C18"/></linearGradient>
      <linearGradient id="${id}-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2C8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF2C8" stop-opacity="0"/></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#${id}-w)"/>${panels}
    <path d="M0,380 L1080,380" stroke="${HINK}" stroke-width="10"/><rect y="360" width="1080" height="24" fill="#7A5232"/>
    <g transform="translate(540 230)"><path d="M-90,-110 L90,-110 L90,10 C90,70 40,110 0,130 C-40,110 -90,70 -90,10 Z" fill="#B0182C" ${ol(7)}/>
      <path d="M-90,-110 L0,-110 L0,130 C-40,110 -90,70 -90,10 Z" fill="#1A3A8A"/><path d="M-90,-110 L90,-110 L90,10 C90,70 40,110 0,130 C-40,110 -90,70 -90,10 Z" fill="none" ${ol(7)}/>
      <path d="M-60,-150 L-40,-190 L-20,-160 L0,-200 L20,-160 L40,-190 L60,-150 Z" fill="#E8B83A" ${ol(5)}/>
      <circle cx="-150" cy="0" r="50" fill="#E8B83A" ${ol(5)}/><circle cx="150" cy="0" r="50" fill="#E8E2D2" ${ol(5)}/></g>
    <path d="M60,0 L300,0 L180,1100 L-60,1100 Z" fill="url(#${id}-l)" opacity="0.35"/><path d="M780,0 L1020,0 L1140,1100 L900,1100 Z" fill="url(#${id}-l)" opacity="0.35"/>
    <rect x="200" y="640" width="680" height="200" rx="40" fill="#1E5A3A" ${ol(7)}/>
    <rect x="-20" y="800" width="1120" height="240" fill="#5A361C" ${ol(8)}/><rect x="-20" y="790" width="1120" height="34" rx="8" fill="#8A5E36" ${ol(6)}/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${20 + i * 120}" y="850" width="80" height="150" rx="8" fill="rgba(0,0,0,0.16)"/>`).join('')}
    <rect y="1300" width="1080" height="620" fill="#3A2414"/>
    ${shade(id + '-v')}`;
}
export const dockFront = (y = 1380) => `<rect x="-20" y="${y}" width="1120" height="${1940 - y}" fill="#5E3A1E" ${ol(8)}/><rect x="-20" y="${y - 20}" width="1120" height="40" rx="10" fill="#8E6238" ${ol(7)}/>
  ${Array.from({ length: 10 }, (_, i) => `<rect x="${30 + i * 110}" y="${y + 50}" width="50" height="${1900 - y - 80}" rx="20" fill="#4A2C16" ${ol(5)}/>`).join('')}`;

// ---------- prison cell (1960s): painted brick, high barred window with a light shaft, bunk + bucket ----------
// Pair with prisonBars(id) from props2d.js drawn AFTER the bust, in full-frame coords (no extra translate),
// so the bars run floor to ceiling across the whole frame and the character is clearly inside the cell.
export function prisonCell({ id = 'pc', wall = '#7E8794', floor = '#4A505C' } = {}) {
  const R = rng(7);
  let bricks = '';
  for (let r = 0; r < 26; r++) {
    const y = 40 + r * 52, off = (r % 2) * 70;
    for (let c = -1; c < 9; c++) {
      const x = off + c * 140;
      bricks += `<rect x="${x + 4}" y="${y + 4}" width="132" height="44" rx="5" fill="rgba(0,0,0,${(0.04 + R() * 0.08).toFixed(3)})"/>`;
    }
  }
  return `<defs>${vg(id + '-v')}
      <linearGradient id="${id}-l" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#EAF4FF" stop-opacity="0.6"/><stop offset="1" stop-color="#EAF4FF" stop-opacity="0"/></linearGradient></defs>
    <rect width="1080" height="1920" fill="${wall}"/>${bricks}
    <rect x="650" y="170" width="260" height="200" rx="8" fill="#BFD8EE" ${ol(8)}/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${672 + i * 62}" y="170" width="18" height="200" fill="#3A3F4A" ${ol(4)}/>`).join('')}
    <rect x="650" y="262" width="260" height="16" fill="#3A3F4A" ${ol(4)}/>
    <path d="M650,370 L910,370 L620,1500 L180,1500 Z" fill="url(#${id}-l)" opacity="0.5"/>
    <rect x="-20" y="1280" width="520" height="70" rx="10" fill="#5A606E" ${ol(7)}/><rect x="-20" y="1230" width="500" height="56" rx="24" fill="#C9CED8" ${ol(6)}/>
    <rect x="40" y="1350" width="26" height="170" fill="#3A3F4A" ${ol(5)}/><rect x="430" y="1350" width="26" height="170" fill="#3A3F4A" ${ol(5)}/>
    <path d="M810,1420 L930,1420 L915,1540 L825,1540 Z" fill="#8A909E" ${ol(6)}/>
    <rect y="1500" width="1080" height="420" fill="${floor}"/><path d="M0,1500 L1080,1500" stroke="${HINK}" stroke-width="8"/>
    ${shade(id + '-v')}`;
}
