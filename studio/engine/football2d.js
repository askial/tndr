// Flat 2D football kit: night-stadium backgrounds, player busts, trophies, icons.
// Look: thick dark outlines, cel shading (one hard shadow tone), bold colours, mood particles.
// Everything returns SVG markup strings; animate the groups with engine/motion.js.
//
// Rights: club colours + real crests/league logo (user decision 2026-12-14). No sponsors or broadcast footage.

export const INK = '#0B0F1A';
export const C = {
  ink: INK, night1: '#0D1626', night2: '#1C3050', gold: '#FFC93C', red: '#E63946', sky: '#6CABDD',
  white: '#F7F7F2', navy: '#1B2A4A', green: '#2FA35B', grey: '#8C96A8',
};

// Club / league logo from studio/assets/logos (user decision 2026-12-14: real logos allowed; see Lessons).
// Centred at (x, y), fitted inside a size×size box. `href` is a path relative to the scene.
export const logo = (href, size = 120, x = 0, y = 0) =>
  `<image href="${href}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet"/>`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------- background ----------
// Night stadium: gradient sky, floodlight beams, crowd band, pitch strip.
export function stadiumBg({ w = 1080, h = 1920, id = 'bg' } = {}) {
  const crowd = [];
  for (let x = -20; x < w + 40; x += 34) {
    const y = 1500 + ((x * 7919) % 23);
    crowd.push(`<circle cx="${x}" cy="${y}" r="22"/><rect x="${x - 20}" y="${y + 10}" width="40" height="60" rx="14"/>`);
  }
  return `
  <defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.night1}"/><stop offset="1" stop-color="${C.night2}"/>
    </linearGradient>
    <linearGradient id="${id}-beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.32"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${id}-glow" cx="0.5" cy="0.42" r="0.55">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.16"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g id="${id}">
    <rect width="${w}" height="${h}" fill="url(#${id}-sky)"/>
    <rect width="${w}" height="${h}" fill="url(#${id}-glow)"/>
    <g id="${id}-beams">
      <polygon points="80,140 170,120 640,1500 260,1500" fill="url(#${id}-beam)"/>
      <polygon points="910,120 1000,140 820,1500 440,1500" fill="url(#${id}-beam)"/>
    </g>
    <g fill="#FFFFFF"><rect x="60" y="100" width="130" height="44" rx="8"/><rect x="890" y="100" width="130" height="44" rx="8"/></g>
    <g fill="#0A111E" opacity="0.95">${crowd.join('')}</g>
    <rect x="0" y="1560" width="${w}" height="${h - 1560}" fill="#0A111E"/>
    <rect x="0" y="1600" width="${w}" height="${h - 1600}" fill="${C.green}" opacity="0.35"/>
    <g id="${id}-specks"></g>
  </g>`;
}

