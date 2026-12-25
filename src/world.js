import * as THREE from 'three';
import {
  buildSurfaceTextures, buildArtTextures, buildEffectTextures,
  ornateRugTexture, runnerTexture, bookRowTexture, bookCoverTexture,
} from './textures.js';

/* ------------------------------------------------------------------ *
 *  EMBERWOOD MANOR — architecture & dressing
 *  One sprawling floor of six haunted rooms wrapped around a great hall.
 * ------------------------------------------------------------------ */

export const WALL_H = 4.3;
export const DOOR_H = 3.15;
const WALL_T = 0.34;

export const ROOMS = [
  { id: 'library', label: 'THE LIBRARY', minX: -16, maxX: -4, minZ: -14, maxZ: -5 },
  { id: 'gallery', label: 'THE PORTRAIT GALLERY', minX: 4, maxX: 16, minZ: -14, maxZ: -5 },
  { id: 'music', label: 'THE MUSIC ROOM', minX: -16, maxX: -4, minZ: -5, maxZ: 4 },
  { id: 'study', label: 'THE STUDY', minX: 4, maxX: 16, minZ: -5, maxZ: 4 },
  { id: 'dining', label: 'THE DINING ROOM', minX: -16, maxX: -4, minZ: 4, maxZ: 14 },
  { id: 'conservatory', label: 'THE CONSERVATORY', minX: 4, maxX: 16, minZ: 4, maxZ: 14 },
  { id: 'hall', label: 'THE GREAT HALL', minX: -4, maxX: 4, minZ: -14, maxZ: 4 },
  { id: 'foyer', label: 'THE FOYER', minX: -4, maxX: 4, minZ: 4, maxZ: 14 },
];

export function roomAt(x, z) {
  for (const r of ROOMS) if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ) return r;
  return ROOMS[7];
}

