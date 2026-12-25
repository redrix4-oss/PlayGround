import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 *  EMBERWOOD — the lingerers
 *  Spectral wraiths with a cloth-like vertex shader, hollow masks,
 *  and candle-ward AI. Each haunts one room until its matchbook is taken.
 * ------------------------------------------------------------------ */

export const WARD_RADIUS = 6.9;
export const WARD_TIME = 1.45;
const ATTACK_RANGE = 1.42;

const VERT = /* glsl */`
  uniform float uTime;
  uniform float uWard;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    float h = clamp(uv.y, 0.0, 1.0);
    float low = 1.0 - h;
    float wave = sin(p.y * 2.5 + uTime * 1.7 + uv.x * 12.566);
    float wave2 = cos(p.y * 1.8 + uTime * 1.15 + uv.x * 6.283);
    p.x += wave * 0.085 * (0.25 + low) + sin(uTime * 2.2 + p.y * 4.0) * 0.035 * uWard;
    p.z += wave2 * 0.07 * (0.25 + low);
    // ragged, tattered hem
    float hem = smoothstep(0.42, 0.0, h);
    float rip = sin(uv.x * 43.98 + uTime * 0.9) * 0.5 + sin(uv.x * 21.99 + 1.7) * 0.5;
    p.xz *= 1.0 + 0.22 * rip * hem;
    p.y += 0.075 * sin(uv.x * 31.41 + uTime * 2.3) * hem;
    p.x += sin(uv.x * 18.85 + uTime * 5.0) * 0.10 * uWard * hem;
    p.z += cos(uv.x * 15.7 + uTime * 4.2) * 0.10 * uWard * hem;
    vPos = p;
    vNormalV = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uWard;
  uniform float uFade;
  uniform float uTime;
  uniform float uFrenzy;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  varying vec3 vPos;
  void main() {
    float fres = pow(1.0 - abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.55);
    float bands = 0.5 + 0.5 * sin(vPos.y * 21.0 + uTime * 2.4 + vUv.x * 12.0);
    float weave = 0.5 + 0.5 * sin(vUv.x * 70.0 + vPos.y * 14.0);
    float bodyFade = smoothstep(0.0, 0.34, vUv.y) * (1.0 - smoothstep(0.9, 1.0, vUv.y) * 0.45);
    vec3 col = uColor * (0.55 + 0.5 * bands * 0.4 + uFrenzy * 0.25);
    col += uColor * fres * 1.45;
    col += vec3(0.75, 0.9, 1.0) * fres * fres * 0.65;
    vec3 ember = vec3(1.0, 0.48, 0.12);
    col = mix(col, ember * (0.9 + fres * 1.7), clamp(uWard, 0.0, 1.0) * 0.88);
    col += vec3(1.0, 0.8, 0.45) * fres * uWard * 1.3;
    float alpha = (0.2 + fres * 0.82 + weave * 0.06 + bands * 0.04) * bodyFade;
    alpha *= uOpacity * uFade * (1.0 + uWard * 0.28);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

function makeProfile(points) {
  return points.map(([r, y]) => new THREE.Vector2(r, y));
}

export function createHaunt(scene, spawnDefs, world) {
  const ghosts = [];
  const events = [];
  const rand = (() => { let s = 99173; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();

  const bodyPts = makeProfile([[0.58, 0.02], [0.54, 0.18], [0.5, 0.42], [0.44, 0.74], [0.35, 1.08], [0.39, 1.34], [0.47, 1.52], [0.4, 1.66], [0.25, 1.74]]);
  const hoodPts = makeProfile([[0.45, 0.0], [0.42, 0.12], [0.35, 0.3], [0.29, 0.46], [0.22, 0.62], [0.13, 0.76], [0.03, 0.86]]);
  const armPts = makeProfile([[0.068, 0.0], [0.06, 0.22], [0.052, 0.5], [0.058, 0.78], [0.085, 0.92]]);
  const bodyGeo = new THREE.LatheGeometry(bodyPts, 30);
  const hoodGeo = new THREE.LatheGeometry(hoodPts, 26);
  const armGeo = new THREE.LatheGeometry(armPts, 10);
  armGeo.rotateX(Math.PI);
  // Lathe points above run top->bottom; flip so uv.y=0 is the tattered hem
  for (const g of [bodyGeo, hoodGeo]) { g.rotateX(Math.PI); g.translate(0, g === bodyGeo ? 1.78 : 0.86, 0); }
  // After flipping, body spans y 0.04..1.76, hood spans 0..0.86 (translated separately per mesh)

  const maskGeo = new THREE.SphereGeometry(0.165, 20, 16);
  const socketGeo = new THREE.SphereGeometry(0.04, 10, 8);
  const mouthGeo = new THREE.SphereGeometry(0.05, 10, 8);

  for (const def of spawnDefs) {
    const group = new THREE.Group();
    group.position.set(def.home.x, 0, def.home.z);
    group.visible = false;
    scene.add(group);

    const uniforms = {
      uTime: { value: rand() * 20 },
      uWard: { value: 0 },
      uFade: { value: 0 },
      uOpacity: { value: 0.92 },
      uFrenzy: { value: 0 },
      uColor: { value: new THREE.Color(def.color || 0x8fc0dd) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms, vertexShader: VERT, fragmentShader: FRAG,
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NormalBlending,
    });

    // body: our lathe points start at the hem; flipped geometry spans 0.02..1.78
    const body = new THREE.Mesh(bodyGeo, mat);
    if (def.scale) body.scale.setScalar(def.scale);
    group.add(body);

    // hood: flipped geometry spans 0..0.86; lift to shoulders
    const hood = new THREE.Mesh(hoodGeo, mat);
    hood.position.set(0, 1.5, -0.035);
    group.add(hood);

    // arms, pivoted at the shoulders
    const arms = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.37, 1.46, 0.02);
      group.add(pivot);
      const arm = new THREE.Mesh(armGeo, mat);
      arm.scale.set(0.95, 0.95, 0.95);
      arm.position.set(0, -0.02, 0);
      pivot.add(arm);
      // hand
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), mat);
      hand.position.set(0, -0.92, 0); hand.scale.set(0.85, 1.0, 0.75); pivot.add(hand);
      for (let f = 0; f < 3; f++) {
        const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.026, 0.26, 5), mat);
        finger.position.set((f - 1) * 0.05, -1.08, 0.01); finger.rotation.x = 0.35; finger.rotation.z = (f - 1) * 0.18; pivot.add(finger);
      }
      arms.push({ pivot, side, fingers: [] });
    }

    // hollow mask
    const maskMat = new THREE.MeshStandardMaterial({ color: 0xd7d4c4, roughness: 0.62, metalness: 0.04, emissive: new THREE.Color(def.color || 0x8fc0dd), emissiveIntensity: 0.55 });
    const mask = new THREE.Mesh(maskGeo, maskMat);
    mask.position.set(0, 1.9, 0.19); mask.scale.set(0.86, 1.16, 0.56);
    group.add(mask);
    // brow ridge / cheek suggestion
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 6), maskMat);
    brow.position.set(0, 1.985, 0.245); brow.scale.set(1.12, 0.3, 0.45); brow.rotation.x = 0.2; group.add(brow);
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), maskMat);
    jaw.position.set(0, 1.8, 0.208); jaw.scale.set(0.86, 0.74, 0.5); group.add(jaw);
    const socketMat = new THREE.MeshBasicMaterial({ color: 0x020305 });
    for (const side of [-1, 1]) {
      const socket = new THREE.Mesh(socketGeo, socketMat);
      socket.position.set(side * 0.066, 1.935, 0.278); socket.scale.set(0.92, 1.32, 0.34); socket.rotation.z = side * -0.15; group.add(socket);
    }
    const mouth = new THREE.Mesh(mouthGeo, socketMat);
    mouth.position.set(0, 1.815, 0.282); mouth.scale.set(0.86, 1.35, 0.3); group.add(mouth);

    // eye embers
    const eyeMatA = new THREE.SpriteMaterial({ map: world.FX.glow, color: 0xbfe6ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.9, toneMapped: false });
    const eyeMatB = eyeMatA.clone();
    const eyeA = new THREE.Sprite(eyeMatA); eyeA.position.set(-0.064, 1.94, 0.325); eyeA.scale.setScalar(0.12); group.add(eyeA);
    const eyeB = new THREE.Sprite(eyeMatB); eyeB.position.set(0.064, 1.94, 0.325); eyeB.scale.setScalar(0.12); group.add(eyeB);

    // trailing mist
    const smokes = [];
    for (let i = 0; i < 3; i++) {
      const sm = world.spriteMats.smoke.clone();
      sm.color.setHex(def.color || 0x8fc0dd); sm.opacity = 0.22; sm.blending = THREE.AdditiveBlending;
      const sp = new THREE.Sprite(sm);
      sp.position.set((rand() - 0.5) * 0.7, 0.25 + i * 0.35, (rand() - 0.5) * 0.5);
      sp.scale.set(1.5 + i * 0.3, 1.1 + i * 0.2, 1);
      group.add(sp); smokes.push({ sp, phase: rand() * 9, baseY: sp.position.y, baseX: sp.position.x });
    }

    ghosts.push({
      def, group, mat, uniforms, body, hood, arms, mask, maskMat, eyeA, eyeB, eyeMats: [eyeMatA, eyeMatB], smokes,
      id: def.id, home: def.home.clone(), room: def.room, baseSpeed: def.speed || 1.5, color: def.color || 0x8fc0dd,
      pos: def.home.clone(), state: 'dormant', alive: true, active: false, fade: 0, ward: 0, stun: 0, attackCd: 0, banishT: 0,
      wakeDelay: 0, sinceAttack: 99, phase: rand() * 20, lunge: 0, startle: 0, alert: 0, returning: false, orbit: rand() * 6.28, lastWard: 0,
      onlyFinal: !!def.onlyFinal, banishedAt: 0,
    });
  }

  const tmpDir = new THREE.Vector2();
  const tmpAway = new THREE.Vector2();

  function emit(type, ghost, extra = {}) { events.push({ type, ghost, ...extra }); }

  function update(dt, t, ctx) {
    const px = ctx.playerPos.x, pz = ctx.playerPos.z;
    const sealCount = ctx.sealCount || 0;
    const frenzy = sealCount >= 6;
    for (const g of ghosts) {
      if (!g.alive) continue;
      if (g.onlyFinal && sealCount < 6) continue;

      const dx = px - g.pos.x, dz = pz - g.pos.z;
      const dist = Math.hypot(dx, dz);
      const homeDist = Math.hypot(g.pos.x - g.home.x, g.pos.z - g.home.z);
      const sameRoom = ctx.roomId === g.room;
      const eligible = g.onlyFinal ? (sealCount >= 6 && sameRoom && dist < 13) : (sameRoom || dist < 5.2) && dist < 15.5;
      const wardRadius = WARD_RADIUS;
      const warding = ctx.candleLit && ctx.candleRaised && dist < wardRadius && g.state !== 'banished' && g.state !== 'dormant';
      if (g.attackCd > 0) g.attackCd -= dt;
      if (g.lunge > 0) g.lunge = Math.max(0, g.lunge - dt * 2.4);
      if (g.startle > 0) g.startle = Math.max(0, g.startle - dt);

      // ---------- dormant / wake ----------
      if (g.state === 'dormant') {
        g.group.visible = false;
        if (eligible) {
          g.state = 'lurk'; g.active = true; g.wakeDelay = g.onlyFinal ? 1.2 : 0.7;
          g.pos.copy(g.home); g.orbit = Math.atan2(g.pos.z - pz, g.pos.x - px);
          g.group.visible = true;
          emit('wake', g);
        }
        continue;
      }

      if (g.state === 'banished') {
        g.banishT += dt;
        const bt = Math.min(1, g.banishT / 0.95);
        g.fade = Math.max(0, 1 - bt);
        g.uniforms.uWard.value = 1;
        g.uniforms.uFade.value = g.fade;
        g.uniforms.uTime.value = t + g.phase;
        g.group.position.y += dt * 0.9;
        g.group.scale.setScalar(1 + bt * 0.45);
        g.group.rotation.y += dt * 2.2;
        g.eyeA.scale.setScalar(0.12 + bt * 0.55); g.eyeB.scale.setScalar(0.12 + bt * 0.55);
        g.eyeMats.forEach(m => { m.color.setHex(0xffb055); m.opacity = 1 - bt; });
        g.maskMat.emissive.setHex(0xff8a2a); g.maskMat.emissiveIntensity = 2.2 * (1 - bt);
        g.mask.scale.set(0.86 + bt * 0.2, 1.16 * (1 + bt * 0.4), 0.56);
        if (g.banishT >= 0.95) {
          g.group.visible = false; g.alive = false; g.state = 'gone';
        }
        continue;
      }

      // ---------- decide whether to remain manifest ----------
      let wantActive = eligible || (g.state === 'hunt' && dist < 12.5 && homeDist < 17.5 && !g.returning);
      if (g.state === 'hunt' && !eligible) {
        // give up the chase a moment after the player leaves the room
        if (ctx.roomId !== g.room && dist > 7.5) g.returning = true;
        if (g.returning) wantActive = dist > 3.4 && homeDist > 1.2;
      }
      if (g.returning && homeDist < 1.1) { g.returning = false; g.state = 'lurk'; }
      if (!wantActive && g.state === 'hunt') g.state = 'return';
      if ((g.state === 'lurk' || g.state === 'return') && eligible && !g.returning) wantActive = true;
      g.active = wantActive || g.state === 'hunt' || g.state === 'banished';

      // fade in/out
      const targetFade = wantActive ? 1 : 0;
      g.fade += (targetFade - g.fade) * Math.min(1, dt * (targetFade > g.fade ? 2.4 : 1.8));
      if (!wantActive && g.fade < 0.03 && g.state !== 'banished') {
        g.group.visible = false;
        if (g.state === 'return' && homeDist < 2.2) { g.state = 'lurk'; g.pos.copy(g.home); }
        g.uniforms.uFade.value = g.fade;
        continue;
      }
      if (g.fade > 0.01) g.group.visible = true;

      // ---------- wake delay before hunting ----------
      if (g.wakeDelay > 0) {
        g.wakeDelay -= dt;
        if (g.wakeDelay <= 0) { g.state = 'hunt'; emit('hunt', g); }
      } else if (
        (g.state === 'lurk' || g.state === 'return') &&
        wantActive &&
        eligible &&
        !g.returning &&
        g.fade > 0.2
      ) {
        // a spirit that already hunted before re-manifests as a hunter
        g.state = 'hunt';
        emit('hunt', g);
      }

      // ---------- warding ----------
      const canWard = warding && g.state !== 'lurk' && g.wakeDelay <= 0 && g.stun <= 0;
      if (canWard) {
        if (g.ward <= 0.001) emit('wardStart', g);
        g.ward = Math.min(1.0001, g.ward + dt / (WARD_TIME + (g.onlyFinal ? 0.25 : 0) + (frenzy ? 0.1 : 0)));
        g.startle = 0.25;
        if (g.ward >= 1) {
          g.state = 'banished'; g.banishT = 0; g.active = true; g.group.visible = true;
          emit('banish', g);
          continue;
        }
      } else if (g.ward > 0) {
        g.ward = Math.max(0, g.ward - dt * 0.5);
      }

      // ---------- movement ----------
      let faceX = dx, faceZ = dz;
      const speedBoost = 1 + (sealCount * 0.055) + (frenzy ? 0.16 : 0) + (ctx.candleLit ? 0 : 0.22) + (g.onlyFinal ? 0.12 : 0);
      if (g.state === 'lurk' || g.state === 'return' || g.wakeDelay > 0) {
        // orbit the anchor and drift home
        g.orbit += dt * 0.42;
        const driftX = g.home.x + Math.cos(g.orbit) * 1.15, driftZ = g.home.z + Math.sin(g.orbit * 0.8) * 1.0;
        const tx = g.state === 'return' ? driftX : driftX, tz = driftZ;
        const mx = tx - g.pos.x, mz = tz - g.pos.z, ml = Math.hypot(mx, mz);
        const sp = (g.state === 'return' ? 2.0 : 0.65) * Math.min(1, ml * 0.9);
        if (ml > 0.02) { g.pos.x += mx / ml * sp * dt; g.pos.z += mz / ml * sp * dt; faceX = mx; faceZ = mz; }
      } else if (g.stun > 0) {
        g.stun -= dt;
        g.attackCd = Math.max(g.attackCd, 0.45);
        const awayL = dist || 1;
        const sp = 2.65;
        g.pos.x -= dx / awayL * sp * dt; g.pos.z -= dz / awayL * sp * dt;
        faceX = dx; faceZ = dz;
      } else if (canWard) {
        // Recoil from the raised flame while burning away. Keep the recoil
        // slower than a hunt so a held candle still wins at arm's length.
        const awayL = dist || 1;
        const push = 0.78 + g.ward * 0.32;
        const side = Math.sin(t * 6.5 + g.phase) * 0.35;
        const ax = -dx / awayL, az = -dz / awayL;
        g.pos.x += (ax + (-az) * side) * push * dt;
        g.pos.z += (az + (ax) * side) * push * dt;
        // keep inside the room-ish bounds so they do not fly through outer walls into the void
        g.pos.x = THREE.MathUtils.clamp(g.pos.x, -16.8, 16.8);
        g.pos.z = THREE.MathUtils.clamp(g.pos.z, -14.8, 14.8);
        faceX = dx; faceZ = dz;
      } else {
        // hunt: close in on the player
        g.state = 'hunt';
        g.returning = false;
        let dirx = dx / (dist || 1), dirz = dz / (dist || 1);
        // slight serpentine weave so they feel unearthly
        const weave = Math.sin(t * 1.9 + g.phase) * 0.36;
        const wx = dirx + (-dirz) * weave, wz = dirz + dirx * weave;
        const wl = Math.hypot(wx, wz) || 1;
        const speed = g.baseSpeed * speedBoost;
        if (dist > ATTACK_RANGE * 0.92) {
          g.pos.x += wx / wl * speed * dt;
          g.pos.z += wz / wl * speed * dt;
        }
        if (dist < ATTACK_RANGE + 0.25 && g.attackCd <= 0) {
          g.attackCd = 3.4; g.stun = 2.25; g.lunge = 1;
          // push the player away from the spirit (dirX/dirZ point spirit -> player)
          emit('attack', g, { dirX: dirx, dirZ: dirz, strength: 1 });
        }
        faceX = wx; faceZ = wz;
      }

      // hard bounds
      g.pos.x = THREE.MathUtils.clamp(g.pos.x, -16.9, 16.9);
      g.pos.z = THREE.MathUtils.clamp(g.pos.z, -14.9, 15.4);

      // ---------- visuals ----------
      g.group.position.x = g.pos.x;
      g.group.position.z = g.pos.z;
      const bob = Math.sin(t * 1.25 + g.phase) * 0.075 + 0.08;
      g.group.position.y = g.stun > 0 ? Math.max(0.02, 0.08 - Math.sin(Math.min(1, (2.25 - g.stun) / 0.3) * Math.PI) * 0) : bob;
      const targetYaw = Math.atan2(faceX, faceZ);
      let dy = targetYaw - g.group.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      g.group.rotation.y += dy * Math.min(1, dt * 4.5);
      // hover tilt
      g.group.rotation.x = Math.sin(t * 0.9 + g.phase) * 0.035 + (g.stun > 0 ? -0.16 : 0);
      g.group.rotation.z = Math.sin(t * 1.3 + g.phase * 2) * 0.045 - (canWard ? Math.sin(t * 24 + g.phase) * 0.035 * g.ward : 0);

      const u = g.uniforms;
      u.uTime.value = t + g.phase;
      u.uWard.value = g.ward;
      u.uFade.value = g.fade;
      u.uFrenzy.value = frenzy ? 1 : 0;

      // arms: reach for the living, flail when burned
      for (const arm of g.arms) {
        let rx, rz;
        if (g.stun > 0) { rx = -0.35; rz = 0.55; }
        else if (canWard) {
          rx = -0.45 - 0.25 * Math.sin(t * 9 + g.phase + arm.side);
          rz = 0.75 + g.ward * 0.65 + 0.2 * Math.sin(t * 15 + arm.side);
        } else if (g.state === 'hunt') {
          const reach = g.lunge > 0 ? 1.42 : 0.96 + 0.08 * Math.sin(t * 3.2 + g.phase);
          rx = -reach; rz = 0.2 + 0.06 * Math.sin(t * 2.1 + arm.side + g.phase);
        } else {
          rx = -0.22 + 0.07 * Math.sin(t * 1.6 + g.phase + arm.side);
          rz = 0.25 + 0.06 * Math.sin(t * 1.2 + arm.side * 2 + g.phase);
        }
        arm.pivot.rotation.x = rx;
        arm.pivot.rotation.z = rz * arm.side;
      }

      // mask & eyes
      const wardMix = g.ward;
      const eyeBase = new THREE.Color(g.color).lerp(new THREE.Color(0xffb055), Math.min(1, wardMix * 1.4));
      if (g.state === 'hunt' || g.stun > 0) eyeBase.lerp(new THREE.Color(0xfff2da), 0.25);
      g.eyeMats.forEach(m => { m.color.copy(eyeBase); m.opacity = Math.min(1, 0.55 + g.fade * 0.45 + wardMix * 0.4); });
      const eyeScale = 0.105 + 0.03 * Math.sin(t * 5.5 + g.phase) + g.ward * 0.11 + (g.state === 'hunt' ? 0.03 : 0);
      g.eyeA.scale.setScalar(eyeScale); g.eyeB.scale.setScalar(eyeScale);
      g.maskMat.emissive.set(g.color); g.maskMat.emissiveIntensity = 0.42 + g.fade * 0.25 + g.ward * 1.5 + (g.state === 'hunt' ? 0.12 : 0);
      g.mask.scale.set(0.86, 1.16 + (g.stun > 0 ? 0.12 : 0) + g.ward * 0.07, 0.56);
      g.mask.position.y = 1.9 + (g.stun > 0 ? Math.sin(t * 33) * 0.009 : g.ward * 0.03);
      // open mouth as they scream
      g.eyeA.position.y = g.mask.position.y + 0.04; g.eyeB.position.y = g.mask.position.y + 0.04;
      g.body.rotation.z = Math.sin(t * 0.7 + g.phase) * 0.015;

      // trailing smoke
      for (const s of g.smokes) {
        s.sp.position.x = s.baseX + Math.sin(t * 0.8 + s.phase) * 0.22;
        s.sp.position.y = s.baseY + Math.sin(t * 0.65 + s.phase * 1.3) * 0.16;
        s.sp.material.opacity = (0.12 + 0.07 * Math.sin(t * 1.1 + s.phase)) * g.fade * (g.state === 'lurk' ? 0.7 : 1);
        s.sp.material.color.setHex(g.color).lerp(new THREE.Color(0xff8a3a), g.ward * 0.8);
      }
    }
  }

  function threatInfo(px, pz) {
    let nearest = null, nd = 1e9, wardingGhost = null, wardedDist = 1e9, hunting = 0;
    for (const g of ghosts) {
      if (!g.alive || !g.group.visible || g.fade < 0.2 || g.state === 'dormant' || g.state === 'banished') continue;
      const d = Math.hypot(g.pos.x - px, g.pos.z - pz);
      if (d < nd) { nd = d; nearest = g; }
      if (g.state === 'hunt' || g.stun > 0) hunting++;
      if (g.ward > 0.01) { if (d < wardedDist) { wardedDist = d; wardingGhost = g; } }
    }
    return { nearest, dist: nd, wardingGhost, wardingDist: wardedDist, hunting };
  }

  function reset() {
    for (const g of ghosts) {
      g.alive = true; g.state = 'dormant'; g.active = false; g.fade = 0; g.ward = 0; g.stun = 0; g.attackCd = 0; g.banishT = 0;
      g.returning = false; g.wakeDelay = 0; g.pos.copy(g.home); g.group.visible = false; g.group.position.set(g.home.x, 0, g.home.z);
      g.group.scale.setScalar(1); g.group.rotation.set(0, 0, 0);
      g.uniforms.uWard.value = 0; g.uniforms.uFade.value = 0;
    }
    events.length = 0;
  }

  return {
    ghosts, events, update, threatInfo, reset,
    get banishedCount() { return ghosts.filter(g => g.state === 'banished' || g.state === 'gone').length; },
  };
}
