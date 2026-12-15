// Props for the flow style: one hero prop per story (scoreboard, rulebook…) and one recurring diagram (tactics board).
import { HINK } from './hero2d.js';

const ol = `stroke="${HINK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const olt = `stroke="${HINK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

export function star(r = 10, fill = '#FCD116') {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; });
  return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
}

// national flags, 300 x 200, top-left at (0,0)
export function flag(kind) {
  if (kind === 'BAR') {
    const prong = `<path d="M-6,-58 L6,-58 L6,34 L-6,34 Z M-15,-48 L0,-74 L15,-48 Z
      M-44,-56 C-44,-18 -34,2 -8,8 L-8,20 C-44,14 -56,-18 -56,-56 Z M-58,-50 L-50,-74 L-40,-50 Z
      M44,-56 C44,-18 34,2 8,8 L8,20 C44,14 56,-18 56,-56 Z M58,-50 L50,-74 L40,-50 Z
      M-30,18 L30,18 L30,30 L-30,30 Z M-6,30 L6,30 L6,66 L-6,66 Z" fill="#111"/>`;
    return `<rect width="300" height="200" fill="#00267F"/><rect x="100" width="100" height="200" fill="#FFC726"/>
      <g transform="translate(150 100)">${prong}</g><rect width="300" height="200" fill="none" ${olt}/>`;
  }
  if (kind === 'GRN') {
    return `<rect width="300" height="200" fill="#CE1126"/>
      <polygon points="24,24 276,24 150,100" fill="#FCD116"/><polygon points="24,176 276,176 150,100" fill="#FCD116"/>
      <polygon points="24,24 24,176 150,100" fill="#007A5E"/><polygon points="276,24 276,176 150,100" fill="#007A5E"/>
      <circle cx="150" cy="100" r="30" fill="#CE1126"/><g transform="translate(150 100)">${star(22)}</g>
      ${[100, 150, 200].map((x) => `<g transform="translate(${x} 12)">${star(9)}</g><g transform="translate(${x} 188)">${star(9)}</g>`).join('')}
      <ellipse cx="60" cy="100" rx="12" ry="18" fill="#CE1126" stroke="#FCD116" stroke-width="4"/>
      <rect width="300" height="200" fill="none" ${olt}/>`;
  }
  return '';
}

// HERO PROP: the match scoreboard. Scene sets text of #id-h, #id-a, #id-clk.
export function scoreboard(id, { home = 'BAR', away = 'GRN', fh = 'BAR', fa = 'GRN' } = {}) {
  return `<g id="${id}">
    <rect x="-450" y="-170" width="900" height="340" rx="40" fill="#0E1020" ${ol}/>
    <rect x="-430" y="-150" width="860" height="300" rx="28" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3"/>
    <g transform="translate(-400 -120) scale(0.42)">${flag(fh)}</g>
    <g transform="translate(274 -120) scale(0.42)">${flag(fa)}</g>
    <text x="-337" y="60" text-anchor="middle" style="font:900 62px Inter,sans-serif" fill="#FFFFFF">${home}</text>
    <text x="337" y="60" text-anchor="middle" style="font:900 62px Inter,sans-serif" fill="#FFFFFF">${away}</text>
    <rect x="-220" y="-120" width="190" height="240" rx="24" fill="#1C2036" ${olt}/>
    <rect x="30" y="-120" width="190" height="240" rx="24" fill="#1C2036" ${olt}/>
    <path d="M-12,0 L12,0" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
    <g transform="translate(-125 0)"><g id="${id}-hg"><text id="${id}-h" y="66" text-anchor="middle" style="font:900 190px Inter,sans-serif" fill="#FFFFFF">0</text></g></g>
    <g transform="translate(125 0)"><g id="${id}-ag"><text id="${id}-a" y="66" text-anchor="middle" style="font:900 190px Inter,sans-serif" fill="#FFFFFF">0</text></g></g>
    <g transform="translate(0 210)"><g id="${id}-cg"><rect x="-120" y="-48" width="240" height="96" rx="48" fill="#FFC726" ${olt}/>
      <text id="${id}-clk" y="22" text-anchor="middle" style="font:900 60px Inter,sans-serif" fill="${HINK}">0'</text></g></g>
  </g>`;
}

