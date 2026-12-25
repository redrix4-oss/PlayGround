/* ------------------------------------------------------------------ *
 *  EMBERWOOD MANOR — main game
 *  A first-person candlelit haunting built on Three.js.
 * ------------------------------------------------------------------ */

import '@fontsource/cinzel/latin-400.css';
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/cinzel/latin-900.css';
import '@fontsource/cinzel-decorative/latin-700.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import './style.css';

import * as THREE from 'three';
import { buildWorld, roomAt } from './world.js';
import { createHaunt } from './ghosts.js';
import { Soundscape } from './audio.js';
import { bookCoverTexture } from './textures.js';

const $ = (id) => document.getElementById(id);

/* ------------------------------------------------------------------ *
 *  Tunables
 * ------------------------------------------------------------------ */

const EYE_HEIGHT = 1.68;
const PLAYER_RADIUS = 0.34;
const WALK_SPEED = 3.25;
const SPRINT_SPEED = 5.0;
const RAISED_SPEED = 2.55;
const STRIKE_PITCH = 0.06;
const HEALTH_MAX = 100;
const GHOST_HIT = 34;
const WAX_MAX = 100;
const WAX_IDLE_DRAIN = 0.95;
const WAX_RAISED_DRAIN = 2.35;
const MATCHES_PER_BOOK = 4;
const SEALS_TOTAL = 6;
const DOOR_X = 0;
const DOOR_Z = 13.2;
const MOUSE_SENS = 0.0021;
const TOUCH_SENS_X = 0.0042;
const TOUCH_SENS_Y = 0.0036;
const START_X = 0;
const START_Z = 10.35;

const GHOST_NAMES = {
  librarian: 'The Librarian',
  countess: 'The Countess',
  pianist: 'The Pianist',
  scholar: 'The Scholar',
  steward: 'The Steward',
  gardener: 'The Gardener',
};

const PICKUP_COLORS = {
  library: '#1d4737',
  gallery: '#651d27',
  music: '#472a5b',
  study: '#203656',
  dining: '#5b1c21',
  conservatory: '#1d463f',
};

const PICKUP_ROT = [0.28, -0.32, 0.4, -0.22, 0.18, -0.36];

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (k) => k * k * (3 - 2 * k);
const prettyRoom = (label) => label.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const formatTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

/* ------------------------------------------------------------------ */