// ---------- player bust ----------
// Origin = bottom-centre of the bust. ~560 wide, ~760 tall.
// kit: { type: 'solid'|'stripes'|'halves'|'sash', c1, c2, collar }
// hair: 'short'|'bun'|'crop'|'swept'|'none'; hairColor; skin; shade (cel shadow tone)
export function bust(o = {}) {
  const id = o.id || 'p' + Math.round(Math.random() * 1e6);
  const kit = { type: 'solid', c1: C.sky, c2: C.white, collar: C.white, ...(o.kit || {}) };
  const skin = o.skin || '#F2C4A0';
  const shade = o.shade || 'rgba(60,30,40,0.22)';
  const hairC = o.hairColor || '#3A2A20';
  // name tag sized to the text (Inter Black 44px ≈ 30px per char incl. tracking)
  const lw = o.label ? Math.max(200, o.label.length * 31 + 60) : 0;
  const label = o.label ? `<g transform="translate(0 40)"><rect x="${-lw / 2}" y="0" width="${lw}" height="70" rx="16" fill="${INK}"/><text x="0" y="50" text-anchor="middle" class="tag">${esc(o.label)}</text></g>` : '';

  // torso shape
  const torso = `M-270,0 C-270,-170 -220,-250 -110,-280 L110,-280 C220,-250 270,-170 270,0 Z`;
  let pattern = '';
  if (kit.type === 'stripes') {
    for (let x = -270; x < 270; x += 90) pattern += `<rect x="${x + 45}" y="-300" width="45" height="320" fill="${kit.c2}"/>`;
  } else if (kit.type === 'halves') {
    pattern = `<rect x="0" y="-300" width="280" height="320" fill="${kit.c2}"/>`;
  } else if (kit.type === 'sash') {
    pattern = `<polygon points="-270,-120 -170,-300 -90,-300 -270,40" fill="${kit.c2}"/>`;
  }
  const number = o.number ? `<text x="0" y="-80" text-anchor="middle" class="kitnum" fill="${kit.numColor || kit.c2}">${o.number}</text>` : '';

  const hairs = {
    short: `<path d="M-150,-560 C-160,-690 -60,-740 10,-735 C110,-730 170,-670 150,-560 C120,-610 60,-640 0,-640 C-60,-640 -120,-615 -150,-560 Z" fill="${hairC}" class="ol"/>`,
    crop: `<path d="M-148,-575 C-150,-680 -70,-720 0,-720 C80,-720 150,-680 148,-575 C110,-630 50,-650 0,-650 C-50,-650 -110,-630 -148,-575 Z" fill="${hairC}" class="ol"/>`,
    swept: `<path d="M-155,-560 C-175,-700 -40,-760 40,-745 C140,-728 185,-650 150,-560 C120,-640 30,-670 -40,-640 C-90,-620 -130,-600 -155,-560 Z" fill="${hairC}" class="ol"/><path d="M-60,-690 C0,-710 80,-700 120,-660" stroke="rgba(0,0,0,0.25)" stroke-width="8" fill="none"/>`,
    // long hair pulled back into a top bun (the "Viking striker" look)
    bun: `<ellipse cx="10" cy="-760" rx="62" ry="50" fill="${hairC}" class="ol"/>
          <path d="M-152,-555 C-165,-690 -70,-735 5,-732 C95,-730 168,-680 152,-555 C140,-625 80,-660 5,-662 C-70,-660 -135,-625 -152,-555 Z" fill="${hairC}" class="ol"/>
          <path d="M-70,-700 C-30,-690 40,-690 90,-700 M-40,-720 C0,-735 50,-735 80,-722" stroke="rgba(120,80,20,0.35)" stroke-width="7" fill="none"/>`,
    // close buzz cut (Andy Cole, 90s)
    buzz: `<path d="M-146,-585 C-146,-690 -70,-712 0,-712 C80,-712 146,-690 146,-585 C120,-628 60,-646 0,-646 C-60,-646 -120,-628 -146,-585 Z" fill="${hairC}" class="ol-thin"/>
           <path d="M-110,-640 L-100,-655 M-60,-670 L-50,-684 M0,-680 L5,-694 M60,-670 L66,-684 M110,-640 L118,-654" stroke="rgba(255,255,255,0.18)" stroke-width="6"/>`,
    // short with a side parting, volume swept to one side (Lewandowski, Shearer)
    sidepart: `<path d="M-152,-555 C-168,-690 -60,-748 20,-742 C120,-735 175,-668 152,-560 C140,-612 110,-640 60,-652 C20,-640 -40,-628 -80,-618 C-110,-605 -135,-585 -152,-555 Z" fill="${hairC}" class="ol"/>
               <path d="M-75,-735 C-70,-700 -66,-670 -62,-640" stroke="rgba(0,0,0,0.35)" stroke-width="7" fill="none"/>
               <path d="M-40,-700 C20,-712 90,-700 130,-660" stroke="rgba(255,255,255,0.2)" stroke-width="8" fill="none"/>`,
    // longer shaggy hair with a fringe over the forehead and over the ears (Messi, 2011/12)
    shaggy: `<path d="M-160,-470 C-185,-640 -90,-745 10,-742 C120,-740 190,-650 162,-470 C150,-520 140,-560 130,-575 C110,-590 95,-560 80,-590 C60,-575 40,-560 20,-590 C0,-570 -25,-565 -45,-592 C-60,-570 -85,-565 -100,-590 C-115,-575 -135,-560 -145,-540 Z" fill="${hairC}" class="ol"/>
             <path d="M-90,-700 C-40,-720 40,-720 100,-690 M-120,-650 C-80,-670 -30,-675 10,-668" stroke="rgba(255,255,255,0.16)" stroke-width="7" fill="none"/>`,
    // big curly afro (Salah). The cloud itself is in hairBack (drawn behind the head).
    afro: `<path d="M-152,-540 C-160,-660 -80,-708 0,-708 C80,-708 160,-660 152,-540 C140,-585 110,-612 70,-606 C40,-622 -40,-622 -70,-606 C-110,-612 -140,-585 -152,-540 Z" fill="${hairC}" class="ol"/>
           ${[[-90, -660], [-30, -680], [40, -676], [100, -650], [-120, -600], [125, -598]].map(([x, y]) => `<path d="M${x - 14},${y} a14,14 0 0 1 28,0" stroke="rgba(255,255,255,0.18)" stroke-width="5" fill="none"/>`).join('')}`,
    none: '',
  };
  // hair that sits BEHIND the head (afro volume)
  const afroPts = Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (1.08 - 1.16 * i / 14); return [Math.cos(a) * 205, -585 - Math.sin(a) * 215]; });
  const hairBack = o.hair === 'afro'
    ? `<g>${afroPts.map(([x, y]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="74" fill="${hairC}" class="ol"/>`).join('')}
       <ellipse cx="0" cy="-600" rx="205" ry="190" fill="${hairC}"/>
       ${afroPts.filter((_, i) => i % 2).map(([x, y]) => `<path d="M${(x * 0.85 - 16).toFixed(0)},${(y * 0.98 + 30).toFixed(0)} a16,16 0 0 1 32,0" stroke="rgba(255,255,255,0.15)" stroke-width="6" fill="none"/>`).join('')}</g>`
    : '';
  const browW = o.brows === 'thick' ? 24 : 16;
  const brows = o.angry === false
    ? `<path d="M-95,-545 L-30,-548 M30,-548 L95,-545" class="brow"/>`
    : `<path d="M-100,-558 L-28,-535 M28,-535 L100,-558" class="brow"/>`;

  return `
  <g id="${id}" class="bust">
    <defs>
      <clipPath id="${id}-torso"><path d="${torso}"/></clipPath>
      <clipPath id="${id}-head"><path d="M-150,-560 C-155,-700 155,-700 150,-560 L140,-430 C120,-330 60,-300 0,-298 C-60,-300 -120,-330 -140,-430 Z"/></clipPath>
    </defs>
    <!-- torso + kit -->
    <path d="${torso}" fill="${kit.c1}"/>
    <g clip-path="url(#${id}-torso)">${pattern}
      <path d="M40,-280 C140,-250 220,-190 270,0 L270,20 L120,20 Z" fill="rgba(0,0,0,0.16)"/></g>
    <path d="${torso}" class="ol" fill="none"/>
    ${number}
    ${o.crest ? logo(o.crest, 92, 150, -175) : ''}
    <!-- neck + collar -->
    <path d="M-62,-330 L-62,-262 C-30,-240 30,-240 62,-262 L62,-330 Z" fill="${skin}" class="ol"/>
    <path d="M-70,-268 C-30,-232 30,-232 70,-268 L95,-278 C50,-215 -50,-215 -95,-278 Z" fill="${kit.collar}" class="ol"/>
    ${hairBack}
    <!-- ears -->
    <ellipse cx="-150" cy="-470" rx="26" ry="40" fill="${skin}" class="ol"/>
    <ellipse cx="150" cy="-470" rx="26" ry="40" fill="${skin}" class="ol"/>
    <!-- head -->
    <path d="M-150,-560 C-155,-700 155,-700 150,-560 L140,-430 C120,-330 60,-300 0,-298 C-60,-300 -120,-330 -140,-430 Z" fill="${skin}"/>
    <g clip-path="url(#${id}-head)"><path d="M40,-720 C170,-650 175,-470 120,-330 L200,-300 L200,-720 Z" fill="${shade}"/></g>
    <path d="M-150,-560 C-155,-700 155,-700 150,-560 L140,-430 C120,-330 60,-300 0,-298 C-60,-300 -120,-330 -140,-430 Z" class="ol" fill="none"/>
    ${hairs[o.hair || 'short']}
    <!-- face -->
    ${brows.replace('class="brow"', `class="brow" style="stroke-width:${browW}px"`)}
    <g class="eyes">
      <path d="M-100,-500 C-80,-525 -40,-525 -25,-500 C-45,-488 -80,-488 -100,-500 Z" fill="#FFFFFF" class="ol-thin"/>
      <path d="M100,-500 C80,-525 40,-525 25,-500 C45,-488 80,-488 100,-500 Z" fill="#FFFFFF" class="ol-thin"/>
      <circle cx="-60" cy="-503" r="13" fill="${o.eyeColor || '#2B4A6F'}"/><circle cx="60" cy="-503" r="13" fill="${o.eyeColor || '#2B4A6F'}"/>
      <circle cx="-60" cy="-503" r="6" fill="${INK}"/><circle cx="60" cy="-503" r="6" fill="${INK}"/>
      <circle cx="-55" cy="-508" r="3.5" fill="#FFF"/><circle cx="65" cy="-508" r="3.5" fill="#FFF"/>
    </g>
    <path d="M-8,-470 L-22,-410 L8,-405" class="ol-thin" fill="none"/>
    ${o.glasses ? `<g fill="rgba(255,255,255,0.18)" stroke="${INK}" stroke-width="9"><rect x="-108" y="-545" width="100" height="72" rx="22"/><rect x="12" y="-545" width="100" height="72" rx="22"/><path d="M-8,-515 C0,-525 4,-525 12,-515" fill="none"/></g>` : ''}
    <path d="M-38,-362 C-12,-352 14,-352 38,-362" class="ol-thin" fill="none"/>
    ${o.beard === 'full' ? `
      <path d="M-147,-500 C-150,-380 -100,-285 0,-278 C100,-285 150,-380 147,-500 L128,-500 C122,-430 95,-395 55,-398 C30,-410 -30,-410 -55,-398 C-95,-395 -122,-430 -128,-500 Z" fill="${hairC}" class="ol-thin"/>
      <path d="M-62,-388 C-35,-408 35,-408 62,-388 C40,-372 -40,-372 -62,-388 Z" fill="${hairC}"/>
      <ellipse cx="0" cy="-356" rx="30" ry="10" fill="#8C4A3C"/>`
    : o.beard === 'tache' ? `<path d="M-70,-372 C-50,-402 -10,-398 0,-386 C10,-398 50,-402 70,-372 C88,-350 100,-372 96,-390 C104,-360 84,-340 62,-358 C40,-376 -40,-376 -62,-358 C-84,-340 -104,-360 -96,-390 C-100,-372 -88,-350 -70,-372 Z" fill="${hairC}" class="ol-thin"/>`
    : o.beard === 'stubble' ? `<path d="M-130,-430 C-110,-330 -40,-300 0,-298 C40,-300 110,-330 130,-430 C90,-370 50,-350 0,-350 C-50,-350 -90,-370 -130,-430 Z" fill="${hairC}" opacity="0.3"/>`
    : o.beard ? `<path d="M-120,-420 C-100,-330 -40,-300 0,-298 C40,-300 100,-330 120,-420 C90,-360 50,-345 0,-345 C-50,-345 -90,-360 -120,-420 Z" fill="${hairC}" opacity="0.55"/>` : ''}
    ${label}
  </g>`;
}

// Silhouette version (mystery player): same shape, flat dark fill + rim light.
export function silhouette({ id = 'sil', hair = 'bun' } = {}) {
  return bust({ id, hair, kit: { type: 'solid', c1: '#111827', collar: '#111827' }, skin: '#111827', hairColor: '#111827', shade: 'rgba(0,0,0,0)', eyeColor: '#111827' })
    .replace('<g class="eyes">', '<g class="eyes" opacity="0">');
}

export function trophy({ c = C.gold } = {}) {
  return `<g class="trophy">
    <path d="M-85,-270 C-155,-275 -150,-175 -62,-165 M85,-270 C155,-275 150,-175 62,-165" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path d="M-85,-270 C-155,-275 -150,-175 -62,-165 M85,-270 C155,-275 150,-175 62,-165" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M-90,-300 L90,-300 C90,-180 50,-120 0,-110 C-50,-120 -90,-180 -90,-300 Z" fill="${c}" class="ol"/>
    <rect x="-18" y="-112" width="36" height="60" fill="${c}" class="ol"/>
    <rect x="-70" y="-55" width="140" height="55" rx="8" fill="${c}" class="ol"/>
    <path d="M-50,-280 C-50,-200 -30,-160 -10,-140" stroke="#FFF" stroke-opacity="0.5" stroke-width="10" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function ball(r = 40) {
  const s = r / 40;
  return `<g class="ball" transform="scale(${s})"><circle r="40" fill="#FFF" class="ol-thin"/>
    <polygon points="0,-14 13,-4 8,12 -8,12 -13,-4" fill="${INK}"/>
    <path d="M0,-14 L0,-38 M13,-4 L36,-12 M8,12 L22,32 M-8,12 L-22,32 M-13,-4 L-36,-12" stroke="${INK}" stroke-width="4"/></g>`;
}