// RECURRING DIAGRAM: top-down chalk pitch, Barbados attack up, their own goal at the bottom.
// Local coords: pitch x -380..380, y -600..600. Tokens/ball/arrows are positioned by the scene.
export function tacticsBoard(id, inner = '') {
  return `<g id="${id}">
    <rect x="-450" y="-680" width="900" height="1360" rx="44" fill="#7A4E26" ${ol}/>
    <rect x="-420" y="-650" width="840" height="1300" rx="26" fill="#1F5A3A"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="-420" y="${-650 + i * 162.5}" width="840" height="81" fill="rgba(255,255,255,0.04)"/>`).join('')}
    <g fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="6">
      <rect x="-380" y="-600" width="760" height="1200"/>
      <path d="M-380,0 L380,0"/><circle r="110"/>
      <rect x="-210" y="-600" width="420" height="190"/><rect x="-210" y="410" width="420" height="190"/>
      <rect x="-95" y="-600" width="190" height="70"/><rect x="-95" y="530" width="190" height="70"/>
    </g>
    <rect id="${id}-gt" x="-90" y="-640" width="180" height="40" rx="6" fill="#FFFFFF" ${olt}/>
    <rect id="${id}-gb" x="-90" y="600" width="180" height="40" rx="6" fill="#FFFFFF" ${olt}/>
    ${inner}
  </g>`;
}
export const token = (id, fill, ring = '#FFFFFF', r = 34) =>
  `<g id="${id}" transform="translate(-999 -999)"><circle r="${r + 6}" fill="rgba(0,0,0,0.3)" cy="6"/><circle r="${r}" fill="${fill}" stroke="${ring}" stroke-width="7"/></g>`;
export const chalkBall = (id) => `<g id="${id}" transform="translate(-999 -999)"><circle r="17" fill="#FFFFFF" ${olt}/><circle r="6" fill="${HINK}"/></g>`;

// close-up of a goal from the front. Scene updates #id-mesh (netMesh) and moves #id-ball.
export function netShot(id, { post = '#FFFFFF' } = {}) {
  return `<g id="${id}">
    <rect x="0" y="1420" width="1080" height="500" fill="#2E8B4A"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="0" y="${1420 + i * 84}" width="1080" height="42" fill="rgba(255,255,255,0.05)"/>`).join('')}
    <path d="M0,1500 L1080,1500" stroke="rgba(255,255,255,0.85)" stroke-width="10"/>
    <path id="${id}-mesh" d="" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="4"/>
    <rect x="96" y="380" width="44" height="1124" rx="10" fill="${post}" ${ol}/>
    <rect x="940" y="380" width="44" height="1124" rx="10" fill="${post}" ${ol}/>
    <rect x="96" y="380" width="888" height="44" rx="10" fill="${post}" ${ol}/>
    <g id="${id}-ball" transform="translate(-999 -999)"></g>
  </g>`;
}
// net mesh bulged around (hx, hy) after hitT
export function netMesh(t, hitT, hx = 540, hy = 900) {
  const k = t - hitT;
  const amp = k > 0 ? 130 * Math.exp(-k * 3.2) * Math.cos(k * 9) : 0;
  const bump = (x, y) => { const d2 = ((x - hx) ** 2 + (y - hy) ** 2) / (260 ** 2); return amp * Math.exp(-d2); };
  const out = [];
  for (let x = 140; x <= 940; x += 50) { let d = ''; for (let y = 424; y <= 1500; y += 30) { const b = bump(x, y); d += `${d ? 'L' : 'M'}${(x + (x - hx) * b / 900).toFixed(1)},${(y + (y - hy) * b / 900 - b * 0.2).toFixed(1)}`; } out.push(d); }
  for (let y = 424; y <= 1500; y += 50) { let d = ''; for (let x = 140; x <= 940; x += 30) { const b = bump(x, y); d += `${d ? 'L' : 'M'}${(x + (x - hx) * b / 900).toFixed(1)},${(y + (y - hy) * b / 900 - b * 0.2).toFixed(1)}`; } out.push(d); }
  return out.join(' ');
}
export function bigBall(r = 60, gold = false) {
  const c = gold ? '#FFD34A' : '#FFFFFF', p = gold ? '#9A6A08' : HINK;
  const pent = (cx, cy, s) => `<polygon points="${Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `${(cx + Math.cos(a) * s).toFixed(1)},${(cy + Math.sin(a) * s).toFixed(1)}`; }).join(' ')}" fill="${p}"/>`;
  return `<circle r="${r}" fill="${c}" ${ol}/>${pent(0, 0, r * 0.3)}${[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return pent(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, r * 0.2); }).join('')}
    <path d="M${-r * 0.5},${-r * 0.62} A${r * 0.8},${r * 0.8} 0 0 1 ${r * 0.3},${-r * 0.78}" stroke="rgba(255,255,255,0.7)" stroke-width="${r * 0.1}" fill="none" stroke-linecap="round"/>`;
}

