// Flat 2D football kit: night-stadium backgrounds, player busts, trophies, icons.
// Look: thick dark outlines, cel shading (one hard shadow tone), bold colours, mood particles.
// Everything returns SVG markup strings; animate the groups with engine/motion.js.
//
// Rights rule: kits use club COLOURS only. No crests, league logos or sponsors.

export const INK = '#0B0F1A';
export const C = {
  ink: INK, night1: '#0D1626', night2: '#1C3050', gold: '#FFC93C', red: '#E63946', sky: '#6CABDD',
  white: '#F7F7F2', navy: '#1B2A4A', green: '#2FA35B', grey: '#8C96A8',
};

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
    none: '',
  };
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
    <!-- neck + collar -->
    <path d="M-62,-330 L-62,-262 C-30,-240 30,-240 62,-262 L62,-330 Z" fill="${skin}" class="ol"/>
    <path d="M-70,-268 C-30,-232 30,-232 70,-268 L95,-278 C50,-215 -50,-215 -95,-278 Z" fill="${kit.collar}" class="ol"/>
    <!-- ears -->
    <ellipse cx="-150" cy="-470" rx="26" ry="40" fill="${skin}" class="ol"/>
    <ellipse cx="150" cy="-470" rx="26" ry="40" fill="${skin}" class="ol"/>
    <!-- head -->
    <path d="M-150,-560 C-155,-700 155,-700 150,-560 L140,-430 C120,-330 60,-300 0,-298 C-60,-300 -120,-330 -140,-430 Z" fill="${skin}"/>
    <g clip-path="url(#${id}-head)"><path d="M40,-720 C170,-650 175,-470 120,-330 L200,-300 L200,-720 Z" fill="${shade}"/></g>
    <path d="M-150,-560 C-155,-700 155,-700 150,-560 L140,-430 C120,-330 60,-300 0,-298 C-60,-300 -120,-330 -140,-430 Z" class="ol" fill="none"/>
    ${hairs[o.hair || 'short']}
    <!-- face -->
    ${brows}
    <g class="eyes">
      <path d="M-100,-500 C-80,-525 -40,-525 -25,-500 C-45,-488 -80,-488 -100,-500 Z" fill="#FFFFFF" class="ol-thin"/>
      <path d="M100,-500 C80,-525 40,-525 25,-500 C45,-488 80,-488 100,-500 Z" fill="#FFFFFF" class="ol-thin"/>
      <circle cx="-60" cy="-503" r="13" fill="${o.eyeColor || '#2B4A6F'}"/><circle cx="60" cy="-503" r="13" fill="${o.eyeColor || '#2B4A6F'}"/>
      <circle cx="-60" cy="-503" r="6" fill="${INK}"/><circle cx="60" cy="-503" r="6" fill="${INK}"/>
      <circle cx="-55" cy="-508" r="3.5" fill="#FFF"/><circle cx="65" cy="-508" r="3.5" fill="#FFF"/>
    </g>
    <path d="M-8,-470 L-22,-410 L8,-405" class="ol-thin" fill="none"/>
    <path d="M-38,-362 C-12,-352 14,-352 38,-362" class="ol-thin" fill="none"/>
    ${o.beard ? `<path d="M-120,-420 C-100,-330 -40,-300 0,-298 C40,-300 100,-330 120,-420 C90,-360 50,-345 0,-345 C-50,-345 -90,-360 -120,-420 Z" fill="${hairC}" opacity="0.55"/>` : ''}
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
