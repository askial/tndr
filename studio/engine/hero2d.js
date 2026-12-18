// Hero busts: big, expressive flat-2D characters that fill the frame (style learned from @anxme_v1bes, 2026-12-15).
// Head centred at (0,0), ~320 wide; neck/torso run down off the bottom of the frame.
// Place with translate(540 860) scale(1.5) for a close-up (head ≈ 45% of the width), scale 2.2+ for an extreme close-up.
//
// hero({ id, skin, hair, hairColor, eyeColor, eyes, brows, mouth, beard, age, kit, badge, mouthProp })
//   mouthProp: markup drawn over the mouth inside the head group (moves with the head), e.g. a whistle
//   eyes:  normal | wide | narrow | closed          brows: angry | neutral | up
//   mouth: flat | smile | grin | smirk | open | grit | frown | shout
//   hair:  crop | fade | hightop | locs | recede | bald | spiky | slick
//   kit:   { c1 shirt, c2 trim, type: 'shirt' | 'keeper' | 'jacket' | 'ref' (collared shirt, two chest pockets) | 'suit' (shirt + tie under a jacket) }
// Animatable inner groups: `${id}-head` (tilt/bob), `${id}-eyes` (blink: scaleY), `${id}-irisL/R` (look: translate)

export const HINK = '#15121C';

export const heroCss = `
.hl { stroke: ${HINK}; stroke-width: 7; stroke-linejoin: round; stroke-linecap: round; }
.hl-t { stroke: ${HINK}; stroke-width: 4.5; stroke-linejoin: round; stroke-linecap: round; }
.hero-eyes, .hero-head, .hero-iris { transform-box: view-box; }
`;

const EYE = {
  normal: 'M-46,4 C-30,-26 26,-30 50,-6 C34,18 -26,22 -46,4 Z',
  wide: 'M-46,4 C-34,-40 30,-44 50,-6 C38,30 -30,34 -46,4 Z',
  narrow: 'M-46,2 C-30,-13 26,-17 50,-6 C34,9 -26,11 -46,2 Z',
};
const LASH = {
  normal: 'M-52,7 C-30,-28 28,-33 57,-8',
  wide: 'M-52,7 C-34,-42 30,-46 57,-8',
  narrow: 'M-52,5 C-30,-16 28,-20 57,-8',
};
const BROW = {
  angry: 'M-50,-34 C-10,-42 30,-62 64,-76 L67,-62 C34,-46 -6,-26 -48,-20 Z',
  neutral: 'M-50,-58 C-10,-68 30,-70 64,-62 L64,-48 C30,-55 -10,-53 -48,-44 Z',
  up: 'M-50,-76 C-10,-70 30,-60 64,-50 L62,-38 C30,-47 -10,-56 -48,-62 Z',
};
const FACE = 'M-152,-40 C-155,-170 -90,-235 0,-235 C90,-235 155,-170 152,-40 C150,40 135,95 100,140 C70,178 35,196 0,198 C-35,196 -70,178 -100,140 C-135,95 -150,40 -152,-40 Z';
const TORSO = 'M-430,640 C-430,430 -340,330 -190,292 L-74,258 L74,258 L190,292 C340,330 430,430 430,640 L440,1200 L-440,1200 Z';