// Big outlined number / word, centred at origin.
export function bigText(txt, { size = 260, fill = C.white, cls = 'big' } = {}) {
  return `<text class="${cls}" text-anchor="middle" dominant-baseline="central" style="font-size:${size}px" fill="${fill}">${esc(txt)}</text>`;
}

export const footballCss = `
  .ol { stroke: ${INK}; stroke-width: 9; stroke-linejoin: round; stroke-linecap: round; }
  .ol-thin { stroke: ${INK}; stroke-width: 6; stroke-linejoin: round; stroke-linecap: round; }
  .brow { stroke: ${INK}; stroke-width: 16; stroke-linecap: round; fill: none; }
  .tag { font: 900 44px Inter, sans-serif; fill: #FFF; letter-spacing: 2px; }
  .kitnum { font: 900 120px Inter, sans-serif; stroke: ${INK}; stroke-width: 6; paint-order: stroke; }
  .big { font-family: Inter, sans-serif; font-weight: 900; stroke: ${INK}; stroke-width: 18; paint-order: stroke fill; letter-spacing: -4px; }
  .mid { font-family: Inter, sans-serif; font-weight: 900; stroke: ${INK}; stroke-width: 12; paint-order: stroke fill; letter-spacing: -2px; }
  .small { font-family: Inter, sans-serif; font-weight: 800; stroke: ${INK}; stroke-width: 8; paint-order: stroke fill; }
`;

