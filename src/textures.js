import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 *  EMBERWOOD — procedural texture atelier
 *  Every surface in the manor is painted at runtime on 2D canvases.
 * ------------------------------------------------------------------ */

export function rng(seed = 1) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function canvasTexture(w, h, draw, { repeat = true, clamp = false } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (clamp) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; }
  else if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}

function grain(ctx, w, h, rand, count = 1800, alpha = 0.05) {
  for (let i = 0; i < count; i++) {
    const v = rand() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${alpha * rand()})`;
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2);
  }
}

function mottle(ctx, w, h, rand, rgb, count = 36, maxR = 110, alpha = 0.07) {
  for (let i = 0; i < count; i++) {
    const x = rand() * w, y = rand() * h, r = 16 + rand() * maxR;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${alpha})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

/* ----------------------------- wallpapers ----------------------------- */

function damaskMotif(ctx, accent, scale, alpha = 0.4) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.fillStyle = accent;
  ctx.strokeStyle = accent;
  ctx.globalAlpha = alpha;
  // ogee crown
  ctx.beginPath();
  ctx.moveTo(0, -58);
  ctx.bezierCurveTo(26, -38, 40, -16, 0, 10);
  ctx.bezierCurveTo(-40, -16, -26, -38, 0, -58);
  ctx.fill();
  // lower leaf
  ctx.beginPath();
  ctx.moveTo(0, 58);
  ctx.bezierCurveTo(22, 40, 34, 20, 0, 4);
  ctx.bezierCurveTo(-34, 20, -22, 40, 0, 58);
  ctx.fill();
  // side leaves
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(s * 31, -2, 13, 27, s * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 16, 27, 8, 15, s * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
  // central lozenge
  ctx.globalAlpha = alpha * 0.9;
  ctx.beginPath();
  ctx.moveTo(0, -17); ctx.lineTo(12, 0); ctx.lineTo(0, 17); ctx.lineTo(-12, 0); ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(0, -9); ctx.lineTo(6, 0); ctx.lineTo(0, 9); ctx.lineTo(-6, 0); ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function wallpaperTexture({ base = '#2b2027', base2 = '#1a1318', accent = '#a2804c', pattern = 'damask', seed = 1 }) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, base); g.addColorStop(0.55, base); g.addColorStop(1, base2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // subtle vertical silk stripes
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = x % 64 === 0 ? 'rgba(255,235,200,0.035)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(x, 0, 16, h);
      ctx.fillStyle = 'rgba(0,0,0,0.10)';
      ctx.fillRect(x, 0, 1.5, h);
    }
    if (pattern === 'damask') {
      for (let row = -1; row < 5; row++) {
        for (let col = -1; col < 5; col++) {
          const cx = col * 128 + (row % 2 ? 64 : 0) + 32;
          const cy = row * 128 + 64;
          // half-drop rows need wrapped copies to tile cleanly
          for (const dx of [-512, 0, 512]) {
            ctx.save(); ctx.translate(cx + dx, cy);
            damaskMotif(ctx, accent, 1.0, 0.4);
            ctx.restore();
          }
        }
      }
      // thin gold pin lines
      ctx.strokeStyle = accent; ctx.globalAlpha = 0.22; ctx.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      ctx.globalAlpha = 1;
    } else if (pattern === 'stripe') {
      for (let x = 0; x <= w; x += 128) {
        ctx.fillStyle = accent; ctx.globalAlpha = 0.3;
        ctx.fillRect(x + 24, 0, 10, h);
        ctx.fillRect(x + 94, 0, 10, h);
        ctx.globalAlpha = 0.6;
        ctx.beginPath(); ctx.moveTo(x + 64, 20); ctx.lineTo(x + 84, 52); ctx.lineTo(x + 64, 84); ctx.lineTo(x + 44, 52); ctx.closePath(); ctx.fill();
        ctx.fillStyle = base; ctx.beginPath(); ctx.moveTo(x + 64, 38); ctx.lineTo(x + 73, 52); ctx.lineTo(x + 64, 66); ctx.lineTo(x + 55, 52); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      }
    } else if (pattern === 'botanical') {
      ctx.strokeStyle = accent; ctx.fillStyle = accent;
      for (let col = 0; col < 4; col++) {
        const x = col * 128 + 64;
        ctx.globalAlpha = 0.28; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.bezierCurveTo(x - 36, 120, x + 42, 230, x, 360); ctx.bezierCurveTo(x - 30, 440, x + 18, 490, x, 512); ctx.stroke();
        for (let k = 0; k < 6; k++) {
          const y = 60 + k * 74 + (col % 2) * 22;
          for (const s of [-1, 1]) {
            ctx.save(); ctx.translate(x + s * 14, y); ctx.rotate(s * 0.85 + (rand() - 0.5) * 0.3);
            ctx.beginPath(); ctx.ellipse(0, 0, 12, 31, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        }
        ctx.globalAlpha = 1;
      }
    }
    mottle(ctx, w, h, rand, '0,0,0', 26, 120, 0.16);
    mottle(ctx, w, h, rand, '255,205,150', 10, 90, 0.035);
    grain(ctx, w, h, rand, 1400, 0.045);
    // damp stains near the bottom edge
    const dg = ctx.createLinearGradient(0, h * 0.72, 0, h);
    dg.addColorStop(0, 'rgba(0,0,0,0)'); dg.addColorStop(1, 'rgba(6,4,3,0.35)');
    ctx.fillStyle = dg; ctx.fillRect(0, h * 0.72, w, h * 0.28);
  });
}

/* ----------------------------- floors ----------------------------- */

function woodPlanksTexture({ seed = 3, light = [92, 58, 35], dark = [38, 23, 14], rows = 8 } = {}) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    const rowH = h / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      // break each row into 2-3 planks with staggered joints
      const joints = [0, 150 + rand() * 140, 340 + rand() * 120, w];
      for (let j = 0; j < 3; j++) {
        const x0 = joints[j], x1 = joints[j + 1];
        const t = 0.25 + rand() * 0.6;
        const c = light.map((v, i) => Math.round(v * (1 - t * 0.45) + dark[i] * t * 0.45 + (rand() - 0.5) * 14));
        ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.fillRect(x0, y, x1 - x0, rowH);
        // grain
        ctx.strokeStyle = 'rgba(20,10,5,0.22)';
        for (let g = 0; g < 10; g++) {
          const gy = y + 5 + rand() * (rowH - 10);
          ctx.lineWidth = 0.6 + rand() * 1.4;
          ctx.beginPath();
          ctx.moveTo(x0 + 2, gy);
          ctx.bezierCurveTo((x0 + x1) / 2 - 20, gy + (rand() - 0.5) * 9, (x0 + x1) / 2 + 20, gy + (rand() - 0.5) * 9, x1 - 2, gy + (rand() - 0.5) * 4);
          ctx.stroke();
        }
        // soft highlight along top edge
        ctx.fillStyle = 'rgba(255,205,150,0.05)'; ctx.fillRect(x0, y + 1, x1 - x0, 2);
        // joint
        ctx.fillStyle = 'rgba(8,4,2,0.6)'; ctx.fillRect(x0, y, 2.5, rowH);
      }
      // row seam
      ctx.fillStyle = 'rgba(7,4,2,0.72)'; ctx.fillRect(0, y, w, 3);
      ctx.fillStyle = 'rgba(255,210,160,0.045)'; ctx.fillRect(0, y + 3, w, 1.5);
    }
    // scuffs and worn patches
    mottle(ctx, w, h, rand, '0,0,0', 18, 100, 0.15);
    mottle(ctx, w, h, rand, '220,170,110', 8, 80, 0.05);
    grain(ctx, w, h, rand, 2200, 0.05);
  });
}

function marbleCheckerTexture({ seed = 8, light = '#b9b2a2', dark = '#15171b', n = 2 } = {}) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    const s = w / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = i * s, y = j * s, isDark = (i + j) % 2 === 0;
        ctx.fillStyle = isDark ? dark : light;
        ctx.fillRect(x, y, s, s);
        // veining
        for (let v = 0; v < 7; v++) {
          ctx.strokeStyle = isDark ? `rgba(160,165,175,${0.06 + rand() * 0.09})` : `rgba(55,50,45,${0.08 + rand() * 0.12})`;
          ctx.lineWidth = 0.7 + rand() * 2.2;
          ctx.beginPath();
          let vx = x + rand() * s, vy = y + rand() * s;
          ctx.moveTo(vx, vy);
          for (let k = 0; k < 4; k++) {
            vx += (rand() - 0.35) * s * 0.34; vy += (rand() - 0.35) * s * 0.34;
            ctx.lineTo(Math.min(x + s, Math.max(x, vx)), Math.min(y + s, Math.max(y, vy)));
          }
          ctx.stroke();
        }
        // worn polish sheen
        const g = ctx.createLinearGradient(x, y, x + s, y + s);
        g.addColorStop(0, 'rgba(255,255,255,0.07)'); g.addColorStop(0.4, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.14)');
        ctx.fillStyle = g; ctx.fillRect(x, y, s, s);
        // grout
        ctx.strokeStyle = 'rgba(5,5,6,0.8)'; ctx.lineWidth = 4; ctx.strokeRect(x + 1, y + 1, s - 2, s - 2);
        ctx.strokeStyle = 'rgba(255,240,210,0.06)'; ctx.lineWidth = 1; ctx.strokeRect(x + 5, y + 5, s - 10, s - 10);
      }
    }
    mottle(ctx, w, h, rand, '0,0,0', 14, 90, 0.18);
    grain(ctx, w, h, rand, 1600, 0.04);
  });
}

function encausticTileTexture({ seed = 12 } = {}) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    const s = w / 2;
    const teal = '#1c3a36', cream = '#b5a98d', gold = '#8c7040', dark = '#0c1717';
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x = i * s, y = j * s;
      ctx.fillStyle = teal; ctx.fillRect(x, y, s, s);
      // border
      ctx.strokeStyle = cream; ctx.lineWidth = 10; ctx.strokeRect(x + 16, y + 16, s - 32, s - 32);
      ctx.strokeStyle = gold; ctx.lineWidth = 3; ctx.strokeRect(x + 30, y + 30, s - 60, s - 60);
      // corner diamonds
      ctx.fillStyle = cream;
      for (const [dx, dy] of [[36, 36], [s - 36, 36], [36, s - 36], [s - 36, s - 36]]) {
        ctx.save(); ctx.translate(x + dx, y + dy); ctx.rotate(Math.PI / 4); ctx.fillRect(-9, -9, 18, 18); ctx.restore();
      }
      // quatrefoil
      ctx.save(); ctx.translate(x + s / 2, y + s / 2);
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(0, 0, 76, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cream; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 72, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = cream;
      for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -36, 20, 32, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // grout
      ctx.strokeStyle = 'rgba(5,8,8,0.85)'; ctx.lineWidth = 5; ctx.strokeRect(x + 1, y + 1, s - 2, s - 2);
    }
    mottle(ctx, w, h, rand, '0,0,0', 16, 80, 0.22);
    mottle(ctx, w, h, rand, '120,160,120', 10, 70, 0.05);
    grain(ctx, w, h, rand, 2000, 0.05);
  });
}

function genericWoodTexture({ seed = 5, base = [74, 46, 28], streak = [30, 17, 10] } = {}) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rand = rng(seed);
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, `rgb(${base[0]},${base[1]},${base[2]})`);
    g.addColorStop(1, `rgb(${base[0] * 0.82},${base[1] * 0.82},${base[2] * 0.82})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = rand() * w;
      ctx.strokeStyle = `rgba(${streak[0]},${streak[1]},${streak[2]},${0.1 + rand() * 0.28})`;
      ctx.lineWidth = 0.6 + rand() * 2.4;
      ctx.beginPath(); ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + (rand() - 0.5) * 22, h * 0.35, x + (rand() - 0.5) * 22, h * 0.7, x + (rand() - 0.5) * 10, h);
      ctx.stroke();
    }
    // knot
    for (let k = 0; k < 2; k++) {
      const kx = 40 + rand() * (w - 80), ky = 40 + rand() * (h - 80);
      for (let r = 3; r < 14; r += 3) { ctx.strokeStyle = 'rgba(18,9,5,0.3)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(kx, ky, r * 0.6, r, 0, 0, Math.PI * 2); ctx.stroke(); }
    }
    grain(ctx, w, h, rand, 500, 0.04);
  });
}