function eye(id, side, o) {
  const ex = side * 74, ey = -6, kind = o.eyes || 'normal';
  const tf = `translate(${ex} ${ey}) scale(${side * 1.12} 1.12)`;
  if (kind === 'closed') {
    return `<path transform="${tf}" d="M-50,2 C-24,16 24,14 54,-4" fill="none" class="hl" style="stroke-width:10"/>`;
  }
  const r = kind === 'wide' ? 17 : kind === 'narrow' ? 19 : 22;
  const iy = kind === 'narrow' ? 0 : -2;
  return `
    <clipPath id="${id}-ec${side}"><path transform="${tf}" d="${EYE[kind]}"/></clipPath>
    <path transform="${tf}" d="${EYE[kind]}" fill="#FFFFFF"/>
    <g clip-path="url(#${id}-ec${side})">
      <g id="${id}-iris${side < 0 ? 'L' : 'R'}" class="hero-iris">
        <circle cx="${ex + side * 2}" cy="${ey + iy}" r="${r * 1.12}" fill="${o.eyeColor || '#4A2C1A'}" stroke="${HINK}" stroke-width="3"/>
        <circle cx="${ex + side * 2}" cy="${ey + iy}" r="${r * 0.6}" fill="${HINK}"/>
        <circle cx="${ex + side * 2 - 7}" cy="${ey + iy - 8}" r="${r * 0.36}" fill="#FFFFFF"/>
        <circle cx="${ex + side * 2 + 8}" cy="${ey + iy + 7}" r="${r * 0.13}" fill="#FFFFFF"/>
      </g>
      <path transform="${tf}" d="M-60,-40 L60,-40 L60,-14 C30,-30 -30,-24 -60,-8 Z" fill="rgba(40,20,40,0.18)"/>
    </g>
    <path transform="${tf}" d="${LASH[kind]}" fill="none" class="hl" style="stroke-width:11"/>
    <path transform="${tf}" d="M50,-6 L64,-15" fill="none" class="hl" style="stroke-width:8"/>
    <path transform="${tf}" d="M-22,${kind === 'wide' ? 26 : 19} C0,${kind === 'wide' ? 30 : 23} 22,${kind === 'wide' ? 26 : 19} 36,${kind === 'wide' ? 16 : 11}" fill="none" stroke="${HINK}" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>`;
}

function mouth(kind, skin) {
  const y = 0;
  switch (kind) {
    case 'smile': return `<path d="M-46,${98 + y} C-20,134 24,134 48,${96 + y} C20,110 -20,110 -46,${98 + y} Z" fill="#FFFFFF" class="hl-t"/>`;
    case 'grin': return `<path d="M-56,94 C-26,146 28,146 58,92 C24,104 -24,104 -56,94 Z" fill="#FFFFFF" class="hl-t"/><path d="M-30,124 C-10,134 12,134 30,124" fill="none" stroke="#C04050" stroke-width="5" stroke-linecap="round"/>`;
    case 'smirk': return `<path d="M-30,112 C-6,115 20,108 42,94" fill="none" class="hl-t" style="stroke-width:6"/>`;
    case 'open': return `<ellipse cx="0" cy="116" rx="24" ry="30" fill="#5A1822" class="hl-t"/><ellipse cx="0" cy="132" rx="14" ry="9" fill="#C24A5A"/>`;
    case 'shout': return `<path d="M-52,92 C-20,86 20,86 52,92 C42,146 -42,146 -52,92 Z" fill="#5A1822" class="hl-t"/><path d="M-46,93 C-20,89 20,89 46,93 L44,104 C20,100 -20,100 -44,104 Z" fill="#FFFFFF"/><ellipse cx="0" cy="130" rx="20" ry="8" fill="#C24A5A"/>`;
    case 'grit': return `<rect x="-48" y="92" width="96" height="36" rx="13" fill="#FFFFFF" class="hl-t"/><path d="M-48,110 L48,110 M-24,93 L-24,127 M0,93 L0,127 M24,93 L24,127" stroke="${HINK}" stroke-width="3"/>`;
    case 'frown': return `<path d="M-36,120 C-14,100 14,100 36,120" fill="none" class="hl-t" style="stroke-width:6"/>`;
    default: return `<path d="M-34,110 C-10,114 14,114 34,108" fill="none" class="hl-t" style="stroke-width:6"/>`;
  }
}