// =====================================================================
// FULL-BODY PLAYER RIG (side view, facing right) + match/stage backgrounds
// =====================================================================
// figure(o) builds the parts; posePlayer(id, pose) moves them each frame.
// Hip at (0,0); ground at y = +150 when standing. Scale the parent group (~2x).

const seg = (len, w, col, extra = '') =>
  `<rect x="${-w / 2}" y="${-w / 2}" width="${w}" height="${len + w}" rx="${w / 2}" fill="${col}" class="ol-thin"/>${extra}`;

export function figure(o = {}) {
  const id = o.id;
  const kit = { type: 'solid', c1: C.sky, c2: '#FFFFFF', shorts: '#FFFFFF', socks: o.kit?.c1 || C.sky, ...(o.kit || {}) };
  const skin = o.skin || '#F2C4A0', hairC = o.hairColor || '#3A2A20', boot = o.boot || '#111';
  // torso (side view): hip (0,0) up to shoulder (0,-120)
  let pattern = '';
  if (kit.type === 'stripes') pattern = [-36, -12, 12].map((x) => `<rect x="${x}" y="-130" width="12" height="140" fill="${kit.c2}"/>`).join('');
  if (kit.type === 'halves') pattern = `<rect x="0" y="-130" width="40" height="140" fill="${kit.c2}"/>`;
  if (kit.type === 'hoops') pattern = [-110, -70, -30].map((y) => `<rect x="-40" y="${y}" width="80" height="18" fill="${kit.c2}"/>`).join('');
  const leg = (side) => `
    <g id="${id}-thigh${side}">${seg(68, 34, kit.shorts)}
      <g id="${id}-shin${side}" transform="translate(0 68)">${seg(66, 28, kit.socks)}
        <path d="M-12,62 L26,62 Q34,62 34,72 L34,78 L-14,78 Z" fill="${boot}" class="ol-thin"/>
      </g></g>`;
  const arm = (side) => `
    <g id="${id}-upper${side}">${seg(52, 24, kit.c1)}
      <g id="${id}-lower${side}" transform="translate(0 52)">${seg(46, 20, skin)}<circle cx="0" cy="50" r="13" fill="${skin}" class="ol-thin"/></g></g>`;
  const hair = {
    bun: `<path d="M-40,-8 C-46,-50 0,-62 30,-48 C40,-40 44,-26 40,-18 C20,-34 -10,-36 -26,-22 L-30,4 Z" fill="${hairC}" class="ol-thin"/><circle cx="-30" cy="-48" r="17" fill="${hairC}" class="ol-thin"/>`,
    short: `<path d="M-40,-2 C-48,-52 10,-64 36,-40 C40,-32 40,-26 38,-22 C14,-36 -12,-34 -28,-20 L-32,4 Z" fill="${hairC}" class="ol-thin"/>`,
    crop: `<path d="M-38,-6 C-40,-48 10,-56 34,-36 C36,-30 36,-26 34,-24 C12,-34 -12,-32 -26,-20 L-30,0 Z" fill="${hairC}" class="ol-thin"/>`,
    swept: `<path d="M-40,-4 C-50,-56 20,-66 44,-36 C42,-30 40,-26 36,-24 C16,-40 -10,-36 -28,-20 L-32,4 Z" fill="${hairC}" class="ol-thin"/>`,
    buzz: `<path d="M-36,-10 C-38,-46 10,-52 32,-36 C34,-30 34,-26 32,-24 C12,-32 -12,-30 -24,-20 L-28,-4 Z" fill="${hairC}" class="ol-thin"/>`,
    sidepart: `<path d="M-40,-2 C-50,-56 14,-66 40,-40 C42,-32 42,-26 40,-22 C24,-36 0,-34 -26,-22 L-32,4 Z" fill="${hairC}" class="ol-thin"/>`,
    shaggy: `<path d="M-42,14 C-56,-50 10,-64 40,-40 C46,-30 46,-20 42,-10 C36,-22 30,-26 26,-24 C16,-32 -10,-32 -24,-20 L-28,16 Z" fill="${hairC}" class="ol-thin"/>`,
    afro: `<path d="M-46,10 C-76,-10 -66,-74 -8,-80 C40,-84 66,-52 50,-14 C44,-24 38,-28 32,-28 C14,-36 -12,-34 -26,-20 L-30,10 Z" fill="${hairC}" class="ol-thin"/>`,
    none: '',
  }[o.hair || 'short'];
  const beard = o.beard === 'full' ? `<path d="M-14,4 C-10,44 34,46 42,14 L40,8 C30,22 10,24 -6,8 Z" fill="${hairC}" class="ol-thin"/>`
    : o.beard === 'tache' ? `<path d="M2,14 C10,8 24,8 34,14 C26,20 10,20 2,14 Z" fill="${hairC}" class="ol-thin"/>`
    : o.beard ? `<path d="M-6,16 C4,40 30,40 36,18 C28,26 10,26 -6,16 Z" fill="${hairC}" opacity="${o.beard === 'stubble' ? 0.35 : 0.8}"/>` : '';
  return `
  <g id="${id}">
    <ellipse id="${id}-shadow" cx="10" cy="150" rx="70" ry="12" fill="#000" opacity="0.25"/>
    <g id="${id}-body">
      <g transform="translate(-6 0)">${leg('B')}</g>
      <g id="${id}-armB-root" transform="translate(-4 -106)">${arm('B')}</g>
      <g id="${id}-torso">
        <defs><clipPath id="${id}-tc"><rect x="-40" y="-128" width="80" height="138" rx="30"/></clipPath></defs>
        <rect x="-40" y="-128" width="80" height="138" rx="30" fill="${kit.c1}"/>
        <g clip-path="url(#${id}-tc)">${pattern}<rect x="10" y="-130" width="40" height="140" fill="rgba(0,0,0,0.14)"/></g>
        <rect x="-40" y="-128" width="80" height="138" rx="30" fill="none" class="ol-thin"/>
        ${o.crest ? logo(o.crest, 26, 20, -92) : ''}
        <rect x="-38" y="-12" width="76" height="34" rx="10" fill="${kit.shorts}" class="ol-thin"/>
      </g>
      <g transform="translate(6 0)">${leg('F')}</g>
      <g id="${id}-head" transform="translate(6 -158)">
        <rect x="-10" y="10" width="20" height="30" fill="${skin}" class="ol-thin"/>
        <path d="M-36,0 C-38,-38 34,-44 40,-6 L44,8 L38,10 C38,30 20,42 0,40 C-24,38 -36,22 -36,0 Z" fill="${skin}" class="ol-thin"/>
        <ellipse cx="-14" cy="2" rx="8" ry="11" fill="${skin}" class="ol-thin"/>
        ${hair}${beard}
        <circle cx="22" cy="-4" r="4.5" fill="${INK}"/>
        <path d="M14,-16 L30,-13" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M20,24 L32,22" stroke="${INK}" stroke-width="4" stroke-linecap="round" id="${id}-mouth"/>
      </g>
      <g id="${id}-armF-root" transform="translate(4 -106)">${arm('F')}</g>
      <g id="${id}-prop"></g>
    </g>
  </g>`;
}

