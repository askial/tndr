// Reusable "clay toy" 3D presenter character for three.js scenes.
//
//   import { makeCharacter } from '../../engine/character3d.js';
//   const pip = makeCharacter(THREE, { skin: '#F2B48C', hair: '#3B2A20', shirt: '#2F7BFF' });
//   scene.add(pip.group);
//   pip.update(t, { talk: talkAmount(t), lookX, lookY, brow, wave });  // every frame
//
// Everything is driven by the arguments: no internal clocks, so renders are deterministic.

export function makeCharacter(THREE, opts = {}) {
  // style: 'clay' (smooth) or 'lowpoly' (faceted, flat-shaded: the look trending on TikTok right now)
  const o = { style: 'clay', skin: '#F2B48C', hair: '#3B2A20', shirt: '#2F7BFF', pants: '#1B1B2F', eye: '#14121F', ...opts };
  const LP = o.style === 'lowpoly';
  const mat = (c, rough = 0.55) => new THREE.MeshStandardMaterial({ color: c, roughness: LP ? 0.85 : rough, metalness: 0, flatShading: LP });
  const M = { skin: mat(o.skin), hair: mat(o.hair, 0.7), shirt: mat(o.shirt, 0.65), eye: mat(o.eye, 0.25), mouth: mat('#5A1E2A', 0.4), white: mat('#FFFFFF', 0.2) };
  const mesh = (geo, m, parent, pos = [0, 0, 0], scale = [1, 1, 1]) => {
    const x = new THREE.Mesh(geo, m);
    x.position.set(...pos); x.scale.set(...scale);
    x.castShadow = true; x.receiveShadow = true;
    parent.add(x); return x;
  };
  // low-poly = few segments + flat shading, so the facets catch the light
  const sphere = (r = 1, w = 48, h = 32) => LP ? new THREE.SphereGeometry(r, Math.max(6, Math.round(w / 5)), Math.max(4, Math.round(h / 5))) : new THREE.SphereGeometry(r, w, h);
  const capsule = (r, l, cs, rs) => new THREE.CapsuleGeometry(r, l, LP ? 2 : cs, LP ? 7 : rs);

  const group = new THREE.Group();
  const body = new THREE.Group(); group.add(body);

  // torso: a soft rounded capsule + shoulders
  mesh(capsule(0.78, 0.9, 12, 32), M.shirt, body, [0, -0.15, 0], [1.05, 1, 0.8]);
  mesh(sphere(0.3), M.skin, body, [0, 1.05, 0], [0.9, 0.9, 0.9]); // neck

  // arms (pivot at shoulder so we can rotate them)
  const arm = (side) => {
    const pivot = new THREE.Group(); pivot.position.set(0.88 * side, 0.6, 0); body.add(pivot);
    mesh(capsule(0.2, 0.75, 8, 16), M.shirt, pivot, [0.05 * side, -0.5, 0]);
    mesh(sphere(0.2), M.skin, pivot, [0.08 * side, -1.05, 0]);
    pivot.rotation.z = 0.12 * side;
    return pivot;
  };
  const armL = arm(-1), armR = arm(1);

  // head
  const head = new THREE.Group(); head.position.set(0, 1.95, 0); body.add(head);
  mesh(sphere(1), M.skin, head, [0, 0, 0], [1, 1.04, 0.95]);
  // hair: a cap that covers the top/back of the head + a little fringe tuft
  const cap = new THREE.SphereGeometry(1.06, LP ? 10 : 48, LP ? 5 : 32, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const hair = mesh(cap, M.hair, head, [0, 0.06, -0.06], [1, 1.02, 1]);
  hair.rotation.x = -0.35;
  mesh(sphere(0.32), M.hair, head, [0.3, 0.86, 0.52], [1.5, 0.6, 0.9]);
  // ears + nose
  mesh(sphere(0.2), M.skin, head, [-0.98, -0.02, 0], [0.6, 1, 0.8]);
  mesh(sphere(0.2), M.skin, head, [0.98, -0.02, 0], [0.6, 1, 0.8]);
  mesh(sphere(0.14), M.skin, head, [0, -0.08, 0.96], [1, 0.9, 0.8]);
  // cheeks (subtle blush)
  const blush = new THREE.MeshStandardMaterial({ color: '#FF8A8A', roughness: 0.8, transparent: true, opacity: 0.35 });
  if (!LP) {  // faceted blush reads as bruises, so clay only
    mesh(sphere(0.16), blush, head, [-0.52, -0.26, 0.8], [1.2, 0.7, 0.4]);
    mesh(sphere(0.16), blush, head, [0.52, -0.26, 0.8], [1.2, 0.7, 0.4]);
  }

  // eyes: glossy dots with a white catch-light; scale.y animates for blinks
  const eye = (x) => {
    const g = new THREE.Group(); g.position.set(x, 0.18, 0.9); head.add(g);
    mesh(new THREE.SphereGeometry(0.12, 16, 12), M.eye, g, [0, 0, 0], [1, 1.25, 0.6]);
    mesh(sphere(0.035, 12, 8), M.white, g, [0.04, 0.06, 0.07]);
    return g;
  };
  const eyeL = eye(-0.34), eyeR = eye(0.34);

  // brows
  const brow = (x) => {
    const b = mesh(new THREE.CapsuleGeometry(0.045, 0.22, 4, 8), M.hair, head, [x, 0.48, 0.88]);
    b.rotation.z = Math.PI / 2; return b;
  };
  const browL = brow(-0.34), browR = brow(0.34);

  // mouth: dark rounded slot; scale.y opens when talking
  const mouth = mesh(sphere(0.16, 24, 16), M.mouth, head, [0, -0.46, 0.86], [1.15, 0.18, 0.5]);

  function update(t, s = {}) {
    const { talk = 0, lookX = 0, lookY = 0, brow = 0, wave = 0, blink = 0, bob = 1, tilt = 0 } = s;
    // idle life: breathing bob + slight sway (always on — static characters feel dead)
    body.position.y = Math.sin(t * 2.1) * 0.035 * bob;
    body.rotation.z = Math.sin(t * 0.9) * 0.02 * bob;
    head.rotation.y = lookX * 0.45 + Math.sin(t * 0.7) * 0.04;
    head.rotation.x = -lookY * 0.3 + talk * 0.05 * Math.sin(t * 9);
    head.rotation.z = tilt + Math.sin(t * 1.3) * 0.03;
    const e = 1 - 0.92 * blink;
    eyeL.scale.y = eyeR.scale.y = e;
    browL.position.y = browR.position.y = 0.48 + brow * 0.1;
    browL.rotation.z = Math.PI / 2 - brow * 0.15;
    browR.rotation.z = Math.PI / 2 + brow * 0.15;
    mouth.scale.set(1.15 - talk * 0.25, 0.18 + talk * 0.75, 0.5);
    armR.rotation.z = 0.12 + wave * 2.5;
    armR.rotation.x = -wave * 0.3 * (1 + Math.sin(t * 10));
    if (wave > 0) armR.rotation.z += Math.sin(t * 9) * 0.25 * wave;
  }

  return { group, head, update };
}

// Mouth movement from timeline words: deterministic "talking" envelope 0..1.
export function talkAmount(timeline, t) {
  for (const w of timeline.words || []) {
    if (t >= w.start - 0.02 && t <= w.end + 0.02) {
      const p = (t - w.start) / Math.max(0.08, w.end - w.start);
      const syll = Math.max(1, Math.round((w.word.replace(/[^a-z]/gi, '').length) / 3));
      return 0.35 + 0.65 * Math.abs(Math.sin(p * Math.PI * syll));
    }
  }
  return 0;
}

// Deterministic blinks: returns 0..1 eyelid closure. ~every 2.5–4.5 s.
export function blinkAmount(t, seed = 3) {
  let x = 0.8, k = seed;
  while (x < t + 1) {
    k = (k * 1664525 + 1013904223) >>> 0;
    const d = Math.abs(t - x);
    if (d < 0.09) return 1 - d / 0.09;
    x += 2.5 + (k / 4294967296) * 2;
  }
  return 0;
}