function ceilingPlasterTexture({ seed = 4 } = {}) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.fillStyle = '#1b1513'; ctx.fillRect(0, 0, w, h);
    mottle(ctx, w, h, rand, '80,60,45', 18, 70, 0.12);
    mottle(ctx, w, h, rand, '0,0,0', 18, 80, 0.25);
    grain(ctx, w, h, rand, 1500, 0.06);
    // faint plaster cracks
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      let x = rand() * w, y = rand() * h; ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) { x += (rand() - 0.5) * 50; y += (rand() - 0.5) * 50; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  });
}

function brickTexture({ seed = 6, base = [78, 40, 30], mortar = [26, 21, 18] } = {}) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.fillStyle = `rgb(${mortar[0]},${mortar[1]},${mortar[2]})`; ctx.fillRect(0, 0, w, h);
    const rows = 10, cols = 5, bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * bw / 2;
      for (let c = -1; c < cols + 1; c++) {
        const x = c * bw + off + 3, y = r * bh + 3;
        const t = 0.72 + rand() * 0.4;
        ctx.fillStyle = `rgb(${Math.round(base[0] * t)},${Math.round(base[1] * t)},${Math.round(base[2] * t)})`;
        ctx.fillRect(x, y, bw - 6, bh - 6);
        ctx.fillStyle = 'rgba(255,190,140,0.07)'; ctx.fillRect(x, y, bw - 6, 2);
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(x, y + bh - 8, bw - 6, 2);
      }
    }
    mottle(ctx, w, h, rand, '0,0,0', 28, 80, 0.25);
    mottle(ctx, w, h, rand, '225,150,90', 8, 60, 0.06);
    grain(ctx, w, h, rand, 2500, 0.06);
  });
}

export function buildSurfaceTextures() {
  return {
    wallpapers: {
      hall: wallpaperTexture({ base: '#2d2433', base2: '#15121c', accent: '#b18b54', pattern: 'damask', seed: 11 }),
      library: wallpaperTexture({ base: '#24352c', base2: '#101c16', accent: '#b09358', pattern: 'damask', seed: 12 }),
      gallery: wallpaperTexture({ base: '#40222a', base2: '#201015', accent: '#c09a5a', pattern: 'damask', seed: 13 }),
      music: wallpaperTexture({ base: '#452b36', base2: '#22141b', accent: '#b8966d', pattern: 'stripe', seed: 14 }),
      study: wallpaperTexture({ base: '#22343f', base2: '#111c24', accent: '#b29862', pattern: 'stripe', seed: 15 }),
      dining: wallpaperTexture({ base: '#461d22', base2: '#220d10', accent: '#c39b5c', pattern: 'damask', seed: 16 }),
      conservatory: wallpaperTexture({ base: '#29382b', base2: '#132016', accent: '#8c9d76', pattern: 'botanical', seed: 17 }),
    },
    woodFloorDark: woodPlanksTexture({ seed: 21, light: [74, 45, 27], dark: [28, 17, 10] }),
    woodFloorWarm: woodPlanksTexture({ seed: 22, light: [100, 62, 36], dark: [39, 23, 13] }),
    woodFloorRed: woodPlanksTexture({ seed: 23, light: [86, 42, 28], dark: [34, 15, 10] }),
    woodFloorGreen: woodPlanksTexture({ seed: 24, light: [72, 52, 34], dark: [27, 19, 12] }),
    marbleCheck: marbleCheckerTexture({ seed: 31, light: '#b9b0a0', dark: '#14161b', n: 2 }),
    marbleDark: marbleCheckerTexture({ seed: 32, light: '#4a403a', dark: '#141317', n: 2 }),
    marbleCream: marbleCheckerTexture({ seed: 33, light: '#b9ac96', dark: '#2d2b30', n: 1 }),
    tiles: encausticTileTexture({ seed: 35 }),
    wood: genericWoodTexture({ seed: 41, base: [78, 48, 28], streak: [28, 15, 8] }),
    woodRed: genericWoodTexture({ seed: 42, base: [64, 26, 22], streak: [22, 8, 7] }),
    woodDark: genericWoodTexture({ seed: 43, base: [42, 27, 19], streak: [12, 8, 6] }),
    woodPale: genericWoodTexture({ seed: 44, base: [118, 88, 58], streak: [50, 32, 18] }),
    plaster: ceilingPlasterTexture({ seed: 51 }),
    brick: brickTexture({ seed: 61 }),
    brickSoot: brickTexture({ seed: 62, base: [52, 30, 25], mortar: [17, 14, 13] }),
  };
}