// angles: degrees, "forward" positive (towards facing direction), 0 = hanging straight down.
// knee/elbow: positive = natural bend.
export const POSES = {
  stand: () => ({ lean: 0, y: 0, tF: 4, sF: 2, tB: -4, sB: 2, uF: 8, lF: 15, uB: -8, lB: 15, head: 0 }),
  run: (ph) => ({ lean: 12, y: -Math.abs(Math.sin(ph)) * 10, tF: 42 * Math.sin(ph), sF: 20 + 55 * Math.max(0, Math.sin(ph - 1.4)),
    tB: 42 * Math.sin(ph + Math.PI), sB: 20 + 55 * Math.max(0, Math.sin(ph + Math.PI - 1.4)),
    uF: -45 * Math.sin(ph), lF: 75, uB: 45 * Math.sin(ph), lB: 75, head: 4 }),
  // p: 0 wind-up → 1 follow-through
  kick: (p) => ({ lean: -8 + 4 * p, y: 0, tB: -8, sB: 10, tF: -45 + 125 * p, sF: 95 * (1 - p) + 5, uF: -70, lF: 30, uB: 80, lB: 20, head: -4 }),
  header: (p) => { const j = Math.sin(Math.PI * p); return { lean: 15 * j, y: -170 * j, tF: 35, sF: 75, tB: -25, sB: 85, uF: 110 * j, lF: 30, uB: -40, lB: 40, head: 25 * Math.sin(Math.PI * Math.min(1, p * 1.6)) }; },
  celebrate: (ph) => ({ lean: -6, y: -Math.abs(Math.sin(ph * 2)) * 20, tF: 10, sF: 10, tB: -10, sB: 10, uF: 125 + 10 * Math.sin(ph * 4), lF: -5, uB: -125 - 10 * Math.sin(ph * 4), lB: 5, head: -14 }),
  // one arm up, the classic striker salute
  salute: (ph) => ({ lean: -4, y: -Math.abs(Math.sin(ph * 2)) * 8, tF: 20 * Math.sin(ph), sF: 20, tB: -20 * Math.sin(ph), sB: 20, uF: 165, lF: 0, uB: -15, lB: 30, head: -12 }),
  lift: (ph) => ({ lean: -4, y: -Math.abs(Math.sin(ph)) * 10, tF: 6, sF: 4, tB: -6, sB: 4, uF: 178, lF: -8, uB: 178, lB: -8, head: -18 }),
};

