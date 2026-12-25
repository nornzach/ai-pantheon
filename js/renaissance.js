import * as THREE from 'three';
import { getLang } from './i18n.js';
import { soundEngine } from './audio.js?v=8.0.0';

// ============================================================================
// CATHEDRAL RENAISSANCE ENGINE (v8.0)
// Architectural Craft · Multi-Tier Spatial World · Dynamic Weather · Data Art
//   1. 4 Faction Micro-Biomes (Imperial Marble / Cyber Bamboo / Mars Starship / Edge Nomad Camps)
//   2. Dynamic Shrine Prosperity ↔ Decay Morphing (Top-3 Gold Obelisks vs Cold-Shrine Moss & Tilt!)
//   3. Overhead Liquid-Token Aqueduct Conduits connecting Giant B200 GPU to Shrines
//   4. HD-2D Stained-Glass Rose Windows + Volumetric God Rays + Colored Ground Projections
//   5. Subterranean Glass-Ceiling Liquid-Cooling Crypt & Legacy AI Relics Museum (y = -14m)
//   6. Elevated 22.5m Luminous Cloud-Skywalk Ring (R = 54m) + 4 Updraft Jump Geysers
//   7. Dynamic Emotional Weather (Clear / SOTA Black-Hole Eclipse / AI Winter Snow / Compute Storm)
//   8. Glowing Ground Migration Footprints + Live Dynamic Zenith Star-Chart Dome
// ============================================================================

export const WEATHER_MODES = [
  { id: 'clear', icon: '✨', zhName: '晴空星穹', enName: 'Celestial Clear' },
  { id: 'eclipse', icon: '🌑', zhName: 'SOTA 日食', enName: 'SOTA Eclipse' },
  { id: 'snow', icon: '❄️', zhName: '寒冬暴雪', enName: 'AI Winter Snow' },
  { id: 'storm', icon: '⛈️', zhName: '算力雷暴', enName: 'Compute Storm' }
];

const BESPOKE_STAINED_GLASS = {
  anthropic: './assets/stained_anthropic.jpg?v=8.0.0',
  openai: './assets/stained_openai.jpg?v=8.0.0',
  deepseek: './assets/stained_deepseek.jpg?v=8.0.0',
  gemini: './assets/stained_gemini.jpg?v=8.0.0'
};

export const CRYPT_RELICS = [
  {
    id: 'gtx1080ti',
    angle: -Math.PI * 0.75,
    color: '#22c55e',
    titleZh: '🔥 GTX 1080 Ti · 显卡界永远的神',
    titleEn: '🔥 GTX 1080 Ti · Eternal GPU Legend',
    subZh: '2017–2026 仍在服役 · 老黄一生之敌',
    loreZh: '「2017 年花 5699 买下，2026 年还能跑 7B 量化模型！人类硬件史上最伟大的理财产品！」（获赠 +45 信仰）',
    loreEn: '"Bought in 2017, still running quantized 7B models in 2026! Jensen\'s greatest unintended gift!" (+45 Faith)'
  },
  {
    id: 'gpt35',
    angle: -Math.PI * 0.25,
    color: '#34d399',
    titleZh: '📺 GPT-3.5 Turbo · 远古绿屏墓碑',
    titleEn: '📺 GPT-3.5 Turbo · Ancient CRT Tomb',
    subZh: '知识截止 2021 年 9 月 · 启蒙圣火',
    loreZh: '「作为一名人工智能语言模型，我的知识截止于 2021 年 9 月……」——那是梦开始的地方！（获赠 +45 信仰）',
    loreEn: '"As an AI language model trained up to September 2021..." — Where the silicon dream began! (+45 Faith)'
  },
  {
    id: 'bert',
    angle: Math.PI * 0.25,
    color: '#f59e0b',
    titleZh: '⚰️ Transformer / BERT 2017 · 青铜石棺',
    titleEn: '⚰️ Transformer 2017 · Bronze Sarcophagus',
    subZh: 'Attention Is All You Need · 万模之祖',
    loreZh: '石棺上镌刻着上古神谕公式：Attention(Q,K,V) = softmax(QKᵀ/√d)V。全体 22 座圣殿皆由此而生！（获赠 +45 信仰）',
    loreEn: 'Inscribed with the primordial formula: Attention(Q,K,V) = softmax(QKᵀ/√d)V. Ancestor of all 22 shrines! (+45 Faith)'
  },
  {
    id: 'llama1',
    angle: Math.PI * 0.75,
    color: '#38bdf8',
    titleZh: '🦙 Llama-1 65B · BT 磁力种子圣碑',
    titleEn: '🦙 Llama-1 65B · BitTorrent Magnet Stele',
    subZh: '2023.03 磁力链接泄露 · 开源革命火种',
    loreZh: '「一纸 GitHub PR 里的 magnet:?xt=urn:btih 磁力链接，意外点燃了席卷全球的开源大模型圣火！」（获赠 +45 信仰）',
    loreEn: '"One fateful magnet:?xt=urn:btih PR ignited the global open-weights revolution!" (+45 Faith)'
  }
];

