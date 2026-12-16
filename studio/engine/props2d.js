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
export function scoreboard(id, { home = 'BAR', away = 'GRN', fh = 'BAR', fa = 'GRN', lh = '', la = '' } = {}) {
  // lh/la: optional crest markup (drawn in a 126 x 126 box) instead of flags
  return `<g id="${id}">
    <rect x="-450" y="-170" width="900" height="340" rx="40" fill="#0E1020" ${ol}/>
    <rect x="-430" y="-150" width="860" height="300" rx="28" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3"/>
    ${lh ? `<g transform="translate(-400 -140)">${lh}</g>` : `<g transform="translate(-400 -120) scale(0.42)">${flag(fh)}</g>`}
    ${la ? `<g transform="translate(274 -140)">${la}</g>` : `<g transform="translate(274 -120) scale(0.42)">${flag(fa)}</g>`}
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

// ---------- money + scandal props (005) ----------
const NOTE = '#7FC98B', NOTE_D = '#3E8A52';
// one banknote, 360 x 180, centred
export const banknote = (v = '500', c = NOTE, d = NOTE_D) =>
  `<rect x="-180" y="-90" width="360" height="180" rx="16" fill="${c}" ${ol}/><rect x="-158" y="-68" width="316" height="136" rx="10" fill="none" stroke="${d}" stroke-width="5"/>
   <circle r="48" fill="${d}" opacity="0.35"/><text y="20" text-anchor="middle" style="font:900 60px Inter,sans-serif" fill="${d}">€</text>
   <text x="-122" y="-26" text-anchor="middle" style="font:900 34px Inter,sans-serif" fill="${d}">${v}</text><text x="122" y="52" text-anchor="middle" style="font:900 34px Inter,sans-serif" fill="${d}">${v}</text>`;
// a banded stack of notes; n layers drawn bottom up
export function cashStack(n = 6) {
  let o = '';
  for (let i = 0; i < n; i++) o += `<g transform="translate(${(i % 2) * 6 - 3} ${-i * 22})"><rect x="-180" y="-60" width="360" height="120" rx="14" fill="${i % 2 ? NOTE : '#8ED39A'}" ${ol}/></g>`;
  const top = -(n - 1) * 22;
  return `${o}<g transform="translate(0 ${top})"><rect x="-180" y="-60" width="360" height="120" rx="14" fill="${NOTE}" ${ol}/><circle r="36" fill="${NOTE_D}" opacity="0.35"/>
    <text y="16" text-anchor="middle" style="font:900 46px Inter,sans-serif" fill="${NOTE_D}">€</text></g>
    <rect x="-40" y="${top - 64}" width="80" height="${(n - 1) * 22 + 128}" fill="#E9D7A8" ${olt}/>`;
}
// brown envelope with cash poking out; #id-flap can be rotated open
export function envelope(id) {
  return `<g id="${id}"><g transform="translate(0 -40)"><g id="${id}-cash">${banknote('500')}</g></g>
    <rect x="-230" y="-140" width="460" height="300" rx="18" fill="#C8955A" ${ol}/>
    <path d="M-230,160 L0,10 L230,160" fill="none" stroke="rgba(80,40,10,0.35)" stroke-width="7"/>
    <g id="${id}-flap"><path d="M-230,-140 L0,40 L230,-140 Z" fill="#B6824A" ${ol}/></g></g>`;
}
// betting slip; scene fills #id-l0..2 text and #id-win
export function betSlip(id, lines = ['PADERBORN WIN', 'ODDS', '']) {
  return `<g id="${id}"><path d="M-220,-330 L220,-330 L220,300 ${Array.from({ length: 11 }, (_, i) => `L${220 - i * 44 - 22},${i % 2 ? 300 : 330}`).join(' ')} L-220,300 Z" fill="#FFFDF4" ${ol}/>
    <rect x="-220" y="-330" width="440" height="90" fill="#E8293B" ${olt}/><text y="-268" text-anchor="middle" style="font:900 50px Inter,sans-serif" fill="#FFFFFF">BET</text>
    ${lines.map((l, i) => `<text id="${id}-l${i}" x="-180" y="${-160 + i * 90}" style="font:800 44px 'Courier New',monospace" fill="${HINK}">${l}</text>`).join('')}
    <path d="M-180,120 L180,120" stroke="${HINK}" stroke-width="4" stroke-dasharray="14 10"/>
    <text id="${id}-win" x="180" y="220" text-anchor="end" style="font:900 72px Inter,sans-serif" fill="#2FBF6B"></text></g>`;
}
// flat-screen TV; #id-screen is the screen fill group
export function plasmaTV(id) {
  return `<g id="${id}"><rect x="-400" y="-250" width="800" height="470" rx="26" fill="#1A1C24" ${ol}/>
    <g id="${id}-screen"><rect x="-370" y="-222" width="740" height="414" rx="10" fill="#2E5BD8"/>
    <path d="M-370,-222 L-120,-222 L-370,120 Z" fill="rgba(255,255,255,0.12)"/></g>
    <path d="M-60,220 L60,220 L100,320 L-100,320 Z" fill="#2A2D38" ${ol}/><rect x="-220" y="310" width="440" height="40" rx="14" fill="#2A2D38" ${ol}/></g>`;
}
// referee card held up (rotate the parent)
export const refCard = (col = '#E8293B') => `<rect x="-110" y="-160" width="220" height="320" rx="22" fill="${col}" ${ol}/><path d="M-80,-130 L-80,40" stroke="rgba(255,255,255,0.35)" stroke-width="18" stroke-linecap="round"/>`;
export const whistle = () =>
  `<path d="M-150,-60 L60,-60 A90,90 0 1 1 60,110 L-60,110 L-150,30 Z" fill="#C9CED8" ${ol}/><circle cx="60" cy="25" r="40" fill="#8A909E" ${olt}/><rect x="-170" y="-80" width="60" height="70" rx="12" fill="#C9CED8" ${ol}/>`;
// prison bars across the whole card (1080 x 1920 space)
export const prisonBars = (id) =>
  `<g id="${id}">${Array.from({ length: 7 }, (_, i) => `<rect x="${60 + i * 160}" y="-40" width="44" height="2000" rx="18" fill="#5A606E" ${ol}/><rect x="${70 + i * 160}" y="-40" width="10" height="2000" fill="rgba(255,255,255,0.25)"/>`).join('')}
   <rect x="-20" y="300" width="1120" height="50" rx="18" fill="#5A606E" ${ol}/><rect x="-20" y="1500" width="1120" height="50" rx="18" fill="#5A606E" ${ol}/></g>`;
// chess king piece (the Café King), base at y=0, ~360 tall
export const chessKing = (fill = '#15121C', hi = '#FFD23F') =>
  `<path d="M-130,0 L130,0 L110,-50 L-110,-50 Z" fill="${fill}" ${ol} style="stroke:${hi}"/>
   <path d="M-80,-50 C-70,-140 -60,-200 -90,-230 L90,-230 C60,-200 70,-140 80,-50 Z" fill="${fill}" ${ol} style="stroke:${hi}"/>
   <path d="M-100,-230 L100,-230 L80,-270 L-80,-270 Z" fill="${fill}" ${ol} style="stroke:${hi}"/>
   <path d="M-14,-270 L14,-270 L14,-300 L36,-300 L36,-326 L14,-326 L14,-350 L-14,-350 L-14,-326 L-36,-326 L-36,-300 L-14,-300 Z" fill="${hi}" ${olt}/>`;
// magnifying glass, lens centred at 0,0
export const magnifier = (r = 150) =>
  `<g transform="rotate(40)"><rect x="-26" y="${r}" width="52" height="${r * 1.4}" rx="22" fill="#6A3E1E" ${ol}/></g>
   <circle r="${r}" fill="rgba(180,230,255,0.25)" stroke="${HINK}" stroke-width="${r * 0.16}"/><circle r="${r}" fill="none" stroke="#C9CED8" stroke-width="${r * 0.09}"/>
   <path d="M${-r * 0.5},${-r * 0.3} A${r * 0.6},${r * 0.6} 0 0 1 ${-r * 0.1},${-r * 0.62}" stroke="rgba(255,255,255,0.7)" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`;
// RECURRING DIAGRAM idea: three nodes on a loop with arrows (money loop). Scene draws arrows with drawOn on #id-a0..2.
export function moneyLoop(id, nodes) {
  const R = 300, pos = nodes.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / nodes.length; return [Math.cos(a) * R, Math.sin(a) * R]; });
  const arrows = pos.map((p, i) => {
    const q = pos[(i + 1) % pos.length];
    const a0 = Math.atan2(p[1], p[0]) + 0.42, a1 = Math.atan2(q[1], q[0]) - 0.42 + (i === pos.length - 1 ? Math.PI * 2 : 0);
    const x0 = Math.cos(a0) * R, y0 = Math.sin(a0) * R, x1 = Math.cos(a1) * R, y1 = Math.sin(a1) * R;
    return `<path id="${id}-a${i}" pathLength="1" d="M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="#FFD23F" stroke-width="16" stroke-linecap="round" stroke-dasharray="1" marker-end="url(#${id}-ah)"/>`;
  }).join('');
  return `<g id="${id}"><defs><marker id="${id}-ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#FFD23F"/></marker></defs>
    <circle r="${R}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="4" stroke-dasharray="10 16"/>${arrows}
    ${nodes.map((n, i) => `<g transform="translate(${pos[i][0].toFixed(1)} ${pos[i][1].toFixed(1)})"><g id="${id}-n${i}"><circle r="130" fill="#1C2036" ${ol} style="stroke:#FFD23F;stroke-width:8"/>${n}</g></g>`).join('')}
    <g id="${id}-mid"></g></g>`;
}