export function posePlayer(id, p) {
  const A = (el, tf) => { const e = document.getElementById(`${id}-${el}`); if (e) e.setAttribute('transform', tf); };
  // SVG rotate is clockwise; a downward limb rotated clockwise points BACK (left). So forward = negative.
  A('body', `translate(0 ${p.y || 0}) rotate(${p.lean || 0} 0 0)`);
  A('thighF', `rotate(${-p.tF})`); A('shinF', `translate(0 68) rotate(${p.sF})`);
  A('thighB', `rotate(${-p.tB})`); A('shinB', `translate(0 68) rotate(${p.sB})`);
  A('upperF', `rotate(${-p.uF})`); A('lowerF', `translate(0 52) rotate(${-p.lF})`);
  A('upperB', `rotate(${-p.uB})`); A('lowerB', `translate(0 52) rotate(${-p.lB})`);
  A('head', `translate(6 -158) rotate(${p.head || 0})`);
  const sh = document.getElementById(`${id}-shadow`);
  if (sh) sh.setAttribute('rx', String(70 + (p.y || 0) * 0.15));
}

// ---------- backgrounds ----------
// Match pitch, side view: dusk sky, stands with lights, striped grass, goal on the right.
export function pitchBg({ id = 'pitch', ground = 1300, goalX = 860 } = {}) {
  const lights = Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 97) % 1080}" cy="${640 + ((i * 53) % 220)}" r="${3 + (i % 3)}" fill="#FFF" opacity="${0.25 + (i % 4) * 0.12}"/>`).join('');
  const stripes = Array.from({ length: 7 }, (_, i) => `<rect x="0" y="${ground - 260 + i * 90}" width="1080" height="45" fill="#2E9E50"/>`).join('');
  return `
  <defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2350"/><stop offset="0.6" stop-color="#3C3F86"/><stop offset="1" stop-color="#7A5AA8"/></linearGradient></defs>
  <g id="${id}">
    <rect width="1080" height="1920" fill="url(#${id}-sky)"/>
    <path d="M0,600 L1080,560 L1080,${ground - 250} L0,${ground - 230} Z" fill="#141933"/>
    ${lights}
    <rect x="0" y="${ground - 260}" width="1080" height="${1920 - ground + 260}" fill="#38B45E"/>
    ${stripes}
    <line x1="0" y1="${ground + 10}" x2="1080" y2="${ground + 10}" stroke="#FFF" stroke-width="8" opacity="0.8"/>
    <g id="${id}-goal" transform="translate(${goalX} ${ground + 10})">
      <g id="${id}-net"></g>
      <path d="M0,0 L0,-330 L230,-330" stroke="#FFF" stroke-width="18" fill="none" stroke-linecap="round" class="post"/>
      <path d="M0,0 L0,-330 L230,-330" stroke="${INK}" stroke-width="28" fill="none" stroke-linecap="round" opacity="0.5" style="mix-blend-mode:multiply"/>
      <path d="M0,0 L0,-330" stroke="#FFF" stroke-width="18" stroke-linecap="round"/>
    </g>
  </g>`;
}
// Net lines get rebuilt each frame so they can ripple. amp>0 right after a goal.
export function netPath(t, hitT, { w = 220, h = 320 } = {}) {
  const k = t - hitT, amp = k > 0 && k < 1.2 ? 40 * Math.exp(-k * 3.5) * Math.sin(k * 22) : 0;
  let d = '';
  for (let x = 20; x <= w; x += 30) {
    d += `M${x},0`;
    for (let y = 0; y >= -h; y -= 20) d += ` L${x + amp * Math.sin((y / -h) * Math.PI) * (x / w)},${y}`;
  }
  for (let y = -20; y >= -h; y -= 30) {
    d += ` M10,${y}`;
    for (let x = 10; x <= w; x += 20) d += ` L${x + amp * Math.sin((y / -h) * Math.PI) * (x / w)},${y}`;
  }
  return `<path d="${d}" stroke="#FFF" stroke-opacity="0.55" stroke-width="3" fill="none"/>`;
}