/* ----------------------------- rugs ----------------------------- */

function cornerFlourish(ctx, x, y, sx, sy, color, alpha = 0.85, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sx * s, sy * s); ctx.globalAlpha = alpha;
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(20, 86); ctx.bezierCurveTo(24, 42, 44, 24, 92, 20); ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(34, 86); ctx.bezierCurveTo(38, 52, 52, 38, 88, 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(62, 62); ctx.bezierCurveTo(74, 48, 90, 50, 98, 66); ctx.bezierCurveTo(84, 78, 68, 76, 62, 62); ctx.fill();
  ctx.beginPath(); ctx.moveTo(52, 52); ctx.bezierCurveTo(46, 36, 58, 24, 72, 30); ctx.bezierCurveTo(68, 44, 60, 52, 52, 52); ctx.fill();
  ctx.beginPath(); ctx.arc(42, 42, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function ornateRugTexture({ seed = 71, field = '#521a1d', border = '#1b1216', accent = '#c5a05c', second = '#2b5452', w = 512, h = 384 } = {}) {
  return canvasTexture(w, h, (ctx) => {
    const rand = rng(seed);
    ctx.fillStyle = border; ctx.fillRect(0, 0, w, h);
    // border bands
    const bw = w * 0.085;
    ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.7; ctx.lineWidth = 2.5; ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.globalAlpha = 1;
    // border rosettes
    for (let x = 54; x < w - 40; x += 46) {
      for (const y of [30, h - 30]) {
        ctx.fillStyle = accent; ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x + 9, y); ctx.lineTo(x, y + 8); ctx.lineTo(x - 9, y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = second; ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    for (let y = 64; y < h - 40; y += 46) {
      for (const x of [30, w - 30]) {
        ctx.fillStyle = accent; ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 8); ctx.lineTo(x - 8, y); ctx.closePath(); ctx.fill();
      }
    }
    // inner field
    ctx.fillStyle = field; ctx.fillRect(bw, bw, w - bw * 2, h - bw * 2);
    // weave
    ctx.globalAlpha = 0.06; ctx.strokeStyle = '#000'; ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 4) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    ctx.globalAlpha = 1;
    // inner guard border
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.65; ctx.lineWidth = 4; ctx.strokeRect(bw + 12, bw + 12, w - bw * 2 - 24, h - bw * 2 - 24);
    ctx.globalAlpha = 0.35; ctx.lineWidth = 1.5; ctx.strokeRect(bw + 20, bw + 20, w - bw * 2 - 40, h - bw * 2 - 40);
    ctx.globalAlpha = 1;
    // corner flourishes
    cornerFlourish(ctx, bw + 22, bw + 20, 1, 1, accent, 0.85, w / 512);
    cornerFlourish(ctx, w - bw - 22, bw + 20, -1, 1, accent, 0.85, w / 512);
    cornerFlourish(ctx, bw + 22, h - bw - 20, 1, -1, accent, 0.85, w / 512);
    cornerFlourish(ctx, w - bw - 22, h - bw - 20, -1, -1, accent, 0.85, w / 512);
    // central medallion
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.27;
    ctx.save(); ctx.translate(cx, cy);
    // lobed outline
    ctx.fillStyle = second; ctx.strokeStyle = accent; ctx.lineWidth = Math.max(4, w * 0.009);
    ctx.beginPath();
    for (let k = 0; k <= 64; k++) {
      const a = k / 64 * Math.PI * 2;
      const r = R * (1 + 0.13 * Math.cos(a * 8));
      const px = Math.cos(a) * r * 1.32, py = Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = accent; ctx.strokeStyle = border; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let k = 0; k <= 32; k++) {
      const a = k / 32 * Math.PI * 2, r = R * 0.68 * (k % 2 ? 0.72 : 1.06);
      const px = Math.cos(a) * r * 1.28, py = Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = field; ctx.beginPath(); ctx.ellipse(0, 0, R * 0.52, R * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = accent; ctx.lineWidth = 2.5; ctx.stroke();
    // central flame / flower
    ctx.fillStyle = accent;
    for (let k = 0; k < 8; k++) {
      ctx.save(); ctx.rotate(k * Math.PI / 4);
      ctx.beginPath(); ctx.ellipse(0, -R * 0.24, R * 0.07, R * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = second; ctx.beginPath(); ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(0, 0, R * 0.06, 0, Math.PI * 2); ctx.fill();
    // hanging pendants
    for (const sx of [-1, 1]) {
      ctx.fillStyle = accent; ctx.globalAlpha = 0.65;
      ctx.beginPath(); ctx.ellipse(sx * R * 1.95, 0, R * 0.42, R * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    // field sprinkles: small stylised flowers
    for (let i = 0; i < 30; i++) {
      const x = bw + 42 + rand() * (w - bw * 2 - 84), y = bw + 42 + rand() * (h - bw * 2 - 84);
      if (Math.abs(x - cx) < R * 1.5 && Math.abs(y - cy) < R * 1.05) continue;
      ctx.fillStyle = accent; ctx.globalAlpha = 0.38 + rand() * 0.25;
      ctx.beginPath(); ctx.arc(x, y, 2 + rand() * 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.3;
      for (let k = 0; k < 4; k++) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(k * Math.PI / 2 + 0.6);
        ctx.beginPath(); ctx.ellipse(0, -9, 2.5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    mottle(ctx, w, h, rand, '0,0,0', 20, 90, 0.25);
    grain(ctx, w, h, rand, 2600, 0.07);
  }, { clamp: true });
}

export function runnerTexture({ seed = 75, field = '#57171b', accent = '#cda55e', second = '#1c3d3f' } = {}) {
  const w = 256, h = 1024;
  return canvasTexture(w, h, (ctx) => {
    const rand = rng(seed);
    ctx.fillStyle = '#180f12'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accent; ctx.lineWidth = 5; ctx.strokeRect(8, 0, w - 16, h);
    ctx.globalAlpha = 0.6; ctx.lineWidth = 2; ctx.strokeRect(17, 0, w - 34, h); ctx.globalAlpha = 1;
    ctx.fillStyle = field; ctx.fillRect(27, 0, w - 54, h);
    // side borders square motifs
    for (let y = 12; y < h; y += 32) {
      for (const x of [10, w - 10]) {
        ctx.fillStyle = accent; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x + 5, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 5, y); ctx.closePath(); ctx.fill();
      }
      for (const x of [22, w - 22]) {
        ctx.fillStyle = accent; ctx.globalAlpha = 0.7; ctx.fillRect(x - 2, y, 4, 14); ctx.globalAlpha = 1;
      }
    }
    // repeating medallions
    for (let cy = 96; cy < h; cy += 208) {
      ctx.save(); ctx.translate(w / 2, cy);
      // outer lozenge
      ctx.fillStyle = second; ctx.strokeStyle = accent; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -84); ctx.lineTo(72, 0); ctx.lineTo(0, 84); ctx.lineTo(-72, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(56, 0); ctx.lineTo(0, 66); ctx.lineTo(-56, 0); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
      // inner flame motif
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(0, -50); ctx.bezierCurveTo(30, -18, 34, 12, 0, 42); ctx.bezierCurveTo(-34, 12, -30, -18, 0, -50); ctx.fill();
      ctx.fillStyle = field;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(14, -6, 15, 12, 0, 26); ctx.bezierCurveTo(-15, 12, -14, -6, 0, -24); ctx.fill();
      ctx.fillStyle = accent;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(s * 46, 0, 11, 24, s * 0.5, 0, Math.PI * 2); ctx.fill();
      }
      // little diamonds between
      for (const s of [-1, 1]) {
        ctx.fillStyle = accent; ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.moveTo(0, s * 104 - 12); ctx.lineTo(10, s * 104); ctx.lineTo(0, s * 104 + 12); ctx.lineTo(-10, s * 104); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      // side vines
      ctx.strokeStyle = accent; ctx.globalAlpha = 0.55; ctx.lineWidth = 2.5;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(w / 2 + s * 80, cy - 86);
        ctx.bezierCurveTo(w / 2 + s * 68, cy - 30, w / 2 + s * 94, cy + 30, w / 2 + s * 80, cy + 84); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    mottle(ctx, w, h, rand, '0,0,0', 20, 80, 0.25);
    grain(ctx, w, h, rand, 2400, 0.06);
  }, { clamp: true });
}

/* ----------------------------- books ----------------------------- */

export function bookRowTexture({ seed = 81, palette = ['#5b1d20', '#1e3a34', '#24334f', '#6a4a24', '#3b2440', '#7a6038', '#31231b'], gilded = '#c9a456' } = {}) {
  return canvasTexture(512, 128, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.fillStyle = '#090605'; ctx.fillRect(0, 0, w, h);
    let x = 2;
    while (x < w - 8) {
      const bw = 10 + rand() * 22;
      const bh = 82 + rand() * 42;
      const lean = rand() < 0.09 ? (rand() - 0.5) * 0.24 : 0;
      const col = palette[Math.floor(rand() * palette.length)];
      ctx.save(); ctx.translate(x + bw / 2, h - 2); ctx.rotate(lean);
      // spine base
      ctx.fillStyle = col; ctx.fillRect(-bw / 2, -bh, bw, bh);
      const shade = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0);
      shade.addColorStop(0, 'rgba(0,0,0,0.42)'); shade.addColorStop(0.3, 'rgba(255,230,190,0.12)'); shade.addColorStop(0.65, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(0,0,0,0.5)');
      ctx.fillStyle = shade; ctx.fillRect(-bw / 2, -bh, bw, bh);
      // raised bands and gilt
      ctx.fillStyle = gilded; ctx.globalAlpha = 0.55 + rand() * 0.35;
      const bands = 2 + Math.floor(rand() * 3);
      for (let b = 0; b < bands; b++) {
        const by = -bh + 12 + b * ((bh - 26) / Math.max(1, bands - 1));
        ctx.fillRect(-bw / 2 + 2, by, bw - 4, 2 + rand() * 1.6);
      }
      if (rand() < 0.65) { ctx.fillRect(-bw * 0.22, -bh + 22, bw * 0.44, 2); ctx.fillRect(-bw * 0.16, -bh + 27, bw * 0.32, 1.5); }
      if (rand() < 0.45) { ctx.beginPath(); ctx.arc(0, -bh * 0.46, Math.min(4, bw * 0.2), 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
      // top page block hint
      if (rand() < 0.25) { ctx.fillStyle = 'rgba(205,188,148,0.5)'; ctx.fillRect(-bw / 2 + 1, -bh, bw - 2, 3); }
      ctx.restore();
      x += bw + (rand() < 0.12 ? 6 + rand() * 10 : 1);
    }
    // shelf shadow top
    const g = ctx.createLinearGradient(0, 0, 0, 26); g.addColorStop(0, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, 26);
    grain(ctx, w, h, rand, 800, 0.06);
  });
}

/* ----------------------------- paintings ----------------------------- */

function paintCracks(ctx, w, h, rand, count = 8) {
  ctx.strokeStyle = 'rgba(15,10,8,0.35)'; ctx.lineWidth = 1;
  for (let i = 0; i < count; i++) {
    let x = rand() * w, y = rand() * h; ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rand() - 0.5) * 60; y += (rand() - 0.5) * 70; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  const v = ctx.createRadialGradient(w / 2, h * 0.46, h * 0.18, w / 2, h / 2, h * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(0.72, 'rgba(0,0,0,0.18)'); v.addColorStop(1, 'rgba(0,0,0,0.68)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
}

export function portraitPainting({ seed = 91, bg = ['#20323d', '#0b1218'], coat = '#1a1216', coatTrim = '#7d5c2f', hair = '#2a1c17', skin = '#cdb59f', collar = '#bfb6a2' } = {}) {
  return canvasTexture(512, 640, (ctx, w, h) => {
    const rand = rng(seed);
    const bgG = ctx.createRadialGradient(w * 0.52, h * 0.34, 20, w * 0.5, h * 0.45, h * 0.72);
    bgG.addColorStop(0, bg[0]); bgG.addColorStop(1, bg[1]);
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, w, h);
    // moody background drapery strokes
    for (let i = 0; i < 14; i++) {
      ctx.strokeStyle = `rgba(${rand() > 0.5 ? '150,170,190' : '0,0,0'},${0.04 + rand() * 0.06})`;
      ctx.lineWidth = 8 + rand() * 26; ctx.beginPath();
      const x = rand() * w; ctx.moveTo(x, 0); ctx.bezierCurveTo(x + 60, h * 0.3, x - 50, h * 0.6, x + 30, h); ctx.stroke();
    }
    // halo glow behind the sitter
    const halo = ctx.createRadialGradient(w * 0.5, h * 0.33, 20, w * 0.5, h * 0.36, 210);
    halo.addColorStop(0, 'rgba(230,205,160,0.24)'); halo.addColorStop(1, 'rgba(230,205,160,0)');
    ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);
    // torso / coat silhouette
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, h); ctx.bezierCurveTo(w * 0.1, h * 0.72, w * 0.28, h * 0.61, w * 0.4, h * 0.58);
    ctx.lineTo(w * 0.6, h * 0.58); ctx.bezierCurveTo(w * 0.72, h * 0.61, w * 0.9, h * 0.72, w * 0.94, h);
    ctx.closePath(); ctx.fill();
    // coat highlights and lapels
    ctx.fillStyle = 'rgba(255,230,200,0.07)';
    ctx.beginPath(); ctx.moveTo(w * 0.14, h); ctx.bezierCurveTo(w * 0.19, h * 0.76, w * 0.3, h * 0.65, w * 0.4, h * 0.62); ctx.lineTo(w * 0.34, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = coatTrim; ctx.lineWidth = 5; ctx.globalAlpha = 0.75;
    ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.59); ctx.bezierCurveTo(w * 0.46, h * 0.74, w * 0.47, h * 0.86, w * 0.45, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * 0.58, h * 0.59); ctx.bezierCurveTo(w * 0.54, h * 0.74, w * 0.53, h * 0.86, w * 0.55, h); ctx.stroke();
    ctx.globalAlpha = 1;
    // shirt / cravat
    ctx.fillStyle = collar;
    ctx.beginPath(); ctx.moveTo(w * 0.43, h * 0.59); ctx.lineTo(w * 0.5, h * 0.7); ctx.lineTo(w * 0.57, h * 0.59); ctx.lineTo(w * 0.54, h * 0.56); ctx.lineTo(w * 0.46, h * 0.56); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(40,20,20,0.55)';
    ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.62); ctx.lineTo(w * 0.535, h * 0.72); ctx.lineTo(w * 0.5, h * 0.77); ctx.lineTo(w * 0.465, h * 0.72); ctx.closePath(); ctx.fill();
    // neck
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.555, 36, 54, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(60,30,20,0.3)'; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.57, 34, 22, 0, 0, Math.PI); ctx.fill();
    // hair back
    ctx.fillStyle = hair;
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.33, 96, 132, 0, 0, Math.PI * 2); ctx.fill();
    if (seed % 2 === 0) { // long ringlets
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(w * 0.5 + s * 88, h * 0.46, 34, 100, s * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(w * 0.5 + s * 74, h * 0.57, 26, 68, s * 0.25, 0, Math.PI * 2); ctx.fill();
      }
    }
    // face
    const face = ctx.createRadialGradient(w * 0.47, h * 0.3, 10, w * 0.5, h * 0.35, 100);
    face.addColorStop(0, '#e6d2bd'); face.addColorStop(0.55, skin); face.addColorStop(1, '#6e5648');
    ctx.fillStyle = face;
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.355, 64, 86, 0, 0, Math.PI * 2); ctx.fill();
    // side shading
    ctx.fillStyle = 'rgba(25,12,10,0.32)';
    ctx.beginPath(); ctx.ellipse(w * 0.56, h * 0.37, 52, 82, 0.1, -Math.PI * 0.5, Math.PI * 0.5); ctx.fill();
    // hair front parted
    ctx.fillStyle = hair;
    ctx.beginPath(); ctx.moveTo(w * 0.38, h * 0.3); ctx.bezierCurveTo(w * 0.4, h * 0.2, w * 0.48, h * 0.21, w * 0.5, h * 0.26);
    ctx.bezierCurveTo(w * 0.54, h * 0.2, w * 0.63, h * 0.21, w * 0.63, h * 0.32); ctx.bezierCurveTo(w * 0.58, h * 0.27, w * 0.52, h * 0.27, w * 0.5, h * 0.31);
    ctx.bezierCurveTo(w * 0.46, h * 0.27, w * 0.42, h * 0.28, w * 0.38, h * 0.3); ctx.fill();
    // brows
    ctx.strokeStyle = 'rgba(35,20,16,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w * 0.43, h * 0.335); ctx.quadraticCurveTo(w * 0.455, h * 0.325, w * 0.48, h * 0.335); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * 0.52, h * 0.335); ctx.quadraticCurveTo(w * 0.545, h * 0.325, w * 0.57, h * 0.335); ctx.stroke();
    // eye sockets (hollow)
    ctx.fillStyle = 'rgba(35,20,18,0.62)';
    ctx.beginPath(); ctx.ellipse(w * 0.455, h * 0.36, 21, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w * 0.545, h * 0.36, 21, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0c0707';
    ctx.beginPath(); ctx.ellipse(w * 0.455, h * 0.362, 8, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w * 0.545, h * 0.362, 8, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(240,235,220,0.85)';
    ctx.beginPath(); ctx.arc(w * 0.451, h * 0.358, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w * 0.541, h * 0.358, 2.2, 0, Math.PI * 2); ctx.fill();
    // nose
    ctx.strokeStyle = 'rgba(70,40,30,0.5)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(w * 0.498, h * 0.36); ctx.quadraticCurveTo(w * 0.49, h * 0.405, w * 0.482, h * 0.42); ctx.quadraticCurveTo(w * 0.5, h * 0.43, w * 0.52, h * 0.42); ctx.stroke();
    // mouth
    ctx.strokeStyle = 'rgba(75,32,32,0.75)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(w * 0.462, h * 0.452); ctx.quadraticCurveTo(w * 0.5, h * 0.442, w * 0.54, h * 0.452); ctx.stroke();
    ctx.fillStyle = 'rgba(100,50,45,0.35)'; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.462, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
    // cheek blush/shadow
    ctx.fillStyle = 'rgba(110,55,45,0.14)'; ctx.beginPath(); ctx.ellipse(w * 0.41, h * 0.415, 20, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w * 0.59, h * 0.415, 20, 13, 0, 0, Math.PI * 2); ctx.fill();
    // brooch
    ctx.fillStyle = coatTrim; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.75, 15, 19, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = seed % 3 === 0 ? '#7a1f22' : '#22464a'; ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.75, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
    // painterly brush texture strokes
    for (let i = 0; i < 220; i++) {
      ctx.strokeStyle = `rgba(${rand() > 0.5 ? '255,235,205' : '0,0,0'},${0.02 + rand() * 0.035})`;
      ctx.lineWidth = 1 + rand() * 3; const x = rand() * w, y = rand() * h, a = rand() * Math.PI;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * (8 + rand() * 28), y + Math.sin(a) * (8 + rand() * 28)); ctx.stroke();
    }
    paintCracks(ctx, w, h, rand, 9);
    grain(ctx, w, h, rand, 1800, 0.06);
  }, { clamp: true });
}

export function landscapePainting({ seed = 101, variant = 0 } = {}) {
  return canvasTexture(512, 400, (ctx, w, h) => {
    const rand = rng(seed);
    const skies = [['#1d3146', '#6d7f83', '#c7a878'], ['#2a2030', '#7d5a60', '#d8a56b'], ['#122328', '#3c6462', '#b9a778']];
    const pal = skies[variant % skies.length];
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, pal[0]); g.addColorStop(0.55, pal[1]); g.addColorStop(1, pal[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // clouds
    for (let i = 0; i < 22; i++) {
      const x = rand() * w, y = rand() * h * 0.55, rx = 40 + rand() * 100, ry = 8 + rand() * 24;
      const cg = ctx.createRadialGradient(x, y, 0, x, y, rx);
      cg.addColorStop(0, `rgba(${variant === 1 ? '240,205,175' : '215,225,225'},${0.08 + rand() * 0.14})`); cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg; ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    // celestial body
    const mx = w * (0.24 + 0.5 * rand()), my = h * 0.25;
    const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 90); mg.addColorStop(0, 'rgba(255,242,210,0.95)'); mg.addColorStop(0.25, 'rgba(255,225,170,0.5)'); mg.addColorStop(1, 'rgba(255,225,170,0)');
    ctx.fillStyle = mg; ctx.fillRect(mx - 100, my - 100, 200, 200);
    ctx.fillStyle = '#f3ead2'; ctx.beginPath(); ctx.arc(mx, my, 26, 0, Math.PI * 2); ctx.fill();
    // distant hills
    for (let layer = 0; layer < 3; layer++) {
      const base = h * (0.62 + layer * 0.1);
      ctx.fillStyle = ['rgba(22,30,34,0.82)', 'rgba(14,21,22,0.92)', '#0b1110'][layer];
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 24) ctx.lineTo(x, base + Math.sin(x * 0.012 + layer * 2 + seed) * 22 + Math.sin(x * 0.031 + layer) * 9 - rand() * 5);
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    }
    // gothic ruin / manor silhouette
    if (variant !== 1) {
      ctx.fillStyle = '#080c0d';
      const bx = w * 0.58, by = h * 0.56, bw = 92, bh = 82;
      ctx.fillRect(bx, by, bw, bh);
      ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx + 22, by - 46); ctx.lineTo(bx + 34, by); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(bx + 54, by); ctx.lineTo(bx + 76, by - 74); ctx.lineTo(bx + 92, by); ctx.closePath(); ctx.fill();
      ctx.fillRect(bx + 66, by - 40, 20, 40);
      ctx.beginPath(); ctx.moveTo(bx + 62, by - 40); ctx.lineTo(bx + 76, by - 96); ctx.lineTo(bx + 90, by - 40); ctx.closePath(); ctx.fill();
      // lit windows
      ctx.fillStyle = 'rgba(255,184,92,0.95)';
      for (const [wx, wy] of [[bx + 16, by + 22], [bx + 44, by + 34], [bx + 72, by + 12], [bx + 72, by + 34], [bx + 30, by + 52]]) {
        ctx.beginPath(); ctx.moveTo(wx, wy + 12); ctx.lineTo(wx, wy + 4); ctx.quadraticCurveTo(wx + 5, wy - 4, wx + 10, wy + 4); ctx.lineTo(wx + 10, wy + 12); ctx.closePath(); ctx.fill();
      }
    }
    // foreground bare trees
    ctx.strokeStyle = '#070909'; ctx.lineCap = 'round';
    function branch(x, y, len, ang, depth, width) {
      if (depth <= 0) return;
      const nx = x + Math.cos(ang) * len, ny = y + Math.sin(ang) * len;
      ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      branch(nx, ny, len * 0.7, ang - 0.35 - rand() * 0.25, depth - 1, width * 0.64);
      branch(nx, ny, len * 0.66, ang + 0.3 + rand() * 0.3, depth - 1, width * 0.64);
    }
    branch(w * 0.1, h, 98, -Math.PI / 2 - 0.1, 5, 14);
    branch(w * 0.93, h, 86, -Math.PI / 2 + 0.16, 5, 12);
    // water reflection / path if lake variant
    if (variant === 1) {
      const lw = ctx.createLinearGradient(0, h * 0.72, 0, h); lw.addColorStop(0, 'rgba(190,170,140,0.36)'); lw.addColorStop(1, 'rgba(20,22,25,0.1)');
      ctx.fillStyle = lw; ctx.fillRect(w * 0.2, h * 0.73, w * 0.62, h * 0.27);
      ctx.fillStyle = '#080b0c'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.86); ctx.quadraticCurveTo(w * 0.2, h * 0.82, w * 0.36, h); ctx.closePath(); ctx.fill();
    }
    for (let i = 0; i < 380; i++) {
      ctx.strokeStyle = `rgba(${rand() > 0.5 ? '255,225,185' : '0,0,0'},${0.02 + rand() * 0.035})`;
      ctx.lineWidth = 1 + rand() * 2.5; const x = rand() * w, y = rand() * h, a = rand() * 0.6 - 0.3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + rand() * 20, y + a * 12); ctx.stroke();
    }
    paintCracks(ctx, w, h, rand, 5);
    grain(ctx, w, h, rand, 1400, 0.05);
  }, { clamp: true });
}

/* ----------------------------- windows ----------------------------- */

function bareTree(ctx, x, baseY, len, ang, depth, width, rand) {
  if (depth <= 0) return;
  const nx = x + Math.cos(ang) * len, ny = baseY + Math.sin(ang) * len;
  ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(nx, ny); ctx.stroke();
  const spread = 0.32 + rand() * 0.28;
  bareTree(ctx, nx, ny, len * (0.66 + rand() * 0.1), ang - spread, depth - 1, width * 0.64, rand);
  bareTree(ctx, nx, ny, len * (0.62 + rand() * 0.12), ang + spread, depth - 1, width * 0.64, rand);
  if (rand() < 0.4) bareTree(ctx, nx, ny, len * 0.55, ang + (rand() - 0.5) * 0.4, depth - 2, width * 0.5, rand);
}

export function windowNightTexture({ seed = 111, arched = true, variant = 0 } = {}) {
  const W = 512, H = 768;
  return canvasTexture(W, H, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.clearRect(0, 0, w, h);
    const path = new Path2D();
    const m = 14;
    if (arched) {
      path.moveTo(m, h - m); path.lineTo(m, 260); path.arc(w / 2, 260, w / 2 - m, Math.PI, 0, false); path.lineTo(w - m, h - m); path.closePath();
    } else { path.rect(m, m, w - m * 2, h - m * 2); }
    ctx.save(); ctx.clip(path);
    const skies = [['#050a18', '#12223f', '#33486a'], ['#080b1c', '#1d2847', '#4a4c67'], ['#041016', '#0f2a33', '#2e5059']];
    const sky = skies[variant % 3];
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, sky[0]); g.addColorStop(0.55, sky[1]); g.addColorStop(1, sky[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // stars
    for (let i = 0; i < 70; i++) {
      const sx = rand() * w, sy = rand() * h * 0.6, r = 0.6 + rand() * 1.8;
      ctx.fillStyle = `rgba(225,235,255,${0.3 + rand() * 0.6})`;
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    }
    // moon
    const mx = w * (variant === 1 ? 0.34 : 0.62), my = h * (variant === 2 ? 0.2 : 0.24), mr = 44 + (variant === 1 ? 8 : 0);
    const halo = ctx.createRadialGradient(mx, my, mr * 0.5, mx, my, 230);
    halo.addColorStop(0, 'rgba(210,228,255,0.62)'); halo.addColorStop(0.25, 'rgba(140,180,230,0.3)'); halo.addColorStop(1, 'rgba(70,110,190,0)');
    ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);
    const mg = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 2, mx, my, mr);
    mg.addColorStop(0, '#fdfff4'); mg.addColorStop(0.65, '#dbe6f2'); mg.addColorStop(1, '#a9bdd8');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(130,150,180,0.26)';
    for (const [ox, oy, r] of [[-14, -8, 11], [16, 12, 15], [-6, 20, 8], [22, -16, 7], [4, -22, 6]]) {
      ctx.beginPath(); ctx.ellipse(mx + ox, my + oy, r, r * 0.72, 0.3, 0, Math.PI * 2); ctx.fill();
    }
    // clouds
    for (let i = 0; i < 14; i++) {
      const cx = rand() * w, cy = h * (0.14 + rand() * 0.36), rx = 80 + rand() * 150, ry = 12 + rand() * 28;
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
      cg.addColorStop(0, `rgba(125,150,195,${0.1 + rand() * 0.16})`); cg.addColorStop(1, 'rgba(60,90,130,0)');
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    // far hills / forest silhouette
    ctx.fillStyle = 'rgba(7,14,22,0.85)';
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h * 0.68 + Math.sin(x * 0.018 + seed) * 22 + Math.sin(x * 0.045) * 9);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    // distant manor or chapel silhouette
    if (variant !== 2) {
      ctx.fillStyle = '#060b13';
      const bx = w * 0.56, by = h * 0.59, bw = 104, bh = 88;
      ctx.fillRect(bx, by, bw, bh);
      ctx.beginPath(); ctx.moveTo(bx + 4, by); ctx.lineTo(bx + 26, by - 44); ctx.lineTo(bx + 48, by); ctx.closePath(); ctx.fill();
      ctx.fillRect(bx + 62, by - 42, 26, 42);
      ctx.beginPath(); ctx.moveTo(bx + 58, by - 42); ctx.lineTo(bx + 75, by - 100); ctx.lineTo(bx + 92, by - 42); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,188,100,0.95)';
      for (const [wx, wy] of [[bx + 18, by + 28], [bx + 42, by + 44], [bx + 70, by + 2], [bx + 70, by + 24]]) {
        ctx.fillRect(wx, wy, 9, 14); ctx.beginPath(); ctx.moveTo(wx - 2, wy); ctx.lineTo(wx + 4.5, wy - 7); ctx.lineTo(wx + 11, wy); ctx.fill();
      }
    }
    // foreground trees
    ctx.strokeStyle = '#03070b'; ctx.lineCap = 'round';
    bareTree(ctx, w * (variant === 1 ? 0.85 : 0.12), h, 150, -Math.PI / 2 - 0.14, 6, 22, rand);
    bareTree(ctx, w * 0.92, h, 118, -Math.PI / 2 + 0.1, 5, 16, rand);
    bareTree(ctx, w * (variant === 1 ? 0.08 : 0.3), h, 72, -Math.PI / 2 - 0.05, 4, 8, rand);
    // creeping vines on inside of pane
    ctx.strokeStyle = 'rgba(10,20,14,0.75)'; ctx.lineWidth = 3;
    for (let v = 0; v < 4; v++) {
      let vx = w * (v * 0.28 + 0.05), vy = h * 0.86 + rand() * 40;
      ctx.beginPath(); ctx.moveTo(vx, vy);
      for (let k = 0; k < 10; k++) { vx += (rand() - 0.5) * 48; vy -= 30 + rand() * 26; ctx.lineTo(vx, vy); }
      ctx.stroke();
    }
    // ground fog
    const fg = ctx.createLinearGradient(0, h * 0.58, 0, h); fg.addColorStop(0, 'rgba(130,165,205,0)'); fg.addColorStop(0.65, 'rgba(130,165,205,0.22)'); fg.addColorStop(1, 'rgba(160,190,225,0.36)');
    ctx.fillStyle = fg; ctx.fillRect(0, h * 0.58, w, h * 0.42);
    // mullions (leaded bars)
    ctx.strokeStyle = '#070a0f'; ctx.lineCap = 'butt';
    ctx.lineWidth = 13;
    const springY = 260;
    for (const x of [w * 0.36, w * 0.64]) { ctx.beginPath(); ctx.moveTo(x, m); ctx.lineTo(x, h - m); ctx.stroke(); }
    for (const y of [springY + 4, springY + 162, springY + 324, springY + 486]) { ctx.beginPath(); ctx.moveTo(m, y); ctx.lineTo(w - m, y); ctx.stroke(); }
    if (arched) {
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(w / 2, springY); ctx.lineTo(w / 2 + Math.cos(Math.PI + (k + 0.5) * Math.PI / 4) * 320, springY + Math.sin(Math.PI + (k + 0.5) * Math.PI / 4) * 320); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(w / 2, springY, 64, Math.PI, 0); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(90,130,170,0.28)'; ctx.lineWidth = 2;
    for (const x of [w * 0.36, w * 0.64]) { ctx.beginPath(); ctx.moveTo(x - 7, m); ctx.lineTo(x - 7, h - m); ctx.stroke(); }
    for (const y of [springY + 4, springY + 162, springY + 324, springY + 486]) { ctx.beginPath(); ctx.moveTo(m, y - 7); ctx.lineTo(w - m, y - 7); ctx.stroke(); }
    ctx.restore();
    // outer stone/wood border
    ctx.strokeStyle = '#05070b'; ctx.lineWidth = 16; ctx.stroke(path);
    ctx.strokeStyle = 'rgba(110,140,170,0.35)'; ctx.lineWidth = 3; ctx.stroke(path);
  }, { clamp: true });
}

export function stainedGlassTexture({ seed = 121 } = {}) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = 244;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#060810'; ctx.fillRect(0, 0, w, h);
    const jewels = ['#a5242b', '#1f4f8c', '#d1912e', '#4d2d7c', '#17695f', '#b23a55', '#2e66a8', '#c87825'];
    // outer ring segments
    for (let k = 0; k < 16; k++) {
      const a0 = k / 16 * Math.PI * 2, a1 = (k + 1) / 16 * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath();
      ctx.fillStyle = jewels[k % jewels.length]; ctx.globalAlpha = 0.88; ctx.fill();
      const g = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, R);
      g.addColorStop(0, 'rgba(255,235,190,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.42)');
      ctx.fillStyle = g; ctx.globalAlpha = 1; ctx.fill();
    }
    // petal ring
    for (let k = 0; k < 8; k++) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(k * Math.PI / 4);
      const colors = ['#1d4f93', '#b02a30', '#d99a35', '#235d7a'];
      ctx.fillStyle = colors[k % 4]; ctx.globalAlpha = 0.94;
      ctx.beginPath(); ctx.moveTo(0, -54); ctx.bezierCurveTo(86, -92, 104, -160, 46, -204); ctx.bezierCurveTo(18, -170, -18, -170, -46, -204); ctx.bezierCurveTo(-104, -160, -86, -92, 0, -54); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,220,150,0.2)'; ctx.beginPath(); ctx.ellipse(0, -140, 15, 44, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // inner ring
    ctx.globalAlpha = 1; ctx.fillStyle = '#070910'; ctx.beginPath(); ctx.arc(cx, cy, 92, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b3d62'; ctx.beginPath(); ctx.arc(cx, cy, 82, 0, Math.PI * 2); ctx.fill();
    // central flame
    const fg = ctx.createRadialGradient(cx, cy + 8, 4, cx, cy, 78);
    fg.addColorStop(0, '#fff3c2'); fg.addColorStop(0.35, '#f0a735'); fg.addColorStop(1, 'rgba(150,58,16,0.2)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.moveTo(cx, cy - 68); ctx.bezierCurveTo(cx + 48, cy - 22, cx + 42, cy + 26, cx, cy + 54); ctx.bezierCurveTo(cx - 42, cy + 26, cx - 48, cy - 22, cx, cy - 68); ctx.fill();
    ctx.fillStyle = '#fff4cf'; ctx.beginPath(); ctx.moveTo(cx, cy - 24); ctx.bezierCurveTo(cx + 20, cy + 2, cx + 18, cy + 24, cx, cy + 40); ctx.bezierCurveTo(cx - 18, cy + 24, cx - 20, cy + 2, cx, cy - 24); ctx.fill();
    // leading
    ctx.strokeStyle = '#05070c'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, 220, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, 98, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 16; k++) {
      const a = k / 16 * Math.PI * 2;
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92); ctx.lineTo(cx + Math.cos(a) * 244, cy + Math.sin(a) * 244); ctx.stroke();
    }
    // sparkle
    for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,245,220,${rand() * 0.25})`; ctx.fillRect(cx - R + rand() * R * 2, cy - R + rand() * R * 2, 2 + rand() * 4, 2 + rand() * 4); }
    ctx.restore();
  }, { clamp: true });
}

export function glassRoofTexture({ seed = 131 } = {}) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    const rand = rng(seed);
    const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
    g.addColorStop(0, '#081226'); g.addColorStop(0.5, '#102445'); g.addColorStop(1, '#1b3358');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 130; i++) { ctx.fillStyle = `rgba(225,235,255,${0.25 + rand() * 0.65})`; ctx.beginPath(); ctx.arc(rand() * w, rand() * h, 0.5 + rand() * 1.8, 0, Math.PI * 2); ctx.fill(); }
    // moon glow seen through glass
    const mg = ctx.createRadialGradient(w * 0.68, h * 0.28, 4, w * 0.68, h * 0.28, 150);
    mg.addColorStop(0, 'rgba(225,238,255,0.75)'); mg.addColorStop(0.2, 'rgba(150,190,240,0.35)'); mg.addColorStop(1, 'rgba(80,120,190,0)');
    ctx.fillStyle = mg; ctx.fillRect(0, 0, w, h);
    // clouds
    for (let i = 0; i < 16; i++) { const x = rand() * w, y = rand() * h, rx = 50 + rand() * 90, ry = 10 + rand() * 22; const cg = ctx.createRadialGradient(x, y, 0, x, y, rx); cg.addColorStop(0, `rgba(150,175,215,${0.08 + rand() * 0.12})`); cg.addColorStop(1, 'rgba(40,60,100,0)'); ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    // leaded panes: rectangles grid
    ctx.strokeStyle = '#060b14'; ctx.lineWidth = 7;
    for (let i = 0; i <= 4; i++) { const p = i * w / 4; ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(w, p); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(130,165,210,0.28)'; ctx.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { const p = i * w / 4 + 4; ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke(); }
    // grime + condensation
    for (let i = 0; i < 18; i++) { const x = rand() * w, y = rand() * h, r = 20 + rand() * 70; const cg = ctx.createRadialGradient(x, y, 0, x, y, r); cg.addColorStop(0, 'rgba(20,40,35,0.24)'); cg.addColorStop(1, 'rgba(20,40,35,0)'); ctx.fillStyle = cg; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  }, { clamp: true });
}

/* ----------------------------- sprites & effects ----------------------------- */

export function flameTexture() {
  return canvasTexture(64, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    let g = ctx.createRadialGradient(w / 2, h * 0.68, 2, w / 2, h * 0.64, 44);
    g.addColorStop(0, 'rgba(255,170,60,0.9)'); g.addColorStop(0.45, 'rgba(255,120,25,0.4)'); g.addColorStop(1, 'rgba(255,90,10,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(w / 2, h * 0.65, 30, 40, 0, 0, Math.PI * 2); ctx.fill();
    const draw = (scaleX, scaleY, color) => {
      ctx.save(); ctx.translate(w / 2, h * 0.9); ctx.scale(scaleX, scaleY);
      ctx.fillStyle = color; ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-17, -14, -17, -38, -3, -58);
      ctx.bezierCurveTo(-2, -72, 4, -84, 8, -90);
      ctx.bezierCurveTo(12, -70, 20, -56, 17, -36);
      ctx.bezierCurveTo(15, -18, 10, -6, 0, 0);
      ctx.fill(); ctx.restore();
    };
    draw(1.05, 0.95, 'rgba(255,140,30,0.95)');
    draw(0.72, 0.72, 'rgba(255,218,110,0.98)');
    draw(0.4, 0.48, 'rgba(255,252,228,0.98)');
  }, { clamp: true });
}

export function glowTexture(size = 128) {
  return canvasTexture(size, size, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,0.62)'); g.addColorStop(0.55, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { clamp: true });
}

export function smokeTexture({ seed = 141 } = {}) {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2, d = rand() * 34, x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d, r = 16 + rand() * 30;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${0.07 + rand() * 0.08})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // soft fade at edges
    const e = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2);
    e.addColorStop(0, 'rgba(255,255,255,0.35)'); e.addColorStop(0.6, 'rgba(255,255,255,0.12)'); e.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = e; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'destination-in';
    const mask = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2 - 2);
    mask.addColorStop(0, 'rgba(0,0,0,1)'); mask.addColorStop(0.68, 'rgba(0,0,0,0.85)'); mask.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mask; ctx.fillRect(0, 0, w, h);
  }, { clamp: true });
}

export function dawnTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const cx = w / 2, cy = h * 0.5;
    const g = ctx.createRadialGradient(cx, cy, 6, cx, cy, w * 0.72);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.22, '#e4eeff'); g.addColorStop(0.5, '#98b6e4'); g.addColorStop(0.82, '#3c5688'); g.addColorStop(1, '#0a1024');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // soft rays breaking over the horizon
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * (0.08 + 0.84 * (i / 10)) + 0.04 * Math.sin(i * 2.1);
      const spread = 0.03 + 0.02 * Math.abs(Math.sin(i * 1.7));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a - spread) * 250, cy + Math.sin(a - spread) * 250);
      ctx.lineTo(cx + Math.cos(a + spread) * 250, cy + Math.sin(a + spread) * 250);
      ctx.closePath();
      ctx.fillStyle = 'rgba(228,240,255,0.055)';
      ctx.fill();
    }
    ctx.restore();
    const pine = (x, base, hgt, wid, fill) => {
      ctx.fillStyle = fill;
      for (let t = 0; t < 3; t++) {
        const yTop = base - hgt + hgt * 0.24 * t;
        const yBot = base - hgt + hgt * 0.58 * (t + 1);
        const half = wid * (0.36 + 0.32 * t);
        ctx.beginPath(); ctx.moveTo(x, yTop); ctx.lineTo(x + half, yBot); ctx.lineTo(x - half, yBot); ctx.closePath(); ctx.fill();
      }
      ctx.fillRect(x - wid * 0.07, base - 5, wid * 0.14, 7);
    };
    // distant misty treeline
    const farBase = h * 0.84;
    ctx.fillStyle = 'rgba(44,64,108,0.7)';
    ctx.fillRect(0, farBase - 1, w, h - farBase + 1);
    for (let i = 0; i < 19; i++) {
      const x = i * 14 + 4 + 3 * Math.sin(i * 3.7);
      const hgt = 30 + 26 * Math.abs(Math.sin(i * 1.9 + 0.6));
      pine(x, farBase, hgt, 15, 'rgba(44,64,108,0.7)');
    }
    // nearer silhouettes, lower in the middle so the path to dawn stays open
    const nearBase = h * 0.93;
    ctx.fillStyle = 'rgba(7,12,30,0.94)';
    ctx.fillRect(0, nearBase - 1, w, h - nearBase + 1);
    for (let i = 0; i < 12; i++) {
      const x = 6 + i * 22.5 + 2.5 * Math.sin(i * 2.6);
      const edge = Math.min(1, Math.abs(x - cx) / (w * 0.44));
      const hgt = 30 + 58 * edge + 8 * Math.sin(i * 1.3);
      pine(x, nearBase, hgt, 17 + 4 * edge, 'rgba(7,12,30,0.94)');
    }
  }, { clamp: true });
}

export function sigilTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(210,170,95,0.9)'; ctx.fillStyle = 'rgba(210,170,95,0.9)';
    ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, 108, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 96, 0, Math.PI * 2); ctx.stroke();
    // hexagram
    ctx.lineWidth = 3;
    for (const off of [0, Math.PI / 3]) {
      ctx.beginPath();
      for (let k = 0; k < 3; k++) { const a = off + k * Math.PI * 2 / 3 - Math.PI / 2; const x = cx + Math.cos(a) * 92, y = cy + Math.sin(a) * 92; if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.closePath(); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2); ctx.fillStyle = 'rgba(10,7,8,0.85)'; ctx.fill(); ctx.stroke();
    // flame
    ctx.fillStyle = 'rgba(235,180,90,0.9)';
    ctx.beginPath(); ctx.moveTo(cx, cy - 29); ctx.bezierCurveTo(cx + 20, cy - 4, cx + 15, cy + 18, cx, cy + 28); ctx.bezierCurveTo(cx - 15, cy + 18, cx - 20, cy - 4, cx, cy - 29); ctx.fill();
    // runes around
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; ctx.save(); ctx.translate(cx + Math.cos(a) * 102, cy + Math.sin(a) * 102); ctx.rotate(a + Math.PI / 2); ctx.fillRect(-2, -6, 4, 12); ctx.restore(); }
  }, { clamp: true });
}

/* ----------------------------- small props ----------------------------- */

export function clockTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#d3c39f'; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3b2a19'; ctx.lineWidth = 7; ctx.stroke();
    ctx.fillStyle = '#2a1c12';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      const x = cx + Math.cos(a) * 98, y = cy + Math.sin(a) * 98;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2); ctx.fillRect(-4, -12, 8, 24); ctx.restore();
      const rx = cx + Math.cos(a - Math.PI / 2) * 72, ry = cy + Math.sin(a - Math.PI / 2) * 72;
      ctx.save(); ctx.translate(rx, ry); ctx.rotate(a); ctx.font = 'bold 22px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i], 0, 0); ctx.restore();
    }
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1a110b'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 38, cy - 40); ctx.stroke();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 54, cy - 66); ctx.stroke();
    ctx.fillStyle = '#3b2a19'; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createRadialGradient(cx, cy, 30, cx, cy, 124); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(55,35,15,0.5)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, Math.PI * 2); ctx.fill();
  }, { clamp: true });
}

export function globeTexture({ seed = 151 } = {}) {
  return canvasTexture(512, 256, (ctx, w, h) => {
    const rand = rng(seed);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4a6f7e'); g.addColorStop(0.5, '#2c5663'); g.addColorStop(1, '#234650');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // continents as ragged blobs
    ctx.fillStyle = '#b49b6f';
    for (let k = 0; k < 9; k++) {
      const cx = rand() * w, cy = 45 + rand() * (h - 90);
      for (let j = 0; j < 12; j++) {
        const a = rand() * Math.PI * 2, d = rand() * 44;
        ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.6, 12 + rand() * 24, 8 + rand() * 18, rand() * 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.strokeStyle = 'rgba(20,30,35,0.35)'; ctx.lineWidth = 2;
    for (let x = 0; x <= w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y <= h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(215,180,115,0.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, 60, h); ctx.fillRect(w - 60, 0, 60, h);
  });
}

export function sheetMusicTexture({ seed = 161 } = {}) {
  return canvasTexture(256, 320, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.fillStyle = '#c9b995'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(60,40,25,0.35)'; ctx.lineWidth = 1.5;
    for (let staff = 0; staff < 5; staff++) {
      const y0 = 40 + staff * 54;
      for (let l = 0; l < 5; l++) { ctx.beginPath(); ctx.moveTo(25, y0 + l * 7); ctx.lineTo(w - 25, y0 + l * 7); ctx.stroke(); }
      ctx.fillStyle = '#2d1c12';
      for (let n = 0; n < 10; n++) { const x = 36 + n * 19 + rand() * 5, y = y0 + Math.floor(rand() * 9) * 3.5; ctx.beginPath(); ctx.ellipse(x, y, 5, 3.6, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x + 4, y - 23, 1.5, 23); }
    }
    const g = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,35,15,0.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { clamp: true });
}

export function bookCoverTexture({ seed = 171, color = '#4a1b1e', title = true } = {}) {
  return canvasTexture(128, 180, (ctx, w, h) => {
    const rand = rng(seed);
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(212,175,100,0.8)'; ctx.lineWidth = 3; ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.lineWidth = 1.5; ctx.strokeRect(15, 15, w - 30, h - 30);
    ctx.fillStyle = 'rgba(212,175,100,0.8)';
    if (title) { ctx.fillRect(w / 2 - 28, 38, 56, 4); ctx.fillRect(w / 2 - 20, 48, 40, 3); ctx.fillRect(w / 2 - 6, 32, 12, 20); }
    ctx.beginPath(); ctx.arc(w / 2, h * 0.68, 15, 0, Math.PI * 2); ctx.stroke();
    grain(ctx, w, h, rand, 500, 0.07);
  }, { clamp: true });
}

/* ----------------------------- art catalogue ----------------------------- */

export function buildArtTextures() {
  return {
    portraits: {
      lord: portraitPainting({ seed: 91, bg: ['#243b44', '#0a1114'], coat: '#15131a', coatTrim: '#a17d3e', hair: '#2a1b14', collar: '#c2b9a5' }),
      lady: portraitPainting({ seed: 92, bg: ['#44252e', '#170b10'], coat: '#2c1740', coatTrim: '#bd9650', hair: '#4a2a18', collar: '#d0c3a4' }),
      countess: portraitPainting({ seed: 94, bg: ['#3d2b20', '#140d0a'], coat: '#172327', coatTrim: '#b68d45', hair: '#16100e', skin: '#d4beac', collar: '#c8bca6' }),
      major: portraitPainting({ seed: 93, bg: ['#23332a', '#090f0c'], coat: '#591d1d', coatTrim: '#c49b48', hair: '#77736a', skin: '#c3a58d', collar: '#c5b89f' }),
      widow: portraitPainting({ seed: 95, bg: ['#2d2540', '#0d0a16'], coat: '#101014', coatTrim: '#8f7444', hair: '#0f0c0d', skin: '#c8b6a8', collar: '#aba392' }),
      child: portraitPainting({ seed: 96, bg: ['#3b3d2e', '#12130d'], coat: '#3a2f45', coatTrim: '#b59151', hair: '#5b3a20', skin: '#d3bba7', collar: '#d2c6ac' }),
    },
    landscapes: [
      landscapePainting({ seed: 101, variant: 0 }),
      landscapePainting({ seed: 102, variant: 1 }),
      landscapePainting({ seed: 103, variant: 2 }),
    ],
    windows: {
      gothicA: windowNightTexture({ seed: 111, arched: true, variant: 0 }),
      gothicB: windowNightTexture({ seed: 112, arched: true, variant: 1 }),
      gothicC: windowNightTexture({ seed: 113, arched: true, variant: 2 }),
      tallA: windowNightTexture({ seed: 114, arched: false, variant: 0 }),
      tallB: windowNightTexture({ seed: 115, arched: false, variant: 1 }),
    },
    stained: stainedGlassTexture({ seed: 121 }),
    glassRoof: glassRoofTexture({ seed: 131 }),
    clock: clockTexture(),
    globe: globeTexture({ seed: 151 }),
    sheetMusic: sheetMusicTexture({ seed: 161 }),
  };
}

export function buildEffectTextures() {
  return {
    flame: flameTexture(),
    glow: glowTexture(128),
    smoke: smokeTexture({ seed: 141 }),
    dawn: dawnTexture(),
    sigil: sigilTexture(),
  };
}