export function stopwatch(id) {
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="M${(Math.sin(a) * 200).toFixed(1)},${(-Math.cos(a) * 200).toFixed(1)} L${(Math.sin(a) * 230).toFixed(1)},${(-Math.cos(a) * 230).toFixed(1)}" stroke="${HINK}" stroke-width="${i % 3 ? 6 : 12}" stroke-linecap="round"/>`; }).join('');
  return `<g id="${id}">
    <rect x="-40" y="-330" width="80" height="70" rx="12" fill="#C9CED8" ${ol}/><rect x="-70" y="-360" width="140" height="44" rx="14" fill="#E54B4B" ${ol}/>
    <circle r="270" fill="#E54B4B" ${ol}/><circle r="245" fill="#FFF7EA" ${olt}/>${ticks}
    <path id="${id}-arc" d="" fill="rgba(229,75,75,0.25)"/>
    <g id="${id}-hand"><path d="M0,30 L0,-200" stroke="${HINK}" stroke-width="14" stroke-linecap="round"/></g>
    <circle r="22" fill="${HINK}"/>
    <text id="${id}-txt" y="130" text-anchor="middle" style="font:900 80px Inter,sans-serif" fill="${HINK}"></text>
  </g>`;
}
export function arcPath(frac, r = 245) {
  if (frac <= 0) return '';
  const f = Math.min(0.9999, frac), a = f * Math.PI * 2;
  return `M0,0 L0,${-r} A${r},${r} 0 ${f > 0.5 ? 1 : 0} 1 ${(Math.sin(a) * r).toFixed(1)},${(-Math.cos(a) * r).toFixed(1)} Z`;
}

// HERO PROP 2: the rulebook. #id-hl is the highlighter (scale its width), #id-rule the highlighted line.
export function rulebook(id, { mark = '×2', markCol = '#FFC726' } = {}) {
  const lines = (x0, ys) => ys.map((y, i) => `<path d="M${x0},${y} L${x0 + 300 - (i % 3) * 50},${y}" stroke="rgba(40,30,20,0.45)" stroke-width="10" stroke-linecap="round"/>`).join('');
  return `<g id="${id}">
    <path d="M-430,-330 L430,-330 L440,330 L-440,330 Z" fill="#A3242E" ${ol}/>
    <path d="M-400,-300 C-250,-330 -80,-320 0,-290 L0,300 C-80,270 -250,262 -400,290 Z" fill="#FFF6E2" ${ol}/>
    <path d="M400,-300 C250,-330 80,-320 0,-290 L0,300 C80,270 250,262 400,290 Z" fill="#FFF6E2" ${ol}/>
    <path d="M0,-290 L0,300" stroke="rgba(0,0,0,0.2)" stroke-width="16"/>
    ${lines(-350, [-220, -170, -120, -70, -20, 30, 80, 130, 180])}
    ${lines(50, [-220, -170, -120])}
    <rect id="${id}-hl" x="40" y="-60" width="330" height="100" rx="12" fill="${markCol}" opacity="0.75" style="transform-box:fill-box;transform-origin:0 50%"/>
    <text id="${id}-rule" x="205" y="22" text-anchor="middle" style="font:900 96px Inter,sans-serif" fill="${HINK}">${mark}</text>
    ${lines(50, [110, 160, 210])}
  </g>`;
}

export const banSign = (r = 200, col = '#E8293B') =>
  `<circle r="${r}" fill="none" stroke="${HINK}" stroke-width="${r * 0.26}"/><circle r="${r}" fill="none" stroke="${col}" stroke-width="${r * 0.18}"/>
   <path d="M${-r * 0.7},${-r * 0.7} L${r * 0.7},${r * 0.7}" stroke="${HINK}" stroke-width="${r * 0.26}"/><path d="M${-r * 0.7},${-r * 0.7} L${r * 0.7},${r * 0.7}" stroke="${col}" stroke-width="${r * 0.18}"/>`;
export const checkBadge = (r = 160, col = '#2FBF6B') =>
  `<circle r="${r}" fill="${col}" ${ol}/><path d="M${-r * 0.45},0 L${-r * 0.12},${r * 0.34} L${r * 0.5},${-r * 0.36}" stroke="#FFFFFF" stroke-width="${r * 0.18}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
export const crossBadge = (r = 160, col = '#E8293B') =>
  `<circle r="${r}" fill="${col}" ${ol}/><path d="M${-r * 0.4},${-r * 0.4} L${r * 0.4},${r * 0.4} M${r * 0.4},${-r * 0.4} L${-r * 0.4},${r * 0.4}" stroke="#FFFFFF" stroke-width="${r * 0.18}" stroke-linecap="round"/>`;
export const warnSign = (s = 1) =>
  `<g transform="scale(${s})"><path d="M0,-230 L230,170 L-230,170 Z" fill="#FFC726" ${ol} style="stroke-width:14"/><path d="M0,-90 L0,50" stroke="${HINK}" stroke-width="40" stroke-linecap="round"/><circle cy="115" r="24" fill="${HINK}"/></g>`;
export const gavel = () =>
  `<g id="gv-head"><g transform="rotate(-35)"><rect x="-30" y="-20" width="60" height="330" rx="20" fill="#8A5A2E" ${ol}/>
   <rect x="-130" y="-120" width="260" height="120" rx="30" fill="#A86A34" ${ol}/><rect x="-150" y="-110" width="40" height="100" rx="12" fill="#D9B070" ${olt}/><rect x="110" y="-110" width="40" height="100" rx="12" fill="#D9B070" ${olt}/></g></g>`;
export const block = () => `<rect x="-170" y="0" width="340" height="70" rx="20" fill="#8A5A2E" ${ol}/><rect x="-130" y="-40" width="260" height="50" rx="14" fill="#A86A34" ${ol}/>`;
export const bulb = () =>
  `<circle cy="-40" r="150" fill="#FFE27A" ${ol}/><path d="M-60,110 L60,110 L50,170 L-50,170 Z" fill="#C9CED8" ${ol}/><path d="M-40,-40 L-10,30 L10,-30 L40,40" stroke="#E0A020" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
export const qmark = (size = 420, fill = '#FFFFFF') =>
  `<text y="${size * 0.36}" text-anchor="middle" style="font:900 ${size}px Inter,sans-serif;paint-order:stroke;stroke:${HINK};stroke-width:${size * 0.06}px;stroke-linejoin:round" fill="${fill}">?</text>`;
export const bigNum = (txt, size = 300, fill = '#FFFFFF') =>
  `<text y="${size * 0.36}" text-anchor="middle" style="font:900 ${size}px Inter,sans-serif;paint-order:stroke;stroke:${HINK};stroke-width:${size * 0.05}px;stroke-linejoin:round" fill="${fill}">${txt}</text>`;