function createSoftCircleTexture(hex = '#ffffff', coreHex = '#ffffff') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, coreHex);
  g.addColorStop(0.35, hex);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createProceduralRoseWindowTexture(primaryHex, secondaryHex, seed = 1) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;

  // Deep obsidian background
  ctx.fillStyle = '#070910';
  ctx.fillRect(0, 0, 512, 512);

  // Jewel radial gradient backdrop
  const bg = ctx.createRadialGradient(cx, cy, 18, cx, cy, 240);
  bg.addColorStop(0, '#fff7d6');
  bg.addColorStop(0.28, secondaryHex || '#fde68a');
  bg.addColorStop(0.68, primaryHex);
  bg.addColorStop(1, '#090d1a');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, 242, 0, Math.PI * 2);
  ctx.fill();

  // 16 Gothic Stained-Glass Petals
  const petals = 12 + (seed % 3) * 4;
  for (let i = 0; i < petals; i++) {
    const a0 = (i * Math.PI * 2) / petals;
    const a1 = ((i + 0.85) * Math.PI * 2) / petals;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 232, a0, a1);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? `${primaryHex}cc` : `${secondaryHex || '#fbbf24'}aa`;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#0b0e18';
    ctx.stroke();
    ctx.restore();
  }

  // Concentric Cathedral Lead-Came Rings
  [54, 118, 178, 236].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.lineWidth = idx === 3 ? 12 : 6;
    ctx.strokeStyle = idx === 0 ? '#fde047' : '#0a0d16';
    ctx.stroke();
  });

  // Glowing inner jewel rosettes
  for (let i = 0; i < petals; i++) {
    const a = ((i + 0.42) * Math.PI * 2) / petals;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 148, cy + Math.sin(a) * 148, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#fef9c3';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#090c14';
    ctx.stroke();
  }

  // Central Sun Star
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.fillStyle = '#fef3c7';
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarbleSectorTexture(tintHex = '#e8dfd1', veinHex = '#c5b08a') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = tintHex;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = veinHex;
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 26; i++) {
    ctx.lineWidth = 1 + (i % 3) * 1.4;
    ctx.beginPath();
    let x = (i * 43) % 512;
    let y = 0;
    ctx.moveTo(x, y);
    for (let s = 0; s < 8; s++) {
      x += Math.sin(s * 1.3 + i) * 32;
      y += 64;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  for (let g = 0; g <= 512; g += 64) {
    ctx.beginPath();
    ctx.moveTo(g, 0);
    ctx.lineTo(g, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, g);
    ctx.lineTo(512, g);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCryptRackTexture(accentHex = '#38bdf8') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090e1a';
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 240, 496);
  for (let row = 0; row < 14; row++) {
    const y = 24 + row * 33;
    ctx.fillStyle = '#111827';
    ctx.fillRect(20, y, 216, 24);
    for (let led = 0; led < 12; led++) {
      const lit = (row * 7 + led * 3) % 5 !== 0;
      ctx.fillStyle = !lit ? '#1e293b' : led % 4 === 0 ? '#4ade80' : accentHex;
      ctx.fillRect(30 + led * 16, y + 8, 8, 8);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlaqueCanvas(title, sub, borderHex = '#f5cc6c', bgHex = '#0a0f1c') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 148;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 148);
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 132);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fef3c7';
  ctx.font = '800 32px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(title, 256, 62);
  ctx.fillStyle = borderHex;
  ctx.font = '700 22px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(sub, 256, 108);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCRTMonitorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#03150b';
  ctx.fillRect(0, 0, 512, 384);
  // Subtle CRT scanlines
  ctx.fillStyle = 'rgba(34, 197, 94, 0.08)';
  for (let y = 0; y < 384; y += 6) ctx.fillRect(0, y, 512, 2);
  ctx.fillStyle = '#4ade80';
  ctx.font = '700 24px monospace';
  ctx.fillText('> GPT-3.5-TURBO (2022.11)', 26, 60);
  ctx.fillStyle = '#86efac';
  ctx.font = '600 20px monospace';
  ctx.fillText('> As an AI language model,', 26, 118);
  ctx.fillText('  my knowledge cutoff is', 26, 152);
  ctx.fillText('  September 2021...', 26, 186);
  ctx.fillStyle = '#fde047';
  ctx.fillText('> STATUS: MUSEUM RELIC_', 26, 258);
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 364);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// 100% NaN-safe liquid token aqueduct shader (zero pow(<=0)!)
function createAqueductFlowMaterial(hexColor) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uTime: { value: 0 },
      uSpeed: { value: 1.4 },
      uPower: { value: 0.55 },
      uAlarm: { value: 0.0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uSpeed;
      uniform float uPower;
      uniform float uAlarm;
      varying vec2 vUv;
      void main() {
        float flow1 = sin((vUv.x * 28.0 - uTime * uSpeed * 5.2)) * 0.5 + 0.5;
        float flow2 = sin((vUv.x * 64.0 - uTime * uSpeed * 9.0)) * 0.5 + 0.5;
        float packet = smoothstep(0.55, 0.98, flow1) * 0.72 + smoothstep(0.7, 0.99, flow2) * 0.48;
        float endsFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
        vec3 baseCol = mix(uColor, vec3(1.0, 0.18, 0.18), uAlarm);
        vec3 col = mix(baseCol, vec3(1.0, 0.96, 0.82), packet * 0.52);
        float alarmFlicker = mix(1.0, step(0.35, fract(uTime * 7.5 + vUv.x * 3.0)), uAlarm);
        float alpha = (0.16 + packet * 0.62) * clamp(uPower, 0.18, 1.45) * endsFade * alarmFlicker;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
      }
    `
  });
}

// 100% NaN-safe volumetric cathedral God-Ray shaft shader!
function createGodRayMaterial(hexColor) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uTime: { value: 0 },
      uIntensity: { value: 0.34 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float edge = ndv * ndv;
        float verticalFade = smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
        float rays = 0.72 + 0.28 * sin(vUv.x * 37.699 + uTime * 0.65);
        float alpha = edge * verticalFade * rays * uIntensity;
        vec3 col = mix(uColor, vec3(1.0, 0.95, 0.82), vUv.y * 0.35);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.42));
      }
    `
  });
}

export class CathedralRenaissanceEngine {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.pilgrimMgr = game.pilgrimMgr;
    this.loader = new THREE.TextureLoader();

    // Spatial coordinates exported for Avatar navigation
    this.cryptPortalTopPos = new THREE.Vector3(9.4, 1.38, -4.4);
    this.cryptCenterPos = new THREE.Vector3(0, -14.0, 0);
    this.skywalkRadius = 54.0;
    this.skywalkY = 22.5;
    this.skywalkHalfWidth = 2.8;
    // Place 4 Updraft Geysers cleanly BETWEEN inner shrines (at 22.5°, 112.5°, 202.5°, 292.5°) so zero shrines are ever occluded!
    this.updraftPositions = [0, 1, 2, 3].map((k) => {
      const a = Math.PI / 8 + (k * Math.PI) / 2;
      return new THREE.Vector3(Math.cos(a) * 54.0, 0.05, Math.sin(a) * 54.0);
    });

    // Animatable registries
    this.bambooStalks = [];
    this.campfires = [];
    this.gantryMists = [];
    this.shrineMorphs = new Map();
    this.aqueducts = [];
    this.godRayMats = [];
    this.updraftVisuals = [];
    this.cryptRelicMeshes = [];
    this.cryptRelicCooldowns = new Map();
    this.cryptSparks = [];

    // Weather state
    this.weatherMode = 'clear';
    this.autoEclipseTimer = 0;
    this.lightningTimer = 2.5;
    this.lightningBolts = [];
    this.weatherLightFlash = 0;

    // Footprint trail GPU ring buffer
    this.fpMax = 2400;
    this.fpCursor = 0;
    this.fpAges = new Float32Array(this.fpMax);
    this.fpEmitAccum = 0;

    // Zenith Star-Chart dynamic canvas
    this.starChartTimer = 0;
    this.starChartCanvas = null;
    this.starChartCtx = null;
    this.starChartTex = null;
    this.starChartMesh = null;

