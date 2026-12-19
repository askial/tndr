// CRESTS: real club / national badges from assets/logos/*.svg as data-URI <image>s (renders offline, frame-exact).
// User rules: show the real crest (recognition beats era-correctness, 2026-12-17) and put it on the shirts (2026-12-19).
//   const C = await loadCrests(['swfc', 'everton'], '../../assets/logos/');
//   crest(C.swfc, 1.2)                -> <image> centred on 0,0, 100*s px box (aspect kept)
//   kit: { ..., } + badge: shirtBadge(C.swfc) -> pass as hero({ badge }) to sit on the left chest
export async function loadCrests(names, base = '../../assets/logos/') {
  const out = {};
  await Promise.all(names.map(async (n) => {
    const r = await fetch(base + n + '.svg').catch(() => null);
    if (!r || !r.ok) { console.warn('crest missing', n); out[n] = ''; return; }
    out[n] = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(await r.text())));
    const im = new Image(); im.src = out[n]; await im.decode().catch(() => {});
  }));
  return out;
}
export const crest = (uri, s = 1) => uri ? `<image href="${uri}" x="${-50 * s}" y="${-50 * s}" width="${100 * s}" height="${100 * s}"/>` : '';
// left-chest badge for hero2d (hero places `badge` at translate(190 470) in its own units). Big enough to read on a phone
// (user wants the logos seen); a white patch behind keeps it readable on stripes and same-colour shirts.
export const shirtBadge = (uri, s = 1.45, patch = true) => uri ? `<g transform="translate(-20 -70)">${patch ? `<rect x="${-56 * s}" y="${-56 * s}" width="${112 * s}" height="${112 * s}" rx="${22 * s}" fill="#FFFFFF" stroke="#15121C" stroke-width="5" opacity="0.95"/>` : ''}${crest(uri, s)}</g>` : '';