function hairFront(kind, c) {
  const hi = `stroke="rgba(255,255,255,0.22)" stroke-width="9" fill="none" stroke-linecap="round"`;
  switch (kind) {
    case 'crop': return `<path d="M-160,-40 C-172,-190 -96,-264 0,-264 C96,-264 172,-190 160,-40 C150,-100 136,-140 108,-160 C60,-178 -60,-178 -108,-160 C-136,-140 -150,-100 -160,-40 Z" fill="${c}" class="hl"/>
      <path d="M-70,-228 C-20,-246 40,-244 90,-222" ${hi}/>`;
    case 'fade': return `<path d="M-156,-70 C-166,-200 -96,-256 0,-256 C96,-256 166,-200 156,-70 C148,-120 134,-150 108,-166 C60,-182 -60,-182 -108,-166 C-134,-150 -148,-120 -156,-70 Z" fill="${c}" class="hl"/>
      <path d="M-154,-80 C-150,-120 -140,-150 -120,-168" stroke="rgba(255,255,255,0.12)" stroke-width="18" fill="none"/>
      <path d="M-60,-224 C-10,-240 40,-238 80,-220" ${hi}/>`;
    case 'hightop': return `<path d="M-154,-96 L-152,-340 C-152,-362 -130,-376 -100,-376 L100,-376 C130,-376 152,-362 152,-340 L154,-96 C142,-140 122,-162 92,-170 L-92,-170 C-122,-162 -142,-140 -154,-96 Z" fill="${c}" class="hl"/>
      <path d="M-110,-350 L110,-350" ${hi}/>`;
    case 'locs': return `<path d="M-160,-30 C-172,-190 -96,-266 0,-266 C96,-266 172,-190 160,-30 C150,-96 134,-138 104,-160 C60,-150 30,-182 0,-170 C-30,-182 -60,-150 -104,-160 C-134,-138 -150,-96 -160,-30 Z" fill="${c}" class="hl"/>
      ${[-90, -40, 20, 70].map((x) => `<path d="M${x},-250 C${x + 6},-220 ${x + 4},-196 ${x - 4},-170" ${hi} style="stroke-width:6"/>`).join('')}`;
    case 'recede': return `<path d="M-160,-40 C-172,-190 -96,-258 0,-258 C96,-258 172,-190 160,-40 C152,-110 140,-150 120,-172 C80,-150 40,-198 0,-198 C-40,-198 -80,-150 -120,-172 C-140,-150 -152,-110 -160,-40 Z" fill="${c}" class="hl"/>`;
    case 'spiky': return `<path d="M-158,-60 C-168,-160 -120,-230 -60,-250 L-40,-290 L-10,-252 L20,-296 L44,-250 L84,-282 L90,-236 C140,-214 170,-150 158,-60 C150,-112 136,-146 108,-164 C60,-150 20,-176 -20,-160 C-60,-176 -90,-150 -112,-160 C-136,-140 -150,-108 -158,-60 Z" fill="${c}" class="hl"/>
      <path d="M-70,-226 C-30,-240 20,-242 70,-226" ${hi}/>`;
    case 'slick': return `<path d="M-158,-50 C-170,-196 -96,-262 10,-262 C110,-262 170,-196 158,-50 C150,-110 132,-150 100,-170 C40,-196 -40,-150 -110,-168 C-136,-146 -150,-106 -158,-50 Z" fill="${c}" class="hl"/>
      ${[-60, -10, 40].map((x) => `<path d="M${x},-176 C${x + 30},-210 ${x + 70},-236 ${x + 110},-238" ${hi} style="stroke-width:6"/>`).join('')}`;
    case 'bald': return `<path d="M-80,-200 C-40,-222 30,-224 70,-206" stroke="rgba(255,255,255,0.3)" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    default: return '';
  }
}

function hairBack(kind, c) {
  if (kind !== 'locs') return '';
  const strands = [-150, -122, -94, 94, 122, 150].map((x, i) => {
    const d = `M${x},-150 C${x + (x < 0 ? -18 : 18)},-20 ${x + (x < 0 ? -10 : 10)},120 ${x + (x < 0 ? -26 : 26)},${250 + (i % 3) * 30}`;
    return `<path d="${d}" stroke="${HINK}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="28" fill="none" stroke-linecap="round"/>`;
  });
  return strands.join('');
}

function beard(kind, c) {
  switch (kind) {
    case 'tache': return `<path d="M-52,88 C-28,70 28,70 52,88 C32,96 12,92 0,86 C-12,92 -32,96 -52,88 Z" fill="${c}" class="hl-t"/>`;
    case 'goatee': return `<path d="M-40,150 C-30,176 -14,196 0,198 C14,196 30,176 40,150 C26,162 -26,162 -40,150 Z" fill="${c}" class="hl-t"/>${beard('tache', c)}`;
    case 'stubble': return `<path d="M-140,40 C-130,100 -80,170 0,198 C80,170 130,100 140,40 C120,90 80,120 0,126 C-80,120 -120,90 -140,40 Z" fill="${c}" opacity="0.28"/>`;
    default: return '';
  }
}