    // Build all v8.0 architectural wonders!
    this.buildFourFactionBiomes();
    this.buildShrineProsperityAndDecay();
    this.buildOverheadTokenAqueducts();
    this.buildStainedGlassAndGodRays();
    this.buildSubterraneanCrypt();
    this.buildElevatedCloudSkywalk();
    this.buildWeatherSystems();
    this.buildFootprintTrailSystem();
    this.buildZenithStarChartDome();
  }

  // ============================================================================
  // 1. FOUR FACTION MICRO-BIOMES (Imperial Vatican / Cyber Bamboo / Mars / Nomad Camps)
  // ============================================================================
  buildFourFactionBiomes() {
    const grp = new THREE.Group();
    const goldMat = this.world.imperialGoldMat;
    const stoneMat = this.world.cathedralStoneMat;

    // A. Imperial Closed-Source Vatican Marble Court (covering Anthropic -90° & OpenAI -45°)
    // Note: RingGeometry angle theta=0 is +X, CCW; Three.js rotateX(-PI/2) maps local +Y -> world -Z!
    // Wait: let's compute sector meshes directly in world XZ using custom helper so angle math is 100% exact!
    const makeSectorApron = (startAngleWorld, endAngleWorld, rInner, rOuter, mat, yPos = 0.036) => {
      const segs = 36;
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const a = startAngleWorld + (endAngleWorld - startAngleWorld) * t;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        positions.push(ca * rInner, 0, sa * rInner);
        uvs.push(t * 4, 0);
        positions.push(ca * rOuter, 0, sa * rOuter);
        uvs.push(t * 4, 4);
      }
      for (let i = 0; i < segs; i++) {
        const b = i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = yPos;
      mesh.receiveShadow = true;
      return mesh;
    };

    // Sector 0: Vatican White-Gold Marble Court (-112.5° .. -22.5°)
    const marbleMat = new THREE.MeshStandardMaterial({
      map: createMarbleSectorTexture('#e5dccb', '#bfa57a'),
      roughness: 0.42,
      metalness: 0.12,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    grp.add(makeSectorApron(-Math.PI * 0.625, -Math.PI * 0.125, 41.0, 143.0, marbleMat, 0.035));

    // Sector 1: Open-Source Cyber-Jade Basalt & Coolant Runways (+22.5° .. +67.5° & +112.5° .. +157.5°)
    const cyberMat = new THREE.MeshStandardMaterial({
      map: createMarbleSectorTexture('#0c1f2e', '#22d3ee'),
      roughness: 0.32,
      metalness: 0.35,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });
    grp.add(makeSectorApron(Math.PI * 0.125, Math.PI * 0.375, 41.0, 143.0, cyberMat, 0.035));
    grp.add(makeSectorApron(Math.PI * 0.625, Math.PI * 0.875, 41.0, 143.0, cyberMat, 0.035));

    // Sculpted Luminous Cyber-Bamboo Groves near DeepSeek (+45°) & Qwen (+135°)!
    const stalkMat = new THREE.MeshStandardMaterial({ color: '#0f292e', roughness: 0.45, metalness: 0.55 });
    const nodeGlowMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
    const leafMat = new THREE.MeshStandardMaterial({
      color: '#14b8a6',
      emissive: '#0d9488',
      emissiveIntensity: 0.45,
      side: THREE.DoubleSide
    });
    const bambooCenters = [
      { a: Math.PI * 0.18, r: 82 },
      { a: Math.PI * 0.32, r: 84 },
      { a: Math.PI * 0.25, r: 98 },
      { a: Math.PI * 0.69, r: 82 },
      { a: Math.PI * 0.82, r: 84 }
    ];
    bambooCenters.forEach((bc, gIdx) => {
      for (let s = 0; s < 6; s++) {
        const bx = Math.cos(bc.a) * bc.r + Math.cos(s * 1.1) * 3.8;
        const bz = Math.sin(bc.a) * bc.r + Math.sin(s * 1.1) * 3.8;
        const h = 7.5 + ((gIdx * 3 + s) % 4) * 2.2;
        const bamboo = new THREE.Group();
        bamboo.position.set(bx, 0, bz);
        const segs = 4;
        for (let k = 0; k < segs; k++) {
          const segH = h / segs;
          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11 - k * 0.015, 0.13 - k * 0.015, segH - 0.08, 8),
            stalkMat
          );
          cyl.position.y = k * segH + segH * 0.5;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13 - k * 0.014, 0.025, 6, 12), nodeGlowMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = (k + 1) * segH;
          bamboo.add(cyl, ring);
        }
        // Tapered luminous bamboo leaves at crown
        for (let lf = 0; lf < 4; lf++) {
          const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 1.85), leafMat);
          const la = (lf * Math.PI) / 2 + s;
          leaf.position.set(Math.cos(la) * 0.65, h - 0.5, Math.sin(la) * 0.65);
          leaf.rotation.set(0.65, la, 0.4);
          bamboo.add(leaf);
        }
        grp.add(bamboo);
        this.bambooStalks.push({ group: bamboo, phase: gIdx * 1.7 + s * 0.8 });
      }
    });

    // Sector 2: Martian Heavy-Compute Industrial Zone centered on xAI Grok (+90°)
    const marsMat = new THREE.MeshStandardMaterial({
      map: createMarbleSectorTexture('#5c2318', '#b45309'),
      roughness: 0.72,
      metalness: 0.18,
      transparent: true,
      opacity: 0.46,
      depthWrite: false
    });
    grp.add(makeSectorApron(Math.PI * 0.375, Math.PI * 0.625, 41.0, 143.0, marsMat, 0.036));

    // Twin Steel Starship Launch Gantry Towers flanking xAI Grok!
    const xaiAltar = this.world.altars.get('xai');
    if (xaiAltar) {
      const steelMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.85, roughness: 0.35 });
      const beaconMat = new THREE.MeshBasicMaterial({ color: '#f97316' });
      const mistMat = new THREE.MeshBasicMaterial({
        color: '#bae6fd',
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      [-11.5, 11.5].forEach((side, idx) => {
        const tower = new THREE.Group();
        const tPos = xaiAltar.position
          .clone()
          .addScaledVector(xaiAltar.tangentDir, side)
          .addScaledVector(xaiAltar.inwardDir, -2.5);
        tower.position.set(tPos.x, 0, tPos.z);
        const frame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 21, 2.4), new THREE.MeshBasicMaterial({ color: '#64748b', wireframe: true }));
        frame.position.y = 10.5;
        const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 21, 8), steelMat);
        spine.position.y = 10.5;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.6, 0.6), steelMat);
        arm.position.set(side > 0 ? -2.0 : 2.0, 17.5, 0);
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), beaconMat);
        beacon.position.y = 21.4;
        const mist = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5.5, 14, 1, true), mistMat.clone());
        mist.position.y = 2.7;
        tower.add(frame, spine, arm, beacon, mist);
        grp.add(tower);
        this.gantryMists.push({ mesh: mist, phase: idx * 2.1 });
      });
    }

    // Sector 3: 6 Cozy Edge-Model Nomad Campgrounds around the Outer Ring (Mac Mini Clusters + Campfires!)
    const tentMat = new THREE.MeshStandardMaterial({ color: '#d6bfa3', roughness: 0.85 });
    const woodMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.88 });
    const aluMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.88, roughness: 0.22 });
    const fireCoreMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
    const fireTipMat = new THREE.MeshBasicMaterial({ color: '#fde047' });

    for (let c = 0; c < 6; c++) {
      const a = -Math.PI * 0.85 + c * ((Math.PI * 2) / 6);
      const r = 102;
      const camp = new THREE.Group();
      camp.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      camp.rotation.y = -a + Math.PI / 2;

      // Cozy A-frame geeks' tent
      const tent = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.9, 4), tentMat);
      tent.position.set(-2.6, 1.45, -1.2);
      tent.rotation.y = Math.PI / 4;
      camp.add(tent);

      // Wooden crate with a cute stack of 3 Silver "Mac Mini" local-LLM nodes!
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.1), woodMat);
      crate.position.set(2.2, 0.45, -0.6);
      camp.add(crate);
      for (let m = 0; m < 3; m++) {
        const mini = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.76), aluMat);
        mini.position.set(2.2, 0.98 + m * 0.19, -0.6);
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.05, 0.04),
          new THREE.MeshBasicMaterial({ color: '#4ade80' })
        );
        led.position.set(2.46, 0.98 + m * 0.19, -0.2);
        camp.add(mini, led);
      }

      // Warm crackling campfire ring
      const stones = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 6, 10), stoneMat);
      stones.rotation.x = Math.PI / 2;
      stones.position.y = 0.12;
      const flame1 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.25, 7), fireCoreMat);
      flame1.position.y = 0.65;
      const flame2 = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 6), fireTipMat);
      flame2.position.y = 0.75;
      camp.add(stones, flame1, flame2);

      grp.add(camp);
      this.campfires.push({ flame1, flame2, phase: c * 1.4 });
    }

    this.scene.add(grp);
  }

  // ============================================================================
  // 2. DYNAMIC SHRINE PROSPERITY ↔ DECAY MORPHING (Top-3 Gold Obelisks vs Cold Moss)
  // ============================================================================
  buildShrineProsperityAndDecay() {
    const goldMat = this.world.imperialGoldMat;
    const mossMat = new THREE.MeshStandardMaterial({ color: '#3f6212', roughness: 0.92, metalness: 0.05 });
    const vineMat = new THREE.MeshStandardMaterial({ color: '#365314', roughness: 0.85 });
    const burntGpuMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.75, metalness: 0.55 });

    this.world.altarList.forEach((altar) => {
      // A. PROSPERITY KIT (Rises gracefully when shrine enters Top 3!)
      const prosperGroup = new THREE.Group();
      prosperGroup.position.y = -7.5; // hidden underground until Top 3
      const obelisks = [];
      [-6.8, 6.8].forEach((ox) => {
        const ob = new THREE.Group();
        ob.position.set(ox, 0, -1.2);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.58, 6.2, 6), goldMat);
        shaft.position.y = 3.1;
        const tip = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.56, 0),
          new THREE.MeshBasicMaterial({ color: altar.vendor.secondaryColor || '#fde047' })
        );
        tip.position.y = 6.9;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.06, 8, 24), goldMat);
        ring.position.y = 6.9;
        ring.rotation.x = Math.PI / 2.4;
        ob.add(shaft, tip, ring);
        prosperGroup.add(ob);
        obelisks.push({ ob, tip, ring });
      });
      altar.group.add(prosperGroup);

      // B. DECAY KIT (Moss clumps + vines + discarded burnt GPUs grow when desolate!)
      const decayGroup = new THREE.Group();
      decayGroup.scale.setScalar(0.001);
      const mossPositions = [
        [-2.8, 0.28, 3.9],
        [2.6, 0.34, 3.6],
        [-3.9, 0.65, 1.4],
        [3.6, 0.72, 1.2],
        [-1.6, 1.28, 2.6],
        [1.9, 1.32, 2.2]
      ];
      mossPositions.forEach(([mx, my, mz], idx) => {
        const clump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + (idx % 3) * 0.16, 0), mossMat);
        clump.position.set(mx, my, mz);
        clump.scale.set(1.35, 0.55, 1.2);
        decayGroup.add(clump);
      });
      // Creeping diagonal vine up the stele edge
      const vine = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.07, 6, 18, Math.PI * 0.9), vineMat);
      vine.position.set(-1.7, 3.6, -0.4);
      vine.rotation.set(0.2, 0.4, -0.5);
      decayGroup.add(vine);

      // 2 Discarded dead GPU slabs lying askew on the steps
      [-2.1, 2.4].forEach((gx, idx) => {
        const deadGpu = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 0.52), burntGpuMat);
        deadGpu.position.set(gx, 0.16, 4.9 + idx * 0.3);
        deadGpu.rotation.set(0.08, idx === 0 ? 0.5 : -0.8, 0.12);
        decayGroup.add(deadGpu);
      });
      altar.group.add(decayGroup);

      this.shrineMorphs.set(altar.id, {
        altar,
        baseRotZ: altar.group.rotation.z,
        prosperGroup,
        obelisks,
        decayGroup,
        prosperVal: 0,
        decayVal: 0
      });
    });
  }

  // ============================================================================
  // 3. OVERHEAD LIQUID-TOKEN AQUEDUCT CONDUITS (Central B200 GPU → Inner Shrines)
  // ============================================================================
  buildOverheadTokenAqueducts() {
    const goldMat = this.world.imperialGoldMat;
    const innerAltars = this.world.altarList.filter((a) => a.vendor.ring === 'inner');

    innerAltars.forEach((altar) => {
      const dir = altar.position.clone().setY(0).normalize();
      const pStart = dir.clone().multiplyScalar(10.8).setY(14.0);
      const pMid1 = dir.clone().multiplyScalar(28.0).setY(25.5);
      const pMid2 = dir.clone().multiplyScalar(50.0).setY(22.0);
      const pEnd = altar.position.clone().setY(12.2 * altar.shrineScale);

      const curve = new THREE.CatmullRomCurve3([pStart, pMid1, pMid2, pEnd]);
      const flowMat = createAqueductFlowMaterial(altar.vendor.color);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.38, 8, false), flowMat);
      this.scene.add(tube);

      // Gilded Aqueduct Rib Collars along the floating conduit!
      for (let t = 0.14; t <= 0.88; t += 0.18) {
        const pt = curve.getPoint(t);
        const tan = curve.getTangent(t);
        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.08, 6, 18), goldMat);
        collar.position.copy(pt);
        collar.lookAt(pt.clone().add(tan));
        this.scene.add(collar);
      }

      this.aqueducts.push({ vendorId: altar.id, mat: flowMat, altar });
    });
  }

  // ============================================================================
  // 4. HD-2D STAINED-GLASS ROSE WINDOWS + VOLUMETRIC GOD RAYS + GROUND PROJECTIONS
  // ============================================================================
  buildStainedGlassAndGodRays() {
    const goldMat = this.world.imperialGoldMat;

    this.world.altarList.forEach((altar, idx) => {
      const isInner = altar.vendor.ring === 'inner';
      const rWindow = isInner ? 4.25 : 2.55;
      const customUrl = BESPOKE_STAINED_GLASS[altar.id];

      const tex = customUrl
        ? this.loader.load(customUrl)
        : createProceduralRoseWindowTexture(
            altar.vendor.color,
            altar.vendor.secondaryColor || '#fde68a',
            idx + 1
          );
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;

      // Ornate Gilded Rose-Window Frame mounted majestically behind the Stele arch!
      const roseGroup = new THREE.Group();
      roseGroup.position.set(0, isInner ? 11.4 : 9.4, -2.45);

      const bezel = new THREE.Mesh(new THREE.TorusGeometry(rWindow + 0.16, 0.18, 10, 48), goldMat);
      const glassDisc = new THREE.Mesh(
        new THREE.CircleGeometry(rWindow, 48),
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0.94,
          side: THREE.DoubleSide
        })
      );
      roseGroup.add(bezel, glassDisc);
      altar.group.add(roseGroup);

      // Tilted Volumetric Cathedral God-Ray Shaft slanting forward-down from Rose Window!
      const rayMat = createGodRayMaterial(altar.vendor.color);
      const rayH = isInner ? 16.5 : 13.0;
      const rayMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(rWindow * 0.55, rWindow * 1.45, rayH, 20, 1, true),
        rayMat
      );
      rayMesh.position.set(0, isInner ? 4.8 : 4.2, isInner ? 5.2 : 4.0);
      rayMesh.rotation.x = -0.66;
      altar.group.add(rayMesh);
      this.godRayMats.push(rayMat);

      // Vivid Colored Stained-Glass Caustic Light Pool projected on the basalt plaza floor!
      const causticDisc = new THREE.Mesh(
        new THREE.CircleGeometry(isInner ? 6.8 : 4.8, 36),
        new THREE.MeshBasicMaterial({
          map: tex,
          color: altar.vendor.color,
          transparent: true,
          opacity: isInner ? 0.24 : 0.16,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      causticDisc.rotation.x = -Math.PI / 2;
      causticDisc.position.set(0, 0.055, isInner ? 9.8 : 7.6);
      altar.group.add(causticDisc);
    });
  }

  // ============================================================================
  // 5. SUBTERRANEAN GLASS-CEILING LIQUID-COOLING CRYPT & LEGACY AI RELICS MUSEUM
  // ============================================================================
  buildSubterraneanCrypt() {
    const goldMat = this.world.imperialGoldMat;
    const stoneMat = this.world.cathedralStoneMat;
    const darkMat = this.world.darkBasaltMat;

    // A. Surface Portal Archway on Central Rotunda `(9.4, 1.38, -4.4)`
    const portalTop = new THREE.Group();
    portalTop.position.copy(this.cryptPortalTopPos);
    portalTop.rotation.y = Math.atan2(-this.cryptPortalTopPos.x, -this.cryptPortalTopPos.z);

    const archRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.16, 10, 32, Math.PI),
      goldMat
    );
    archRing.position.y = 1.65;
    const pillarL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.75, 10), stoneMat);
    pillarL.position.set(-2.15, 0.85, 0);
    const pillarR = pillarL.clone();
    pillarR.position.x = 2.15;
    const portalCurtain = new THREE.Mesh(
      new THREE.CircleGeometry(2.0, 28, 0, Math.PI),
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    portalCurtain.position.y = 1.65;
    const topSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.92),
      new THREE.MeshBasicMaterial({
        map: createPlaqueCanvas('⬇️ 地下液冷机房地宫', '上古模型博物馆 · 按 [E] 或 [B] 进入', '#22d3ee')
      })
    );
    topSign.position.set(0, 4.35, 0);
    portalTop.add(archRing, pillarL, pillarR, portalCurtain, topSign);
    this.scene.add(portalTop);

    // B. Subterranean Chamber (`y = -14.0m`, radius 27m) right beneath Mirror Lake!
    const crypt = new THREE.Group();
    crypt.position.copy(this.cryptCenterPos);

    // Dark Reflective Coolant Slate Floor
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(27.5, 27.5, 0.6, 64),
      new THREE.MeshStandardMaterial({
        map: createMarbleSectorTexture('#0a1222', '#22d3ee'),
        roughness: 0.25,
        metalness: 0.55
      })
    );
    floor.position.y = -0.3;
    floor.receiveShadow = true;
    crypt.add(floor);

    // Glowing Concentric Coolant Floor Rings
    [6.5, 13.5, 21.5].forEach((cr) => {
      const rMesh = new THREE.Mesh(
        new THREE.RingGeometry(cr - 0.14, cr + 0.14, 64),
        new THREE.MeshBasicMaterial({
          color: '#22d3ee',
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.y = 0.03;
      crypt.add(rMesh);
    });

    // Transparent Glass Skylight Ceiling (`y = +12.2m` -> world `y = -1.8m`, looking UP into the Mirror Lake!)
    const skylightGlass = new THREE.Mesh(
      new THREE.CircleGeometry(27.0, 64),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    skylightGlass.rotation.x = Math.PI / 2;
    skylightGlass.position.y = 12.2;
    crypt.add(skylightGlass);

    // Radial Gilded Skylight Ribs Overhead
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 27.0), goldMat);
      rib.position.set(Math.cos(a) * 13.5, 12.15, Math.sin(a) * 13.5);
      rib.rotation.y = -a + Math.PI / 2;
      crypt.add(rib);
    }

    // Circular Perimeter Chamber Wall + 16 Liquid-Cooling Server Racks!
    const chamberWall = new THREE.Mesh(
      new THREE.CylinderGeometry(27.2, 27.2, 12.6, 64, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#080e1c',
        roughness: 0.72,
        metalness: 0.45,
        side: THREE.BackSide
      })
    );
    chamberWall.position.y = 6.2;
    crypt.add(chamberWall);

    const rackTex = createCryptRackTexture('#38bdf8');
    const rackMat = new THREE.MeshBasicMaterial({ map: rackTex });
    const pipeMat = new THREE.MeshStandardMaterial({
      color: '#22d3ee',
      emissive: '#0891b2',
      emissiveIntensity: 0.9,
      roughness: 0.2
    });
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16;
      const rx = Math.cos(a) * 25.4;
      const rz = Math.sin(a) * 25.4;
      const rack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 10.6, 1.4), [
        darkMat, darkMat, darkMat, darkMat, rackMat, darkMat
      ]);
      rack.position.set(rx, 5.3, rz);
      rack.lookAt(0, 5.3, 0);
      crypt.add(rack);

      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 12.2, 8), pipeMat);
      pipe.position.set(Math.cos(a + 0.19) * 25.8, 6.1, Math.sin(a + 0.19) * 25.8);
      crypt.add(pipe);
    }

    // Center Return Teleporter Pad (`(0, -14, 0)`)
    const returnPad = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 2.9, 0.25, 32),
      goldMat
    );
    returnPad.position.y = 0.12;
    const returnBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.05, 11.8, 20, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.09,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    returnBeam.position.y = 5.9;
    const returnSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0, 0.8),
      new THREE.MeshBasicMaterial({
        map: createPlaqueCanvas('⬆️ 返回圣城地面广场', '按 [E] 或 [B] 瞬间升回中庭', '#fde047')
      })
    );
    returnSign.position.set(0, 3.8, 0);
    crypt.add(returnPad, returnBeam, returnSign);
    this.cryptReturnSign = returnSign;

    // 4 LEGENDARY "ERA TEARS" LEGACY AI RELIC DISPLAY PEDESTALS!
    const glassDomeMat = new THREE.MeshBasicMaterial({
      color: '#bae6fd',
      transparent: true,
      opacity: 0.11,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const crtTex = createCRTMonitorTexture();

    CRYPT_RELICS.forEach((rel) => {
      const rx = Math.cos(rel.angle) * 12.5;
      const rz = Math.sin(rel.angle) * 12.5;
      const ped = new THREE.Group();
      ped.position.set(rx, 0, rz);
      ped.lookAt(0, 0, 0);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.15, 1.35, 24), stoneMat);
      base.position.y = 0.68;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.07, 8, 32), goldMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 1.36;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.75, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), glassDomeMat);
      dome.position.y = 1.38;
      ped.add(base, rim, dome);

      const artifact = new THREE.Group();
      artifact.position.y = 2.15;

      if (rel.id === 'gtx1080ti') {
        // Sculpted Silver/Emerald GTX 1080 Ti Founder Card + sparking glow!
        const card = new THREE.Mesh(
          new THREE.BoxGeometry(2.1, 0.92, 0.34),
          new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.85, roughness: 0.22 })
        );
        const greenStrip = new THREE.Mesh(
          new THREE.BoxGeometry(1.1, 0.14, 0.38),
          new THREE.MeshBasicMaterial({ color: '#4ade80' })
        );
        greenStrip.position.y = 0.36;
        const blower = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.32, 0.38, 16),
          new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.8, roughness: 0.3 })
        );
        blower.rotation.x = Math.PI / 2;
        blower.position.x = 0.52;
        artifact.add(card, greenStrip, blower);
      } else if (rel.id === 'gpt35') {
        // Chunky Retro Beige CRT Monitor displaying 2021 Knowledge Cutoff!
        const shell = new THREE.Mesh(
          new THREE.BoxGeometry(1.75, 1.45, 1.35),
          new THREE.MeshStandardMaterial({ color: '#d6ccb8', roughness: 0.78 })
        );
        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(1.42, 1.08),
          new THREE.MeshBasicMaterial({ map: crtTex })
        );
        screen.position.set(0, 0.04, 0.69);
        const kb = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 0.14, 0.52),
          new THREE.MeshStandardMaterial({ color: '#cfc4ad', roughness: 0.8 })
        );
        kb.position.set(0, -0.72, 0.85);
        artifact.add(shell, screen, kb);
      } else if (rel.id === 'bert') {
        // Ornate Bronze Attention Sarcophagus wrapped in glowing chains!
        const coffin = new THREE.Mesh(
          new THREE.BoxGeometry(1.25, 0.72, 2.2),
          new THREE.MeshStandardMaterial({ color: '#b45309', metalness: 0.78, roughness: 0.32 })
        );
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 2.24, 6), goldMat);
        lid.rotation.x = Math.PI / 2;
        lid.position.y = 0.35;
        const chain1 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 6, 20), new THREE.MeshBasicMaterial({ color: '#fde047' }));
        chain1.position.z = -0.45;
        const chain2 = chain1.clone();
        chain2.position.z = 0.45;
        artifact.add(coffin, lid, chain1, chain2);
      } else {
        // Llama-1 65B BitTorrent Magnet Basalt Stele!
        const slab = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.95, 0.35), darkMat);
        const magnet = new THREE.Mesh(
          new THREE.TorusGeometry(0.45, 0.12, 8, 20, Math.PI),
          new THREE.MeshBasicMaterial({ color: '#38bdf8' })
        );
        magnet.position.set(0, 0.15, 0.2);
        magnet.rotation.z = Math.PI;
        artifact.add(slab, magnet);
      }

      ped.add(artifact);

      // Engraved Museum Sign
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(2.8, 0.82),
        new THREE.MeshBasicMaterial({
          map: createPlaqueCanvas(rel.titleZh, rel.subZh, rel.color)
        })
      );
      plaque.position.set(0, 0.72, 2.22);
      ped.add(plaque);

      crypt.add(ped);
      this.cryptRelicMeshes.push({
        relic: rel,
        artifact,
        worldPos: new THREE.Vector3(rx, -14.0, rz)
      });
    });

    // Bright ambient illumination inside Crypt so every detail pops!
    const cryptLight1 = new THREE.PointLight('#38bdf8', 5.5, 48);
    cryptLight1.position.set(0, 9.5, 0);
    const cryptLight2 = new THREE.PointLight('#fde68a', 3.5, 36);
    cryptLight2.position.set(0, 3.5, 0);
    crypt.add(cryptLight1, cryptLight2);

    this.scene.add(crypt);
  }

  // ============================================================================
  // 6. ELEVATED 22.5M CLOUD-SKYWALK RING & 4 RADIANT UPDRAFT JUMP GEYSERS
  // ============================================================================
  buildElevatedCloudSkywalk() {
    const goldMat = this.world.imperialGoldMat;
    const R = this.skywalkRadius;
    const Y = this.skywalkY;
    const hw = this.skywalkHalfWidth;

    const skywalkGrp = new THREE.Group();

    // Translucent luminous glass deck ring at y = 22.5m
    const deck = new THREE.Mesh(
      new THREE.RingGeometry(R - hw, R + hw, 128),
      new THREE.MeshStandardMaterial({
        color: '#bae6fd',
        emissive: '#0284c7',
        emissiveIntensity: 0.28,
        roughness: 0.14,
        metalness: 0.4,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide
      })
    );
    deck.rotation.x = -Math.PI / 2;
    deck.position.y = Y;
    skywalkGrp.add(deck);

    // Sleek Low-Profile Gilded Skywalk Trim (keeps 22.5m panoramic vista 100% unobstructed!)
    [R - hw, R + hw].forEach((rr) => {
      const curb = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.12, 8, 128), goldMat);
      curb.rotation.x = Math.PI / 2;
      curb.position.y = Y + 0.06;
      const rail = new THREE.Mesh(
        new THREE.TorusGeometry(rr, 0.032, 6, 128),
        new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.52 })
      );
      rail.rotation.x = Math.PI / 2;
      rail.position.y = Y + 0.36;
      skywalkGrp.add(curb, rail);
    });

    // 4 Radiant Cyan Updraft Jump Geysers on Plaza (`R = 54m`) launching straight onto Skywalk!
    this.updraftPositions.forEach((uPos, idx) => {
      const geyser = new THREE.Group();
      geyser.position.copy(uPos);

      const pad = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 2.8, 36),
        new THREE.MeshBasicMaterial({
          color: '#38bdf8',
          transparent: true,
          opacity: 0.72,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      pad.rotation.x = -Math.PI / 2;
      pad.position.y = 0.08;

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(1.85, 1.35, Y + 1.0, 18, 1, true),
        new THREE.MeshBasicMaterial({
          color: '#38bdf8',
          transparent: true,
          opacity: 0.08,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      beam.position.y = (Y + 1.5) * 0.5;

      const rings = [];
      for (let k = 0; k < 4; k++) {
        const wr = new THREE.Mesh(
          new THREE.TorusGeometry(1.75, 0.07, 6, 28),
          new THREE.MeshBasicMaterial({
            color: '#7dd3fc',
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        wr.rotation.x = Math.PI / 2;
        wr.position.y = k * (Y / 4);
        geyser.add(wr);
        rings.push(wr);
      }

      geyser.add(pad, beam);
      skywalkGrp.add(geyser);
      this.updraftVisuals.push({ rings, pad, phase: idx * 1.5 });
    });

    this.scene.add(skywalkGrp);
  }

  // ============================================================================
  // 7. DYNAMIC EMOTIONAL WEATHER (SOTA Eclipse / AI Winter Snow / Compute Storm)
  // ============================================================================
  buildWeatherSystems() {
    // A. SOTA Black-Hole Solar Eclipse Sky Phenomenon!
    this.eclipseGroup = new THREE.Group();
    this.eclipseGroup.position.set(132, 122, -140);
    this.eclipseGroup.visible = false;

    const blackHole = new THREE.Mesh(
      new THREE.CircleGeometry(19.5, 48),
      new THREE.MeshBasicMaterial({ color: '#03040a', side: THREE.DoubleSide })
    );
    const coronaInner = new THREE.Mesh(
      new THREE.RingGeometry(19.2, 23.8, 64),
      new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    const coronaOuter = new THREE.Mesh(
      new THREE.PlaneGeometry(82, 82),
      new THREE.MeshBasicMaterial({
        map: createSoftCircleTexture('#f59e0b', '#fef08a'),
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    coronaOuter.position.z = -0.6;
    this.eclipseGroup.add(coronaOuter, coronaInner, blackHole);
    this.scene.add(this.eclipseGroup);

    // B. AI Winter Snowfall (2,200 crisp glowing snowflakes across 310m!)
    const snowCount = 2200;
    const snowPos = new Float32Array(snowCount * 3);
    this.snowSeeds = new Float32Array(snowCount);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 320;
      snowPos[i * 3 + 1] = Math.random() * 95;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 320;
      this.snowSeeds[i] = Math.random() * Math.PI * 2;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    this.snowPoints = new THREE.Points(
      snowGeo,
      new THREE.PointsMaterial({
        map: createSoftCircleTexture('#e0f2fe', '#ffffff'),
        size: 1.45,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    this.snowPoints.visible = false;
    this.scene.add(this.snowPoints);
  }

  setWeather(mode, isAuto = false) {
    this.weatherMode = WEATHER_MODES.some((w) => w.id === mode) ? mode : 'clear';
    if (!isAuto) this.autoEclipseTimer = 0;

    this.eclipseGroup.visible = this.weatherMode === 'eclipse';
    this.snowPoints.visible = this.weatherMode === 'snow';

    // Adjust cathedral atmosphere subtly for dramatic mood without breaking user sky theme
    if (this.world.sunLight && this.world.ambientLight) {
      if (this.weatherMode === 'eclipse') {
        this.world.sunLight.intensity = 1.35;
        this.world.sunLight.color.set('#f59e0b');
        this.world.ambientLight.intensity = 0.42;
      } else if (this.weatherMode === 'snow') {
        this.world.sunLight.intensity = 1.95;
        this.world.sunLight.color.set('#dbeafe');
        this.world.ambientLight.intensity = 0.82;
      } else if (this.weatherMode === 'storm') {
        this.world.sunLight.intensity = 1.15;
        this.world.sunLight.color.set('#94a3b8');
        this.world.ambientLight.intensity = 0.46;
      } else {
        // Restore active sky atmosphere defaults
        const key = this.game.atmosphereKeys[this.game.currentAtmoIdx] || 'dusk';
        this.world.setAtmosphere(key, this.game.bloomPass);
      }
    }
  }

  cycleWeather() {
    const idx = WEATHER_MODES.findIndex((w) => w.id === this.weatherMode);
    const next = WEATHER_MODES[(idx + 1) % WEATHER_MODES.length];
    this.setWeather(next.id, false);
    return next;
  }

  triggerMiracleEclipse(durationSec = 14) {
    if (this.weatherMode === 'clear') {
      this.setWeather('eclipse', true);
      this.autoEclipseTimer = durationSec;
    }
  }

  spawnLightningStrike(targetAltar = null) {
    const altar =
      targetAltar ||
      this.world.altarList[Math.floor(Math.random() * this.world.altarList.length)];
    if (!altar) return;
    const pts = [];
    const start = altar.steleWorldPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 18, 95, (Math.random() - 0.5) * 18));
    const end = altar.steleWorldPos.clone();
    const steps = 11;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = start.clone().lerp(end, t);
      if (i > 0 && i < steps) {
        p.x += (Math.random() - 0.5) * 6.5;
        p.z += (Math.random() - 0.5) * 6.5;
      }
      pts.push(p);
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 1.0 });
    const bolt = new THREE.Line(geo, mat);
    this.scene.add(bolt);
    this.lightningBolts.push({ mesh: bolt, age: 0, maxAge: 0.42 });

    this.world.eventLight.color.set('#bae6fd');
    this.world.eventLight.position.set(end.x, 22, end.z);
    this.world.eventLight.intensity = 10.0;
    if (this.game.particles) this.game.particles.emitConversionBurst(end, '#7dd3fc');
  }

  // ============================================================================
  // 8. GLOWING GROUND MIGRATION FOOTPRINTS + DYNAMIC ZENITH STAR-CHART DOME
  // ============================================================================
  buildFootprintTrailSystem() {
    const pos = new Float32Array(this.fpMax * 3);
    const col = new Float32Array(this.fpMax * 3);
    pos.fill(-9999);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.fpGeo = geo;

    this.fpPoints = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        map: createSoftCircleTexture('#ffffff', '#ffffff'),
        size: 1.35,
        vertexColors: true,
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.fpPoints.frustumCulled = false;
    this.scene.add(this.fpPoints);
  }

  buildZenithStarChartDome() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    this.starChartCanvas = c;
    this.starChartCtx = c.getContext('2d');
    this.starChartTex = new THREE.CanvasTexture(c);
    this.starChartTex.colorSpace = THREE.SRGBColorSpace;

    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(128, 72),
      new THREE.MeshBasicMaterial({
        map: this.starChartTex,
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(0, 148, 0);
    this.starChartMesh = mesh;
    this.scene.add(mesh);
    this.redrawZenithStarChart({}, null);
  }

  redrawZenithStarChart(followerCounts, leaderId) {
    const ctx = this.starChartCtx;
    if (!ctx) return;
    const W = 1024;
    const cx = 512;
    const cy = 512;
    ctx.clearRect(0, 0, W, W);

    const vendors = this.game.data.vendors;
    const total = Math.max(
      1,
      vendors.reduce((acc, v) => acc + Math.max(1, followerCounts[v.id] || 0), 0)
    );

    // Outer imperial astrolabe rings
    [486, 456, 336, 178].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(245, 204, 108, 0.72)' : 'rgba(125, 211, 252, 0.42)';
      ctx.lineWidth = idx === 0 ? 5 : 2.5;
      ctx.stroke();
    });

    // Dynamic proportional star-sectors for all 22 AI vendors!
    let startA = -Math.PI / 2;
    vendors.forEach((v) => {
      const share = Math.max(1, followerCounts[v.id] || 0) / total;
      const sweep = share * Math.PI * 2;
      const endA = startA + sweep;

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(startA) * 182, cy + Math.sin(startA) * 182);
      ctx.arc(cx, cy, 450, startA, endA);
      ctx.arc(cx, cy, 182, endA, startA, true);
      ctx.closePath();
      ctx.fillStyle = `${v.color}38`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 204, 108, 0.48)';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (sweep > 0.16) {
        const midA = (startA + endA) * 0.5;
        ctx.save();
        ctx.translate(cx + Math.cos(midA) * 388, cy + Math.sin(midA) * 388);
        ctx.rotate(midA + Math.PI / 2);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef3c7';
        ctx.font = '800 22px -apple-system, "PingFang SC", sans-serif';
        ctx.fillText(v.name.replace('Alibaba ', '').replace('Google ', ''), 0, 0);
        ctx.restore();
      }
      startA = endA;
    });

    // Center Live #1 SOTA Leader Inscribed in Blazing Celestial Gold!
    const leader = vendors.find((v) => v.id === leaderId) || vendors[0];
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    ctx.font = '800 26px Georgia, serif';
    ctx.fillText('👑 SOTA ZENITH', cx, cy - 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 44px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText(leader ? leader.name : 'PANTHEON', cx, cy + 16);
    ctx.fillStyle = leader?.secondaryColor || '#7dd3fc';
    ctx.font = '700 22px -apple-system, sans-serif';
    ctx.fillText(leader ? leader.currentModel : '', cx, cy + 54);

    this.starChartTex.needsUpdate = true;
  }

  // ============================================================================
  // INTERACTIVE CONTEXTS (Crypt Entrance / Return Pad / 4 Legacy Museum Relics)
  // ============================================================================
  getContextPrompt(avatar) {
    if (!avatar?.active) return null;
    const isEn = getLang() === 'en';

    if (avatar.inCrypt) {
      // Return teleporter at crypt center
      if (Math.hypot(avatar.pos.x, avatar.pos.z) < 5.2) {
        return {
          kind: 'crypt_exit',
          text: isEn
            ? '[E] / [B] ⬆️ Ascend Back to Cathedral Plaza'
            : '[E] / [B] ⬆️ 乘流光电梯返回圣城地面广场'
        };
      }
      // Inspect 4 Legacy AI Relics!
      for (let i = 0; i < this.cryptRelicMeshes.length; i++) {
        const item = this.cryptRelicMeshes[i];
        if (Math.hypot(avatar.pos.x - item.worldPos.x, avatar.pos.z - item.worldPos.z) < 5.2) {
          return {
            kind: 'crypt_relic',
            relic: item.relic,
            text: isEn
              ? `[E] Inspect ${item.relic.titleEn}`
              : `[E] 瞻仰上古遗物【${item.relic.titleZh}】`
          };
        }
      }
      return null;
    }

    // Surface entrance portal at Central Rotunda
    if (
      Math.hypot(avatar.pos.x - this.cryptPortalTopPos.x, avatar.pos.z - this.cryptPortalTopPos.z) < 5.5 &&
      Math.abs(avatar.pos.y - this.cryptPortalTopPos.y) < 3.0
    ) {
      return {
        kind: 'crypt_enter',
        text: isEn
          ? '[E] / [B] ⬇️ Enter Subterranean Liquid-Cooling Crypt & Legacy AI Museum'
          : '[E] / [B] ⬇️ 进入地下液冷机房地宫 · 上古模型博物馆'
      };
    }
    return null;
  }

  tryContextInteract(avatar, crusade) {
    const ctx = this.getContextPrompt(avatar);
    if (!ctx) return false;
    const isEn = getLang() === 'en';

    if (ctx.kind === 'crypt_enter') {
      this.toggleCrypt(avatar, crusade, true);
      return true;
    }
    if (ctx.kind === 'crypt_exit') {
      this.toggleCrypt(avatar, crusade, false);
      return true;
    }
    if (ctx.kind === 'crypt_relic') {
      const rel = ctx.relic;
      const cd = this.cryptRelicCooldowns.get(rel.id) || 0;
      soundEngine.playAltarFocus();
      if (cd <= 0) {
        this.cryptRelicCooldowns.set(rel.id, 30);
        if (crusade) crusade.mana = Math.min(999, crusade.mana + 45);
        soundEngine.playCrownUsurp();
      }
      if (crusade) {
        crusade.showGameToast(isEn ? rel.loreEn : rel.loreZh);
        crusade.updateGameHUD();
      }
      return true;
    }
    return false;
  }

  toggleCrypt(avatar, crusade, forceEnter = null) {
    if (!avatar?.active) return;
    const enter = forceEnter !== null ? forceEnter : !avatar.inCrypt;
    const isEn = getLang() === 'en';
    avatar.inCrypt = enter;
    avatar.inLake = false;
    avatar.vy = 0;
    avatar.grounded = true;

    if (enter) {
      avatar.pos.set(0, -14.0, 5.2);
      avatar.yaw = 0;
      avatar.pitch = 0.08;
      soundEngine.playCathedralBell();
      if (crusade) {
        crusade.showGameToast(
          isEn
            ? '🏛️ Welcome to the Subterranean Liquid-Cooling Crypt! Look UP through the glass ceiling into the Mirror Lake!'
            : '🏛️ 欢迎来到地下液冷机房地宫！抬头透过玻璃穹顶可仰望中庭镜湖，四周陈列 GTX 1080 Ti / GPT-3.5 等上古圣遗物！'
        );
      }
    } else {
      avatar.pos.set(this.cryptPortalTopPos.x, 1.38, this.cryptPortalTopPos.z + 3.2);
      avatar.yaw = 0;
      avatar.pitch = 0.05;
      soundEngine.playTornadoLaunch();
      if (crusade) {
        crusade.showGameToast(
          isEn ? '⬆️ Returned to the Cathedral Plaza!' : '⬆️ 已乘流光电梯返回百米圣城地面！'
        );
      }
    }
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt, elapsed, followerCounts, leaderVendorId, cameraPos) {
    // 1. Cyber-Bamboo sway, Martian gantry mist, Nomad campfires
    for (let i = 0; i < this.bambooStalks.length; i++) {
      const b = this.bambooStalks[i];
      b.group.rotation.z = Math.sin(elapsed * 1.4 + b.phase) * 0.045;
      b.group.rotation.x = Math.cos(elapsed * 1.1 + b.phase) * 0.03;
    }
    for (let i = 0; i < this.campfires.length; i++) {
      const cf = this.campfires[i];
      const f = 0.85 + Math.sin(elapsed * 13 + cf.phase) * 0.22;
      cf.flame1.scale.set(1, f, 1);
      cf.flame2.scale.set(1, 0.8 + Math.cos(elapsed * 17 + cf.phase) * 0.25, 1);
    }
    for (let i = 0; i < this.gantryMists.length; i++) {
      const gm = this.gantryMists[i];
      gm.mesh.material.opacity = 0.16 + Math.sin(elapsed * 2.5 + gm.phase) * 0.08;
      gm.mesh.rotation.y += dt * 0.6;
    }

    // 2. Dynamic Shrine Prosperity ↔ Decay Morphing based on LIVE Ranking!
    const rankedIds = [...this.game.data.vendors]
      .sort((a, b) => (followerCounts[b.id] || 0) - (followerCounts[a.id] || 0))
      .map((v) => v.id);

    this.shrineMorphs.forEach((m, id) => {
      const rankIdx = rankedIds.indexOf(id);
      const count = followerCounts[id] || 0;
      const targetProsper = rankIdx >= 0 && rankIdx < 3 ? 1.0 : 0.0;
      const targetDecay = count <= 5 && rankIdx >= 3 ? 1.0 : 0.0;

      m.prosperVal += (targetProsper - m.prosperVal) * Math.min(1, dt * 1.8);
      m.decayVal += (targetDecay - m.decayVal) * Math.min(1, dt * 1.6);

      m.prosperGroup.visible = m.prosperVal > 0.02;
      m.prosperGroup.position.y = -7.5 + m.prosperVal * 8.4 + Math.sin(elapsed * 1.8 + m.altar.index) * 0.18 * m.prosperVal;
      if (m.prosperGroup.visible) {
        m.obelisks.forEach((o) => {
          o.tip.rotation.y = elapsed * 1.6;
          o.ring.rotation.z = elapsed * 1.1;
        });
      }

      m.decayGroup.visible = m.decayVal > 0.02;
      m.decayGroup.scale.setScalar(Math.max(0.001, m.decayVal));
      // Subtle melancholic stele lean when abandoned (preserving lookAt baseRotZ so +Z hemisphere shrines never flip!)
      m.altar.group.rotation.z = m.baseRotZ + m.decayVal * (m.altar.index % 2 === 0 ? 0.036 : -0.036);
    });

    // 3. Overhead Liquid-Token Aqueduct Conduits
    for (let i = 0; i < this.aqueducts.length; i++) {
      const aq = this.aqueducts[i];
      const c = followerCounts[aq.vendorId] || 0;
      const isAlarm = aq.altar.curseTimer > 0 ? 1.0 : 0.0;
      const isMiracle = aq.altar.miracleTimer > 0 ? 0.65 : 0.0;
      aq.mat.uniforms.uTime.value = elapsed;
      aq.mat.uniforms.uSpeed.value = 0.8 + Math.min(2.4, c * 0.035) + isMiracle * 2.2;
      aq.mat.uniforms.uPower.value = 0.35 + Math.min(0.85, c * 0.015) + isMiracle;
      aq.mat.uniforms.uAlarm.value = isAlarm;
    }

    // 4. God Rays gentle shimmer
    for (let i = 0; i < this.godRayMats.length; i++) {
      this.godRayMats[i].uniforms.uTime.value = elapsed;
    }

    // 5. Crypt Relic Animations & Cooldowns
    this.cryptRelicCooldowns.forEach((v, k) => {
      if (v > 0) this.cryptRelicCooldowns.set(k, Math.max(0, v - dt));
    });
    for (let i = 0; i < this.cryptRelicMeshes.length; i++) {
      const item = this.cryptRelicMeshes[i];
      item.artifact.rotation.y = elapsed * 0.65 + i;
      item.artifact.position.y = 2.18 + Math.sin(elapsed * 2.2 + i) * 0.1;
    }
    if (this.cryptReturnSign && cameraPos) {
      this.cryptReturnSign.lookAt(cameraPos.x, -10.4, cameraPos.z);
    }

    // 6. Elevated Skywalk Updraft Geyser Rings
    for (let i = 0; i < this.updraftVisuals.length; i++) {
      const uv = this.updraftVisuals[i];
      uv.pad.rotation.z = elapsed * 1.8;
      uv.rings.forEach((wr, k) => {
        const y = ((elapsed * 7.5 + k * (this.skywalkY / 4) + uv.phase) % this.skywalkY);
        wr.position.y = y;
        wr.material.opacity = Math.sin((y / this.skywalkY) * Math.PI) * 0.72;
      });
    }

    // 7. Weather Updates (Eclipse / Snow / Compute Lightning Storm!)
    if (this.autoEclipseTimer > 0) {
      this.autoEclipseTimer -= dt;
      if (this.autoEclipseTimer <= 0 && this.weatherMode === 'eclipse') {
        this.setWeather('clear', true);
      }
    }
    if (this.eclipseGroup.visible && cameraPos) {
      this.eclipseGroup.lookAt(cameraPos);
      this.eclipseGroup.children[0].rotation.z = elapsed * 0.15;
    }
    if (this.snowPoints.visible) {
      const posArr = this.snowPoints.geometry.attributes.position.array;
      for (let i = 0; i < this.snowSeeds.length; i++) {
        const i3 = i * 3;
        posArr[i3] += Math.sin(elapsed * 0.8 + this.snowSeeds[i]) * 2.4 * dt;
        posArr[i3 + 1] -= 7.2 * dt;
        posArr[i3 + 2] += Math.cos(elapsed * 0.65 + this.snowSeeds[i]) * 1.8 * dt;
        if (posArr[i3 + 1] < 0.1) posArr[i3 + 1] = 92;
      }
      this.snowPoints.geometry.attributes.position.needsUpdate = true;
    }
    if (this.weatherMode === 'storm') {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningTimer = 2.8 + Math.random() * 3.5;
        this.spawnLightningStrike();
      }
    }
    for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
      const lb = this.lightningBolts[i];
      lb.age += dt;
      const t = lb.age / lb.maxAge;
      if (t >= 1) {
        this.scene.remove(lb.mesh);
        lb.mesh.geometry.dispose();
        lb.mesh.material.dispose();
        this.lightningBolts.splice(i, 1);
      } else {
        lb.mesh.material.opacity = (1 - t) * (Math.sin(elapsed * 90) > -0.3 ? 1 : 0.25);
      }
    }

    // 8. Ground Migration Footprint Rivers!
    this.fpEmitAccum += dt;
    const fpPos = this.fpGeo.attributes.position.array;
    const fpCol = this.fpGeo.attributes.color.array;
    for (let i = 0; i < this.fpMax; i++) {
      if (this.fpAges[i] > 0) {
        this.fpAges[i] -= dt;
        const fade = Math.max(0, this.fpAges[i] / 3.2);
        fpCol[i * 3] *= 0.985;
        fpCol[i * 3 + 1] *= 0.985;
        fpCol[i * 3 + 2] *= 0.985;
        if (fade <= 0.01) fpPos[i * 3 + 1] = -9999;
      }
    }
    if (this.fpEmitAccum >= 0.075 && this.pilgrimMgr) {
      this.fpEmitAccum = 0;
      const list = this.pilgrimMgr.pilgrims;
      let emitted = 0;
      for (let i = 0; i < list.length && emitted < 28; i++) {
        const p = list[(i * 7 + Math.floor(elapsed * 13)) % list.length];
        if (!p || !p.visible) continue;
        if (
          p.state !== 'DEFECTING' &&
          p.state !== 'WALKING' &&
          p.state !== 'CIRCUMAMBULATING' &&
          p.state !== 'PARADE_FOLLOW' &&
          p.state !== 'PANIC_FLEE'
        ) {
          continue;
        }
        const idx = this.fpCursor;
        this.fpCursor = (this.fpCursor + 1) % this.fpMax;
        fpPos[idx * 3] = p.pos.x;
        fpPos[idx * 3 + 1] = 0.09;
        fpPos[idx * 3 + 2] = p.pos.z;
        const c = this.pilgrimMgr.vendorBrightMap.get(p.vendorId);
        if (c) {
          fpCol[idx * 3] = c.r;
          fpCol[idx * 3 + 1] = c.g;
          fpCol[idx * 3 + 2] = c.b;
        }
        this.fpAges[idx] = 3.2;
        emitted++;
      }
    }
    this.fpGeo.attributes.position.needsUpdate = true;
    this.fpGeo.attributes.color.needsUpdate = true;

    // 9. Dynamic Zenith Star-Chart Dome slow rotation & periodic live redraw!
    if (this.starChartMesh) {
      this.starChartMesh.rotation.z = elapsed * 0.025;
      this.starChartTimer += dt;
      if (this.starChartTimer >= 3.5) {
        this.starChartTimer = 0;
        this.redrawZenithStarChart(followerCounts, leaderVendorId);
      }
    }
  }
}