// Awards stage: deep purple, spotlights, floor, confetti layer (#<id>-confetti).
// Dressing room: tiled wall, five lockers with hanging home shirts, wooden bench, floor. A relevant setting
// for "who is it?" moments, case files and team talks (user feedback 2026-12-15: backgrounds must fit the story).
export function roomBg({ id = 'room', shirt = '#DB0007', sleeve = '#FFFFFF', nums = [4, 8, 10, 14, 7] } = {}) {
  const tile = Array.from({ length: 12 }, (_, i) => `<line x1="${i * 90}" x2="${i * 90}" y1="0" y2="250" stroke="#2A3550" stroke-width="3"/>`).join('')
    + Array.from({ length: 3 }, (_, i) => `<line x1="0" x2="1080" y1="${i * 90}" y2="${i * 90}" stroke="#2A3550" stroke-width="3"/>`).join('');
  const lockers = nums.map((n, i) => { const x = 108 + i * 216;
    return `<g transform="translate(${x} 0)">
      <rect x="-100" y="250" width="200" height="930" fill="#2E3B55" stroke="${INK}" stroke-width="8"/>
      <rect x="-82" y="290" width="164" height="860" fill="#1E2840"/>
      <rect x="-50" y="262" width="100" height="20" rx="4" fill="#C9CFDA"/>
      <rect x="-4" y="320" width="8" height="40" fill="#8C96A8"/>
      <g transform="translate(0 470)">
        <path d="M-75,-90 L-30,-110 C-15,-95 15,-95 30,-110 L75,-90 L102,-40 L66,-22 L62,100 L-62,100 L-66,-22 L-102,-40 Z" fill="${shirt}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M75,-90 L102,-40 L66,-22 Z M-75,-90 L-102,-40 L-66,-22 Z" fill="${sleeve}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <text y="40" text-anchor="middle" style="font:900 64px Inter" fill="#FFF">${n}</text></g>
      <rect x="-60" y="700" width="120" height="70" rx="10" fill="#3A4868"/></g>`; }).join('');
  return `<g id="${id}">
    <rect width="1080" height="1920" fill="#1B2438"/>${tile}
    ${lockers}
    <rect y="1180" width="1080" height="740" fill="#4A3A2C"/>
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" x2="1080" y1="${1250 + i * 80}" y2="${1250 + i * 80}" stroke="#3A2C20" stroke-width="5"/>`).join('')}
    <rect x="-20" y="1150" width="1120" height="56" rx="10" fill="#B07A45" stroke="${INK}" stroke-width="8"/>
    <rect x="80" y="1206" width="30" height="110" fill="#7A532E"/><rect x="970" y="1206" width="30" height="110" fill="#7A532E"/>
    <defs><radialGradient id="${id}-lt" cx="0.5" cy="0" r="0.9"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.35"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stop-opacity="0"/><stop offset="1" stop-opacity="0.55"/></radialGradient></defs>
    <rect width="1080" height="1920" fill="url(#${id}-lt)"/><rect width="1080" height="1920" fill="url(#${id}-v)"/>
  </g>`;
}

export function stageBg({ id = 'stage' } = {}) {
  return `
  <defs>
    <radialGradient id="${id}-g" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stop-color="#5B2A86"/><stop offset="1" stop-color="#160B2E"/></radialGradient>
    <linearGradient id="${id}-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity="0.45"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></linearGradient>
  </defs>
  <g id="${id}">
    <rect width="1080" height="1920" fill="url(#${id}-g)"/>
    <g id="${id}-beams"><polygon points="300,0 380,0 760,1400 160,1400" fill="url(#${id}-beam)"/><polygon points="700,0 780,0 920,1400 320,1400" fill="url(#${id}-beam)"/></g>
    <ellipse cx="540" cy="1330" rx="520" ry="90" fill="#2B1550" stroke="${C.gold}" stroke-width="6"/>
    <g id="${id}-confetti"></g>
  </g>`;
}

// Comic "burst": rotating rays in one colour. Set colours with burstColour().
export function burstBg({ id = 'burst' } = {}) {
  const rays = Array.from({ length: 18 }, (_, i) => {
    const a0 = (i / 18) * Math.PI * 2, a1 = a0 + Math.PI / 18;
    return `<polygon points="0,0 ${Math.cos(a0) * 2000},${Math.sin(a0) * 2000} ${Math.cos(a1) * 2000},${Math.sin(a1) * 2000}"/>`;
  }).join('');
  return `
  <defs><radialGradient id="${id}-v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient></defs>
  <g id="${id}">
    <rect id="${id}-base" width="1080" height="1920" fill="#1D5BBF"/>
    <g transform="translate(540 820)"><g id="${id}-rays" fill="#FFFFFF" opacity="0.12">${rays}</g></g>
    <rect width="1080" height="1920" fill="url(#${id}-v)"/>
  </g>`;
}

// Golden Boot prop
export function goldenBoot() {
  return `<g class="boot"><path d="M-80,-120 L10,-120 L20,-40 C60,-35 110,-20 120,10 L120,30 L-80,30 Z" fill="${C.gold}" class="ol"/>
    <path d="M-60,-100 L-60,10" stroke="#FFF" stroke-opacity="0.5" stroke-width="12" stroke-linecap="round"/>
    <rect x="-110" y="30" width="250" height="50" rx="10" fill="#3A2A10" class="ol"/></g>`;
}

// Phone with comments (for "comment your guess" CTAs)
export function phone(comments = []) {
  return `<g class="phone">
    <rect x="-230" y="-420" width="460" height="840" rx="60" fill="#0B0F1A" stroke="#3A4560" stroke-width="10"/>
    <rect x="-200" y="-380" width="400" height="760" rx="36" fill="#F2F4F8"/>
    <text x="-170" y="-320" style="font:900 36px Inter" fill="${INK}">Comments</text>
    ${comments.map((c, i) => `<g id="${c.id}" transform="translate(0 ${-230 + i * 140})"><g id="${c.id}-in">
      <circle cx="-150" cy="0" r="34" fill="${c.col || C.sky}"/>
      <rect x="-100" y="-40" width="280" height="80" rx="24" fill="#FFF" stroke="#D5DAE3" stroke-width="3"/>
      <text x="-80" y="14" style="font:800 38px Inter" fill="${INK}">${esc(c.text)}</text></g></g>`).join('')}
  </g>`;
}

// ---------- case file (player intro card) ----------
// Manila folder + paper-clipped polaroid of a bust + typed details + crest + rubber stamp.
// Centred at origin, ~900×1000. Animate: #id-folder (pop), #id-photo (drop in), #id-l0..n (type), #id-stamp (slam).
// o: { id, no, photo (bust markup, origin bottom-centre), caption, lines: [[label, value]], crest, stamp, stampCol }
export function caseFile(o) {
  const id = o.id;
  const lines = (o.lines || []).map(([k, v], i) => `
      <text x="40" y="${-170 + i * 112}" style="font:800 32px 'Courier New',monospace" fill="#6B5432">${esc(k)}</text>
      <text id="${id}-l${i}" x="40" y="${-120 + i * 112}" style="font:900 52px 'Courier New',monospace" fill="${INK}" data-full="${esc(v)}">${esc(v)}</text>`).join('');
  return `
  <g id="${id}-folder-wrap"><g id="${id}-folder">
    <path d="M-450,-430 L-250,-430 L-210,-485 L210,-485 L250,-430 L450,-430 L450,500 L-450,500 Z" fill="#D9AE62" class="ol"/>
    <rect x="-420" y="-400" width="840" height="870" rx="10" fill="#F1E3C2" class="ol-thin"/>
    <text x="0" y="-445" text-anchor="middle" style="font:900 34px 'Courier New',monospace;letter-spacing:4px" fill="#5A4022">CASE FILE ${esc(o.no || '')}</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="-390" x2="390" y1="${260 + i * 38}" y2="${260 + i * 38}" stroke="#D8C7A0" stroke-width="3"/>`).join('')}
    ${o.crest ? logo(o.crest, 150, 330, -300) : ''}
    <g>${lines}</g>
    <g transform="translate(-210 -40) rotate(-4)"><g id="${id}-photo">
      <rect x="-200" y="-260" width="400" height="500" fill="#FFF" class="ol-thin"/>
      <defs><clipPath id="${id}-pc"><rect x="-175" y="-235" width="350" height="390"/></clipPath></defs>
      <rect x="-175" y="-235" width="350" height="390" fill="${o.photoBg || '#5B6E8C'}"/>
      <g clip-path="url(#${id}-pc)"><g transform="translate(0 170) scale(0.56)">${o.photo || ''}</g></g>
      <text y="210" text-anchor="middle" style="font:900 38px 'Courier New',monospace" fill="${INK}">${esc(o.caption || '')}</text>
      <path d="M-30,-290 L-30,-215 C-30,-195 10,-195 10,-215 L10,-275 C10,-285 -10,-285 -10,-275 L-10,-225" stroke="#9AA3B5" stroke-width="9" fill="none" stroke-linecap="round"/>
    </g></g>
    <g transform="translate(150 380) rotate(-9)"><g id="${id}-stamp">
      <rect x="-230" y="-70" width="460" height="140" rx="14" fill="none" stroke="${o.stampCol || C.red}" stroke-width="12"/>
      <text y="26" text-anchor="middle" style="font:900 76px Inter;letter-spacing:3px" fill="${o.stampCol || C.red}">${esc(o.stamp || '')}</text>
    </g></g>
  </g></g>`;
}
// type the case-file lines out one after another from `start`
export function typeLines(id, n, t, start, cps = 28) {
  let at = start;
  for (let i = 0; i < n; i++) {
    const el = document.getElementById(`${id}-l${i}`); if (!el) continue;
    const full = el.dataset.full;
    el.textContent = full.slice(0, Math.max(0, Math.floor((t - at) * cps)));
    at += full.length / cps + 0.05;
  }
  return at;
}