export function buildWorld(scene) {
  const S = buildSurfaceTextures();
  const ART = buildArtTextures();
  const FX = buildEffectTextures();
  const world = new THREE.Group();
  world.name = 'manor';
  scene.add(world);

  const colliders = [];
  const flames = [];
  const fireplaces = [];
  const mistSprites = [];
  const extras = { chandeliers: [], pendulum: null, dust: null, curtains: [] };

  /* ----------------------------- material helpers ----------------------------- */

  const std = (map, opts = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.86, metalness: 0.02, ...opts });
  const cloned = (tex, rx = 1, ry = 1) => {
    const t = tex.clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return t;
  };
  const tileMat = (tex, rx, ry, opts = {}) => std(cloned(tex, rx, ry), { roughness: 0.9, ...opts });

  const MAT = {
    trim: std(S.wood, { color: 0x8e7256, roughness: 0.62 }),
    trimDark: std(S.woodDark, { color: 0x8b7663, roughness: 0.7 }),
    wood: std(S.wood, { color: 0xc9ad8e, roughness: 0.62 }),
    woodDark: std(S.woodDark, { color: 0xb7a08a, roughness: 0.66 }),
    woodRed: std(S.woodRed, { color: 0xb39383, roughness: 0.58 }),
    woodPale: std(S.woodPale, { color: 0xd8c4a8, roughness: 0.7 }),
    blackLacquer: new THREE.MeshStandardMaterial({ color: 0x09090c, roughness: 0.22, metalness: 0.3 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb08a42, roughness: 0.34, metalness: 0.86 }),
    brassDark: new THREE.MeshStandardMaterial({ color: 0x6c552a, roughness: 0.48, metalness: 0.8 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 0.5, metalness: 0.75 }),
    silver: new THREE.MeshStandardMaterial({ color: 0xaeb2b6, roughness: 0.26, metalness: 0.92 }),
    stone: new THREE.MeshStandardMaterial({ color: 0x8c877d, roughness: 0.92 }),
    stoneDark: new THREE.MeshStandardMaterial({ color: 0x433f3c, roughness: 0.95 }),
    marble: new THREE.MeshStandardMaterial({ color: 0xb8ad9c, roughness: 0.42, metalness: 0.05 }),
    marbleDark: new THREE.MeshStandardMaterial({ color: 0x222328, roughness: 0.38, metalness: 0.05 }),
    velvetRed: new THREE.MeshStandardMaterial({ color: 0x461319, roughness: 0.96 }),
    velvetGreen: new THREE.MeshStandardMaterial({ color: 0x173327, roughness: 0.96 }),
    velvetBlue: new THREE.MeshStandardMaterial({ color: 0x142134, roughness: 0.96 }),
    velvetGold: new THREE.MeshStandardMaterial({ color: 0x6e5224, roughness: 0.94 }),
    leather: new THREE.MeshStandardMaterial({ color: 0x241b15, roughness: 0.64 }),
    leatherGreen: new THREE.MeshStandardMaterial({ color: 0x17352d, roughness: 0.7 }),
    ivory: new THREE.MeshStandardMaterial({ color: 0xd9d0b9, roughness: 0.55 }),
    wax: new THREE.MeshStandardMaterial({ color: 0xd8c59e, roughness: 0.55, emissive: 0x2a1a05, emissiveIntensity: 0.4 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xc9b995, roughness: 0.9 }),
    black: new THREE.MeshStandardMaterial({ color: 0x030304, roughness: 1 }),
    brick: tileMat(S.brick, 2.2, 2.6, { roughness: 0.95 }),
    brickSoot: tileMat(S.brickSoot, 2.0, 2.2, { roughness: 0.96 }),
    foliage: new THREE.MeshStandardMaterial({ color: 0x1d2c24, roughness: 0.94, flatShading: true }),
    foliageDead: new THREE.MeshStandardMaterial({ color: 0x3a3124, roughness: 0.96, flatShading: true }),
    bark: new THREE.MeshStandardMaterial({ color: 0x261e17, roughness: 1 }),
    crystal: new THREE.MeshStandardMaterial({ color: 0x162a34, roughness: 0.12, metalness: 0.55, emissive: 0x0a1820, emissiveIntensity: 0.5 }),
    water: new THREE.MeshStandardMaterial({ color: 0x0b2322, roughness: 0.1, metalness: 0.6, emissive: 0x061414, emissiveIntensity: 0.6 }),
    glassGreen: new THREE.MeshStandardMaterial({ color: 0x1b3a2d, roughness: 0.25, metalness: 0.2, emissive: 0x0c2414, emissiveIntensity: 0.8 }),
  };

  const spriteMats = {
    flame: new THREE.SpriteMaterial({ map: FX.flame, color: 0xffd7a0, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false }),
    glowWarm: new THREE.SpriteMaterial({ map: FX.glow, color: 0xffa54e, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.26, depthWrite: false, toneMapped: false }),
    glowBlue: new THREE.SpriteMaterial({ map: FX.glow, color: 0x6aa2ff, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.26, depthWrite: false, toneMapped: false }),
    glowGold: new THREE.SpriteMaterial({ map: FX.glow, color: 0xffc15a, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false }),
    smoke: new THREE.SpriteMaterial({ map: FX.smoke, color: 0xa9c4d8, transparent: true, opacity: 0.18, depthWrite: false }),
    mist: new THREE.SpriteMaterial({ map: FX.smoke, color: 0x8fb5d6, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    ember: new THREE.SpriteMaterial({ map: FX.glow, color: 0xff7a22, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false }),
  };

  /* ----------------------------- geometry helpers ----------------------------- */

  const geoCache = new Map();
  const cachedBox = (w, h, d) => {
    const k = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}`;
    if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
    return geoCache.get(k);
  };
  function mesh(geo, mat, parent, x = 0, y = 0, z = 0, opts = {}) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (opts.rx) m.rotation.x = opts.rx;
    if (opts.ry) m.rotation.y = opts.ry;
    if (opts.rz) m.rotation.z = opts.rz;
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.receive !== false;
    (parent || world).add(m);
    return m;
  }
  function box(parent, w, h, d, mat, x, y, z, opts = {}) {
    return mesh(cachedBox(w, h, d), mat, parent, x, y, z, opts);
  }
  function cyl(parent, rt, rb, h, mat, x, y, z, opts = {}) {
    return mesh(new THREE.CylinderGeometry(rt, rb, h, opts.seg || 14, 1, opts.open || false), mat, parent, x, y, z, opts);
  }
  function sph(parent, r, mat, x, y, z, opts = {}) {
    const m = mesh(new THREE.SphereGeometry(r, opts.ws || 16, opts.hs || 12), mat, parent, x, y, z, opts);
    if (opts.sx || opts.sy || opts.sz) m.scale.set(opts.sx || 1, opts.sy || 1, opts.sz || 1);
    return m;
  }
  function torus(parent, r, tube, mat, x, y, z, opts = {}) {
    return mesh(new THREE.TorusGeometry(r, tube, opts.rs || 8, opts.ts || 28, opts.arc || Math.PI * 2), mat, parent, x, y, z, opts);
  }
  function cone(parent, r, h, mat, x, y, z, opts = {}) {
    return mesh(new THREE.ConeGeometry(r, h, opts.seg || 12, 1, opts.open || false), mat, parent, x, y, z, opts);
  }
  function plane(parent, w, h, mat, x, y, z, opts = {}) {
    return mesh(new THREE.PlaneGeometry(w, h), mat, parent, x, y, z, opts);
  }
  function addColliderBounds(minX, maxX, minZ, maxZ) { colliders.push({ minX, maxX, minZ, maxZ }); }
  function addColliderCenter(x, z, w, d) { colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 }); }

  /* ----------------------------- particles & flames ----------------------------- */

  function addFlameSprite(parent, x, y, z, scale = 1, opts = {}) {
    const mat = opts.mat || spriteMats.flame;
    const s = new THREE.Sprite(mat);
    s.position.set(x, y, z);
    s.scale.set(0.2 * scale, 0.36 * scale, 1);
    parent.add(s);
    flames.push({ sprite: s, bx: x, by: y, bz: z, scale, phase: Math.random() * 20, speed: 5 + Math.random() * 5, light: opts.light || null, base: opts.base || 1 });
    if (opts.halo) {
      const h = new THREE.Sprite(spriteMats.glowWarm);
      h.position.set(x, y + 0.02, z);
      h.scale.setScalar(0.95 * scale);
      parent.add(h);
    }
    return s;
  }

  function makeLight(color, intensity, distance, decay = 2, x = 0, y = 0, z = 0, opts = {}) {
    const l = new THREE.PointLight(color, intensity, distance, decay);
    l.position.set(x, y, z);
    if (opts.castShadow) {
      l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.002; l.shadow.normalBias = 0.04;
    }
    (opts.parent || world).add(l);
    return l;
  }

  /* ----------------------------- wall builders ----------------------------- */

  function wallMat(style, len, h) { return tileMat(S.wallpapers[style], len / 1.6, h / 2.35, { roughness: 0.93 }); }

  function wallPieceX(z, x1, x2, style) {
    const len = x2 - x1;
    if (len < 0.04) return;
    const mid = (x1 + x2) / 2;
    const upperH = WALL_H - 1.12;
    box(world, len, upperH, WALL_T, wallMat(style, len, upperH), mid, 1.12 + upperH / 2, z, { cast: false });
    box(world, len, 1.12, WALL_T + 0.1, MAT.trimDark, mid, 0.56, z, { cast: false });
    box(world, len, 0.1, WALL_T + 0.18, MAT.trim, mid, 1.15, z, { cast: false });
    box(world, len, 0.15, WALL_T + 0.22, MAT.trimDark, mid, 0.075, z, { cast: false });
    // shallow panel bays on the wainscot
    const bays = Math.max(1, Math.round(len / 1.05));
    const bw = len / bays;
    for (let i = 0; i < bays; i++) {
      const cx = x1 + bw * (i + 0.5);
      box(world, bw - 0.16, 0.68, 0.035, MAT.trimDark, cx, 0.62, z + WALL_T / 2 + 0.062, { cast: false });
      box(world, bw - 0.16, 0.68, 0.035, MAT.trimDark, cx, 0.62, z - WALL_T / 2 - 0.062, { cast: false, ry: Math.PI });
      box(world, bw - 0.24, 0.58, 0.03, MAT.trim, cx, 0.62, z + WALL_T / 2 + 0.073, { cast: false });
      box(world, bw - 0.24, 0.58, 0.03, MAT.trim, cx, 0.62, z - WALL_T / 2 - 0.073, { cast: false });
    }
    addColliderBounds(x1, x2, z - WALL_T / 2 - 0.1, z + WALL_T / 2 + 0.1);
  }

  function wallPieceZ(x, z1, z2, style) {
    const len = z2 - z1;
    if (len < 0.04) return;
    const mid = (z1 + z2) / 2;
    const upperH = WALL_H - 1.12;
    box(world, WALL_T, upperH, len, wallMat(style, len, upperH), x, 1.12 + upperH / 2, mid, { cast: false });
    box(world, WALL_T + 0.1, 1.12, len, MAT.trimDark, x, 0.56, mid, { cast: false });
    box(world, WALL_T + 0.18, 0.1, len, MAT.trim, x, 1.15, mid, { cast: false });
    box(world, WALL_T + 0.22, 0.15, len, MAT.trimDark, x, 0.075, mid, { cast: false });
    const bays = Math.max(1, Math.round(len / 1.05));
    const bw = len / bays;
    for (let i = 0; i < bays; i++) {
      const cz = z1 + bw * (i + 0.5);
      box(world, 0.035, 0.68, bw - 0.16, MAT.trimDark, x + WALL_T / 2 + 0.062, 0.62, cz, { cast: false });
      box(world, 0.035, 0.68, bw - 0.16, MAT.trimDark, x - WALL_T / 2 - 0.062, 0.62, cz, { cast: false });
      box(world, 0.03, 0.58, bw - 0.24, MAT.trim, x + WALL_T / 2 + 0.073, 0.62, cz, { cast: false });
      box(world, 0.03, 0.58, bw - 0.24, MAT.trim, x - WALL_T / 2 - 0.073, 0.62, cz, { cast: false });
    }
    addColliderBounds(x - WALL_T / 2 - 0.1, x + WALL_T / 2 + 0.1, z1, z2);
  }

  function lintelX(z, x1, x2, style) {
    const len = x2 - x1, h = WALL_H - DOOR_H;
    box(world, len, h, WALL_T, wallMat(style, len, h), (x1 + x2) / 2, DOOR_H + h / 2, z, { cast: false });
  }
  function lintelZ(x, z1, z2, style) {
    const len = z2 - z1, h = WALL_H - DOOR_H;
    box(world, WALL_T, h, len, wallMat(style, len, h), x, DOOR_H + h / 2, (z1 + z2) / 2, { cast: false });
  }

  function frameOpeningZ(x, z1, z2, grand = false) {
    const pw = grand ? 0.24 : 0.16, cd = grand ? 0.22 : 0.12;
    for (const zz of [z1 - 0.05, z2 + 0.05]) {
      box(world, WALL_T + 0.16, DOOR_H + 0.05, pw, MAT.trim, x, (DOOR_H + 0.05) / 2, zz);
      box(world, WALL_T + 0.25, 0.3, pw + 0.1, MAT.trimDark, x, 0.15, zz);
      box(world, WALL_T + 0.24, 0.16, pw + 0.08, MAT.trim, x, DOOR_H - 0.22, zz);
    }
    box(world, WALL_T + 0.26, 0.2, z2 - z1 + 0.5, MAT.trim, x, DOOR_H + 0.09, (z1 + z2) / 2);
    box(world, WALL_T + 0.34, 0.1, z2 - z1 + 0.72, MAT.trimDark, x, DOOR_H + 0.22, (z1 + z2) / 2);
  }
  function frameOpeningX(z, x1, x2, grand = false) {
    const pw = grand ? 0.24 : 0.16;
    for (const xx of [x1 - 0.05, x2 + 0.05]) {
      box(world, pw, DOOR_H + 0.05, WALL_T + 0.16, MAT.trim, xx, (DOOR_H + 0.05) / 2, z);
      box(world, pw + 0.1, 0.3, WALL_T + 0.25, MAT.trimDark, xx, 0.15, z);
      box(world, pw + 0.08, 0.16, WALL_T + 0.24, MAT.trim, xx, DOOR_H - 0.22, z);
    }
    box(world, x2 - x1 + 0.5, 0.2, WALL_T + 0.26, MAT.trim, (x1 + x2) / 2, DOOR_H + 0.09, z);
    box(world, x2 - x1 + 0.72, 0.1, WALL_T + 0.34, MAT.trimDark, (x1 + x2) / 2, DOOR_H + 0.22, z);
  }

  function buildWallZ(x, z1, z2, style, openings = []) {
    openings = [...openings].sort((a, b) => a.from - b.from);
    let cur = z1;
    for (const o of openings) {
      if (o.from > cur + 0.03) wallPieceZ(x, cur, o.from, style);
      lintelZ(x, o.from, o.to, style);
      frameOpeningZ(x, o.from, o.to, o.grand);
      cur = o.to;
    }
    if (cur < z2 - 0.03) wallPieceZ(x, cur, z2, style);
  }
  function buildWallX(z, x1, x2, style, openings = []) {
    openings = [...openings].sort((a, b) => a.from - b.from);
    let cur = x1;
    for (const o of openings) {
      if (o.from > cur + 0.03) wallPieceX(z, cur, o.from, style);
      lintelX(z, o.from, o.to, style);
      frameOpeningX(z, o.from, o.to, o.grand);
      cur = o.to;
    }
    if (cur < x2 - 0.03) wallPieceX(z, cur, x2, style);
  }

  /* ----------------------------- floors, ceilings, rugs ----------------------------- */

  const rugMats = {
    red: std(ornateRugTexture({ seed: 71, field: '#53181c', border: '#1c1115', accent: '#c9a25c', second: '#214a4a' }), { roughness: 0.97 }),
    teal: std(ornateRugTexture({ seed: 72, field: '#174340', border: '#171112', accent: '#c2a060', second: '#5e2025' }), { roughness: 0.97 }),
    blue: std(ornateRugTexture({ seed: 73, field: '#1a2a4d', border: '#141014', accent: '#c1a062', second: '#6a2424' }), { roughness: 0.97 }),
    green: std(ornateRugTexture({ seed: 74, field: '#243f32', border: '#1c1310', accent: '#c7a25f', second: '#5c2021' }), { roughness: 0.97 }),
    runnerRed: new THREE.MeshStandardMaterial({ map: runnerTexture({ seed: 75, field: '#59171c' }), roughness: 0.97 }),
    runnerGreen: new THREE.MeshStandardMaterial({ map: runnerTexture({ seed: 76, field: '#183a35' }), roughness: 0.97 }),
  };
  const rugMatCache = new Map();
  function addRug(parent, x, z, w, d, matName = 'red', ry = 0, y = 0.022, tint = 0xffffff) {
    const key = matName + tint;
    if (!rugMatCache.has(key)) {
      const base = rugMats[matName];
      const m = base.clone();
      if (tint !== 0xffffff) m.color.setHex(tint);
      rugMatCache.set(key, m);
    }
    const mat = rugMatCache.get(key);
    mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -2;
    const p = plane(parent, w, d, mat, x, y, z, { rx: -Math.PI / 2, cast: false, receive: true });
    p.rotation.z = ry;
    return p;
  }

  function addFloorCeil(x1, x2, z1, z2, tex, unit, opts = {}) {
    const w = x2 - x1, d = z2 - z1, cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
    const fmat = tileMat(tex, w / unit, d / unit, { roughness: opts.roughness ?? 0.78, color: opts.tint ?? 0xffffff, metalness: opts.metalness ?? 0.04 });
    const f = plane(world, w, d, fmat, cx, 0, cz, { rx: -Math.PI / 2, cast: false, receive: true });
    let ceil;
    if (opts.ceiling === 'glass') {
      ceil = new THREE.MeshBasicMaterial({ map: cloned(ART.glassRoof, 1, 1), color: 0x9daad0, fog: true });
      plane(world, w, d, ceil, cx, WALL_H - 0.03, cz, { rx: Math.PI / 2, cast: false, receive: false });
    } else {
      const cmat = tileMat(S.plaster, w / 2.4, d / 2.4, { roughness: 1, color: opts.ceilTint ?? 0x8c8a8c });
      plane(world, w, d, cmat, cx, WALL_H, cz, { rx: Math.PI / 2, cast: false, receive: false });
    }
    return f;
  }

  /* ----------------------------- fire, candles, paintings ----------------------------- */

  function propCandle(parent, x, y, z, scale = 1, opts = {}) {
    // holder + candle + flame; y is the resting surface
    cyl(parent, 0.075 * scale, 0.06 * scale, 0.025 * scale, MAT.brass, x, y + 0.012 * scale, z, { seg: 12 });
    cyl(parent, 0.022 * scale, 0.04 * scale, 0.05 * scale, MAT.brass, x, y + 0.045 * scale, z, { seg: 10 });
    cyl(parent, 0.032 * scale, 0.036 * scale, 0.27 * scale, MAT.wax, x, y + 0.19 * scale, z, { seg: 10 });
    cyl(parent, 0.004, 0.004, 0.03 * scale, MAT.black, x, y + 0.335 * scale, z, { seg: 5, cast: false });
    return addFlameSprite(parent, x, y + 0.335 * scale + 0.115 * scale, z, scale, opts);
  }

  function addPainting(parent, tex, w, h, x, y, z, ry = 0, opts = {}) {
    const g = new THREE.Group();
    g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    const frameMat = opts.frameMat || MAT.brassDark;
    const depth = opts.depth || 0.08, fw = opts.fw || Math.max(0.09, w * 0.085);
    // backing
    box(g, w + fw * 2, h + fw * 2, depth, MAT.woodDark, 0, 0, 0, { cast: false });
    // canvas
    const pm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: opts.glow ?? 0.12 });
    plane(g, w, h, pm, 0, 0, depth / 2 + 0.006, { cast: false, receive: false });
    // frame bars
    const t = 0.055;
    box(g, w + fw * 2 + 0.04, fw, depth + 0.07, frameMat, 0, h / 2 + fw / 2, 0.02);
    box(g, w + fw * 2 + 0.04, fw, depth + 0.07, frameMat, 0, -h / 2 - fw / 2, 0.02);
    box(g, fw, h + 0.02, depth + 0.07, frameMat, -w / 2 - fw / 2, 0, 0.02);
    box(g, fw, h + 0.02, depth + 0.07, frameMat, w / 2 + fw / 2, 0, 0.02);
    // inner gilt lip
    box(g, w + 0.05, 0.028, depth + 0.09, MAT.brass, 0, h / 2 + 0.014, 0.035, { cast: false });
    box(g, w + 0.05, 0.028, depth + 0.09, MAT.brass, 0, -h / 2 - 0.014, 0.035, { cast: false });
    if (opts.nameplate) box(g, w * 0.28, 0.06, 0.02, MAT.brass, 0, -h / 2 - fw - 0.09, 0.06, { cast: false });
    return g;
  }

  function addWindow(parent, tex, x, y, z, ry, w, h, opts = {}) {
    const g = new THREE.Group();
    g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, toneMapped: false, fog: true, color: opts.tint ?? 0xcfd8ea });
    plane(g, w, h, mat, 0, 0, 0.0, { cast: false, receive: false });
    // stone sill
    box(g, w + 0.34, 0.12, 0.22, MAT.stoneDark, 0, -h / 2 - 0.04, 0.06);
    box(g, w + 0.2, 0.08, 0.16, MAT.stone, 0, -h / 2 - 0.13, 0.05);
    // side mullion casing
    box(g, 0.12, h, 0.14, MAT.trimDark, -w / 2 - 0.02, 0, 0.04);
    box(g, 0.12, h, 0.14, MAT.trimDark, w / 2 + 0.02, 0, 0.04);
    // curtains
    if (opts.curtainMat) {
      for (const s of [-1, 1]) {
        const cw = opts.curtainW || 0.46;
        const cx = s * (w / 2 + cw * 0.42);
        const drape = new THREE.Group(); drape.position.set(cx, 0.06, 0.14); g.add(drape);
        for (let k = 0; k < 4; k++) {
          const fold = box(drape, cw / 4 + 0.035, h + 0.18, 0.08, opts.curtainMat, (-cw / 2) + cw * (k + 0.5) / 4, 0, (k % 2) * 0.035 - 0.02, { cast: false });
          fold.rotation.y = s * 0.06 * (k - 1.5);
        }
        // valance
        box(drape, cw + 0.1, 0.24, 0.11, opts.curtainMat, 0, h / 2 + 0.16, 0, { cast: false });
        // tie-back
        box(drape, cw * 0.9, 0.07, 0.12, MAT.brass, -s * 0.06, -h * 0.12, 0.02, { cast: false });
        extras.curtains.push({ drape, base: drape.rotation.x, phase: Math.random() * 6, s });
      }
      // rod
      cyl(g, 0.035, 0.035, w + 1.0, MAT.brassDark, 0, h / 2 + 0.22, 0.1, { rz: Math.PI / 2, seg: 8 });
    }
    return g;
  }

  function moonPool(x, z, w, d, ry = 0, tint = 0x6f9fe0, opacity = 0.18) {
    const mat = new THREE.MeshBasicMaterial({ map: FX.glow, color: tint, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const p = plane(world, w, d, mat, x, 0.04, z, { rx: -Math.PI / 2, cast: false, receive: false });
    p.rotation.z = ry;
    return p;
  }

  function addMist(parent, x, y, z, scale = 3, opacity = 0.14) {
    const mat = spriteMats.mist.clone(); mat.opacity = opacity;
    const s = new THREE.Sprite(mat);
    s.position.set(x, y, z); s.scale.set(scale * 1.8, scale * 0.7, 1);
    parent.add(s);
    mistSprites.push({ s, bx: x, bz: z, phase: Math.random() * 10, amp: 0.4 + Math.random() * 0.5, baseOpacity: opacity });
    return s;
  }

  /* ================================================================== *
   *  ARCHITECTURE
   * ================================================================== */

  // Outer shell — split into room-specific wallpapers
  buildWallX(-14, -16, -4, 'library');
  buildWallX(-14, -4, 4, 'hall');
  buildWallX(-14, 4, 16, 'gallery');
  buildWallZ(-16, -14, -5, 'library');
  buildWallZ(-16, -5, 4, 'music');
  buildWallZ(-16, 4, 14, 'dining');
  buildWallZ(16, -14, -5, 'gallery');
  buildWallZ(16, -5, 4, 'study');
  buildWallZ(16, 4, 14, 'conservatory');
  buildWallX(14, -16, -4, 'dining');
  buildWallX(14, -4, 4, 'hall', [{ from: -1.72, to: 1.72, grand: true }]);
  buildWallX(14, 4, 16, 'conservatory');

  // Side-room partitions
  buildWallX(-5, -16, -4, 'library');
  buildWallX(-5, 4, 16, 'gallery');
  buildWallX(4, -16, -4, 'music');
  buildWallX(4, 4, 16, 'study');

  // Great hall spine (doors into each wing)
  buildWallZ(-4, -14, 14, 'hall', [
    { from: -10.7, to: -8.3 },
    { from: -1.8, to: 0.8, grand: true },
    { from: 7.8, to: 10.2 },
  ]);
  buildWallZ(4, -14, 14, 'hall', [
    { from: -10.7, to: -8.3 },
    { from: -1.8, to: 0.8, grand: true },
    { from: 7.8, to: 10.2 },
  ]);

  // Floors & ceilings
  addFloorCeil(-16, -4, -14, -5, S.woodFloorDark, 2.4, { rough: 0.72, ceilTint: 0x7a808c });
  addFloorCeil(4, 16, -14, -5, S.marbleCheck, 3.2, { rough: 0.42, metalness: 0.1, ceilTint: 0x8a8288 });
  addFloorCeil(-16, -4, -5, 4, S.woodFloorWarm, 2.5, { rough: 0.68, ceilTint: 0x8c8084 });
  addFloorCeil(4, 16, -5, 4, S.woodFloorGreen, 2.4, { rough: 0.72, ceilTint: 0x7d838a });
  addFloorCeil(-16, -4, 4, 14, S.woodFloorRed, 2.5, { rough: 0.7, ceilTint: 0x8b7e80 });
  addFloorCeil(4, 16, 4, 14, S.tiles, 2.6, { rough: 0.62, ceiling: 'glass' });
  addFloorCeil(-4, 4, -14, 14, S.marbleCheck, 3.2, { rough: 0.4, metalness: 0.1, ceilTint: 0x73716f });

  // ---------------------------------------------------------------- Great Hall & Foyer
  // Ceiling beams
  for (let z = -12.4; z <= 12.5; z += 3.1) {
    box(world, 7.8, 0.26, 0.3, MAT.woodDark, 0, WALL_H - 0.16, z, { cast: false });
    box(world, 0.24, 0.22, 0.24, MAT.trimDark, -3.55, WALL_H - 0.4, z, { cast: false });
    box(world, 0.24, 0.22, 0.24, MAT.trimDark, 3.55, WALL_H - 0.4, z, { cast: false });
  }
  // Central carpet runner
  addRug(world, 0, 1.25, 1.95, 25.0, 'runnerRed', 0, 0.02);
  // Runner gold rods
  for (const z of [13.6, 12.0, 10.4, 8.8, 7.2, 5.6, 4.0, 2.4, 0.8, -0.8, -2.4, -4.0, -5.6, -7.2, -8.8, -10.4]) {
    cyl(world, 0.022, 0.022, 2.02, MAT.brassDark, 0, 0.03, z, { rz: Math.PI / 2, seg: 6, cast: false });
  }

  // Engaged columns along hall walls
  for (const sx of [-3.76, 3.76]) {
    for (const z of [-8.15, -1.6, 0.62, 7.62, 10.38]) {
      cyl(world, 0.19, 0.21, 3.05, MAT.stone, sx, 1.74, z, { seg: 12, cast: false });
      box(world, 0.46, 0.14, 0.46, MAT.trim, sx, 0.22, z, { cast: false });
      box(world, 0.48, 0.12, 0.48, MAT.trim, sx, 3.2, z, { cast: false });
      box(world, 0.44, 0.28, 0.44, MAT.trimDark, sx, 3.38, z, { cast: false });
    }
  }

  // Grand staircase (north end of hall)
  const stair = new THREE.Group(); world.add(stair);
  const stairCarpetMat = new THREE.MeshStandardMaterial({ color: 0x56191d, roughness: 0.95 });
  for (let i = 0; i < 8; i++) {
    const h = (i + 1) * 0.18;
    const z = -11.72 - i * 0.29;
    box(stair, 6.5, h, 0.3, i % 2 ? MAT.trimDark : MAT.woodDark, 0, h / 2, z, { cast: false });
    box(stair, 6.6, 0.045, 0.34, MAT.trim, 0, h + 0.01, z + 0.01, { cast: false });
    box(stair, 1.55, 0.03, 0.31, stairCarpetMat, 0, h + 0.04, z + 0.015, { cast: false });
  }
  // landing & balustrade
  box(stair, 6.6, 0.34, 1.5, MAT.woodDark, 0, 1.44 - 0.17, -13.25, { cast: false });
  box(stair, 1.55, 0.025, 1.4, stairCarpetMat, 0, 1.45, -13.25, { cast: false });
  addColliderBounds(-3.4, 3.4, -14, -11.42);
  for (const sx of [-3.25, 3.25]) {
    // newel post
    box(stair, 0.28, 1.35, 0.28, MAT.trimDark, sx, 0.675, -11.46);
    sph(stair, 0.19, MAT.trim, sx, 1.4, -11.46, { ws: 12, hs: 8 });
    // sloping handrail
    const len = Math.hypot(2.1, 1.44);
    const ang = Math.atan2(1.44, 2.1);
    box(stair, 0.16, 0.12, len + 0.3, MAT.trim, sx, 1.15, -12.5, { rx: -ang });
    box(stair, 0.12, 0.09, len + 0.2, MAT.trimDark, sx, 0.68, -12.5, { rx: -ang });
    for (let i = 0; i < 8; i++) {
      const z = -11.68 - i * 0.29;
      const baseY = (i + 1) * 0.18;
      cyl(stair, 0.035, 0.045, 0.62, MAT.trimDark, sx, baseY + 0.31, z, { seg: 8 });
    }
    // top newel
    box(stair, 0.26, 1.2, 0.26, MAT.trimDark, sx, 1.98, -13.95);
    sph(stair, 0.18, MAT.trim, sx, 2.66, -13.95, { ws: 12, hs: 8 });
  }

  // Stained-glass rose window & lancets above the stairs
  {
    const roseMat = new THREE.MeshBasicMaterial({ map: ART.stained, transparent: true, alphaTest: 0.05, toneMapped: false, fog: true, color: 0xdfe7ff });
    const rose = plane(world, 2.15, 2.15, roseMat, 0, 2.92, -13.79, { cast: false, receive: false, ry: 0 });
    const ring = torus(world, 1.12, 0.09, MAT.stoneDark, 0, 2.92, -13.77, { cast: false });
    const lancetMat = new THREE.MeshBasicMaterial({ map: ART.windows.gothicA, transparent: true, alphaTest: 0.08, toneMapped: false, fog: true, color: 0xb8c8ff });
    for (const sx of [-1.72, 1.72]) {
      plane(world, 0.84, 1.95, lancetMat, sx, 2.98, -13.8, { cast: false, receive: false, ry: 0 });
      box(world, 0.14, 2.1, 0.16, MAT.stoneDark, sx - 0.48, 2.98, -13.76, { cast: false });
      box(world, 0.14, 2.1, 0.16, MAT.stoneDark, sx + 0.48, 2.98, -13.76, { cast: false });
    }
    box(world, 4.6, 0.16, 0.26, MAT.stoneDark, 0, 2.08, -13.74, { cast: false });
    const roseLight = makeLight(0x7d9ee8, 26, 11, 2, 0, 2.9, -12.2);
    extras.stainedLight = roseLight;
  }

  // Grand chandelier in the hall
  function buildChandelier(cx, cy, cz, scale = 1, lit = true, lightIntensity = 22, lightColor = 0xffb46a) {
    const g = new THREE.Group(); g.position.set(cx, cy, cz); world.add(g);
    const sc = scale;
    // chain
    for (let i = 0; i < 8; i++) {
      torus(g, 0.06 * sc, 0.018 * sc, MAT.brassDark, (i % 2 ? 0.03 : -0.03) * sc, i * 0.15 * sc + 0.3 * sc, 0, { rx: Math.PI / 2, ry: i % 2 ? 0.6 : -0.6, rs: 5, ts: 10, cast: false });
    }
    torus(g, 0.82 * sc, 0.055 * sc, MAT.brassDark, 0, 0, 0, { rx: Math.PI / 2, rs: 8, ts: 32 });
    torus(g, 0.46 * sc, 0.04 * sc, MAT.brassDark, 0, 0.38 * sc, 0, { rx: Math.PI / 2, rs: 7, ts: 24 });
    sph(g, 0.13 * sc, MAT.brassDark, 0, -0.14 * sc, 0);
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      const x = Math.cos(a) * 0.82 * sc, z = Math.sin(a) * 0.82 * sc;
      // curved arms are suggested by angled rods
      box(g, 0.03 * sc, 0.03 * sc, 0.42 * sc, MAT.brassDark, Math.cos(a) * 0.65 * sc, 0.05 * sc, Math.sin(a) * 0.65 * sc, { ry: -a, cast: false });
      cyl(g, 0.052 * sc, 0.07 * sc, 0.06 * sc, MAT.brassDark, x, 0.055 * sc, z, { seg: 8, cast: false });
      cyl(g, 0.035 * sc, 0.04 * sc, 0.24 * sc, MAT.wax, x, 0.19 * sc, z, { seg: 8, cast: false });
      if (lit) addFlameSprite(g, x, 0.43 * sc, z, 0.8 * sc, { halo: false });
      else {
        // dusty, unlit wick
        cyl(g, 0.004, 0.004, 0.045 * sc, MAT.black, x, 0.33 * sc, z, { seg: 5, cast: false });
      }
    }
    // hanging crystal drops
    for (let k = 0; k < 16; k++) {
      const a = k / 16 * Math.PI * 2 + 0.2;
      const rr = k % 2 ? 0.72 * sc : 0.58 * sc;
      cone(g, 0.035 * sc, 0.16 * sc, MAT.crystal, Math.cos(a) * rr, -0.1 * sc - (k % 3) * 0.035 * sc, Math.sin(a) * rr, { rx: Math.PI, seg: 5, cast: false });
    }
    let light = null;
    if (lit) {
      light = makeLight(lightColor, lightIntensity, 13 * sc, 2, cx, cy - 0.2, cz);
      const halo = new THREE.Sprite(spriteMats.glowWarm.clone());
      halo.material.opacity = 0.2; halo.scale.setScalar(2.6 * sc); halo.position.set(cx, cy + 0.2, cz);
      world.add(halo);
      extras.chandeliers.push({ g, light, phase: Math.random() * 10, baseI: lightIntensity, halo, sway: false });
    } else {
      extras.chandeliers.push({ g, light: null, phase: Math.random() * 10, baseI: 0, sway: true });
    }
    return g;
  }
  buildChandelier(0, 2.85, 4.2, 1.0, true, 34);
  const chandLightHall = makeLight(0xffb46a, 20, 8, 2, 0, 2.4, 11.0);
  // Dim foyer fill (flickers with chandelier group above)
  extras.foyerLight = chandLightHall;

  // Foyer side tables, urns, candelabra
  for (const sx of [-1, 1]) {
    // console table against wall
    const tx = sx * 3.42, tz = 11.95;
    box(world, 0.66, 0.06, 1.3, MAT.wood, tx, 0.9, tz);
    box(world, 0.52, 0.82, 1.14, MAT.woodDark, tx, 0.45, tz);
    addColliderCenter(tx, tz, 0.74, 1.38);
    // urn with dead branches
    const ux = tx - sx * 0.03, uz = tz - 0.28;
    cyl(world, 0.16, 0.11, 0.1, MAT.stoneDark, ux, 0.98, uz, { seg: 12 });
    sph(world, 0.24, MAT.stoneDark, ux, 1.26, uz, { ws: 14, hs: 10, sy: 1.25 });
    cyl(world, 0.17, 0.2, 0.16, MAT.stoneDark, ux, 1.52, uz, { seg: 12 });
    for (let b = 0; b < 4; b++) {
      const a = b * 1.6 + sx;
      cyl(world, 0.012, 0.02, 0.75, MAT.bark, ux + Math.cos(a) * 0.12, 1.9, uz + Math.sin(a) * 0.12, { rz: Math.cos(a) * 0.45, rx: Math.sin(a) * 0.45, seg: 5 });
    }
    // candelabra
    const cx = tx - sx * 0.02, cz = tz + 0.32;
    cyl(world, 0.07, 0.1, 0.05, MAT.brass, cx, 0.95, cz, { seg: 10 });
    cyl(world, 0.022, 0.032, 0.36, MAT.brass, cx, 1.14, cz, { seg: 8 });
    for (const o of [-0.15, 0, 0.15]) {
      if (o !== 0) box(world, 0.03, 0.03, Math.abs(o) * 2, MAT.brass, cx, 1.27, cz + o / 2, { ry: 0, cast: false });
      propCandle(world, cx, 1.31, cz + o, o === 0 ? 0.9 : 0.72, { halo: o === 0 });
    }
    // tall candelabra stem extension
  }

  // Armor stands flanking the hall
  function addArmor(x, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
    box(g, 0.75, 0.5, 0.75, MAT.stoneDark, 0, 0.25, 0);
    box(g, 0.62, 0.08, 0.62, MAT.stone, 0, 0.54, 0);
    for (const s of [-1, 1]) {
      cyl(g, 0.085, 0.075, 0.62, MAT.iron, s * 0.16, 0.88, 0, { seg: 8 });
      sph(g, 0.112, MAT.iron, s * 0.16, 1.2, 0.02, { sx: 0.95, sy: 1.05, sz: 0.95 });
      box(g, 0.17, 0.1, 0.3, MAT.iron, s * 0.16, 0.61, 0.06);
    }
    // tasset / skirt
    cyl(g, 0.27, 0.35, 0.34, MAT.iron, 0, 1.24, 0, { seg: 8 });
    // cuirass
    sph(g, 0.34, MAT.iron, 0, 1.62, 0, { sx: 0.95, sy: 1.06, sz: 0.68 });
    // gold emblem on chest
    box(g, 0.12, 0.18, 0.03, MAT.brassDark, 0, 1.68, 0.235, { cast: false });
    // pauldrons & arms
    for (const s of [-1, 1]) {
      sph(g, 0.21, MAT.iron, s * 0.38, 1.82, 0, { sy: 0.76, sx: 1.05 });
      cyl(g, 0.085, 0.07, 0.56, MAT.iron, s * 0.44, 1.48, 0.02, { rz: s * 0.1, seg: 8 });
      sph(g, 0.09, MAT.iron, s * 0.48, 1.16, 0.06);
    }
    // gorget + helm
    cyl(g, 0.14, 0.2, 0.18, MAT.iron, 0, 2.02, 0, { seg: 10 });
    cyl(g, 0.17, 0.18, 0.32, MAT.iron, 0, 2.24, 0, { seg: 12 });
    sph(g, 0.18, MAT.iron, 0, 2.42, 0, { sy: 0.75 });
    box(g, 0.26, 0.035, 0.05, MAT.black, 0, 2.25, 0.16, { cast: false });
    box(g, 0.035, 0.2, 0.06, MAT.black, 0, 2.27, 0.17, { cast: false });
    // crest
    for (let i = 0; i < 4; i++) cone(g, 0.045, 0.22, MAT.brassDark, 0, 2.52 - i * 0.02, -0.16 + i * 0.09, { rx: -0.5, seg: 5, cast: false });
    // halberd
    cyl(g, 0.022, 0.026, 2.6, MAT.woodDark, 0.53, 1.55, 0.06, { seg: 7 });
    box(g, 0.04, 0.5, 0.26, MAT.iron, 0.53, 2.72, 0.2, { cast: false });
    box(g, 0.04, 0.16, 0.42, MAT.iron, 0.53, 2.95, 0.1, { cast: false });
    cone(g, 0.05, 0.2, MAT.iron, 0.53, 3.1, 0, { seg: 6, cast: false });
    addColliderCenter(x, z, 0.82, 0.82);
  }
  addArmor(-2.95, 6.55, 0.35);
  addArmor(2.95, 6.55, -0.35);

  // Grandfather clock in hall
  {
    const g = new THREE.Group(); g.position.set(-3.46, 0, 5.0); g.rotation.y = Math.PI / 2; world.add(g);
    box(g, 0.82, 0.5, 0.52, MAT.woodDark, 0, 0.25, 0);
    box(g, 0.72, 1.7, 0.44, MAT.woodDark, 0, 1.35, 0);
    box(g, 0.86, 0.16, 0.54, MAT.trim, 0, 2.28, 0);
    box(g, 0.82, 0.72, 0.48, MAT.trimDark, 0, 2.66, 0);
    box(g, 0.96, 0.16, 0.58, MAT.trim, 0, 3.08, 0);
    cone(g, 0.58, 0.38, MAT.woodDark, 0, 3.36, 0, { seg: 4, rx: 0, ry: Math.PI / 4, cast: false });
    sph(g, 0.07, MAT.brass, 0, 3.6, 0);
    const faceMat = new THREE.MeshStandardMaterial({ map: ART.clock, roughness: 0.6, emissive: 0xffffff, emissiveMap: ART.clock, emissiveIntensity: 0.12 });
    cyl(g, 0.3, 0.3, 0.03, MAT.brass, 0, 2.7, 0.25, { rx: Math.PI / 2, seg: 28, cast: false });
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.27, 32), faceMat); face.position.set(0, 2.7, 0.272); g.add(face);
    // pendulum window
    box(g, 0.42, 0.92, 0.02, MAT.black, 0, 1.35, 0.225, { cast: false });
    const pend = new THREE.Group(); pend.position.set(0, 1.76, 0.24); g.add(pend);
    box(pend, 0.025, 0.72, 0.015, MAT.brass, 0, -0.36, 0, { cast: false });
    cyl(pend, 0.09, 0.09, 0.025, MAT.brass, 0, -0.76, 0, { rx: Math.PI / 2, seg: 18, cast: false });
    extras.pendulum = pend;
    addColliderCenter(-3.46, 5.0, 0.62, 0.92);
  }

  // Hall portraits and sconces
  addPainting(world, ART.portraits.lord, 1.15, 1.45, -3.78, 2.72, -5.35, Math.PI / 2, { nameplate: true });
  addPainting(world, ART.landscapes[0], 1.55, 1.15, -3.78, 2.7, 3.15, Math.PI / 2);
  addPainting(world, ART.portraits.widow, 1.2, 1.5, -3.78, 2.72, 11.9, Math.PI / 2, { nameplate: true });
  addPainting(world, ART.portraits.lady, 1.15, 1.45, 3.78, 2.72, -5.3, -Math.PI / 2, { nameplate: true });
  addPainting(world, ART.landscapes[1], 1.55, 1.15, 3.78, 2.7, 3.35, -Math.PI / 2);
  addPainting(world, ART.portraits.major, 1.2, 1.5, 3.78, 2.72, 11.9, -Math.PI / 2, { nameplate: true });
  for (const sx of [-3.74, 3.74]) {
    for (const z of [-2.3, 6.9]) {
      const g = new THREE.Group(); g.position.set(sx, 2.5, z); g.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; world.add(g);
      box(g, 0.16, 0.34, 0.05, MAT.brassDark, 0, 0, 0);
      box(g, 0.1, 0.05, 0.26, MAT.brassDark, 0, -0.05, 0.13, { rx: 0.3, cast: false });
      propCandle(g, 0, 0.14, 0.22, 0.72, { halo: true });
    }
  }

  // ---------------------------------------------------------------- Front doors & seal
  const doors = (() => {
    const group = new THREE.Group(); world.add(group);
    const leafW = 1.68, leafH = 3.04;
    const makeLeaf = (hingeX, dir) => {
      const pivot = new THREE.Group(); pivot.position.set(hingeX, 0, 13.94); group.add(pivot);
      const leaf = new THREE.Group(); pivot.add(leaf);
      const woodDoor = std(S.woodRed, { color: 0x8f7a66, roughness: 0.62 });
      box(leaf, leafW, leafH, 0.13, woodDoor, dir * leafW / 2, leafH / 2, 0);
      // panels, both sides
      for (const zz of [0.075, -0.075]) {
        for (const [py, ph] of [[0.78, 1.08], [2.08, 1.42]]) {
          box(leaf, leafW - 0.4, ph, 0.045, MAT.trimDark, dir * leafW / 2, py, zz);
          box(leaf, leafW - 0.56, ph - 0.16, 0.03, MAT.trim, dir * leafW / 2, py, zz + Math.sign(zz) * 0.02);
        }
        // iron strap hinges
        for (const hy of [0.62, 2.42]) {
          box(leaf, leafW * 0.72, 0.11, 0.035, MAT.iron, dir * (0.25 + leafW * 0.3), hy, zz + Math.sign(zz) * 0.04, { cast: false });
          for (let k = 0; k < 5; k++) sph(leaf, 0.03, MAT.iron, dir * (0.12 + k * 0.26), hy, zz + Math.sign(zz) * 0.07, { ws: 6, hs: 5, cast: false });
        }
        // ring handle
        torus(leaf, 0.1, 0.022, MAT.brass, dir * (leafW - 0.24), 1.56, zz + Math.sign(zz) * 0.05, { cast: false, rs: 6, ts: 18 });
        sph(leaf, 0.055, MAT.brassDark, dir * (leafW - 0.24), 1.68, zz + Math.sign(zz) * 0.05, { ws: 8, hs: 6, cast: false });
      }
      // central carved flame motif facing the foyer
      const motif = new THREE.Group(); motif.position.set(dir * leafW / 2, 1.52, -0.1); leaf.add(motif);
      box(motif, 0.42, 0.42, 0.03, MAT.brassDark, 0, 0, 0, { rz: Math.PI / 4, cast: false });
      cone(motif, 0.12, 0.26, MAT.brass, 0, 0, -0.035, { rx: Math.PI, seg: 3, cast: false });
      return pivot;
    };
    const left = makeLeaf(-1.7, 1);
    const right = makeLeaf(1.7, -1);
    // seal emblems above the door: 6 sockets
    const sigils = [];
    for (let i = 0; i < 6; i++) {
      const x = -1.45 + i * 0.58;
      const g = new THREE.Group(); g.position.set(x, 3.6, 13.78); g.rotation.y = Math.PI; group.add(g);
      const ring = torus(g, 0.145, 0.035, MAT.brassDark, 0, 0, 0, { rs: 6, ts: 20, cast: false });
      const gemMat = new THREE.MeshStandardMaterial({ color: 0x2a1d1c, roughness: 0.3, metalness: 0.3, emissive: 0x000000, emissiveIntensity: 0 });
      const gem = cyl(g, 0.1, 0.1, 0.05, gemMat, 0, 0, 0, { rx: Math.PI / 2, seg: 6, cast: false });
      // little spikes around
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * Math.PI * 2;
        cone(g, 0.028, 0.1, MAT.brass, Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0, { rz: a - Math.PI / 2, seg: 4, cast: false });
      }
      sigils.push({ gem, gemMat, ring });
    }
    // central crest
    const sigilMat = new THREE.MeshBasicMaterial({ map: FX.sigil, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const crest = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), sigilMat);
    crest.position.set(0, 3.22, 13.79); crest.rotation.y = Math.PI; group.add(crest);
    // dawn light behind the doors
    const beyondMat = new THREE.MeshBasicMaterial({ map: FX.dawn, color: 0xc2d4f2, toneMapped: false, fog: false });
    plane(world, 4.4, 4.2, beyondMat, 0, 2.0, 15.55, { cast: false, receive: false, ry: Math.PI });
    // extended threshold floor
    const threshMat = tileMat(S.marbleCream, 3, 1, { roughness: 0.6 });
    plane(world, 4.4, 2.2, threshMat, 0, 0.0, 14.9, { rx: -Math.PI / 2, cast: false });
    const dawnLight = makeLight(0xcfe0ff, 0, 9, 2, 0, 2.2, 14.75);
    // fog/mist beyond
    const mist = new THREE.Sprite(spriteMats.glowBlue.clone());
    mist.material.opacity = 0.16; mist.scale.set(3.8, 2.2, 1); mist.position.set(0, 1.35, 14.9); world.add(mist);
    addColliderBounds(-1.75, 1.75, 13.72, 14.16);
    const frontCollider = colliders[colliders.length - 1];
    return {
      group, left, right, sigils, crest, sigilMat, frontCollider, dawnLight, mist,
      open: 0, targetOpen: 0, removed: false,
      setSeal(n) {
        for (let i = 0; i < 6; i++) {
          const lit = i < n;
          sigils[i].gemMat.color.setHex(lit ? 0xffcf7a : 0x2a1d1c);
          sigils[i].gemMat.emissive.setHex(lit ? 0xff9a2e : 0x000000);
          sigils[i].gemMat.emissiveIntensity = lit ? 2.6 : 0;
        }
      },
      unlock() { this.targetOpen = 1; this.sigilMat.opacity = 0.25; },
    };
  })();
  doors.setSeal(0);

  // Front door frame embellishments (columns & pointed arch pediment)
  for (const sx of [-1.94, 1.94]) {
    cyl(world, 0.17, 0.2, 3.45, MAT.stone, sx, 1.78, 13.72, { seg: 12, cast: false });
    box(world, 0.48, 0.2, 0.48, MAT.trim, sx, 0.12, 13.72, { cast: false });
    box(world, 0.52, 0.16, 0.52, MAT.trim, sx, 3.5, 13.72, { cast: false });
  }
  box(world, 4.4, 0.26, 0.55, MAT.trim, 0, 3.7, 13.7, { cast: false });
  box(world, 4.9, 0.16, 0.7, MAT.trimDark, 0, 3.86, 13.69, { cast: false });
  cone(world, 0.34, 0.5, MAT.trimDark, 0, 4.1, 13.72, { seg: 4, ry: Math.PI / 4, cast: false });

  /* ================================================================== *
   *  ROOM DRESSING HELPERS
   * ================================================================== */

  const BOOK = {
    a: bookRowTexture({ seed: 181 }),
    b: bookRowTexture({ seed: 182, palette: ['#6e2a1d', '#253f3e', '#4a2a4f', '#8a6b32', '#3d2b1a', '#7a2f33', '#2c3e55'] }),
    c: bookRowTexture({ seed: 183, palette: ['#2f4235', '#55241f', '#2b3550', '#7b5d2e', '#42304f', '#876b45', '#26201a'] }),
  };
  const ROW_TEX = [BOOK.a, BOOK.b, BOOK.c];

  function addRotCollider(x, z, w, d, ry = 0) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    const hw = (w * c + d * s) / 2, hd = (w * s + d * c) / 2;
    addColliderBounds(x - hw, x + hw, z - hd, z + hd);
  }

  function addBookshelf(x, z, w, h, ry, rows = 5, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
    const depth = opts.depth || 0.42;
    const mat = opts.mat || MAT.woodDark;
    box(g, w, 0.14, depth, mat, 0, 0.07, 0);
    box(g, w + 0.06, 0.14, depth + 0.06, MAT.trim, 0, h - 0.07, 0);
    box(g, 0.13, h, depth, mat, -w / 2 + 0.065, h / 2, 0);
    box(g, 0.13, h, depth, mat, w / 2 - 0.065, h / 2, 0);
    box(g, w - 0.22, 0.12, depth, mat, 0, h - 0.16, 0, { cast: false });
    box(g, w - 0.25, h - 0.24, 0.05, MAT.woodDark, 0, h / 2, -depth / 2 + 0.05, { cast: false });
    // cornice crown
    box(g, w + 0.12, 0.08, depth + 0.12, MAT.trimDark, 0, h + 0.02, 0, { cast: false });
    const innerTop = h - 0.2, innerBottom = 0.16;
    const rowH = (innerTop - innerBottom) / rows;
    for (let i = 0; i < rows; i++) {
      const sy = innerBottom + i * rowH;
      box(g, w - 0.22, 0.055, depth, mat, 0, sy - 0.028, 0, { cast: false });
      const bh = rowH - 0.15;
      const texBase = opts.bookTex || ROW_TEX[(i + (opts.variant || 0)) % ROW_TEX.length];
      const tex = cloned(texBase, Math.max(1, w / 1.75), 1);
      tex.offset.x = ((i * 0.37 + (opts.variant || 0) * 0.21) % 1);
      const bm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.86, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.09, color: opts.tint ?? 0xd8c8b2 });
      plane(g, w - 0.24, bh, bm, 0, sy + bh / 2 + 0.005, depth / 2 - 0.055, { cast: false });
    }
    // random hanging ribbon or gap clutter: a small leaning book
    if (opts.clutter) {
      const bm = bookCoverTexture({ seed: 171 + (opts.variant || 0), color: ['#4f1a1d', '#1d3a35', '#2a3554', '#5c4320'][(opts.variant || 0) % 4] });
      const bmat = new THREE.MeshStandardMaterial({ map: bm, roughness: 0.84 });
      box(g, 0.06, 0.28, 0.22, bmat, w * 0.3, 0.38, depth / 2 + 0.03, { rz: 0.18, cast: false });
    }
    if (opts.collide !== false) addRotCollider(x, z, w + 0.08, depth + 0.08, ry);
    return g;
  }

  function addFireplace(x, z, ry, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
    const w = opts.w || 2.4;
    const brick = opts.brick || MAT.brick;
    const lit = opts.lit !== false;
    // chimney breast
    box(g, w, 3.1, 0.5, brick, 0, 1.55, 0, { cast: false });
    box(g, w + 0.16, 0.22, 0.6, MAT.trimDark, 0, 1.56, 0.04);
    box(g, w + 0.36, 0.13, 0.78, MAT.trim, 0, 1.74, 0.08);
    box(g, w + 0.26, 0.14, 0.64, MAT.trimDark, 0, 3.14, 0.02, { cast: false });
    // side pilasters
    for (const s of [-1, 1]) {
      box(g, 0.34, 1.52, 0.64, MAT.stoneDark, s * (w / 2 - 0.42), 0.76, 0.04);
      box(g, 0.4, 0.16, 0.7, MAT.stone, s * (w / 2 - 0.42), 0.08, 0.04);
      box(g, 0.38, 0.14, 0.68, MAT.stone, s * (w / 2 - 0.42), 1.46, 0.04);
    }
    // firebox
    box(g, 1.28, 1.14, 0.1, MAT.black, 0, 0.72, 0.24, { cast: false });
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.1, 20, 1, false, 0, Math.PI), MAT.black);
    arch.rotation.x = Math.PI / 2; arch.rotation.z = Math.PI; arch.position.set(0, 1.29, 0.24); g.add(arch);
    // grate & logs
    for (const s of [-0.15, 0.15]) {
      box(g, 0.2, 0.15, 0.6, MAT.iron, s * 0.45, 0.25, 0.44, { cast: false });
    }
    box(g, 0.95, 0.05, 0.05, MAT.iron, 0, 0.22, 0.62, { cast: false });
    for (let i = 0; i < 4; i++) {
      const lx = -0.3 + i * 0.2, lr = (i % 2 ? 0.45 : -0.4);
      cyl(g, 0.075, 0.085, 0.72, i % 2 ? MAT.bark : MAT.woodDark, lx, 0.3 + (i % 2) * 0.06, 0.46, { rx: Math.PI / 2, rz: lr * 0.25, seg: 7 });
    }
    // ash mound
    sph(g, 0.38, new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 1 }), 0, 0.2, 0.46, { sy: 0.22, sx: 1.25 });
    // heat glow plane
    const glowMat = new THREE.MeshBasicMaterial({ map: FX.glow, color: 0xff6a22, transparent: true, opacity: lit ? 0.5 : 0.08, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const glowPlane = plane(g, 1.2, 0.8, glowMat, 0, 0.5, 0.27, { cast: false, receive: false });
    // hearth slab
    box(g, w + 0.5, 0.11, 0.85, MAT.stoneDark, 0, 0.055, 0.56);
    box(g, w + 0.3, 0.04, 0.7, MAT.stone, 0, 0.125, 0.52, { cast: false });
    let light = null;
    const fire = { g, flames: [], glowMat, light, base: 0 };
    if (lit) {
      for (const [fx, fy, fz, fs] of [[-0.32, 0.43, 0.46, 1.25], [0.0, 0.5, 0.5, 1.65], [0.3, 0.42, 0.46, 1.15], [-0.1, 0.36, 0.55, 0.85], [0.17, 0.38, 0.55, 0.8]]) {
        addFlameSprite(g, fx, fy, fz, fs, { halo: false });
        fire.flames.push(flames[flames.length - 1]);
      }
      // embers
      for (let e = 0; e < 7; e++) {
        const mat = spriteMats.ember.clone();
        const sp = new THREE.Sprite(mat);
        sp.position.set((Math.random() - 0.5) * 0.8, 0.3 + Math.random() * 0.2, 0.56);
        sp.scale.setScalar(0.07 + Math.random() * 0.08);
        g.add(sp);
        fire.flames.push({ sprite: sp, ember: true, bx: sp.position.x, by: sp.position.y, bz: sp.position.z, phase: Math.random() * 10, speed: 0.5 + Math.random() * 0.8, scale: 1 });
      }
      light = makeLight(0xff7a2c, opts.intensity || 22, opts.distance || 8, 2, 0, 0.72, 0.95, { parent: g });
      fire.light = light; fire.base = opts.intensity || 22;
    }
    fireplaces.push(fire);
    // mantel ornaments
    if (opts.mantel !== false) {
      propCandle(g, -w / 2 + 0.3, 1.805, 0.16, 0.8);
      propCandle(g, w / 2 - 0.3, 1.805, 0.16, 0.8);
      // small clock or vase in middle
      box(g, 0.34, 0.42, 0.2, MAT.woodDark, 0, 2.0, 0.1);
      sph(g, 0.14, MAT.brassDark, 0, 2.26, 0.1);
    }
    // collider
    const cxw = x + Math.sin(ry) * 0.3, czw = z + Math.cos(ry) * 0.3;
    addRotCollider(cxw, czw, w + 0.2, 1.25, ry);
    return fire;
  }

  function addOpenBook(parent, x, y, z, ry = 0, scale = 1, colorMat = MAT.paper) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g);
    for (const s of [-1, 1]) {
      const page = box(g, 0.24 * scale, 0.025 * scale, 0.34 * scale, colorMat, s * 0.125 * scale, 0.02 * scale, 0, { rz: s * -0.08, cast: false });
      box(g, 0.26 * scale, 0.018 * scale, 0.38 * scale, MAT.leather, s * 0.13 * scale, 0.004, 0, { cast: false });
      // text lines
      for (let l = 0; l < 4; l++) box(g, 0.15 * scale, 0.004, 0.012, MAT.woodDark, s * 0.12 * scale, 0.037 * scale, (-0.1 + l * 0.055) * scale, { rz: s * -0.08, cast: false });
    }
    return g;
  }

  function addBookStack(parent, x, y, z, count = 3, seed = 1, scale = 1) {
    const cols = ['#4f1a1d', '#1d3a35', '#2c3652', '#5c4320', '#41264a'];
    let yy = y;
    for (let i = 0; i < count; i++) {
      const h = (0.07 + (i % 2) * 0.02) * scale, w = (0.42 - i * 0.03) * scale, d = 0.56 * scale;
      const bm = new THREE.MeshStandardMaterial({ map: bookCoverTexture({ seed: seed + i, color: cols[(seed + i) % cols.length], title: false }), roughness: 0.82 });
      const b = box(parent, w, h, d, bm, x + (i % 2 ? 0.035 : -0.02) * scale, yy + h / 2, z + (i % 2 ? 0.025 : -0.015) * scale, { ry: (i % 2 ? 0.2 : -0.12) });
      yy += h + 0.002;
    }
    return yy;
  }

  function addArmchair(parent, x, z, ry, mat = MAT.velvetGreen) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
    for (const sx of [-0.36, 0.36]) for (const sz of [-0.34, 0.34]) box(g, 0.09, 0.22, 0.09, MAT.woodDark, sx, 0.11, sz);
    box(g, 0.86, 0.22, 0.84, mat, 0, 0.33, 0);
    box(g, 0.86, 0.15, 0.72, mat, 0, 0.49, 0.03);
    // wings / arms
    for (const s of [-1, 1]) {
      box(g, 0.16, 0.44, 0.86, mat, s * 0.43, 0.56, 0);
      sph(g, 0.11, mat, s * 0.43, 0.79, 0.36, { sx: 0.72, sy: 0.72, sz: 1.0 });
      box(g, 0.15, 0.84, 0.2, MAT.woodDark, s * 0.42, 0.72, -0.4);
    }
    // tufted back
    box(g, 0.86, 1.05, 0.16, mat, 0, 0.95, -0.4, { rx: -0.08 });
    for (const tx of [-0.24, 0, 0.24]) for (const ty of [0.68, 0.96, 1.24]) sph(g, 0.035, MAT.brassDark, tx, ty, -0.3, { ws: 6, hs: 5, cast: false });
    box(g, 0.96, 0.12, 0.2, MAT.woodDark, 0, 1.46, -0.43, { rx: -0.08 });
    addRotCollider(x, z, 1.02, 1.02, ry);
    return g;
  }

  function addRugTassels(x1, x2, z, n = 18) { /* reserved */ }

  /* ================================================================== *
   *  THE LIBRARY  (north-west)
   * ================================================================== */
  const matchSpawns = [];
  const ghostSpawns = [];

  (function buildLibrary() {
    addRug(world, -9.9, -9.1, 5.2, 3.7, 'green', 0, 0.026);
    // bookshelves along the north wall
    for (let i = 0; i < 4; i++) addBookshelf(-14.35 + i * 2.52, -13.56, 2.38, 3.48, 0, 5, { variant: i, clutter: i === 1 });
    // west wall shelves either side of the great fireplace
    addBookshelf(-15.5, -12.25, 2.4, 3.45, Math.PI / 2, 5, { variant: 2, clutter: true });
    addBookshelf(-15.5, -6.15, 2.4, 3.45, Math.PI / 2, 5, { variant: 1 });
    // south wall shelves + gothic window above
    addBookshelf(-6.25, -5.46, 2.5, 3.45, Math.PI, 5, { variant: 0 });
    addBookshelf(-9.1, -5.46, 2.5, 3.45, Math.PI, 5, { variant: 2, clutter: true });
    const fire = addFireplace(-15.72, -9.25, Math.PI / 2, { w: 2.3, intensity: 20, distance: 7.5 });
    // window on the south wall
    addWindow(world, ART.windows.gothicA, -12.7, 2.62, -5.215, Math.PI, 1.42, 2.62, { curtainMat: MAT.velvetGreen, curtainW: 0.46, tint: 0xaebdf0 });
    makeLight(0x6f92dd, 16, 8, 2, -12.7, 2.7, -6.6);
    moonPool(-12.7, -6.7, 4.2, 2.5, 0.1, 0x5e8ad8, 0.17);

    // reading table
    const tx = -10.55, tz = -9.35;
    box(world, 2.5, 0.08, 1.28, MAT.wood, tx, 0.86, tz);
    box(world, 2.3, 0.1, 1.08, MAT.woodDark, tx, 0.77, tz);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      box(world, 0.14, 0.74, 0.14, MAT.woodDark, tx + sx * 1.08, 0.37, tz + sz * 0.52);
      box(world, 0.19, 0.1, 0.19, MAT.trim, tx + sx * 1.08, 0.05, tz + sz * 0.52);
    }
    addColliderBounds(tx - 1.32, tx + 1.32, tz - 0.72, tz + 0.64);
    // dressing on the table
    addOpenBook(world, tx - 0.42, 0.905, tz - 0.05, 0.22, 1.15);
    addBookStack(world, tx - 0.92, 0.905, tz - 0.3, 3, 11);
    addBookStack(world, tx + 0.76, 0.905, tz - 0.32, 2, 14);
    propCandle(world, tx + 0.96, 0.905, tz + 0.26, 1.0, { halo: true });
    // quill + inkwell
    cyl(world, 0.055, 0.07, 0.09, MAT.black, tx + 0.25, 0.95, tz - 0.28, { seg: 10 });
    cyl(world, 0.008, 0.015, 0.34, MAT.ivory, tx + 0.32, 1.14, tz - 0.32, { rz: -0.38, rx: 0.2, seg: 5 });
    // brass reading lamp
    cyl(world, 0.12, 0.16, 0.04, MAT.brassDark, tx - 0.88, 0.92, tz + 0.3, { seg: 10 });
    cyl(world, 0.018, 0.026, 0.42, MAT.brass, tx - 0.88, 1.14, tz + 0.3, { seg: 8 });
    cone(world, 0.22, 0.22, MAT.velvetGreen, tx - 0.88, 1.38, tz + 0.3, { seg: 12, open: true });
    sph(world, 0.05, MAT.wax, tx - 0.88, 1.28, tz + 0.3, { ws: 8, hs: 6 });

    addArmchair(world, -12.25, -8.05, Math.PI - 0.22, MAT.velvetGreen);
    addArmchair(world, -13.55, -9.4, -Math.PI / 2, MAT.velvetGreen);
    // library ladder on north shelves
    {
      const g = new THREE.Group(); g.position.set(-10.05, 0, -13.14); g.rotation.x = -0.17; world.add(g);
      for (const sx of [-0.26, 0.26]) box(g, 0.06, 3.35, 0.07, MAT.woodPale, sx, 1.68, 0);
      for (let r = 0; r < 10; r++) box(g, 0.56, 0.045, 0.06, MAT.woodPale, 0, 0.3 + r * 0.3, 0);
      for (const sx of [-0.26, 0.26]) cyl(g, 0.07, 0.07, 0.05, MAT.brassDark, sx, 0.07, 0.02, { rx: Math.PI / 2, seg: 10 });
    }
    // small side table with globe near door
    {
      const g = new THREE.Group(); g.position.set(-5.0, 0, -10.2); world.add(g);
      box(g, 0.5, 0.06, 0.5, MAT.wood, 0, 0.8, 0);
      cyl(g, 0.055, 0.07, 0.74, MAT.woodDark, 0, 0.4, 0, { seg: 10 });
      box(g, 0.5, 0.08, 0.5, MAT.woodDark, 0, 0.06, 0);
      cyl(g, 0.05, 0.08, 0.06, MAT.brassDark, 0, 0.86, 0, { seg: 10 });
      const gm = new THREE.MeshStandardMaterial({ map: ART.globe, roughness: 0.55, metalness: 0.1 });
      sph(g, 0.2, gm, 0, 1.08, 0, { ws: 18, hs: 12, ry: 0.6 });
      torus(g, 0.22, 0.016, MAT.brass, 0, 1.08, 0, { rz: 0.3, rs: 6, ts: 20 });
      addColliderCenter(-5.0, -10.2, 0.6, 0.6);
    }
    // ghost & matchbook
    ghostSpawns.push({ id: 'librarian', home: new THREE.Vector3(-7.1, 0, -9.1), room: 'library', speed: 1.42, color: 0x7db6d8 });
    matchSpawns.push({ id: 'match-library', room: 'THE LIBRARY', pos: new THREE.Vector3(tx + 0.25, 0.955, tz + 0.42), truePos: true });
  })();

  /* ================================================================== *
   *  THE PORTRAIT GALLERY  (north-east)
   * ================================================================== */
  (function buildGallery() {
    // runners
    addRug(world, 7.3, -9.55, 1.9, 5.7, 'runnerRed', Math.PI / 2, 0.024);
    addRug(world, 11.4, -7.5, 3.4, 1.8, 'red', 0, 0.024);
    // north wall master painting
    addPainting(world, ART.portraits.countess, 3.0, 2.36, 10.0, 2.78, -13.79, 0, { fw: 0.22, depth: 0.12, frameMat: MAT.brassDark, nameplate: true, glow: 0.16 });
    // picture lights
    for (const sx of [8.9, 11.1]) {
      cyl(world, 0.05, 0.07, 0.18, MAT.brassDark, sx, 4.02, -13.3, { rx: 0.8, seg: 8, cast: false });
      box(world, 0.32, 0.06, 0.12, MAT.brassDark, sx, 3.98, -13.15, { rx: 0.35, cast: false });
    }
    // gallery wall portraits: east wall
    const east = [
      [8.5, ART.portraits.lady, 1.12, 1.45], [11.0, ART.portraits.major, 1.25, 1.6], [13.5, ART.portraits.widow, 1.12, 1.45],
    ];
    east.forEach(([z, tex, w, h], i) => addPainting(world, tex, w, h, 15.79, 2.68, z, -Math.PI / 2, { nameplate: i !== 1, glow: 0.14 }));
    // west wall short segments (hall side)
    addPainting(world, ART.portraits.lord, 1.1, 1.42, 4.21, 2.65, -12.25, Math.PI / 2, { nameplate: true });
    addPainting(world, ART.landscapes[0], 1.3, 1.0, 4.21, 2.68, -6.65, Math.PI / 2);
    // south wall interiors
    addPainting(world, ART.portraits.child, 1.1, 1.4, 6.6, 2.65, -5.22, Math.PI, { nameplate: true });
    addPainting(world, ART.landscapes[2], 1.8, 1.3, 11.4, 2.68, -5.22, Math.PI);
    addPainting(world, ART.portraits.lady, 1.05, 1.38, 14.2, 2.65, -5.22, Math.PI);
    // moonlit tall window on the east wall near south corner
    addWindow(world, ART.windows.tallB, 15.79, 2.64, 6.4, -Math.PI / 2, 1.35, 2.55, { curtainMat: MAT.velvetRed, curtainW: 0.46, tint: 0xa9bbeb });
    // velvet rope barriers around central pedestal
    function ropePost(px, pz) {
      cyl(world, 0.035, 0.05, 0.92, MAT.brass, px, 0.46, pz, { seg: 10 });
      cyl(world, 0.14, 0.16, 0.05, MAT.brassDark, px, 0.025, pz, { seg: 12 });
      sph(world, 0.075, MAT.brass, px, 0.96, pz, { ws: 10, hs: 8 });
    }
    const posts = [[9.8, -8.0], [12.8, -8.0], [9.8, -10.8], [12.8, -10.8]];
    posts.forEach(([px, pz]) => ropePost(px, pz));
    // red velvet ropes (sagging cylinders)
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0x6b1218, roughness: 0.95 });
    function rope(x1, z1, x2, z2) {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const m = box(world, len, 0.06, 0.06, ropeMat, (x1 + x2) / 2, 0.78, (z1 + z2) / 2, { ry: -Math.atan2(z2 - z1, x2 - x1), cast: false });
      // slight sag via rotated two halves would be nicer, but a thin cylinder suffices at candlelight
      return m;
    }
    // Leave the front side (west toward the door) open for walking in
    rope(9.8, -10.8, 9.8, -8.0); rope(12.8, -10.8, 12.8, -8.0); rope(9.8, -8.0, 12.8, -8.0);
    // central pedestal
    const px = 11.35, pz = -9.4;
    box(world, 0.82, 0.16, 0.82, MAT.marbleDark, px, 0.08, pz);
    box(world, 0.68, 0.78, 0.68, MAT.marble, px, 0.55, pz);
    box(world, 0.78, 0.1, 0.78, MAT.marble, px, 0.99, pz);
    box(world, 0.86, 0.08, 0.86, MAT.marbleDark, px, 1.085, pz);
    // little red cushion
    box(world, 0.56, 0.075, 0.56, MAT.velvetRed, px, 1.16, pz);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sph(world, 0.038, MAT.brass, px + sx * 0.25, 1.2, pz + sz * 0.25, { ws: 6, hs: 5, cast: false });
    addColliderCenter(px, pz, 0.92, 0.92);

    // pedestal busts in corners
    function addBust(x, z, ry, mat = MAT.marble) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
      box(g, 0.62, 0.14, 0.62, MAT.marbleDark, 0, 0.07, 0);
      box(g, 0.46, 0.86, 0.46, MAT.marble, 0, 0.57, 0);
      box(g, 0.56, 0.1, 0.56, MAT.marbleDark, 0, 1.05, 0);
      // shoulders
      sph(g, 0.32, mat, 0, 1.45, 0, { sx: 1.05, sy: 0.42, sz: 0.72 });
      box(g, 0.26, 0.24, 0.22, mat, 0, 1.63, 0);
      // head
      sph(g, 0.22, mat, 0, 1.92, 0.01, { sx: 0.9, sy: 1.12, sz: 0.96 });
      // hair / crown
      sph(g, 0.235, mat, 0, 2.02, -0.035, { sx: 0.95, sy: 0.82, sz: 0.98 });
      // nose
      cone(g, 0.045, 0.13, mat, 0, 1.9, 0.215, { rx: Math.PI / 2, seg: 5, cast: false });
      // hollow eyes
      sph(g, 0.035, MAT.stoneDark, -0.08, 1.95, 0.185, { ws: 6, hs: 5, cast: false });
      sph(g, 0.035, MAT.stoneDark, 0.08, 1.95, 0.185, { ws: 6, hs: 5, cast: false });
      addRotCollider(x, z, 0.66, 0.66, ry);
    }
    addBust(6.2, -12.5, 0.3, MAT.marble);
    addBust(13.75, -12.35, -0.25, MAT.stone);
    addBust(14.9, -7.1, -0.6, MAT.marble);
    addArmor(7.55, -12.95, 0.18);
    addArmor(12.45, -12.95, -0.18);

    // pair of velvet settees along the south wall
    function settee(x, z, ry) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
      for (const sx of [-0.85, 0.85]) for (const sz of [-0.26, 0.26]) box(g, 0.1, 0.24, 0.1, MAT.woodDark, sx, 0.12, sz);
      box(g, 2.0, 0.2, 0.72, MAT.velvetRed, 0, 0.38, 0);
      box(g, 2.0, 0.7, 0.16, MAT.velvetRed, 0, 0.76, -0.32, { rx: -0.06 });
      for (const s of [-1, 1]) box(g, 0.16, 0.42, 0.74, MAT.velvetRed, s * 0.97, 0.58, 0);
      for (const s of [-0.55, 0, 0.55]) sph(g, 0.035, MAT.brassDark, s, 0.86, -0.22, { ws: 6, hs: 5, cast: false });
      box(g, 2.08, 0.12, 0.14, MAT.woodDark, 0, 1.1, -0.34);
      addRotCollider(x, z, 2.16, 0.8, ry);
    }
    settee(8.9, -5.85, Math.PI);
    // chandelier
    buildChandelier(10.25, 3.05, -9.25, 0.86, true, 24, 0xffb776);
    // ghost & matchbook
    ghostSpawns.push({ id: 'countess', home: new THREE.Vector3(8.6, 0, -11.2), room: 'gallery', speed: 1.5, color: 0x8ea7e0 });
    matchSpawns.push({ id: 'match-gallery', room: 'THE PORTRAIT GALLERY', pos: new THREE.Vector3(px, 1.235, pz) });
  })();

  function addSofa(parent, x, z, ry, width = 2.45, mat = MAT.velvetRed) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
    for (const sx of [-width / 2 + 0.14, width / 2 - 0.14]) for (const sz of [-0.26, 0.26]) box(g, 0.11, 0.24, 0.11, MAT.woodDark, sx, 0.12, sz);
    box(g, width, 0.22, 0.78, mat, 0, 0.38, 0);
    for (let c = -1; c <= 1; c++) box(g, width / 3 - 0.05, 0.13, 0.66, mat, c * width / 3, 0.54, 0.04);
    box(g, width, 0.82, 0.18, mat, 0, 0.84, -0.34, { rx: -0.08 });
    for (let c = 0; c < 3; c++) box(g, width / 3 - 0.08, 0.62, 0.1, mat, (c - 1) * width / 3, 0.86, -0.23, { rx: -0.08 });
    for (const s of [-1, 1]) {
      cyl(g, 0.18, 0.18, 0.88, mat, s * (width / 2 + 0.02), 0.63, 0.02, { rx: Math.PI / 2, seg: 12 });
      box(g, 0.12, 0.5, 0.72, mat, s * (width / 2 - 0.02), 0.58, 0);
    }
    box(g, width + 0.12, 0.12, 0.14, MAT.woodDark, 0, 1.25, -0.4);
    for (let i = 0; i < 12; i++) sph(g, 0.022, MAT.brass, -width / 2 + 0.12 + i * (width - 0.24) / 11, 0.3, 0.4, { ws: 5, hs: 4, cast: false });
    addRotCollider(x, z, width + 0.3, 0.95, ry);
    return g;
  }

  function sphereGlow(x, y, z, color, scale = 0.4, opacity = 0.5) {
    const mat = spriteMats.glowWarm.clone(); mat.color.setHex(color); mat.opacity = opacity;
    const s = new THREE.Sprite(mat); s.position.set(x, y, z); s.scale.setScalar(scale); world.add(s);
    return s;
  }
  function toArr(v, ry) { return [v.x, v.y, v.z, ry]; }

  /* ================================================================== *
   *  THE MUSIC ROOM  (west middle)
   * ================================================================== */
  (function buildMusic() {
    addRug(world, -10.3, -0.65, 6.3, 4.5, 'red', 0.18, 0.026);
    addWindow(world, ART.windows.gothicB, -15.79, 2.62, -0.35, Math.PI / 2, 2.72, 3.06, { curtainMat: MAT.velvetRed, curtainW: 0.62, tint: 0xaab9ee });
    makeLight(0x6f90d8, 21, 9, 2, -14.2, 2.8, -0.35);
    moonPool(-13.5, -0.55, 5.4, 3.3, 0.15, 0x618cda, 0.19);

    // ----- Grand piano -----
    const piano = new THREE.Group(); piano.position.set(-10.4, 0, -0.85); piano.rotation.y = 0.36; world.add(piano);
    const shape = new THREE.Shape();
    shape.moveTo(-1.3, -1.12);
    shape.lineTo(-1.3, 0.92);
    shape.lineTo(0.64, 0.92);
    shape.lineTo(0.64, 0.54);
    shape.bezierCurveTo(1.25, 0.46, 1.48, -0.12, 1.08, -0.55);
    shape.bezierCurveTo(0.86, -0.9, 0.42, -1.2, -0.05, -1.2);
    shape.quadraticCurveTo(-0.65, -1.2, -1.3, -1.12);
    const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.27, bevelEnabled: false, curveSegments: 16 });
    const body = new THREE.Mesh(bodyGeo, MAT.blackLacquer);
    body.rotation.x = Math.PI / 2; body.position.y = 0.99; body.castShadow = true; body.receiveShadow = true; piano.add(body);
    // lid on a raised pivot along the bass side
    const lidPivot = new THREE.Group(); lidPivot.position.set(-1.3, 1.02, 0); lidPivot.rotation.z = 0.52; piano.add(lidPivot);
    const lid = new THREE.Mesh(bodyGeo, MAT.blackLacquer);
    lid.rotation.x = Math.PI / 2; lid.position.set(1.3, 0.08, 0); lid.castShadow = true; lidPivot.add(lid);
    box(lidPivot, 2.45, 0.025, 0.08, MAT.brassDark, 1.25, 0.055, 0.95, { cast: false });
    cyl(piano, 0.025, 0.03, 1.35, MAT.blackLacquer, 0.95, 1.62, -0.35, { rz: -0.45, seg: 8 });
    // legs with brass casters
    for (const [lx, lz] of [[-1.05, -0.8], [0.95, -0.45], [-1.05, 0.72]]) {
      cyl(piano, 0.085, 0.05, 0.7, MAT.blackLacquer, lx, 0.36, lz, { seg: 10 });
      cyl(piano, 0.12, 0.08, 0.08, MAT.blackLacquer, lx, 0.7, lz, { seg: 10 });
      sph(piano, 0.07, MAT.brassDark, lx, 0.07, lz);
    }
    // pedal lyre
    box(piano, 0.46, 0.05, 0.06, MAT.blackLacquer, 0, 0.46, 0.52);
    for (const s of [-0.14, 0, 0.14]) {
      box(piano, 0.06, 0.03, 0.22, MAT.brass, s, 0.2, 0.72, { rx: 0.18, cast: false });
      box(piano, 0.02, 0.48, 0.02, MAT.brassDark, s, 0.46, 0.52, { cast: false });
    }
    // keyboard block
    box(piano, 1.72, 0.16, 0.4, MAT.blackLacquer, -0.34, 0.9, 1.08);
    box(piano, 1.62, 0.035, 0.28, MAT.ivory, -0.34, 0.985, 1.11, { cast: false });
    for (let k = 0; k < 22; k++) {
      if ([2, 6, 9, 13, 16, 20].includes(k % 7) || k % 7 === 2 || k % 7 === 6) continue;
      box(piano, 0.036, 0.035, 0.16, MAT.black, -1.1 + k * 0.0705, 1.013, 1.045, { cast: false });
    }
    // fallboard and music desk
    box(piano, 1.68, 0.28, 0.06, MAT.blackLacquer, -0.34, 1.12, 0.9, { rx: 0.22 });
    box(piano, 0.94, 0.4, 0.035, MAT.blackLacquer, -0.3, 1.3, 0.77, { rx: -0.24 });
    const smMat = new THREE.MeshStandardMaterial({ map: ART.sheetMusic, roughness: 0.9, emissive: 0xffffff, emissiveMap: ART.sheetMusic, emissiveIntensity: 0.12 });
    plane(piano, 0.72, 0.34, smMat, -0.36, 1.305, 0.792, { rx: -0.24, ry: Math.PI, cast: false, receive: false });
    plane(piano, 0.72, 0.34, smMat, -0.19, 1.305, 0.792, { rx: -0.24, ry: Math.PI, cast: false, receive: false });
    box(piano, 1.74, 0.045, 0.045, MAT.brassDark, -0.34, 0.985, 1.295, { cast: false });
    // piano bench
    const benchG = new THREE.Group(); benchG.position.set(-0.25, 0, 1.62); piano.add(benchG);
    for (const sx of [-0.48, 0.48]) for (const sz of [-0.16, 0.16]) box(benchG, 0.07, 0.46, 0.07, MAT.blackLacquer, sx, 0.23, sz);
    box(benchG, 1.08, 0.12, 0.44, MAT.blackLacquer, 0, 0.48, 0);
    box(benchG, 0.98, 0.08, 0.38, MAT.leather, 0, 0.57, 0);
    piano.updateMatrixWorld(true);
    const matchPos = new THREE.Vector3(0.7, 1.025, 1.22).applyMatrix4(piano.matrixWorld);
    addRotCollider(-10.47, -0.82, 2.9, 2.55, 0.36);
    const benchW = new THREE.Vector3(-0.25, 0, 1.62).applyMatrix4(piano.matrixWorld);
    addRotCollider(benchW.x, benchW.z, 1.24, 0.72, 0.36);

    // sofa, console, gramophone
    addSofa(world, -12.1, 3.1, Math.PI, 2.5, MAT.velvetGold);
    addPainting(world, ART.portraits.lady, 1.25, 1.58, -12.1, 2.72, 3.77, Math.PI, { nameplate: true });
    const cx = -7.3, cz = 3.45;
    box(world, 2.0, 0.07, 0.55, MAT.wood, cx, 0.86, cz);
    box(world, 1.86, 0.12, 0.42, MAT.woodDark, cx, 0.76, cz);
    for (const sx of [-0.86, 0.86]) for (const sz of [-0.19, 0.19]) box(world, 0.09, 0.78, 0.09, MAT.woodDark, cx + sx, 0.39, cz + sz);
    addColliderCenter(cx, cz, 2.1, 0.66);
    addPainting(world, ART.portraits.major, 1.15, 1.45, cx, 2.74, 3.77, Math.PI, { nameplate: true });
    {
      const g = new THREE.Group(); g.position.set(cx - 0.35, 0.895, cz - 0.03); world.add(g);
      box(g, 0.56, 0.22, 0.56, MAT.woodRed, 0, 0.11, 0);
      box(g, 0.52, 0.05, 0.52, MAT.trim, 0, 0.235, 0);
      cyl(g, 0.21, 0.21, 0.03, MAT.black, 0, 0.275, 0, { seg: 24 });
      cyl(g, 0.18, 0.18, 0.012, MAT.brassDark, 0, 0.292, 0, { seg: 24, cast: false });
      cyl(g, 0.018, 0.018, 0.2, MAT.brass, 0.35, 0.14, 0, { rz: Math.PI / 2, seg: 6 });
      box(g, 0.05, 0.16, 0.05, MAT.woodDark, 0.43, 0.14, 0.07);
      const hornMat = new THREE.MeshStandardMaterial({ color: 0xb28a42, roughness: 0.32, metalness: 0.88, side: THREE.DoubleSide });
      const pts = [new THREE.Vector2(0.035, 0), new THREE.Vector2(0.055, 0.08), new THREE.Vector2(0.09, 0.18), new THREE.Vector2(0.15, 0.3), new THREE.Vector2(0.24, 0.43), new THREE.Vector2(0.36, 0.56), new THREE.Vector2(0.46, 0.65)];
      const horn = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), hornMat);
      horn.position.set(-0.06, 0.38, -0.02); horn.rotation.x = Math.PI / 2 - 0.55; horn.rotation.z = -0.12; horn.castShadow = true; g.add(horn);
      cyl(g, 0.025, 0.03, 0.2, MAT.brassDark, 0.05, 0.36, -0.02, { rz: -0.6, seg: 8 });
    }
    propCandle(world, cx + 0.62, 0.9, cz - 0.04, 0.95, { halo: true });
    addBookStack(world, cx + 0.1, 0.9, cz + 0.12, 2, 21, 0.9);

    // music stands
    for (const [mx, mz, mr] of [[-8.35, 0.15, -0.9], [-12.3, 1.15, 1.0]]) {
      const g = new THREE.Group(); g.position.set(mx, 0, mz); g.rotation.y = mr; world.add(g);
      cyl(g, 0.025, 0.03, 1.25, MAT.iron, 0, 0.63, 0, { seg: 7 });
      for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; box(g, 0.04, 0.04, 0.38, MAT.iron, Math.cos(a) * 0.14, 0.1, Math.sin(a) * 0.14, { ry: -a, rx: 0.5, cast: false }); }
      box(g, 0.62, 0.44, 0.035, MAT.woodDark, 0, 1.38, 0, { rx: -0.42 });
      plane(g, 0.5, 0.34, smMat, 0, 1.4, 0.028, { rx: -0.42, ry: Math.PI, cast: false, receive: false });
    }
    ghostSpawns.push({ id: 'pianist', home: new THREE.Vector3(-6.85, 0, -1.7), room: 'music', speed: 1.46, color: 0xb28bd6 });
    matchSpawns.push({ id: 'match-music', room: 'THE MUSIC ROOM', pos: matchPos });
  })();

  /* ================================================================== *
   *  THE STUDY  (east middle)
   * ================================================================== */
  (function buildStudy() {
    addRug(world, 10.65, -0.25, 5.4, 3.9, 'blue', -0.06, 0.026);
    addFireplace(8.55, -4.72, 0, { w: 2.3, intensity: 24, distance: 8.5 });
    moonPool(8.55, -2.7, 4.2, 2.6, 0.0, 0xff8a3a, 0.075);

    addBookshelf(15.5, -3.45, 2.35, 3.5, -Math.PI / 2, 5, { variant: 1, clutter: true });
    addBookshelf(15.5, -0.85, 2.35, 3.5, -Math.PI / 2, 5, { variant: 0 });
    addBookshelf(15.5, 1.75, 2.35, 3.5, -Math.PI / 2, 5, { variant: 2, clutter: true });
    addBookshelf(4.52, 2.5, 2.15, 3.45, Math.PI / 2, 5, { variant: 1 });

    // ----- The writing desk -----
    const desk = new THREE.Group(); desk.position.set(10.75, 0, -0.35); desk.rotation.y = -0.06; world.add(desk);
    box(desk, 2.7, 0.1, 1.22, MAT.woodDark, 0, 0.84, 0);
    box(desk, 2.52, 0.035, 0.82, MAT.leatherGreen, 0, 0.9, 0.12, { cast: false });
    box(desk, 2.56, 0.028, 0.86, MAT.brassDark, 0, 0.888, 0.12, { cast: false });
    for (const s of [-1, 1]) {
      box(desk, 0.56, 0.74, 1.0, MAT.woodDark, s * 1.0, 0.42, 0);
      for (let d = 0; d < 3; d++) {
        box(desk, 0.44, 0.19, 0.035, MAT.trim, s * 1.0, 0.2 + d * 0.23, 0.515, { cast: false });
        sph(desk, 0.035, MAT.brass, s * 1.0, 0.2 + d * 0.23, 0.55, { ws: 8, hs: 6, cast: false });
      }
    }
    box(desk, 0.94, 0.34, 0.9, MAT.woodDark, 0, 0.64, 0, { cast: false });
    box(desk, 1.1, 0.22, 0.06, MAT.trimDark, 0, 0.73, 0.58);
    sph(desk, 0.14, MAT.trimDark, 0, 0.72, 0.62, { sx: 1.4, sy: 0.7, sz: 0.3, ws: 10, hs: 6, cast: false });
    addRotCollider(10.75, -0.35, 2.82, 1.3, -0.06);

    // desk chair
    {
      const g = new THREE.Group(); g.position.set(10.72, 0, -1.28); g.rotation.y = 0.1; world.add(g);
      for (const sx of [-0.36, 0.36]) for (const sz of [-0.3, 0.3]) box(g, 0.08, 0.25, 0.08, MAT.woodDark, sx, 0.125, sz);
      box(g, 0.9, 0.16, 0.84, MAT.leatherGreen, 0, 0.52, 0);
      box(g, 0.94, 1.05, 0.16, MAT.leatherGreen, 0, 1.12, -0.36, { rx: -0.1 });
      for (const s of [-1, 1]) box(g, 0.14, 0.36, 0.8, MAT.leatherGreen, s * 0.43, 0.68, 0);
      for (const tx of [-0.22, 0, 0.22]) for (const ty of [0.82, 1.12, 1.42]) sph(g, 0.028, MAT.brassDark, tx, ty, -0.25, { ws: 6, hs: 4, cast: false });
      box(g, 1.0, 0.14, 0.2, MAT.woodDark, 0, 1.72, -0.42, { rx: -0.1 });
      addRotCollider(10.72, -1.28, 1.05, 1.05, 0.1);
    }

    const dw = (lx, ly, lz) => new THREE.Vector3(lx, ly, lz).applyMatrix4(desk.matrixWorld);
    desk.updateMatrixWorld(true);
    // banker's lamp
    const lampP = dw(-0.82, 0.92, -0.2);
    cyl(world, 0.14, 0.17, 0.04, MAT.brass, lampP.x, lampP.y + 0.02, lampP.z, { seg: 14 });
    cyl(world, 0.02, 0.028, 0.4, MAT.brass, lampP.x, lampP.y + 0.22, lampP.z, { seg: 8 });
    box(world, 0.46, 0.11, 0.2, MAT.glassGreen, lampP.x, lampP.y + 0.44, lampP.z, { ry: -0.06 });
    sphereGlow(lampP.x, lampP.y + 0.4, lampP.z, 0xffd18a, 0.28, 0.45);
    makeLight(0x8be0a5, 4.5, 3.6, 2, lampP.x, lampP.y + 0.42, lampP.z);
    // skull paperweight
    const skull = new THREE.Group(); const sp = dw(0.75, 0.92, 0.28); skull.position.copy(sp); world.add(skull);
    const boneMat = new THREE.MeshStandardMaterial({ color: 0xc8bea4, roughness: 0.72 });
    sph(skull, 0.12, boneMat, 0, 0.13, 0, { sx: 0.92, sy: 1.0, sz: 1.05 });
    box(skull, 0.13, 0.09, 0.13, boneMat, 0, 0.045, 0.045);
    sph(skull, 0.035, MAT.black, -0.045, 0.145, 0.11, { ws: 8, hs: 6, cast: false });
    sph(skull, 0.035, MAT.black, 0.045, 0.145, 0.11, { ws: 8, hs: 6, cast: false });
    cone(skull, 0.026, 0.055, MAT.black, 0, 0.095, 0.135, { rx: Math.PI / 2, seg: 5, cast: false });
    // ledgers, papers, inkwell, quill
    const op1 = dw(-0.05, 0.925, 0.18);
    addOpenBook(world, op1.x, op1.y, op1.z, 0.16, 1.05);
    const op = dw(0.28, 0.925, -0.08);
    addOpenBook(world, op.x, op.y, op.z, 0.55, 0.92);
    const quillP = dw(0.55, 0.925, -0.3);
    cyl(world, 0.045, 0.06, 0.085, MAT.black, quillP.x, quillP.y + 0.04, quillP.z, { seg: 10 });
    cyl(world, 0.008, 0.018, 0.38, MAT.ivory, quillP.x + 0.08, quillP.y + 0.25, quillP.z, { rz: -0.42, rx: 0.1, seg: 5 });
    const bsP = dw(-1.15, 0.92, 0.25);
    addBookStack(world, bsP.x, bsP.y, bsP.z, 3, 31, 0.95);
    const hgP = dw(0.25, 0.92, -0.32);
    {
      const g = new THREE.Group(); g.position.copy(hgP); world.add(g);
      cyl(g, 0.1, 0.11, 0.035, MAT.woodDark, 0, 0.018, 0, { seg: 12 });
      cyl(g, 0.1, 0.11, 0.035, MAT.woodDark, 0, 0.3, 0, { seg: 12 });
      cone(g, 0.075, 0.13, MAT.crystal, 0, 0.228, 0, { seg: 12, rx: Math.PI });
      cone(g, 0.075, 0.13, MAT.crystal, 0, 0.098, 0, { seg: 12, rx: 0 });
      for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; cyl(g, 0.012, 0.012, 0.27, MAT.brassDark, Math.cos(a) * 0.085, 0.16, Math.sin(a) * 0.085, { seg: 5, cast: false }); }
    }
    desk.updateMatrixWorld(true);
    const studyMatch = dw(0.36, 0.94, 0.36);

    addArmchair(world, 7.05, -2.6, 2.9, MAT.leatherGreen);
    {
      const g = new THREE.Group(); g.position.set(6.75, 0, -0.85); world.add(g);
      cyl(g, 0.36, 0.36, 0.06, MAT.woodDark, 0, 0.68, 0, { seg: 18 });
      cyl(g, 0.045, 0.065, 0.66, MAT.woodDark, 0, 0.33, 0, { seg: 10 });
      cyl(g, 0.24, 0.28, 0.06, MAT.woodDark, 0, 0.03, 0, { seg: 14 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x6b3a20, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.82 });
      sph(g, 0.13, glassMat, -0.08, 0.86, 0.02, { sy: 1.1 });
      cyl(g, 0.035, 0.055, 0.16, glassMat, -0.08, 1.04, 0.02, { seg: 10 });
      sph(g, 0.045, glassMat, -0.08, 1.14, 0.02, { ws: 8, hs: 6 });
      cyl(g, 0.055, 0.04, 0.1, MAT.crystal, 0.16, 0.76, 0.08, { seg: 10 });
      addColliderCenter(6.75, -0.85, 0.72, 0.72);
    }
    {
      const g = new THREE.Group(); g.position.set(14.25, 0, 3.12); world.add(g);
      for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; cyl(g, 0.028, 0.04, 0.82, MAT.woodDark, Math.cos(a) * 0.24, 0.4, Math.sin(a) * 0.24, { rz: Math.cos(a) * 0.25, rx: -Math.sin(a) * 0.25, seg: 8 }); }
      torus(g, 0.25, 0.035, MAT.woodDark, 0, 0.82, 0, { rx: Math.PI / 2, rs: 6, ts: 24 });
      const gm = new THREE.MeshStandardMaterial({ map: ART.globe, roughness: 0.52, metalness: 0.12 });
      sph(g, 0.33, gm, 0, 1.2, 0, { ws: 22, hs: 16, ry: 2.1 });
      torus(g, 0.36, 0.025, MAT.brass, 0, 1.2, 0, { rz: 0.36, rs: 6, ts: 26 });
      addColliderCenter(14.25, 3.12, 0.78, 0.78);
    }
    addPainting(world, ART.landscapes[1], 1.42, 1.05, 4.23, 2.68, -3.25, Math.PI / 2);
    addPainting(world, ART.portraits.major, 1.15, 1.46, 13.0, 2.7, 3.77, Math.PI, { nameplate: true });
    buildChandelier(10.25, 3.16, -0.25, 0.7, true, 20, 0xffbd7c);
    ghostSpawns.push({ id: 'scholar', home: new THREE.Vector3(12.9, 0, -2.6), room: 'study', speed: 1.52, color: 0x79b6c9 });
    matchSpawns.push({ id: 'match-study', room: 'THE STUDY', pos: studyMatch });
  })();

  function addDiningChair(parent, x, z, ry, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
    const wood = opts.wood || MAT.woodDark, uph = opts.uph || MAT.velvetRed;
    const backH = opts.head ? 1.55 : 1.38;
    for (const sx of [-0.22, 0.22]) for (const sz of [-0.22, 0.22]) box(g, 0.07, 0.46, 0.07, wood, sx, 0.23, sz);
    box(g, 0.56, 0.09, 0.56, wood, 0, 0.46, 0);
    box(g, 0.47, 0.07, 0.47, uph, 0, 0.53, 0);
    for (const sx of [-0.24, 0.24]) box(g, 0.075, backH, 0.08, wood, sx, backH / 2 + 0.08, -0.24, { rx: -0.05 });
    box(g, 0.5, backH - 0.46, 0.07, wood, 0, (backH + 0.46) / 2, -0.255, { rx: -0.05 });
    box(g, 0.4, backH - 0.6, 0.05, uph, 0, (backH + 0.5) / 2, -0.2, { rx: -0.05 });
    // brass tacks
    for (const tx of [-0.17, 0, 0.17]) for (let ty = 0; ty < (opts.head ? 4 : 3); ty++) sph(g, 0.022, MAT.brassDark, tx, 0.72 + ty * 0.19, -0.162, { ws: 5, hs: 4, cast: false });
    // carved crest
    box(g, 0.6, 0.1, 0.1, wood, 0, backH + 0.12, -0.255);
    sph(g, 0.085, wood, 0, backH + 0.2, -0.26, { sx: 1.6, sy: 0.8, sz: 0.7, ws: 10, hs: 6 });
    return g;
  }

  function addChinaCabinet(parent, x, z, ry, w = 2.6, h = 3.05, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
    const depth = 0.52;
    // lower breakfront
    box(g, w, 0.9, depth + 0.08, MAT.woodDark, 0, 0.45, 0.02);
    box(g, w + 0.12, 0.09, depth + 0.18, MAT.trim, 0, 0.94, 0.02);
    box(g, w + 0.06, 0.16, depth + 0.06, MAT.woodDark, 0, 0.08, 0.02);
    for (const s of [-1, 1]) {
      box(g, w * 0.42, 0.6, 0.04, MAT.trim, s * w * 0.235, 0.48, depth / 2 + 0.075, { cast: false });
      sph(g, 0.04, MAT.brass, s * w * 0.08, 0.48, depth / 2 + 0.11, { ws: 8, hs: 6, cast: false });
    }
    // upper hutch
    const upperH = h - 1.12;
    box(g, w - 0.06, upperH, depth - 0.08, MAT.woodDark, 0, 1.0 + upperH / 2, -0.03, { cast: false });
    box(g, w + 0.16, 0.16, depth + 0.05, MAT.trim, 0, h - 0.08, 0);
    box(g, w + 0.08, 0.12, depth + 0.02, MAT.trimDark, 0, h + 0.05, 0, { cast: false });
    cone(g, 0.35, 0.34, MAT.woodDark, 0, h + 0.25, -0.03, { seg: 4, ry: Math.PI / 4, cast: false });
    sph(g, 0.09, MAT.brass, 0, h + 0.46, -0.03);
    // glass doors + shelves with china
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x9db8c2, roughness: 0.12, metalness: 0.3, transparent: true, opacity: 0.18, depthWrite: false });
    const bays = 2;
    for (let b = 0; b < bays; b++) {
      const bx = (b - (bays - 1) / 2) * (w - 0.42) / bays;
      const bw = (w - 0.42) / bays - 0.05;
      for (let r = 0; r < 3; r++) {
        const sy = 1.2 + r * 0.56;
        box(g, bw, 0.05, 0.04, MAT.trim, bx, sy, depth / 2 - 0.085, { cast: false });
        // plates leaning
        for (let p = 0; p < 3; p++) {
          cyl(g, 0.15, 0.15, 0.025, MAT.ivory, bx - 0.24 + p * 0.24, sy + 0.18, depth / 2 - 0.11, { rx: Math.PI / 2 - 0.15, seg: 16, cast: false });
          cyl(g, 0.1, 0.1, 0.028, MAT.marbleDark, bx - 0.24 + p * 0.24, sy + 0.18, depth / 2 - 0.1, { rx: Math.PI / 2 - 0.15, seg: 16, cast: false });
        }
      }
      plane(g, bw, upperH - 0.2, glassMat, bx, 1.03 + upperH / 2, depth / 2 - 0.05, { cast: false, receive: false });
      // frame bars
      box(g, 0.055, upperH - 0.06, 0.05, MAT.woodDark, bx - bw / 2 - 0.02, 1.03 + upperH / 2, depth / 2 - 0.04, { cast: false });
      box(g, 0.055, upperH - 0.06, 0.05, MAT.woodDark, bx + bw / 2 + 0.02, 1.03 + upperH / 2, depth / 2 - 0.04, { cast: false });
    }
    box(g, 0.08, upperH - 0.05, 0.06, MAT.woodDark, 0, 1.03 + upperH / 2, depth / 2 - 0.03, { cast: false });
    addRotCollider(x, z, w + 0.22, depth + 0.28, ry);
    return g;
  }

  /* ================================================================== *
   *  THE DINING ROOM  (south-west)
   * ================================================================== */
  (function buildDining() {
    addRug(world, -10.3, 8.95, 7.1, 3.9, 'red', 0, 0.026);
    addFireplace(-15.72, 8.9, Math.PI / 2, { w: 2.6, intensity: 27, distance: 9.5 });
    addWindow(world, ART.windows.gothicC, -12.6, 2.62, 13.79, Math.PI, 1.72, 2.86, { curtainMat: MAT.velvetRed, curtainW: 0.72, tint: 0xa5b3e6 });
    makeLight(0x6e8ed6, 15, 8, 2, -12.6, 2.7, 12.3);
    moonPool(-12.6, 12.2, 4.6, 2.7, 0.0, 0x5f88d2, 0.16);
    // china cabinets
    addChinaCabinet(world, -10.9, 4.55, 0, 2.7, 3.05);
    addChinaCabinet(world, -4.56, 12.35, -Math.PI / 2, 2.5, 3.05);
    // paintings
    addPainting(world, ART.landscapes[2], 1.6, 1.2, -4.2, 2.7, 5.72, -Math.PI / 2);
    addPainting(world, ART.portraits.lord, 1.45, 1.85, -8.45, 2.74, 13.77, Math.PI, { nameplate: true, glow: 0.14 });

    // ----- The long table -----
    const tx = -10.3, tz = 8.9, tw = 5.7, td = 1.86;
    box(world, tw, 0.1, td, MAT.woodDark, tx, 0.85, tz);
    box(world, tw + 0.16, 0.055, td + 0.16, MAT.trim, tx, 0.93, tz);
    box(world, tw - 0.5, 0.16, td - 0.36, MAT.woodDark, tx, 0.76, tz);
    // table apron + carved legs
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const lx = tx + sx * (tw / 2 - 0.32), lz = tz + sz * (td / 2 - 0.24);
      box(world, 0.2, 0.82, 0.2, MAT.woodDark, lx, 0.41, lz);
      box(world, 0.28, 0.12, 0.28, MAT.trim, lx, 0.78, lz);
      box(world, 0.26, 0.12, 0.26, MAT.trim, lx, 0.06, lz);
      sph(world, 0.13, MAT.woodDark, lx, 0.34, lz, { sy: 1.2 });
    }
    // runner cloth + gold trim
    box(world, tw - 0.25, 0.025, 0.7, MAT.velvetRed, tx, 0.968, tz, { cast: false });
    box(world, tw - 0.25, 0.03, 0.035, MAT.brassDark, tx, 0.972, tz - 0.33, { cast: false });
    box(world, tw - 0.25, 0.03, 0.035, MAT.brassDark, tx, 0.972, tz + 0.33, { cast: false });
    // hanging ends
    for (const s of [-1, 1]) box(world, 0.025, 0.34, 0.68, MAT.velvetRed, tx + s * (tw / 2 - 0.15), 0.8, tz, { cast: false });

    // place settings
    for (const px of [-12.35, -10.3, -8.25]) {
      for (const side of [-1, 1]) {
        const pz = tz + side * 0.64;
        cyl(world, 0.21, 0.23, 0.028, MAT.ivory, px, 0.985, pz, { seg: 22, cast: false });
        cyl(world, 0.15, 0.16, 0.014, MAT.marbleCream || MAT.stone, px, 1.002, pz, { seg: 20, cast: false });
        // goblet
        const gx = px + 0.3 * (side === 1 ? 1 : -1);
        cyl(world, 0.06, 0.06, 0.018, MAT.brassDark, gx, 0.98, pz + side * 0.03, { seg: 12, cast: false });
        cyl(world, 0.014, 0.018, 0.12, MAT.brassDark, gx, 1.05, pz + side * 0.03, { seg: 8, cast: false });
        cyl(world, 0.07, 0.04, 0.14, MAT.brassDark, gx, 1.17, pz + side * 0.03, { seg: 12, open: true, cast: false });
        // cutlery
        box(world, 0.025, 0.012, 0.3, MAT.silver, px - 0.3, 0.978, pz, { ry: 0.06, cast: false });
        box(world, 0.028, 0.012, 0.3, MAT.silver, px + 0.3, 0.978, pz, { ry: -0.05, cast: false });
      }
    }
    // centrepiece: tarnished cloche & candelabra
    {
      const cx = tx - 0.35, cz = tz;
      cyl(world, 0.48, 0.44, 0.035, MAT.silver, cx, 0.985, cz, { seg: 26 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.34, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.silver);
      dome.position.set(cx, 1.0, cz); dome.scale.y = 0.86; dome.castShadow = true; world.add(dome);
      sph(world, 0.06, MAT.brassDark, cx, 1.31, cz, { ws: 10, hs: 8 });
      torus(world, 0.065, 0.018, MAT.brassDark, cx, 1.35, cz, { rx: Math.PI / 2, rs: 6, ts: 14 });
      // candelabra west of cloche
      const kx = tx - 1.75, kz = tz;
      cyl(world, 0.14, 0.18, 0.05, MAT.brassDark, kx, 0.99, kz, { seg: 14 });
      cyl(world, 0.035, 0.06, 0.52, MAT.brass, kx, 1.26, kz, { seg: 10 });
      for (const o of [-0.42, -0.21, 0, 0.21, 0.42]) {
        const armY = 1.5 - Math.abs(o) * 0.25;
        if (o !== 0) box(world, Math.abs(o), 0.035, 0.035, MAT.brass, kx + o / 2, 1.34, kz, { rz: o > 0 ? 0.36 : -0.36, cast: false });
        propCandle(world, kx + o, armY, kz, o === 0 ? 0.82 : 0.66, { halo: o === 0 });
      }
      // second, unlit candelabra at east
      const k2 = tx + 1.75;
      cyl(world, 0.14, 0.18, 0.05, MAT.brassDark, k2, 0.99, tz, { seg: 14 });
      cyl(world, 0.035, 0.06, 0.5, MAT.brassDark, k2, 1.25, tz, { seg: 10 });
      for (const o of [-0.32, 0, 0.32]) {
        cyl(world, 0.045, 0.06, 0.05, MAT.brassDark, k2 + o, 1.5, tz, { seg: 8, cast: false });
        cyl(world, 0.032, 0.038, 0.25, MAT.wax, k2 + o, 1.65, tz, { seg: 8, cast: false });
        cyl(world, 0.004, 0.004, 0.04, MAT.black, k2 + o, 1.8, tz, { seg: 5, cast: false });
      }
    }
    // chairs
    for (const cx of [-12.25, -10.3, -8.35]) {
      addDiningChair(world, cx, 10.35, Math.PI);
      addDiningChair(world, cx, 7.45, 0);
    }
    addDiningChair(world, -14.05, 8.9, Math.PI / 2, { head: true });
    addDiningChair(world, -6.55, 8.9, -Math.PI / 2, { head: true });
    addColliderBounds(-14.45, -6.2, 7.15, 10.72);

    buildChandelier(tx, 2.95, tz, 0.96, true, 32, 0xffb46c);
    ghostSpawns.push({ id: 'steward', home: new THREE.Vector3(-6.15, 0, 6.75), room: 'dining', speed: 1.48, color: 0x8fc7b3 });
    matchSpawns.push({ id: 'match-dining', room: 'THE DINING ROOM', pos: new THREE.Vector3(-9.25, 0.985, 9.76) });
  })();

  /* ================================================================== *
   *  THE CONSERVATORY  (south-east)
   * ================================================================== */
  function addPlantTree(parent, x, z, scale = 1, seed = 1, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = seed * 0.9; parent.add(g);
    // stone planter
    box(g, 1.0, 0.62, 1.0, MAT.stoneDark, 0, 0.31, 0);
    box(g, 1.1, 0.13, 1.1, MAT.stone, 0, 0.65, 0);
    box(g, 0.84, 0.05, 0.84, new THREE.MeshStandardMaterial({ color: 0x17120e, roughness: 1 }), 0, 0.7, 0, { cast: false });
    // trunk and branches
    const trunkH = 2.2 * scale;
    cyl(g, 0.09 * scale, 0.15 * scale, trunkH, MAT.bark, 0.04, 0.7 + trunkH / 2, 0, { rz: 0.08, seg: 8 });
    const rand = (() => { let s = seed * 9187 + 3; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
    const tops = [];
    const nBranch = opts.dead ? 7 : 6;
    for (let b = 0; b < nBranch; b++) {
      const a = b * 2.4 + rand() * 0.8, tilt = 0.45 + rand() * 0.55;
      const len = (1.1 + rand() * 0.9) * scale;
      const y0 = 0.7 + trunkH * (0.55 + rand() * 0.4);
      const bx = Math.cos(a) * Math.sin(tilt) * len * 0.5, bz = Math.sin(a) * Math.sin(tilt) * len * 0.5, by = y0 + Math.cos(tilt) * len * 0.5;
      const branch = cyl(g, 0.025 * scale, 0.06 * scale, len, MAT.bark, bx, by, bz, { seg: 6, rz: -Math.cos(a) * tilt, rx: Math.sin(a) * tilt });
      tops.push({ x: bx * 2, y: by + Math.cos(tilt) * len * 0.5, z: bz * 2, a });
    }
    // foliage clumps
    if (!opts.dead) {
      const fmat = opts.foliage || MAT.foliage;
      for (const tp of tops) {
        for (let k = 0; k < 3; k++) {
          const r = (0.34 + rand() * 0.26) * scale;
          const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), fmat);
          m.position.set(tp.x + (rand() - 0.5) * 0.5 * scale, tp.y + (rand() - 0.3) * 0.45 * scale, tp.z + (rand() - 0.5) * 0.5 * scale);
          m.scale.set(1.1, 0.74, 1.0); m.rotation.set(rand() * 2, rand() * 2, rand() * 2);
          m.castShadow = true; m.receiveShadow = true; g.add(m);
        }
      }
      // drooping fronds
      for (let f = 0; f < 7; f++) {
        const a = f / 7 * Math.PI * 2 + 0.3;
        const frond = new THREE.Group(); frond.position.set(Math.cos(a) * 0.06, 0.72 + trunkH, Math.sin(a) * 0.06); g.add(frond);
        box(frond, 0.1 * scale, 0.025, 1.35 * scale, fmat, 0, 0, 0.62 * scale, { rx: 0.55 });
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.22 * scale, 1.0 * scale, 5), fmat);
        leaf.position.set(0, 0.42 * scale, 1.28 * scale); leaf.rotation.x = Math.PI / 2 + 0.5; leaf.scale.set(0.5, 1, 1); frond.add(leaf);
        frond.rotation.y = a;
      }
    }
    addRotCollider(x, z, 1.1, 1.1, 0);
    return g;
  }

  function addVine(x, z, len = 2, seed = 1) {
    const g = new THREE.Group(); g.position.set(x, WALL_H - 0.1, z); world.add(g);
    const rand = (() => { let s = seed * 4127 + 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
    let px = 0, pz = 0;
    const segs = Math.round(len / 0.34);
    for (let i = 0; i < segs; i++) {
      const nx = px + (rand() - 0.5) * 0.24, nz = pz + (rand() - 0.5) * 0.24;
      const y = -0.2 - i * 0.34;
      cyl(g, 0.012, 0.014, 0.36, MAT.foliage, (px + nx) / 2, y, (pz + nz) / 2, { rx: (nz - pz) * 0.8, rz: (px - nx) * 0.8, seg: 5, cast: false });
      if (i % 2 === 0) {
        const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1 + rand() * 0.08, 0), MAT.foliage);
        leaf.position.set(nx + (rand() - 0.5) * 0.16, y + 0.1, nz + (rand() - 0.5) * 0.16); leaf.scale.set(1.2, 0.5, 1); leaf.rotation.set(rand(), rand() * 3, rand()); g.add(leaf);
      }
      px = nx; pz = nz;
    }
    return g;
  }

  (function buildConservatory() {
    addRug(world, 6.55, 9.05, 1.8, 4.6, 'runnerGreen', Math.PI / 2, 0.024);

    // iron arches under the glass roof
    const archMat = MAT.iron;
    for (const z of [6.85, 9.85, 12.85]) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(6.0, 0.055, 7, 42, Math.PI), archMat);
      arch.position.set(10, 0.08, z); arch.scale.y = 0.69; arch.castShadow = false; world.add(arch);
      box(world, 12.0, 0.11, 0.11, archMat, 10, 4.06, z, { cast: false });
      for (const x of [6.1, 10, 13.9]) box(world, 0.09, 0.13, 0.5, archMat, x, 4.02, z, { cast: false });
    }
    for (const x of [6.1, 10.0, 13.9]) box(world, 0.1, 0.1, 9.9, archMat, x, 4.11, 9.85, { cast: false });

    // six tall night windows: south wall & east wall
    const southX = [6.4, 10.0, 13.6];
    const southTex = [ART.windows.gothicA, ART.windows.gothicB, ART.windows.gothicC];
    southX.forEach((sx, i) => {
      addWindow(world, southTex[i], sx, 2.66, 13.79, Math.PI, 2.28, 2.96, { tint: i === 1 ? 0x9fb3ff : 0xa6c0ee });
      moonPool(sx, 12.2, 3.6, 2.3, 0, 0x5b8de0, 0.2);
    });
    const eastZ = [5.95, 9.0, 12.05];
    eastZ.forEach((sz, i) => {
      addWindow(world, southTex[(i + 1) % 3], 15.79, 2.66, sz, -Math.PI / 2, 2.16, 2.92, { tint: 0x9eb8ff });
      moonPool(14.3, sz, 2.9, 2.6, 0, 0x5b8de0, 0.18);
    });
    makeLight(0x6b98ea, 26, 10, 2, 10.0, 3.0, 12.0);
    makeLight(0x719fe8, 24, 9, 2, 14.1, 2.9, 8.9);
    makeLight(0x6b98ea, 20, 9, 2, 9.2, 3.0, 5.1);

    // ghostly ground mist
    addMist(world, 7.2, 0.55, 11.7, 3.6, 0.16);
    addMist(world, 12.6, 0.5, 7.4, 3.4, 0.13);
    addMist(world, 10.6, 0.45, 10.6, 4.2, 0.12);
    addMist(world, 6.0, 0.4, 6.1, 2.8, 0.12);

    // ----- The dry fountain -----
    const fx = 10.6, fz = 9.85;
    const stoneA = MAT.stoneDark, stoneB = MAT.stone;
    // basin
    cyl(world, 1.64, 1.72, 0.28, stoneA, fx, 0.14, fz, { seg: 36 });
    cyl(world, 1.62, 1.58, 0.46, stoneB, fx, 0.5, fz, { seg: 36 });
    cyl(world, 1.68, 1.68, 0.14, stoneB, fx, 0.7, fz, { seg: 36 });
    torus(world, 1.62, 0.075, MAT.marble, fx, 0.78, fz, { rx: Math.PI / 2, rs: 8, ts: 40 });
    // inner water
    cyl(world, 1.42, 1.42, 0.04, MAT.water, fx, 0.66, fz, { seg: 36, cast: false });
    // clawed feet (stone lobes around base)
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; sph(world, 0.28, stoneA, fx + Math.cos(a) * 1.52, 0.2, fz + Math.sin(a) * 1.52, { sx: 0.9, sy: 0.7, sz: 0.9 }); }
    // pedestal
    cyl(world, 0.2, 0.34, 0.55, stoneB, fx, 0.92, fz, { seg: 14 });
    cyl(world, 0.42, 0.28, 0.26, stoneB, fx, 1.25, fz, { seg: 18 });
    // large bowl
    cyl(world, 0.92, 0.32, 0.32, stoneB, fx, 1.5, fz, { seg: 28 });
    torus(world, 0.9, 0.07, MAT.marble, fx, 1.67, fz, { rx: Math.PI / 2, rs: 8, ts: 36 });
    cyl(world, 0.82, 0.82, 0.03, MAT.water, fx, 1.645, fz, { seg: 28, cast: false });
    // middle stem & top bowl
    cyl(world, 0.12, 0.2, 0.5, stoneB, fx, 1.93, fz, { seg: 12 });
    cyl(world, 0.46, 0.14, 0.22, stoneB, fx, 2.2, fz, { seg: 24 });
    torus(world, 0.45, 0.055, MAT.marble, fx, 2.31, fz, { rx: Math.PI / 2, rs: 7, ts: 28 });
    cyl(world, 0.4, 0.4, 0.025, MAT.water, fx, 2.295, fz, { seg: 22, cast: false });
    // finial/spout
    cyl(world, 0.1, 0.14, 0.34, stoneB, fx, 2.48, fz, { seg: 10 });
    sph(world, 0.17, MAT.marble, fx, 2.72, fz, { ws: 14, hs: 10 });
    cone(world, 0.1, 0.24, MAT.marble, fx, 2.92, fz, { seg: 10 });
    // faint spectral water glow + falling droplets sprites
    const wg = sphereGlow(fx, 1.38, fz, 0x4fb7c9, 2.2, 0.22);
    wg.material.blending = THREE.AdditiveBlending;
    makeLight(0x3fa6b8, 6.5, 4.8, 2, fx, 1.6, fz);
    const drops = [];
    for (let d = 0; d < 10; d++) {
      const mat = spriteMats.glowBlue.clone(); mat.color.setHex(0x9fe8f0); mat.opacity = 0.35;
      const s = new THREE.Sprite(mat); const a = Math.random() * Math.PI * 2, rr = 0.75 + Math.random() * 0.1;
      s.position.set(fx + Math.cos(a) * rr, 1.65, fz + Math.sin(a) * rr); s.scale.setScalar(0.045); world.add(s);
      drops.push({ s, a, rr, y0: 1.6 + Math.random() * 0.1, t: Math.random() * 1.2, speed: 1.0 + Math.random() * 0.8 });
    }
    extras.drops = drops;
    addColliderBounds(fx - 1.72, fx + 1.72, fz - 1.72, fz + 1.72);

    // plants & vines
    addPlantTree(world, 14.05, 5.35, 1.08, 3, {});
    addPlantTree(world, 5.42, 12.92, 1.0, 7, { dead: true });
    addPlantTree(world, 14.55, 12.85, 0.96, 5, {});
    addPlantTree(world, 5.4, 5.25, 0.9, 9, {});
    addPlantTree(world, 8.35, 4.95, 0.86, 11, { dead: true });
    addPlantTree(world, 15.12, 7.46, 0.78, 13, { dead: true });
    addVine(6.3, 7.0, 2.1, 1); addVine(14.4, 6.9, 2.6, 2); addVine(6.7, 12.3, 1.8, 3);
    addVine(13.2, 12.4, 2.2, 4); addVine(11.7, 5.0, 1.7, 5); addVine(5.0, 10.5, 1.5, 6); addVine(15.0, 11.3, 2.0, 7);
    // fern-like undergrowth around the fountain
    for (const [px, pz, sc] of [[8.9, 11.9, 0.8], [12.2, 6.4, 0.7], [12.6, 12.45, 0.85], [6.1, 7.7, 0.65]]) {
      for (let f = 0; f < 8; f++) {
        const a = f / 8 * Math.PI * 2;
        const m = new THREE.Mesh(new THREE.ConeGeometry(0.12 * sc, 0.95 * sc, 4), MAT.foliage);
        m.position.set(px + Math.cos(a) * 0.28 * sc, 0.3 * sc, pz + Math.sin(a) * 0.28 * sc);
        m.rotation.z = Math.cos(a) * 0.9; m.rotation.x = -Math.sin(a) * 0.9; m.castShadow = true; world.add(m);
      }
    }
    // stone bench against the north wall
    {
      const bx = 10.25, bz = 4.74;
      for (const s of [-0.8, 0.8]) { box(world, 0.22, 0.48, 0.5, MAT.stoneDark, bx + s, 0.24, bz); sph(world, 0.14, MAT.stoneDark, bx + s, 0.52, bz, { sx: 1.2, sy: 0.5, sz: 1.5 }); }
      box(world, 2.05, 0.14, 0.58, MAT.stone, bx, 0.57, bz);
      box(world, 1.9, 0.09, 0.46, MAT.velvetGreen, bx, 0.66, bz + 0.01, { cast: false });
      box(world, 2.1, 0.72, 0.12, MAT.stoneDark, bx, 0.94, bz - 0.26, { rx: -0.1 });
      box(world, 1.84, 0.5, 0.08, MAT.velvetGreen, bx, 0.98, bz - 0.19, { rx: -0.1, cast: false });
      addColliderBounds(bx - 1.1, bx + 1.1, bz - 0.38, bz + 0.34);
    }

    ghostSpawns.push({ id: 'gardener', home: new THREE.Vector3(7.0, 0, 11.55), room: 'conservatory', speed: 1.5, color: 0x78cabb });
    matchSpawns.push({ id: 'match-conservatory', room: 'THE CONSERVATORY', pos: new THREE.Vector3(9.02, 0.81, 9.55) });
  })();

  /* ================================================================== *
   *  AMBIENT DUST & UPDATE LOOP
   * ================================================================== */
  {
    const N = 560;
    const pos = new Float32Array(N * 3);
    let s = 424242;
    const rand = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < N; i++) {
      pos[i * 3] = -15.4 + rand() * 30.8;
      pos[i * 3 + 1] = 0.35 + rand() * 3.7;
      pos[i * 3 + 2] = -13.4 + rand() * 27.0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dm = new THREE.PointsMaterial({ size: 0.05, map: FX.glow, color: 0xffd7ae, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false, fog: true });
    const dust = new THREE.Points(geo, dm);
    dust.frustumCulled = false;
    world.add(dust);
    extras.dust = dust;
  }

  const flick = (t, phase) => 0.86 + 0.085 * Math.sin(t * 11.3 + phase) + 0.055 * Math.sin(t * 17.7 + phase * 2.3) + 0.035 * Math.sin(t * 29.1 + phase * 0.7);

  function update(dt, t) {
    // candle flames, fire embers and hearth lights
    for (const f of flames) {
      const s = f.sprite;
      if (!s.visible) continue;
      if (f.ember) {
        const cyc = ((t * f.speed * 0.42 + f.phase) % 1);
        s.position.y = f.by + cyc * 1.45;
        s.position.x = f.bx + Math.sin(t * 2.2 + f.phase * 3.1) * 0.14 * cyc;
        s.material.opacity = 0.85 * (1 - cyc) * (0.65 + 0.35 * Math.sin(t * 9 + f.phase));
        s.scale.setScalar(0.06 + 0.09 * (1 - cyc * 0.5));
      } else {
        const n = flick(t, f.phase);
        s.scale.set(0.2 * f.scale * (1 + 0.1 * Math.sin(t * 8.6 + f.phase * 2)), 0.36 * f.scale * (0.88 + 0.18 * n), 1);
        s.position.x = f.bx + Math.sin(t * 8.1 + f.phase) * 0.011 * f.scale;
        s.position.y = f.by + Math.sin(t * 12.4 + f.phase) * 0.012 * f.scale;
        if (f.light) f.light.intensity = f.base * n;
      }
    }
    for (const f of fireplaces) {
      const n = flick(t, f.g.position.x * 0.37 + f.g.position.z * 0.21);
      if (f.light) f.light.intensity = (f.base || 22) * (0.82 + 0.26 * n);
      f.glowMat.opacity = (f.glowMat.userData.base ??= f.glowMat.opacity) * (0.72 + 0.4 * n);
    }
    for (const c of extras.chandeliers) {
      const n = flick(t, c.phase);
      if (c.light) c.light.intensity = c.baseI * (0.9 + 0.14 * n);
      if (c.halo) { c.halo.material.opacity = 0.17 + 0.05 * n; c.halo.scale.setScalar(2.4 + 0.2 * n); }
      if (c.sway) c.g.rotation.z = Math.sin(t * 0.35 + c.phase) * 0.01;
    }
    if (extras.foyerLight) extras.foyerLight.intensity = 20 * (0.86 + 0.16 * flick(t, 4.2));
    if (extras.stainedLight) extras.stainedLight.intensity = 26 * (0.86 + 0.14 * Math.sin(t * 1.1) + 0.05 * Math.sin(t * 2.7));
    if (extras.pendulum) extras.pendulum.rotation.z = Math.sin(t * 2.3) * 0.13;
    for (const c of extras.curtains) c.drape.rotation.x = c.base + Math.sin(t * 0.7 + c.phase) * 0.004;
    if (extras.dust) {
      extras.dust.rotation.y = Math.sin(t * 0.07) * 0.04;
      extras.dust.position.y = Math.sin(t * 0.23) * 0.05;
    }
    for (const m of mistSprites) {
      m.s.position.x = m.bx + Math.sin(t * 0.16 + m.phase) * m.amp;
      m.s.position.z = m.bz + Math.cos(t * 0.13 + m.phase * 1.7) * m.amp * 0.6;
      m.s.material.opacity = m.baseOpacity * (0.72 + 0.28 * Math.sin(t * 0.45 + m.phase));
    }
    if (extras.drops) {
      for (const d of extras.drops) {
        d.t += dt * d.speed;
        const cyc = (d.t % 1.35) / 1.35;
        d.s.position.set(10.6 + Math.cos(d.a) * d.rr, d.y0 - cyc * 1.0, 9.85 + Math.sin(d.a) * d.rr);
        d.s.material.opacity = 0.42 * (1 - cyc * 0.75) * (0.6 + 0.4 * Math.sin(d.t * 9));
      }
    }
    // front door animation
    if (doors.targetOpen > doors.open) {
      doors.open = Math.min(1, doors.open + dt * 0.52);
      const e = doors.open < 0.5 ? 2 * doors.open * doors.open : 1 - Math.pow(-2 * doors.open + 2, 2) / 2;
      doors.left.rotation.y = e * 1.66;
      doors.right.rotation.y = -e * 1.66;
      doors.dawnLight.intensity = e * 15;
      doors.mist.material.opacity = 0.14 + e * 0.2;
      if (doors.open > 0.12 && !doors.removed) {
        const idx = colliders.indexOf(doors.frontCollider);
        if (idx >= 0) colliders.splice(idx, 1);
        doors.removed = true;
      }
    }
    doors.crest.rotation.z = t * 0.22;
    return doors.open;
  }

  return {
    world, colliders, MAT, S, ART, FX, spriteMats, doors, flames, fireplaces, mistSprites, extras,
    matchSpawns, ghostSpawns, rooms: ROOMS, roomAt, update,
    tileMat, cloned, std, mesh, box, cyl, sph, torus, cone, plane,
    addColliderBounds, addColliderCenter, addFlameSprite, makeLight, propCandle, addPainting, addWindow, moonPool, addMist, addRug, addFloorCeil, rugMats,
  };
}