function torso(id, o) {
  const k = { c1: '#1E4FBF', c2: '#FFC726', type: 'shirt', ...(o.kit || {}) };
  const shade = `<path d="M110,300 C240,330 340,430 370,640 L390,1200 L190,1200 C210,880 190,520 110,300 Z" fill="rgba(10,5,20,0.22)"/>`;
  const sleeveTrim = `<path d="M-330,420 C-290,370 -240,330 -190,312" stroke="${k.c2}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M330,420 C290,370 240,330 190,312" stroke="${k.c2}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  let collar;
  if (k.type === 'ref') {
    collar = `<path d="M-96,250 L0,330 L96,250 L120,300 L40,372 L0,334 L-40,372 L-120,300 Z" fill="${k.c2}" class="hl-t"/>
      <path d="M0,334 L0,1200" stroke="rgba(0,0,0,0.35)" stroke-width="6"/>
      ${[0, 1, 2].map((i) => `<circle cx="0" cy="${420 + i * 80}" r="9" fill="${k.c2}"/>`).join('')}
      <path d="M-250,430 L-130,430 M130,430 L250,430" stroke="rgba(255,255,255,0.35)" stroke-width="6" stroke-linecap="round"/>
      <path d="M-330,420 C-290,370 -240,330 -190,312 M330,420 C290,370 240,330 190,312" stroke="${k.c2}" stroke-width="12" fill="none" stroke-linecap="round" opacity="0.9"/>`;
  } else if (k.type === 'suit') {
    collar = `<path d="M-80,254 L0,320 L80,254 L70,1200 L-70,1200 Z" fill="#F4F1EA"/>
      <path d="M-22,312 L22,312 L30,500 L0,560 L-30,500 Z" fill="${k.c2}" class="hl-t"/><path d="M-18,300 L18,300 L22,330 L-22,330 Z" fill="${k.c2}" class="hl-t"/>
      <path d="M-84,250 L-150,300 L-70,560 L-40,1200 M84,250 L150,300 L70,560 L40,1200" fill="none" class="hl"/>`;
  } else if (k.type === 'jacket') {
    collar = `<path d="M-120,262 L-60,250 L0,300 L60,250 L120,262 L110,340 L0,330 L-110,340 Z" fill="${k.c1}" class="hl-t"/>
      <path d="M0,330 L0,1200" stroke="${k.c2}" stroke-width="10"/>
      <path d="M-150,460 L-60,460" stroke="${k.c2}" stroke-width="8" stroke-linecap="round"/>`;
  } else {
    collar = `<path d="M-78,256 L0,352 L78,256 Z" fill="${o.skin}"/>
      <path d="M-84,252 L0,358 L84,252" stroke="${HINK}" stroke-width="30" fill="none" stroke-linejoin="round"/>
      <path d="M-84,252 L0,358 L84,252" stroke="${k.c2}" stroke-width="18" fill="none" stroke-linejoin="round"/>`;
  }
  const badge = o.badge ? `<g transform="translate(190 470)">${o.badge}</g>` : '';
  return `
    <clipPath id="${id}-tc"><path d="${TORSO}"/></clipPath>
    <path d="${TORSO}" fill="${k.c1}"/>
    <g clip-path="url(#${id}-tc)">${k.stripes ? Array.from({ length: 5 }, (_, i) => `<rect x="${-370 + i * 180}" y="200" width="90" height="1000" fill="${k.stripes}"/>`).join('') : ''}${shade}${k.type === 'keeper' ? `<path d="M-440,560 L440,560 L440,620 L-440,620 Z" fill="${k.c2}" opacity="0.9"/>` : k.type === 'ref' || k.type === 'suit' ? '' : sleeveTrim}</g>
    <path d="${TORSO}" fill="none" class="hl"/>
    ${collar}${badge}`;
}

export function hero(o = {}) {
  const id = o.id || 'h';
  const skin = o.skin || '#B07850';
  const hc = o.hairColor || '#16110E';
  const shade = o.shade || 'rgba(60,15,30,0.26)';
  const brow = BROW[o.brows || 'neutral'];
  const age = o.age === 'old'
    ? `<path d="M-80,-150 C-30,-160 30,-160 80,-150 M-60,-128 C-20,-134 20,-134 60,-128" stroke="${HINK}" stroke-width="3.5" fill="none" opacity="0.45" stroke-linecap="round"/>
       <path d="M-100,26 C-80,40 -56,44 -34,38 M100,26 C80,40 56,44 34,38 M-70,60 C-80,90 -76,110 -62,124 M70,60 C80,90 76,110 62,124" stroke="${HINK}" stroke-width="3.5" fill="none" opacity="0.4" stroke-linecap="round"/>`
    : '';
  return `
  <g id="${id}" class="hero">
    ${hairBack(o.hair, hc)}
    <path d="M-68,110 L-74,276 L74,276 L68,110 Z" fill="${skin}" class="hl"/>
    <path d="M-72,150 C-30,214 30,214 72,150 L72,226 C30,250 -30,250 -72,226 Z" fill="${shade}"/>
    ${torso(id, { ...o, skin })}
    <g id="${id}-head" class="hero-head">
      <ellipse cx="-150" cy="0" rx="26" ry="44" fill="${skin}" class="hl"/>
      <ellipse cx="150" cy="0" rx="26" ry="44" fill="${skin}" class="hl"/>
      <path d="M-152,-10 C-160,0 -158,18 -148,26 M152,-10 C160,0 158,18 148,26" stroke="${HINK}" stroke-width="4" fill="none" opacity="0.5"/>
      <clipPath id="${id}-fc"><path d="${FACE}"/></clipPath>
      <path d="${FACE}" fill="${skin}"/>
      <g clip-path="url(#${id}-fc)">
        <path d="M58,-250 C112,-150 124,-40 94,62 C74,124 42,168 0,210 L210,210 L210,-250 Z" fill="${shade}"/>
        <path d="M-200,-120 C-100,-150 100,-150 200,-120 L200,-260 L-200,-260 Z" fill="${shade}" opacity="0.55"/>
        <path d="M-118,40 C-110,60 -96,72 -80,78" stroke="rgba(255,255,255,0.12)" stroke-width="10" fill="none" stroke-linecap="round"/>
      </g>
      <path d="${FACE}" fill="none" class="hl"/>
      ${age}
      ${beard(o.beard, hc)}
      <g id="${id}-eyes" class="hero-eyes" style="transform-origin: 0px -6px">${eye(id, -1, o)}${eye(id, 1, o)}</g>
      <path transform="translate(-72 -6) scale(-1 1)" d="${brow}" fill="${o.browColor || HINK}"/>
      <path transform="translate(72 -6)" d="${brow}" fill="${o.browColor || HINK}"/>
      <path d="M2,24 L16,62 C10,68 -2,70 -12,66" fill="none" class="hl-t"/>
      <path d="M16,62 L30,44 L20,30 Z" fill="${shade}"/>
      ${mouth(o.mouth, skin)}
      ${o.mouthProp || ''}
      ${hairFront(o.hair, hc)}
    </g>
  </g>`;
}

// blink + look helpers (pure functions of t)
export function heroLive(el, t, { seed = 0, look = 0, lookY = 0, bob = 1 } = {}) {
  const id = el;
  const $ = (x) => document.getElementById(x);
  const e = $(id + '-eyes');
  if (e) e.style.transform = ((t * 0.31 + seed) % 1) < 0.03 ? 'scaleY(0.08)' : 'scaleY(1)';
  for (const s of ['L', 'R']) { const i = $(id + '-iris' + s); if (i) i.style.transform = `translate(${look * 14}px, ${lookY * 8}px)`; }
  const h = $(id + '-head');
  if (h) h.style.transform = `translateY(${(Math.sin(t * 2 + seed * 6) * 4 * bob).toFixed(2)}px) rotate(${(Math.sin(t * 1.3 + seed * 3) * 1.2 * bob).toFixed(2)}deg)`;
}