function boot() {
  const ui = {
    app: $('app'),
    canvas: $('scene'),
    hud: $('hud'),
    danger: $('danger'),
    flash: $('flash'),
    roomName: $('room-name'),
    sealPips: $('seal-pips'),
    sealCount: $('seal-count'),
    objective: $('objective'),
    healthFill: $('health-fill'),
    healthText: $('health-text'),
    healthBar: document.querySelector('.health-bar'),
    vitalsCard: document.querySelector('.vitals-card'),
    crosshair: $('crosshair'),
    toast: $('toast'),
    prompt: $('prompt'),
    promptKey: $('prompt-key'),
    promptText: $('prompt-text'),
    candleCard: document.querySelector('.candle-card'),
    candleState: $('candle-state'),
    waxFill: $('wax-fill'),
    waxBar: document.querySelector('.wax-bar'),
    waxText: $('wax-text'),
    matchCount: $('match-count'),
    matchLabel: $('match-label'),
    btnStart: $('btn-start'),
    btnPause: $('btn-pause'),
    btnMute: $('btn-mute'),
    btnMutePause: $('btn-mute-pause'),
    btnResume: $('btn-resume'),
    btnRestartPause: $('btn-restart-pause'),
    btnTitlePause: $('btn-title-pause'),
    btnAgainWin: $('btn-again-win'),
    btnTitleWin: $('btn-title-win'),
    btnAgainLose: $('btn-again-lose'),
    btnTitleLose: $('btn-title-lose'),
    btnTouchMatch: $('btn-touch-match'),
    btnTouchUse: $('btn-touch-use'),
    btnTouchRaise: $('btn-touch-raise'),
    joystick: $('joystick'),
    joystickKnob: $('joystick-knob'),
    screens: {
      title: $('screen-title'),
      pause: $('screen-pause'),
      win: $('screen-win'),
      lose: $('screen-lose'),
    },
    statTimeWin: $('stat-time-win'),
    statSpiritsWin: $('stat-spirits-win'),
    statSealsWin: $('stat-seals-win'),
    statTimeLose: $('stat-time-lose'),
    statSealsLose: $('stat-seals-lose'),
    statSpiritsLose: $('stat-spirits-lose'),
    fatal: $('fatal'),
    fatalText: $('fatal-text'),
  };

  const params = new URLSearchParams(window.location.search);
  const isTouch = params.has('touch')
    ? params.get('touch') !== '0'
    : window.matchMedia('(pointer: coarse)').matches ||
      (navigator.maxTouchPoints > 0 && window.matchMedia('(hover: none)').matches);
  document.body.classList.toggle('touch', isTouch);

  /* ---------------------------------------------------------------- *
   *  Renderer, scene, camera
   * ---------------------------------------------------------------- */

  let renderer;
  // Software rasterisers (SwiftShader, llvmpipe) chew through per-pixel lights
  // far slower than a GPU; start them at a lighter internal resolution and skip MSAA.
  const softwareGL = (() => {
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) return false;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
    } catch (err) {
      return false;
    }
  })();
  let renderScale = softwareGL ? 0.65 : 1;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: ui.canvas,
      antialias: !softwareGL,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
  } catch (err) {
    ui.fatal.classList.remove('hidden');
    ui.fatalText.textContent =
      'This browser could not start WebGL. Try a current version of Chrome, Firefox, Edge or Safari with hardware acceleration enabled.';
    throw err;
  }
  if (!renderer.capabilities.isWebGL2) {
    // three r180 still supports WebGL2 only; give a clear message
    ui.fatal.classList.remove('hidden');
    ui.fatalText.textContent = 'Emberwood needs WebGL 2. Please enable hardware acceleration or try another browser.';
    throw new Error('WebGL2 unavailable');
  }
  const maxDpr = softwareGL ? 0.9 : isTouch ? 1.35 : 1.75;
  const applyRenderScale = () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr) * renderScale);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  applyRenderScale();
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04050a);
  scene.fog = new THREE.FogExp2(0x070912, 0.019);

  const camera = new THREE.PerspectiveCamera(61, window.innerWidth / window.innerHeight, 0.045, 85);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const hemi = new THREE.HemisphereLight(0x3c4a72, 0x160e0a, 0.5);
  scene.add(hemi);

  /* ---------------------------------------------------------------- *
   *  World, haunt, pickups
   * ---------------------------------------------------------------- */

  const world = buildWorld(scene);
  const haunt = createHaunt(scene, world.ghostSpawns, world);
  const audio = new Soundscape();

  /* --- held candle viewmodel --- */
  const candleRig = new THREE.Group();
  candleRig.name = 'candleViewmodel';
  camera.add(candleRig);

  const rigBrass = new THREE.MeshStandardMaterial({ color: 0xb68b46, roughness: 0.32, metalness: 0.85 });
  const rigBrassDark = new THREE.MeshStandardMaterial({ color: 0x6b5028, roughness: 0.46, metalness: 0.8 });
  const rigWax = new THREE.MeshStandardMaterial({
    color: 0xe6d2a8,
    roughness: 0.56,
    emissive: 0xff8a2b,
    emissiveIntensity: 0,
  });
  const rigWick = new THREE.MeshStandardMaterial({ color: 0x120e0b, roughness: 0.9 });

  {
    const add = (geo, mat, x, y, z, rx = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.x = rx;
      m.rotation.z = rz;
      m.castShadow = false;
      m.receiveShadow = false;
      m.frustumCulled = false;
      candleRig.add(m);
      return m;
    };
    // chamberstick dish
    add(new THREE.CylinderGeometry(0.072, 0.088, 0.018, 26), rigBrass, 0, 0, 0);
    add(new THREE.TorusGeometry(0.077, 0.0085, 8, 28), rigBrass, 0, 0.012, 0, Math.PI / 2);
    add(new THREE.TorusGeometry(0.046, 0.0065, 8, 24), rigBrassDark, 0, 0.02, 0, Math.PI / 2);
    // finger loop
    add(new THREE.TorusGeometry(0.046, 0.008, 8, 24), rigBrass, -0.105, 0.004, 0.0);
    add(new THREE.SphereGeometry(0.013, 10, 8), rigBrassDark, -0.068, 0.01, 0);
    // stem + cup
    add(new THREE.CylinderGeometry(0.019, 0.03, 0.072, 14), rigBrass, 0, 0.055, 0);
    add(new THREE.TorusGeometry(0.026, 0.007, 8, 18), rigBrass, 0, 0.095, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.05, 0.036, 0.028, 20), rigBrass, 0, 0.112, 0);
    add(new THREE.TorusGeometry(0.05, 0.006, 8, 24), rigBrassDark, 0, 0.124, 0, Math.PI / 2);
    // candle stub
    add(new THREE.CylinderGeometry(0.031, 0.035, 0.19, 20), rigWax, 0, 0.223, 0);
    const melt = add(new THREE.SphereGeometry(0.033, 16, 10), rigWax, 0, 0.316, 0);
    melt.scale.set(1, 0.42, 1);
    // drips
    add(new THREE.CylinderGeometry(0.006, 0.009, 0.08, 7), rigWax, 0.027, 0.268, 0.012);
    add(new THREE.SphereGeometry(0.009, 8, 6), rigWax, 0.027, 0.226, 0.012);
    add(new THREE.CylinderGeometry(0.005, 0.008, 0.055, 7), rigWax, -0.024, 0.288, -0.016);
    // wick
    add(new THREE.CylinderGeometry(0.0032, 0.004, 0.032, 6), rigWick, 0, 0.347, 0, 0.08);
  }

  const rigFlameMat = new THREE.SpriteMaterial({
    map: world.FX.flame,
    color: 0xffe0b0,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const rigFlame = new THREE.Sprite(rigFlameMat);
  rigFlame.position.set(0, 0.372, 0);
  rigFlame.scale.set(0.082, 0.158, 1);
  rigFlame.frustumCulled = false;
  candleRig.add(rigFlame);

  const rigGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: world.FX.glow,
      color: 0xff9c44,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      toneMapped: false,
    })
  );
  rigGlow.position.copy(rigFlame.position);
  rigGlow.scale.setScalar(0.56);
  rigGlow.frustumCulled = false;
  candleRig.add(rigGlow);

  candleRig.position.set(0.33, -0.405, -0.6);
  candleRig.visible = false;

  const candleLight = new THREE.PointLight(0xffb36a, 0, 9.5, 2);
  scene.add(candleLight);

  /* --- matchbook pickups --- */
  const pickups = [];
  {
    const stickGeo = new THREE.CylinderGeometry(0.0055, 0.0065, 0.25, 6);
    const headGeo = new THREE.SphereGeometry(0.015, 8, 6);
    const coverGeo = new THREE.BoxGeometry(0.33, 0.036, 0.225);
    const pagesGeo = new THREE.BoxGeometry(0.318, 0.028, 0.216);
    const topGeo = new THREE.PlaneGeometry(0.305, 0.212);
    const ringGeo = new THREE.RingGeometry(0.31, 0.345, 44);
    const stickMat = new THREE.MeshStandardMaterial({ color: 0xd8bd92, roughness: 0.8, emissive: 0x2b1c0c, emissiveIntensity: 0.25 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0x8d2d1d, roughness: 0.55, emissive: 0x7a1f0a, emissiveIntensity: 0.85 });

    world.matchSpawns.forEach((def, index) => {
      const roomId = roomAt(def.pos.x, def.pos.z).id;
      const color = PICKUP_COLORS[roomId] || '#4a1b1e';
      const coverTex = bookCoverTexture({ seed: 240 + index * 13, color, title: true });
      const group = new THREE.Group();
      group.position.copy(def.pos);
      group.rotation.y = PICKUP_ROT[index % PICKUP_ROT.length];
      scene.add(group);

      const book = new THREE.Group();
      group.add(book);

      const sideMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(color).multiplyScalar(0.72),
        roughness: 0.72,
      });
      const coverMesh = new THREE.Mesh(coverGeo, sideMat);
      coverMesh.position.y = 0.023;
      book.add(coverMesh);
      const pagesMesh = new THREE.Mesh(pagesGeo, world.MAT.paper);
      pagesMesh.position.set(0.006, 0.022, 0.002);
      book.add(pagesMesh);
      const topMat = new THREE.MeshStandardMaterial({
        map: coverTex,
        roughness: 0.64,
        metalness: 0.1,
        emissive: 0xffffff,
        emissiveMap: coverTex,
        emissiveIntensity: 0.34,
      });
      const topMesh = new THREE.Mesh(topGeo, topMat);
      topMesh.rotation.x = -Math.PI / 2;
      topMesh.position.y = 0.0425;
      book.add(topMesh);

      for (let k = 0; k < 3; k++) {
        const mg = new THREE.Group();
        mg.position.set(0.03 + k * 0.012, 0.014, 0.155 + k * 0.038);
        mg.rotation.y = -0.3 + k * 0.12;
        const stick = new THREE.Mesh(stickGeo, stickMat);
        stick.rotation.z = Math.PI / 2;
        mg.add(stick);
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.x = 0.135;
        mg.add(head);
        book.add(mg);
      }

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffc36a,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.008;
      group.add(ring);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: world.FX.glow,
          color: 0xffc46a,
          transparent: true,
          opacity: 0.36,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        })
      );
      glow.position.set(0, 0.24, 0);
      glow.scale.set(1.05, 1.05, 1);
      group.add(glow);

      const sparkle = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: world.FX.glow,
          color: 0xfff0cc,
          transparent: true,
          opacity: 0.75,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        })
      );
      sparkle.position.set(0.1, 0.42, 0.02);
      sparkle.scale.setScalar(0.2);
      group.add(sparkle);

      pickups.push({
        def,
        group,
        book,
        ring,
        glow,
        sparkle,
        topMat,
        taken: false,
        x: def.pos.x,
        z: def.pos.z,
        baseY: def.pos.y,
        baseRot: group.rotation.y,
        phase: index * 1.73 + 0.4,
        label: def.room,
        roomId,
      });
    });
  }

  /* --- transient glow bursts --- */
  const bursts = [];
  function spawnBurst(x, y, z, color = 0xffc46a, size = 2.2) {
    const mat = new THREE.SpriteMaterial({
      map: world.FX.glow,
      color,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(x, y, z);
    sp.scale.setScalar(0.3);
    scene.add(sp);
    bursts.push({ sprite: sp, life: 0, max: 0.62, size });
  }
  function updateBursts(dt) {
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life += dt;
      const k = Math.min(1, b.life / b.max);
      b.sprite.scale.setScalar(0.3 + (b.size - 0.3) * (1 - Math.pow(1 - k, 2)));
      b.sprite.material.opacity = 0.85 * (1 - k);
      if (k >= 1) {
        scene.remove(b.sprite);
        b.sprite.material.dispose();
        bursts.splice(i, 1);
      }
    }
  }
  function clearBursts() {
    for (const b of bursts) {
      scene.remove(b.sprite);
      b.sprite.material.dispose();
    }
    bursts.length = 0;
  }

  /* --- seal pips --- */
  const pips = [];
  for (let i = 0; i < SEALS_TOTAL; i++) {
    const pip = document.createElement('span');
    pip.className = 'seal-pip';
    ui.sealPips.appendChild(pip);
    pips.push(pip);
  }

  /* ---------------------------------------------------------------- *
   *  State
   * ---------------------------------------------------------------- */

  let state = 'title';
  let currentRoom = null;
  let currentRoomId = null;
  let elapsed = 0;
  let seals = 0;
  let matches = 0;
  let health = HEALTH_MAX;
  let wax = WAX_MAX;
  let candleLit = false;
  let banished = 0;
  let unlocked = false;
  let opening = false;
  let invuln = 0;
  let lastHurt = -99;
  let shake = 0;
  let wardHintShown = false;
  let seenGhosts = new Set();
  let muted = false;
  let wardingActive = false;
  let sprinting = false;
  let raiseE = 0;
  let deathT = 0;
  let deathPitch = 0;
  let worldT = 0;
  let actualSpeed = 0;
  let stepAccum = 0;
  let bobPhase = 0;
  let bobAmt = 0;
  let pausedAt = -1e9;
  let debugRaise = false;

  const player = { x: START_X, z: START_Z, yaw: 0, pitch: 0 };
  const vel = { x: 0, z: 0 };
  const knock = { x: 0, z: 0 };
  const viewSway = { x: 0, y: 0 };
  const playerPosVec = new THREE.Vector3();

  const keys = new Set();
  let keyRaise = false;
  let mouseRaise = false;
  let touchRaiseHeld = false;
  const input = { joyX: 0, joyY: 0 };

  /* ---------------------------------------------------------------- *
   *  Messages
   * ---------------------------------------------------------------- */

  const messageQueue = [];
  let msgTimer = 0;

  function say(text, dur = 3.0, tone = '', urgent = false, key = '') {
    if (urgent) {
      // urgent feedback cuts in: drop stale chatter that has not been shown yet,
      // but keep any urgent lines already queued in the same burst
      for (let i = messageQueue.length - 1; i >= 0; i--) {
        if (!messageQueue[i].urgent) messageQueue.splice(i, 1);
      }
      if (msgTimer > 0.4) msgTimer = 0.32;
    }
    // A newer line of the same kind replaces one still waiting to be shown, so
    // rapid pickups never replay stale lines seconds late.
    if (key) {
      for (let i = messageQueue.length - 1; i >= 0; i--) {
        if (messageQueue[i].key === key) messageQueue.splice(i, 1);
      }
    }
    messageQueue.push({ text, dur, tone, urgent: !!urgent, key });
  }

  function clearMessages() {
    messageQueue.length = 0;
    msgTimer = 0;
    ui.toast.textContent = '';
    ui.toast.className = '';
  }

  function updateMessages(dt) {
    if (msgTimer > 0) msgTimer -= dt;
    if (msgTimer <= 0) {
      if (messageQueue.length) {
        const m = messageQueue.shift();
        ui.toast.textContent = m.text;
        ui.toast.className = 'show' + (m.tone ? ' ' + m.tone : '');
        msgTimer = m.dur;
      } else if (ui.toast.classList.contains('show')) {
        ui.toast.className = '';
      }
    }
  }

  /* ---------------------------------------------------------------- *
   *  Screen flashes
   * ---------------------------------------------------------------- */

  const flashAnim = { current: null };
  const FLASH_BG = {
    red: 'radial-gradient(ellipse at 50% 50%, rgba(170,20,16,0) 30%, rgba(180,24,18,0.82) 100%)',
    gold: 'radial-gradient(ellipse at 50% 50%, rgba(255,210,130,0.32) 0%, rgba(255,170,70,0.5) 55%, rgba(120,50,10,0.6) 100%)',
    warm: 'radial-gradient(ellipse at 50% 60%, rgba(255,214,150,0.35), rgba(255,160,60,0.2) 60%, rgba(0,0,0,0) 100%)',
  };
  function flash(kind, strength = 0.6) {
    ui.flash.style.background = FLASH_BG[kind] || FLASH_BG.warm;
    if (flashAnim.current) flashAnim.current.cancel();
    flashAnim.current = ui.flash.animate(
      [{ opacity: strength }, { opacity: strength * 0.55, offset: 0.3 }, { opacity: 0 }],
      { duration: 720, easing: 'ease-out' }
    );
  }

  /* ---------------------------------------------------------------- *
   *  Screens
   * ---------------------------------------------------------------- */

  function showScreen(name) {
    for (const key of Object.keys(ui.screens)) {
      ui.screens[key].classList.toggle('active', key === name);
    }
  }
  function hideScreens() {
    for (const key of Object.keys(ui.screens)) ui.screens[key].classList.remove('active');
  }

  /* ---------------------------------------------------------------- *
   *  HUD
   * ---------------------------------------------------------------- */

  const cache = {};
  function setText(el, key, value) {
    if (cache[key] !== value) {
      cache[key] = value;
      el.textContent = value;
    }
  }
  function setWidth(el, key, value) {
    if (cache[key] !== value) {
      cache[key] = value;
      el.style.width = value;
    }
  }
  function setClass(el, key, cls, on) {
    const k = key + '|' + cls;
    const v = !!on;
    if (cache[k] !== v) {
      cache[k] = v;
      el.classList.toggle(cls, v);
    }
  }

  function updateSealsHud() {
    for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('lit', i < seals);
    ui.sealCount.textContent =
      seals === 0 ? '0 of 6 seals' : `${seals} of 6 ${seals === 1 ? 'seal' : 'seals'}`;
    let obj;
    if (opening) obj = 'Step through the doors into the dawn.';
    else if (seals >= SEALS_TOTAL) obj = 'The doors are unbound. Return to the front doors.';
    else if (seals === 0) obj = 'Find the matchbooks hidden in the six haunted rooms.';
    else obj = `${SEALS_TOTAL - seals} ${SEALS_TOTAL - seals === 1 ? 'seal' : 'seals'} remain. Search the haunted rooms.`;
    ui.objective.textContent = obj;
    ui.objective.classList.toggle('gold', !!(opening || seals >= SEALS_TOTAL));
  }

  function updateRoomHud(room) {
    const pretty = prettyRoom(room.label);
    ui.roomName.textContent = pretty;
    ui.roomName.classList.remove('room-enter');
    // restart the little entrance animation
    void ui.roomName.offsetWidth;
    ui.roomName.classList.add('room-enter');
  }

  const promptCache = { text: null, key: null, locked: null, focus: null };
  function computeFocus() {
    if (state !== 'playing') return null;
    let best = null;
    for (const pk of pickups) {
      if (pk.taken) continue;
      const d = Math.hypot(pk.x - player.x, pk.z - player.z);
      if (d < 2.1 && (!best || d < best.d)) best = { type: 'match', pickup: pk, d };
    }
    const dd = Math.hypot(player.x - DOOR_X, player.z - DOOR_Z);
    if (!opening && player.z > 11.72 && Math.abs(player.x) < 2.4 && dd < 2.95) {
      if (!best) best = { type: 'door', d: dd };
    }
    return best;
  }

  function updateHud() {
    // vitality
    const hp = clamp(health, 0, HEALTH_MAX);
    setWidth(ui.healthFill, 'hpw', `${Math.round(hp * 2) / 2}%`);
    const hpText = hp <= 0 ? 'Gone' : hp < 28 ? 'Failing' : hp < 55 ? 'Shaken' : hp < 80 ? 'Uneasy' : 'Steady';
    setText(ui.healthText, 'hpt', hpText);
    setClass(ui.vitalsCard, 'vitals', 'low', hp < 35);

    // candle
    const waxPct = clamp(wax, 0, WAX_MAX);
    setWidth(ui.waxFill, 'waxw', `${Math.round(waxPct * 2) / 2}%`);
    const held = isRaiseHeld();
    let cState;
    if (!candleLit) cState = waxPct <= 0.5 ? 'Burnt out' : 'Unlit';
    else if (wardingActive) cState = 'Banishing';
    else if (held) cState = 'Raised';
    else cState = 'Burning';
    setText(ui.candleState, 'cstate', cState);
    setText(ui.waxText, 'waxtext', waxPct <= 0 && !candleLit ? 'Wax spent' : `Wax ${Math.ceil(waxPct)}%`);
    setText(ui.matchCount, 'matches', String(matches));
    setText(ui.matchLabel, 'matchlabel', matches === 1 ? 'match' : 'matches');
    setClass(ui.candleCard, 'candle', 'lit', candleLit);
    setClass(ui.candleCard, 'candle', 'low', candleLit && waxPct < 27);
    setClass(ui.candleCard, 'candle', 'warding', candleLit && wardingActive);
    setClass(ui.candleCard, 'candle', 'empty', !candleLit && waxPct <= 0.5);

    // focus prompt
    const focus = computeFocus();
    let keyText = '';
    let text = '';
    let locked = false;
    if (focus) {
      if (focus.type === 'match') {
        keyText = isTouch ? 'USE' : 'E';
        text = isTouch ? 'Take the matchbook' : `Take the matchbook — ${prettyRoom(focus.pickup.label)}`;
      } else {
        keyText = isTouch ? 'USE' : 'E';
        if (!unlocked) {
          locked = true;
          text = isTouch
            ? `Sealed — ${SEALS_TOTAL - seals} of 6 sigils remain`
            : `Sealed — ${SEALS_TOTAL - seals} of 6 sigils remain`;
        } else {
          text = 'Open the front doors';
        }
      }
    }
    const show = !!focus;
    const focusTag = focus ? focus.type + (focus.pickup ? ':' + focus.pickup.def.id : '') : '';
    if (cache.promptShow !== show) {
      cache.promptShow = show;
      ui.prompt.classList.toggle('hidden', !show);
    }
    if (promptCache.text !== text || promptCache.key !== keyText || promptCache.locked !== locked) {
      promptCache.text = text;
      promptCache.key = keyText;
      promptCache.locked = locked;
      ui.promptText.textContent = text;
      ui.promptKey.textContent = keyText;
      ui.promptKey.classList.toggle('locked', locked);
    }
    if (promptCache.focus !== focusTag) {
      promptCache.focus = focusTag;
      ui.crosshair.classList.toggle('focus', show);
      ui.btnTouchUse.classList.toggle('ready', show);
    }
    ui.crosshair.classList.toggle('ward', candleLit && held && !show);
  }

  /* ---------------------------------------------------------------- *
   *  Input helpers
   * ---------------------------------------------------------------- */

  function isRaiseHeld() {
    return keyRaise || mouseRaise || touchRaiseHeld || debugRaise;
  }

  function clearInputs() {
    keys.clear();
    keyRaise = false;
    mouseRaise = false;
    touchRaiseHeld = false;
    debugRaise = false;
    input.joyX = 0;
    input.joyY = 0;
    mouseDrag = null;
    lookPointer = null;
    if (ui.joystick) {
      ui.joystick.classList.remove('active');
      ui.joystickKnob.style.transform = 'translate(0px, 0px)';
    }
    if (ui.btnTouchRaise) ui.btnTouchRaise.classList.remove('active');
  }

  function applyLook(dx, dy, sx, sy) {
    if (!dx && !dy) return;
    player.yaw -= dx * sx;
    player.pitch = clamp(player.pitch - dy * sy, -1.12, 1.12);
    viewSway.x = clamp(viewSway.x + dx, -70, 70);
    viewSway.y = clamp(viewSway.y + dy, -70, 70);
  }

  /* ---------------------------------------------------------------- *
   *  Pointer lock
   * ---------------------------------------------------------------- */

  let hadPointerLock = false;
  let lockCycleStart = 0;
  function requestLock() {
    if (isTouch) return;
    if (!ui.canvas.requestPointerLock) return;
    lockCycleStart = performance.now();
    try {
      const p = ui.canvas.requestPointerLock();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (err) {
      /* pointer lock unavailable — drag-to-look fallback remains */
    }
  }
  function exitLock() {
    if (document.pointerLockElement === ui.canvas && document.exitPointerLock) {
      try {
        document.exitPointerLock();
      } catch (err) {
        /* ignore */
      }
    }
  }
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === ui.canvas;
    if (locked) {
      hadPointerLock = true;
      return;
    }
    if (hadPointerLock && state === 'playing' && !isTouch) {
      hadPointerLock = false;
      pauseGame();
    }
  });
  document.addEventListener('pointerlockerror', () => {
    /* stay playable with click-and-drag look */
  });

  /* ---------------------------------------------------------------- *
   *  Core gameplay actions
   * ---------------------------------------------------------------- */

  function updatePromptNow() {
    // force prompt refresh on the next HUD pass
    promptCache.text = null;
  }

  function strikeMatch() {
    if (state !== 'playing') return;
    if (candleLit) {
      say('Your candle already burns.', 1500, '', true);
      return;
    }
    if (matches <= 0) {
      audio.uiClick();
      say('No matches. Search the haunted rooms.', 2300, 'danger', true);
      return;
    }
    matches -= 1;
    const fresh = wax < 34;
    if (fresh) wax = 70;
    candleLit = true;
    audio.relight();
    flash('warm', 0.3);
    shake = Math.max(shake, 0.08);
    say(fresh && wax <= 70 ? 'A fresh stub catches. Keep it close.' : 'The wick catches. Keep it close.', 2400, 'gold', true);
    updateHud();
  }

  function takeMatchbook(pk) {
    if (!pk || pk.taken) return;
    pk.taken = true;
    pk.group.visible = false;
    seals = Math.min(SEALS_TOTAL, seals + 1);
    matches += MATCHES_PER_BOOK;
    health = Math.min(HEALTH_MAX, health + 22);
    world.doors.setSeal(seals);
    spawnBurst(pk.x, pk.baseY + 0.35, pk.z, 0xffcf80, 2.4);
    spawnBurst(pk.x, pk.baseY + 0.1, pk.z, 0xff9a3d, 1.6);
    shake = Math.max(shake, 0.16);
    if (seals >= SEALS_TOTAL) {
      unlocked = true;
      audio.sealBreak();
      flash('gold', 0.5);
      say('The sixth seal breaks. The front doors stand unbound.', 3900, 'gold', true, 'pickup');
      say('Return to the foyer and open the doors.', 3400, 'gold', true, 'guide');
    } else {
      audio.pickup();
      flash('gold', 0.22);
      const left = SEALS_TOTAL - seals;
      say(`Matchbook taken — ${prettyRoom(pk.label)}. ${left} ${left === 1 ? 'seal' : 'seals'} remain.`, 2800, '', true, 'pickup');
      if (!candleLit && seals === 1) {
        say(
          isTouch
            ? 'Tap STRIKE to light your candle. Hold RAISE to burn back spirits.'
            : 'Press R to light your candle. Hold RMB or F to raise it at spirits.',
          4200,
          '',
          true,
          'guide'
        );
      }
    }
    updateSealsHud();
    updateHud();
  }

  function tryOpenDoors() {
    if (!unlocked) {
      audio.waxLow();
      shake = Math.max(shake, 0.14);
      const left = SEALS_TOTAL - seals;
      say(
        `The doors are bound by ${left} wax ${left === 1 ? 'seal' : 'seals'}.`,
        2400,
        'danger',
        true
      );
      return;
    }
    if (opening) return;
    opening = true;
    world.doors.unlock();
    audio.doorOpen();
    flash('warm', 0.32);
    shake = Math.max(shake, 0.18);
    say('Dawn pours through the doorway. Step into the light.', 4200, 'gold', true);
    updateSealsHud();
  }

  function tryInteract() {
    if (state !== 'playing') return;
    const focus = computeFocus();
    if (!focus) return;
    if (focus.type === 'match') takeMatchbook(focus.pickup);
    else if (focus.type === 'door') tryOpenDoors();
  }

  function handleGhostEvents() {
    for (const ev of haunt.events) {
      const name = GHOST_NAMES[ev.ghost.id] || 'A spirit';
      if (ev.type === 'wake') {
        if (!seenGhosts.has(ev.ghost.id)) {
          seenGhosts.add(ev.ghost.id);
          say(`${name} stirs in the dark...`, 2500, 'danger');
        }
      } else if (ev.type === 'hunt') {
        if (candleLit && !wardHintShown) {
          wardHintShown = true;
          say(
            isTouch ? 'Hold RAISE to burn the spirit back!' : 'Hold RMB or F to raise your candle!',
            3000,
            'danger',
            true
          );
        }
      } else if (ev.type === 'wardStart') {
        audio.wardStart();
        wardHintShown = true;
        shake = Math.max(shake, 0.1);
      } else if (ev.type === 'banish') {
        banished += 1;
        audio.banish();
        flash('gold', 0.68);
        shake = Math.max(shake, 0.36);
        spawnBurst(ev.ghost.pos.x, 1.3, ev.ghost.pos.z, 0xffd28a, 3.4);
        say(`${name} is banished to ash.`, 2800, 'gold', true);
      } else if (ev.type === 'attack') {
        if (invuln <= 0) {
          audio.attack();
          health = Math.max(0, health - GHOST_HIT);
          invuln = 0.9;
          lastHurt = elapsed;
          knock.x = (ev.dirX || 0) * 6.4;
          knock.z = (ev.dirZ || 0) * 6.4;
          shake = Math.max(shake, 0.64);
          flash('red', 0.68);
          if (health <= 0) {
            loseGame();
            break;
          }
          say('The cold claws through you. Raise your candle!', 2500, 'danger', true);
        }
      }
    }
    haunt.events.length = 0;
  }

  /* ---------------------------------------------------------------- *
   *  Run lifecycle
   * ---------------------------------------------------------------- */

  function resetRun() {
    player.x = START_X;
    player.z = START_Z;
    player.yaw = 0;
    player.pitch = 0;
    vel.x = 0;
    vel.z = 0;
    knock.x = 0;
    knock.z = 0;
    viewSway.x = 0;
    viewSway.y = 0;

    elapsed = 0;
    seals = 0;
    matches = 0;
    health = HEALTH_MAX;
    wax = WAX_MAX;
    candleLit = false;
    banished = 0;
    unlocked = false;
    opening = false;
    invuln = 0;
    lastHurt = -99;
    shake = 0;
    wardingActive = false;
    sprinting = false;
    raiseE = 0;
    actualSpeed = 0;
    stepAccum = 0;
    bobPhase = 0;
    bobAmt = 0;
    wardHintShown = false;
    seenGhosts = new Set();
    currentRoom = null;
    currentRoomId = null;
    deathT = 0;

    clearInputs();
    clearMessages();
    clearBursts();
    cache.promptShow = undefined;
    promptCache.text = null;
    promptCache.key = null;
    promptCache.locked = null;
    promptCache.focus = null;
    for (const k of Object.keys(cache)) delete cache[k];

    haunt.reset();
    for (const pk of pickups) {
      pk.taken = false;
      pk.group.visible = true;
    }

    // reset the front doors and their seal collider
    const doors = world.doors;
    doors.open = 0;
    doors.targetOpen = 0;
    doors.left.rotation.y = 0;
    doors.right.rotation.y = 0;
    doors.dawnLight.intensity = 0;
    doors.mist.material.opacity = 0.2;
    doors.sigilMat.opacity = 0.55;
    doors.setSeal(0);
    if (doors.removed) {
      doors.removed = false;
      if (!world.colliders.includes(doors.frontCollider)) world.colliders.push(doors.frontCollider);
    }

    candleRig.visible = false;
    candleLight.intensity = 0;
    rigFlame.visible = false;
    rigGlow.visible = false;
    rigWax.emissiveIntensity = 0;
    candleRig.position.set(0.33, -0.405, -0.6);

    ui.danger.style.opacity = '0';
    ui.prompt.classList.add('hidden');
    cache.promptShow = false;
    ui.crosshair.classList.remove('focus', 'ward');
    updateSealsHud();
  }

  function startRun() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    resetRun();
    state = 'playing';
    ui.app.dataset.state = 'playing';
    hideScreens();
    ui.hud.classList.remove('hidden');
    candleRig.visible = true;
    audio.init();
    audio.setPaused(false);
    audio.startAmbience();
    if (!isTouch) requestLock();
    updateHud();
    say('The doors seal behind you. Find the matchbooks hidden in the rooms.', 3600);
    say(
      isTouch
        ? 'Use the left stick to move, drag to look, and USE to take what glows.'
        : 'WASD to move · E to take what glows · R to strike a match.',
      4000
    );
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    ui.app.dataset.state = 'paused';
    clearInputs();
    ui.btnTouchRaise.classList.remove('active');
    pausedAt = performance.now();
    audio.setPaused(true);
    audio.uiClick();
    exitLock();
    showScreen('pause');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }

  function resumeGame() {
    if (state !== 'paused') return;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    state = 'playing';
    ui.app.dataset.state = 'playing';
    audio.setPaused(false);
    audio.uiClick();
    hideScreens();
    if (!isTouch) requestLock();
  }

  function backToTitle() {
    resetRun();
    state = 'title';
    ui.app.dataset.state = 'title';
    exitLock();
    hadPointerLock = false;
    audio.setPaused(true);
    ui.hud.classList.add('hidden');
    candleRig.visible = false;
    candleLight.intensity = 0;
    showScreen('title');
  }

  function fillStats(kind) {
    const t = formatTime(elapsed);
    const spirits = `${banished} / ${SEALS_TOTAL}`;
    const sealText = `${seals} / ${SEALS_TOTAL}`;
    if (kind === 'win') {
      ui.statTimeWin.textContent = t;
      ui.statSpiritsWin.textContent = spirits;
      ui.statSealsWin.textContent = sealText;
    } else {
      ui.statTimeLose.textContent = t;
      ui.statSealsLose.textContent = sealText;
      ui.statSpiritsLose.textContent = spirits;
    }
  }

  function winGame() {
    if (state !== 'playing') return;
    state = 'won';
    ui.app.dataset.state = 'won';
    clearInputs();
    exitLock();
    audio.win();
    fillStats('win');
    candleRig.visible = false;
    candleLight.intensity = 0;
    ui.hud.classList.add('hidden');
    ui.danger.style.opacity = '0';
    flash('warm', 0.85);
    showScreen('win');
  }

  function loseGame() {
    if (state !== 'playing') return;
    state = 'lost';
    ui.app.dataset.state = 'lost';
    clearInputs();
    exitLock();
    audio.setPaused(false);
    audio.lose();
    fillStats('lose');
    deathT = 0;
    deathPitch = player.pitch;
    ui.hud.classList.add('hidden');
    ui.danger.style.opacity = '0';
    showScreen('lose');
  }

  function toggleMute() {
    muted = !muted;
    audio.setMuted(muted);
    document.body.classList.toggle('muted', muted);
    ui.btnMute.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
    ui.btnMute.title = `${muted ? 'Unmute sound' : 'Mute sound'} (M)`;
    ui.btnMutePause.textContent = `Sound: ${muted ? 'Off' : 'On'}`;
    if (!muted) audio.uiClick();
  }

  /* ---------------------------------------------------------------- *
   *  Simulation — movement, candle, camera
   * ---------------------------------------------------------------- */

  function resolveAxis(axis, delta) {
    const r = PLAYER_RADIUS;
    const cols = world.colliders;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (player.x > c.minX - r && player.x < c.maxX + r && player.z > c.minZ - r && player.z < c.maxZ + r) {
        if (axis === 'x') player.x = delta > 0 ? c.minX - r : c.maxX + r;
        else player.z = delta > 0 ? c.minZ - r : c.maxZ + r;
      }
    }
  }

  function surfaceAt(x, z) {
    const id = roomAt(x, z).id;
    if (id === 'hall' || id === 'foyer' || id === 'gallery') return 'marble';
    if (id === 'conservatory') return 'tile';
    return 'wood';
  }

  function updateMovement(dt) {
    let fwd =
      (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
    let str =
      (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    fwd += input.joyY;
    str += input.joyX;
    const rawMag = Math.hypot(fwd, str);
    if (rawMag > 1) {
      fwd /= rawMag;
      str /= rawMag;
    }
    const held = isRaiseHeld();
    const keySprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
    sprinting = keySprint && rawMag > 0.55 && fwd > 0.1 && !held;
    const speed = held ? RAISED_SPEED : sprinting ? SPRINT_SPEED : WALK_SPEED;
    const sy = Math.sin(player.yaw);
    const cy = Math.cos(player.yaw);
    const wishX = (-sy * fwd + cy * str) * speed;
    const wishZ = (-cy * fwd - sy * str) * speed;
    const k = 1 - Math.exp(-dt * (rawMag > 0.02 ? 11 : 14));
    vel.x += (wishX - vel.x) * k;
    vel.z += (wishZ - vel.z) * k;
    knock.x *= Math.exp(-dt * 5.4);
    knock.z *= Math.exp(-dt * 5.4);

    const prevX = player.x;
    const prevZ = player.z;
    const dx = (vel.x + knock.x) * dt;
    const dz = (vel.z + knock.z) * dt;
    if (dx !== 0) {
      player.x += dx;
      resolveAxis('x', dx);
    }
    if (dz !== 0) {
      player.z += dz;
      resolveAxis('z', dz);
    }
    // stay inside the manor's overall footprint
    player.x = clamp(player.x, -15.35, 15.35);
    player.z = clamp(player.z, -13.1, 15.1);

    // doors bar the threshold while they swing open
    if (opening && world.doors.open < 0.58 && Math.abs(player.x) < 1.95 && player.z > 13.36) {
      player.z = 13.36;
    }

    actualSpeed = Math.hypot(player.x - prevX, player.z - prevZ) / Math.max(dt, 0.0001);
    if (rawMag > 0.08 && actualSpeed > 0.35) {
      stepAccum += actualSpeed * dt;
      const stride = sprinting ? 2.15 : 1.62;
      if (stepAccum > stride) {
        stepAccum -= stride;
        audio.footstep(surfaceAt(player.x, player.z));
      }
    } else {
      stepAccum = Math.min(stepAccum, 0.5);
    }
  }

  function updateCameraPose(dt, t) {
    const target = actualSpeed > 0.4 && Math.hypot(vel.x, vel.z) > 0.5 ? clamp(actualSpeed / WALK_SPEED, 0, 1.35) : 0;
    bobAmt += (target - bobAmt) * Math.min(1, dt * 8.5);
    if (bobAmt > 0.015) bobPhase += dt * (5.2 + Math.min(actualSpeed, SPRINT_SPEED) * 1.35);
    const bobY = Math.sin(bobPhase * 2) * 0.022 * bobAmt;
    const bobX = Math.cos(bobPhase) * 0.016 * bobAmt;
    const sy = Math.sin(player.yaw);
    const cy = Math.cos(player.yaw);
    const sh = shake * 0.06;
    const shX = Math.sin(t * 47.3) * sh;
    const shY = Math.sin(t * 53.7 + 1.7) * sh;
    camera.position.set(player.x + bobX * cy + shX * 0.4, EYE_HEIGHT + bobY + shY * 0.22, player.z - bobX * sy + shY * 0.4);
    camera.rotation.set(
      player.pitch + shY * 0.8,
      player.yaw + shX * 0.55,
      Math.sin(bobPhase) * 0.0035 * bobAmt + shX * 0.3
    );
    const targetFov = 67 + (sprinting && bobAmt > 0.7 ? 5.5 : 0) + raiseE * 1.5;
    if (Math.abs(camera.fov - targetFov) > 0.01) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6);
      camera.updateProjectionMatrix();
    }
  }

  function updateCandle(dt, t) {
    const held = isRaiseHeld();
    raiseE += ((held ? 1 : 0) - raiseE) * Math.min(1, dt * (held ? 10 : 7));

    if (candleLit) {
      wax -= dt * (held ? WAX_RAISED_DRAIN : WAX_IDLE_DRAIN) * (wardingActive ? 1.15 : 1);
      if (wax <= 0) {
        wax = 0;
        candleLit = false;
        audio.waxLow();
        say('The candle gutters out. Strike another match.', 2900, 'danger', true);
      }
    }

    const e = smooth(clamp(raiseE, 0, 1));
    const swayDecay = Math.exp(-dt * 7);
    viewSway.x *= swayDecay;
    viewSway.y *= swayDecay;

    const idleX = Math.sin(bobPhase) * 0.011 * bobAmt;
    const idleY = -Math.abs(Math.cos(bobPhase)) * 0.013 * bobAmt + Math.sin(t * 1.35) * 0.0035;
    const wardJit = wardingActive ? Math.sin(t * 58) * 0.0045 : 0;
    candleRig.position.set(
      lerp(0.33, 0.105, e) + idleX - viewSway.x * 0.00038 + wardJit,
      lerp(-0.405, -0.292, e) + idleY + viewSway.y * 0.00032,
      lerp(-0.6, -0.505, e)
    );
    candleRig.rotation.set(
      0.09 + Math.sin(t * 0.8) * 0.012 + (1 - e) * 0.02,
      -0.24 + e * 0.21,
      0.055 - e * 0.055 + Math.sin(bobPhase) * 0.009 * bobAmt + wardJit * 1.4
    );

    const flickV =
      0.9 + 0.1 * Math.sin(t * 15.7) + 0.06 * Math.sin(t * 27.3 + 1.1) + 0.04 * Math.sin(t * 43.1 + 0.4);

    if (candleLit) {
      const grow = 1 + e * 0.22 + (wardingActive ? 0.28 : 0);
      rigFlame.visible = true;
      rigGlow.visible = true;
      rigFlame.scale.set(0.082 * grow * (1 + 0.06 * Math.sin(t * 19.1)), 0.158 * grow * flickV, 1);
      rigFlame.position.set(Math.sin(t * 12.1) * 0.004, 0.372 + Math.sin(t * 18.3) * 0.004, 0);
      rigGlow.position.copy(rigFlame.position);
      rigGlow.scale.setScalar((0.52 + 0.1 * flickV) * grow);
      rigGlow.material.opacity = (0.3 + 0.1 * flickV) * (wardingActive ? 1.35 : 1);
      rigFlameMat.color.setHex(wardingActive ? 0xfff0cc : 0xffe0b0);
      rigWax.emissiveIntensity = 0.15 + 0.07 * flickV + e * 0.08;

      const base = 17.5 * (1 + e * 0.72) * (wardingActive ? 1.18 : 1);
      candleLight.intensity =
        base * (0.88 + 0.08 * Math.sin(t * 13.1) + 0.05 * Math.sin(t * 23.7 + 1.3) + 0.03 * Math.sin(t * 41.3));
      candleLight.distance = lerp(9.5, 12.5, e);
      candleLight.color.setHex(wardingActive ? 0xffc98a : 0xffb36a);
    } else {
      rigFlame.visible = false;
      rigGlow.visible = false;
      rigWax.emissiveIntensity = 0;
      candleLight.intensity = 0;
    }
  }

  function updatePickupVisuals(dt, t) {
    for (const pk of pickups) {
      if (pk.taken) continue;
      pk.group.position.y = pk.baseY + Math.sin(t * 1.8 + pk.phase) * 0.016;
      pk.group.rotation.y = pk.baseRot + Math.sin(t * 0.7 + pk.phase) * 0.13;
      pk.book.rotation.x = Math.sin(t * 1.2 + pk.phase) * 0.04;
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + pk.phase * 1.3);
      pk.ring.scale.setScalar(1 + 0.06 * pulse);
      pk.ring.material.opacity = 0.2 + 0.12 * pulse;
      pk.glow.material.opacity = 0.26 + 0.12 * pulse;
      pk.sparkle.position.y = 0.4 + Math.sin(t * 2.1 + pk.phase) * 0.07;
      pk.sparkle.material.opacity = 0.4 + 0.35 * (0.5 + 0.5 * Math.sin(t * 3.2 + pk.phase * 2));
      pk.sparkle.scale.setScalar(0.16 + 0.06 * pulse);
    }
  }

  function updateTitle(dt, t) {
    world.update(dt, t);
    updatePickupVisuals(dt, t);
    updateBursts(dt);
    camera.position.set(
      Math.sin(t * 0.09 + 0.5) * 0.62,
      1.64 + Math.sin(t * 0.17) * 0.045,
      10.15 - Math.sin(t * 0.06) * 1.25
    );
    camera.rotation.set(0.03 + Math.sin(t * 0.12) * 0.012, Math.sin(t * 0.075) * 0.09, 0);
    if (camera.fov !== 61) {
      camera.fov = 61;
      camera.updateProjectionMatrix();
    }
    candleLight.intensity = 0;
  }

  function updatePlaying(dt, t) {
    elapsed += dt;
    if (invuln > 0) invuln -= dt;
    if (shake > 0) shake = Math.max(0, shake - dt * 1.8);
    if (lastHurt >= 0 && elapsed - lastHurt > 6.5 && health > 0 && health < HEALTH_MAX) {
      health = Math.min(HEALTH_MAX, health + dt * 1.6);
    }

    updateMovement(dt);
    updateCameraPose(dt, t);

    // current room
    const room = roomAt(player.x, player.z);
    if (room.id !== currentRoomId) {
      currentRoomId = room.id;
      currentRoom = room;
      updateRoomHud(room);
    }

    // candle logic & viewmodel
    updateCandle(dt, t);

    // world animation (flames, doors, dust) and the haunt
    world.update(dt, t);
    playerPosVec.set(player.x, 0, player.z);
    haunt.update(dt, t, {
      playerPos: playerPosVec,
      roomId: currentRoomId,
      candleLit,
      candleRaised: isRaiseHeld(),
      sealCount: seals,
    });

    const threat = haunt.threatInfo(player.x, player.z);
    wardingActive = candleLit && isRaiseHeld() && !!threat.wardingGhost;

    handleGhostEvents();
    if (state !== 'playing') {
      updateHud();
      return;
    }

    // escape through the open front doors
    if (opening && world.doors.open > 0.62 && player.z > 14.0 && Math.abs(player.x) < 1.7) {
      winGame();
      return;
    }

    // candle light follows the wick in camera space
    camera.updateMatrixWorld(true);
    rigFlame.getWorldPosition(candleLight.position);

    // pickups & ephemeral effects
    updatePickupVisuals(dt, t);
    updateBursts(dt);
    updateMessages(dt);
    updateHud();

    // fear & atmosphere
    let threatDanger = 0;
    if (threat.nearest && (threat.nearest.state === 'hunt' || threat.nearest.stun > 0)) {
      threatDanger = clamp(1 - Math.max(0, threat.dist - 1.4) / 6.5, 0, 1);
    }
    let dangerVis = threatDanger * 0.85;
    if (health < 40) dangerVis = Math.max(dangerVis, (1 - health / 40) * 0.5);
    if (wardingActive) dangerVis *= 0.55;
    ui.danger.style.opacity = Math.min(0.95, dangerVis).toFixed(2);

    audio.update(dt, {
      lit: candleLit,
      raised: isRaiseHeld(),
      nearestDist: threat.nearest ? threat.dist : 99,
      warding: wardingActive,
      danger: threatDanger,
      paused: false,
      unlit: false,
    });
  }

  function updateDeathCamera(dt) {
    deathT = Math.min(1, deathT + dt * 0.85);
    const e = smooth(deathT);
    camera.position.y = lerp(EYE_HEIGHT, 0.62, e);
    camera.rotation.x = lerp(deathPitch, -0.34, e);
    camera.rotation.z = 0.3 * e;
  }

  /* ---------------------------------------------------------------- *
   *  Events
   * ---------------------------------------------------------------- */

  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM' && !e.repeat) {
      toggleMute();
      return;
    }
    if (state === 'title' && (e.code === 'Enter' || e.code === 'NumpadEnter')) {
      e.preventDefault();
      startRun();
      return;
    }
    if (e.code === 'Escape') {
      // Handle Escape ourselves so pausing works with or without pointer lock.
      // The 300 ms guard stops a browser-generated Escape (which already
      // released pointer lock and paused us) from instantly resuming.
      if (e.repeat) return;
      if (state === 'playing') {
        pauseGame();
        return;
      }
      if (state === 'paused' && performance.now() - pausedAt > 300) {
        resumeGame();
        return;
      }
      return;
    }
    if (state !== 'playing') return;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
      e.preventDefault();
    }
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === 'KeyE') tryInteract();
    else if (e.code === 'KeyR') strikeMatch();
    else if (e.code === 'KeyF') keyRaise = true;
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
    if (e.code === 'KeyF') keyRaise = false;
  });

  window.addEventListener('blur', () => {
    keys.clear();
    keyRaise = false;
    mouseRaise = false;
    mouseDrag = null;
    lookPointer = null;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing') pauseGame();
  });

  // --- mouse ---
  let mouseDrag = null;
  window.addEventListener('mousedown', (e) => {
    if (state !== 'playing' || isTouch) return;
    if (e.button === 2) {
      e.preventDefault();
      mouseRaise = true;
      return;
    }
    if (e.button === 0) {
      const locked = document.pointerLockElement === ui.canvas;
      if (locked) {
        tryInteract();
      } else if (e.target === ui.canvas) {
        mouseDrag = { x: e.clientX, y: e.clientY, moved: 0 };
      }
    }
  });
  window.addEventListener('mousemove', (e) => {
    if (state !== 'playing' || isTouch) return;
    if (document.pointerLockElement === ui.canvas) {
      applyLook(e.movementX || 0, e.movementY || 0, MOUSE_SENS, MOUSE_SENS);
    } else if (mouseDrag) {
      const dx = e.clientX - mouseDrag.x;
      const dy = e.clientY - mouseDrag.y;
      mouseDrag.x = e.clientX;
      mouseDrag.y = e.clientY;
      mouseDrag.moved += Math.abs(dx) + Math.abs(dy);
      applyLook(dx, dy, MOUSE_SENS * 1.25, MOUSE_SENS * 1.25);
    }
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 2) mouseRaise = false;
    if (e.button === 0 && mouseDrag) {
      const moved = mouseDrag.moved;
      mouseDrag = null;
      if (moved < 6 && state === 'playing') tryInteract();
    }
  });
  window.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  // --- touch look ---
  let lookPointer = null;
  let lookLastX = 0;
  let lookLastY = 0;
  ui.canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing' || e.pointerType === 'mouse') return;
    if (lookPointer !== null) return;
    lookPointer = e.pointerId;
    lookLastX = e.clientX;
    lookLastY = e.clientY;
    try {
      ui.canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
  });
  ui.canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookPointer) return;
    const dx = e.clientX - lookLastX;
    const dy = e.clientY - lookLastY;
    lookLastX = e.clientX;
    lookLastY = e.clientY;
    applyLook(dx, dy, TOUCH_SENS_X, TOUCH_SENS_Y);
  });
  const endLook = (e) => {
    if (e.pointerId === lookPointer) lookPointer = null;
  };
  ui.canvas.addEventListener('pointerup', endLook);
  ui.canvas.addEventListener('pointercancel', endLook);
  ui.canvas.addEventListener('lostpointercapture', endLook);

  // --- touch joystick ---
  const joy = { pointerId: null, cx: 0, cy: 0, max: 40 };
  function resetJoystick() {
    joy.pointerId = null;
    input.joyX = 0;
    input.joyY = 0;
    ui.joystick.classList.remove('active');
    ui.joystickKnob.style.transform = 'translate(0px, 0px)';
  }
  function moveJoystick(e) {
    if (e.pointerId !== joy.pointerId) return;
    const dx = e.clientX - joy.cx;
    const dy = e.clientY - joy.cy;
    const len = Math.hypot(dx, dy);
    const raw = Math.min(1, len / joy.max);
    const dead = 0.14;
    let mag = raw <= dead ? 0 : (raw - dead) / (1 - dead);
    let nx = len > 0.001 ? dx / len : 0;
    let ny = len > 0.001 ? dy / len : 0;
    input.joyX = nx * mag;
    input.joyY = -ny * mag;
    const kx = nx * raw * joy.max;
    const ky = ny * raw * joy.max;
    ui.joystickKnob.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px)`;
  }
  ui.joystick.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return;
    e.preventDefault();
    joy.pointerId = e.pointerId;
    const r = ui.joystick.getBoundingClientRect();
    joy.cx = r.left + r.width / 2;
    joy.cy = r.top + r.height / 2;
    joy.max = r.width * 0.35;
    ui.joystick.classList.add('active');
    try {
      ui.joystick.setPointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
    moveJoystick(e);
  });
  ui.joystick.addEventListener('pointermove', moveJoystick);
  ui.joystick.addEventListener('pointerup', resetJoystick);
  ui.joystick.addEventListener('pointercancel', resetJoystick);
  ui.joystick.addEventListener('lostpointercapture', resetJoystick);

  // --- touch action buttons ---
  ui.btnTouchUse.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state === 'playing') tryInteract();
  });
  ui.btnTouchMatch.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state === 'playing') strikeMatch();
  });
  ui.btnTouchRaise.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state !== 'playing') return;
    touchRaiseHeld = true;
    ui.btnTouchRaise.classList.add('active');
    try {
      ui.btnTouchRaise.setPointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
  });
  const endRaise = () => {
    touchRaiseHeld = false;
    ui.btnTouchRaise.classList.remove('active');
  };
  ui.btnTouchRaise.addEventListener('pointerup', endRaise);
  ui.btnTouchRaise.addEventListener('pointercancel', endRaise);
  ui.btnTouchRaise.addEventListener('lostpointercapture', endRaise);

  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());

  // --- UI buttons ---
  ui.btnStart.addEventListener('click', () => startRun());
  ui.btnPause.addEventListener('click', () => pauseGame());
  ui.btnMute.addEventListener('click', () => toggleMute());
  ui.btnMutePause.addEventListener('click', () => toggleMute());
  ui.btnResume.addEventListener('click', () => resumeGame());
  ui.btnRestartPause.addEventListener('click', () => startRun());
  ui.btnTitlePause.addEventListener('click', () => backToTitle());
  ui.btnAgainWin.addEventListener('click', () => startRun());
  ui.btnTitleWin.addEventListener('click', () => backToTitle());
  ui.btnAgainLose.addEventListener('click', () => startRun());
  ui.btnTitleLose.addEventListener('click', () => backToTitle());

  // Software renderers and older phones can struggle with a candlelit interior
  // full of point lights. Trade resolution for frame rate when frames run long.
  let perfMs = 0;
  let perfFrames = 0;
  let perfCooldown = 2.0;
  function adaptQuality(rawDt) {
    perfCooldown -= rawDt;
    if (document.hidden || rawDt > 1.2) return;
    perfMs += rawDt;
    perfFrames += 1;
    if (perfCooldown > 0 || perfFrames < 4 || perfMs < 0.7) return;
    const avg = perfMs / perfFrames;
    perfMs = 0;
    perfFrames = 0;
    let next = renderScale;
    if (avg > 1 / 27 && renderScale > 0.56) next = Math.max(0.55, renderScale - 0.15);
    else if (avg < 1 / 56 && renderScale < 1) next = Math.min(1, renderScale + 0.1);
    if (next !== renderScale) {
      renderScale = next;
      applyRenderScale();
      perfCooldown = 1.6;
    } else {
      perfCooldown = 0.8;
    }
  }

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    applyRenderScale();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });

  /* ---------------------------------------------------------------- *
   *  Boot & loop
   * ---------------------------------------------------------------- */

  resetRun();
  state = 'title';
  ui.app.dataset.state = 'title';
  ui.hud.classList.add('hidden');
  showScreen('title');
  camera.position.set(0, 1.64, 10.15);
  camera.rotation.set(0.03, 0, 0);

  const clock = new THREE.Clock();
  let frameCount = 0;

  function frame() {
    const rawDt = clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    adaptQuality(rawDt);
    frameCount += 1;
    if (state === 'playing') {
      worldT += dt;
      updatePlaying(dt, worldT);
    } else if (state === 'title') {
      worldT += dt;
      updateTitle(dt, worldT);
    } else {
      const sdt = dt * 0.22;
      worldT += sdt;
      world.update(sdt, worldT);
      updatePickupVisuals(sdt, worldT);
      updateBursts(sdt);
      if (state === 'lost') updateDeathCamera(dt);
    }
    renderer.render(scene, camera);
  }

  renderer.setAnimationLoop(frame);

  /* ---------------------------------------------------------------- *
   *  Small debug / verification API (harmless during normal play)
   * ---------------------------------------------------------------- */
  window.__emberwood = {
    get state() {
      return state;
    },
    snapshot() {
      return {
        state,
        x: +player.x.toFixed(3),
        z: +player.z.toFixed(3),
        yaw: +player.yaw.toFixed(3),
        pitch: +player.pitch.toFixed(3),
        room: currentRoomId,
        health: +health.toFixed(1),
        wax: +wax.toFixed(1),
        matches,
        seals,
        banished,
        unlocked,
        opening,
        doorOpen: +world.doors.open.toFixed(3),
        candleLit,
        raised: isRaiseHeld(),
        warding: wardingActive,
        elapsed: +elapsed.toFixed(2),
        invuln: +invuln.toFixed(2),
        ghosts: haunt.ghosts.map((g) => ({
          id: g.id,
          room: g.room,
          state: g.state,
          alive: g.alive,
          visible: g.group.visible,
          fade: +g.fade.toFixed(2),
          ward: +g.ward.toFixed(2),
          x: +g.pos.x.toFixed(2),
          z: +g.pos.z.toFixed(2),
        })),
        pickups: pickups.map((p) => ({ id: p.def.id, taken: p.taken, x: +p.x.toFixed(2), z: +p.z.toFixed(2) })),
        frames: frameCount,
        renderScale: +renderScale.toFixed(2),
      };
    },
    teleport(x, z, yaw, pitch) {
      player.x = x;
      player.z = z;
      if (typeof yaw === 'number') player.yaw = yaw;
      if (typeof pitch === 'number') player.pitch = pitch;
      vel.x = 0;
      vel.z = 0;
      knock.x = 0;
      knock.z = 0;
    },
    look(yaw, pitch) {
      if (typeof yaw === 'number') player.yaw = yaw;
      if (typeof pitch === 'number') player.pitch = clamp(pitch, -1.12, 1.12);
    },
    giveMatches(n = 3) {
      matches += n;
    },
    setRaise(v) {
      debugRaise = !!v;
    },
    strike: () => strikeMatch(),
    interact: () => tryInteract(),
    start: () => startRun(),
    pause: () => pauseGame(),
    resume: () => resumeGame(),
    title: () => backToTitle(),
    restart: () => startRun(),
    pickups: () => pickups.map((p) => ({ id: p.def.id, room: p.roomId, label: p.label, x: p.x, z: p.z })),
    ghostDefs: () => haunt.ghosts.map((g) => ({ id: g.id, room: g.room, homeX: g.home.x, homeZ: g.home.z })),
    colliders: () => world.colliders.map((c) => ({ minX: c.minX, maxX: c.maxX, minZ: c.minZ, maxZ: c.maxZ })),
    rooms: () => world.rooms.map((r) => ({ id: r.id, label: r.label, minX: r.minX, maxX: r.maxX, minZ: r.minZ, maxZ: r.maxZ })),
  };
}

try {
  boot();
} catch (err) {
  console.error('[Emberwood] boot failed:', err);
  const fatal = document.getElementById('fatal');
  const txt = document.getElementById('fatal-text');
  if (fatal && txt) {
    fatal.classList.remove('hidden');
    txt.textContent =
      'Something went wrong while opening the manor: ' + (err && err.message ? err.message : String(err));
  }
}
