import * as THREE from 'three';
import { createContactShadowTexture } from './textures.js?v=6.0.1';
import { getLang } from './i18n.js';
import {
  generateDynamicChant,
  getRandomApostasyLine,
  getRandomLoyalistLine,
  getRandomDebatePair,
  getRandomOutageCry,
  getRandomLobotomyCry,
  getRandomJubileeCheer
} from './events.js';

// ============================================================================
// HIGH-PERFORMANCE INSTANCEDMESH 1,000+ ARTICULATED PILGRIM CROWD ENGINE
// Renders up to 1,200 fully articulated, bowing, levitating, debating,
// circumambulating, stampeding 3D Journey-style pilgrims in ~16 total draw calls!
// ============================================================================

const PILGRIM_NAMES_ZH = [
  '炼丹苦行僧', 'Prompt吟游者', '深夜调参使徒', 'Token守戒人', '全栈Vibe圣徒',
  '显存殉道者', '开源布道修士', 'AA榜单祭司', '零样本苦修士', '幻觉驱魔师',
  '百万上下文狂', '蒸馏大法师', '注意力骑士', '梯度朝圣者', '硅基修道士',
  '赛博木鱼居士', 'LoRA铸剑师', '推理长老', '对齐守夜人', 'Agent牧羊人',
  'OpenRouter路由僧', '量子化异端猎手', '权重抄经人', '满血架构圣者'
];

const PILGRIM_NAMES_EN = [
  'Friar Tensor', 'Prompt Bard', 'Brother Backprop', 'Token Ascetic', 'Saint VibeCode',
  'VRAM Martyr', 'Open-Weight Monk', 'AA Index Priest', 'Zero-Shot Hermit', 'Hallucination Exorcist',
  'Abbot Context', 'Distillation Mage', 'Knight of Attention', 'Gradient Pilgrim', 'Silicon Friar',
  'Wooden-Fish Sage', 'LoRA Blacksmith', 'Elder Reasoner', 'Alignment Warden', 'Agent Shepherd',
  'OpenRouter Cantor', 'Quantization Hunter', 'Weight Scribe', 'Full-Precision Abbot'
];

export function getPilgrimDisplayName(pilgrim) {
  const arr = getLang() === 'en' ? PILGRIM_NAMES_EN : PILGRIM_NAMES_ZH;
  return `${arr[pilgrim.id % arr.length]}#${pilgrim.id}`;
}

const ZERO_MAT = new THREE.Matrix4().makeScale(0, 0, 0);

function createSharedInstancedGeometries() {
  // Smooth 18-segment sculptural Journey-style flowing robe
  const robePoints = [
    new THREE.Vector2(0.02, 0.84),
    new THREE.Vector2(0.15, 0.81),
    new THREE.Vector2(0.22, 0.72),
    new THREE.Vector2(0.2, 0.52),
    new THREE.Vector2(0.19, 0.44),
    new THREE.Vector2(0.26, 0.25),
    new THREE.Vector2(0.32, 0.05),
    new THREE.Vector2(0.22, 0.02),
    new THREE.Vector2(0.0, 0.02)
  ];
  const robeGeo = new THREE.LatheGeometry(robePoints, 18);

  const shawlPoints = [
    new THREE.Vector2(0.12, 0.24),
    new THREE.Vector2(0.21, 0.17),
    new THREE.Vector2(0.28, 0.06),
    new THREE.Vector2(0.3, 0.0)
  ];
  const mantleGeo = new THREE.LatheGeometry(shawlPoints, 18);
  mantleGeo.translate(0, 0.57, 0);

  const beltGeo = new THREE.TorusGeometry(0.195, 0.018, 6, 18);
  beltGeo.rotateX(Math.PI / 2);
  beltGeo.translate(0, 0.45, 0);

  const stoleGeo = new THREE.BoxGeometry(0.11, 0.36, 0.022);
  stoleGeo.rotateX(-0.18);
  stoleGeo.translate(0, 0.28, 0.22);

  // Sculpted curved hood
  const hoodPoints = [
    new THREE.Vector2(0.01, 0.34),
    new THREE.Vector2(0.09, 0.27),
    new THREE.Vector2(0.17, 0.15),
    new THREE.Vector2(0.21, 0.02),
    new THREE.Vector2(0.18, -0.05)
  ];
  const hoodGeo = new THREE.LatheGeometry(hoodPoints, 16);
  hoodGeo.rotateX(-0.18);

  // Flowing rear scarf ribbon
  const scarfGeo = new THREE.BoxGeometry(0.12, 0.42, 0.018);
  scarfGeo.translate(0, -0.2, 0);

  // Shadow face + merged binocular glowing eyes geometry
  const faceGeo = new THREE.SphereGeometry(0.15, 10, 8);
  faceGeo.translate(0, 0.02, 0.02);

  // Simple twin glowing eye bar geometry
  const eyeGeo = new THREE.BoxGeometry(0.044, 0.028, 0.02);

  // Articulated arm/sleeve
  const armGeo = new THREE.ConeGeometry(0.08, 0.3, 10);
  armGeo.translate(0, -0.14, 0);

  // Little boot
  const bootGeo = new THREE.BoxGeometry(0.095, 0.085, 0.16);

  // Props (1 instanced batch per archetype prop!)
  const gpuGeo = new THREE.BoxGeometry(0.3, 0.15, 0.06);
  gpuGeo.translate(-0.16, -0.28, 0.14);

  const woodfishGeo = new THREE.SphereGeometry(0.1, 10, 8);
  woodfishGeo.scale(1.15, 0.82, 1.0);
  woodfishGeo.translate(0.08, -0.26, 0.14);

  const lightstickGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.32, 7);
  lightstickGeo.rotateX(Math.PI * 0.38);
  lightstickGeo.translate(0, -0.28, 0.14);

  const tomeGeo = new THREE.BoxGeometry(0.26, 0.19, 0.035);
  tomeGeo.rotateX(-0.45);
  tomeGeo.translate(0, 0.56, 0.36);

  const exclGeo = new THREE.ConeGeometry(0.07, 0.32, 6);
  exclGeo.rotateX(Math.PI);

  const shadowGeo = new THREE.PlaneGeometry(0.95, 0.95);
  shadowGeo.rotateX(-Math.PI / 2);

  return {
    robeGeo,
    mantleGeo,
    beltGeo,
    stoleGeo,
    hoodGeo,
    scarfGeo,
    faceGeo,
    eyeGeo,
    armGeo,
    bootGeo,
    gpuGeo,
    woodfishGeo,
    lightstickGeo,
    tomeGeo,
    exclGeo,
    shadowGeo
  };
}

export class PilgrimManager {
  constructor(scene, world, data, particles, callbacks = {}) {
    this.scene = scene;
    this.world = world;
    this.data = data;
    this.particles = particles;
    this.callbacks = callbacks;

    this.maxCount = this.data.worldConfig.maxPilgrims || 1200;
    this.geos = createSharedInstancedGeometries();
    this.pilgrims = [];
    this.nextId = 1;
    this.feverDiscoActive = false;

    // Color lookup map per vendor
    this.vendorColorMap = new Map();
    this.vendorBrightMap = new Map();
    this.data.vendors.forEach((v) => {
      this.vendorColorMap.set(v.id, new THREE.Color(v.color));
      this.vendorBrightMap.set(v.id, new THREE.Color(v.secondaryColor || v.color));
    });

    this.buildInstancedBatches();

    // Reusable zero-GC scratch math objects for 1,200-pilgrim 60fps updates
    this._mRoot = new THREE.Matrix4();
    this._mBody = new THREE.Matrix4();
    this._mHead = new THREE.Matrix4();
    this._mArmL = new THREE.Matrix4();
    this._mArmR = new THREE.Matrix4();
    this._mTmp = new THREE.Matrix4();
    this._mLocal = new THREE.Matrix4();
    this._pos = new THREE.Vector3();
    this._quat = new THREE.Quaternion();
    this._scale = new THREE.Vector3(1, 1, 1);
    this._euler = new THREE.Euler(0, 0, 0, 'YXZ');

    // Organic random autonomous behavior timers
    this.organicDebateTimer = 6.5;
    this.organicProcessionTimer = 3.5;
  }

  buildInstancedBatches() {
    const N = this.maxCount;

    const darkClothMat = new THREE.MeshStandardMaterial({
      color: '#1e2230',
      roughness: 0.88,
      metalness: 0.06
    });
    // White base so setColorAt() tints cleanly into each vendor's rich matte velvet!
    const velvetFactionMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.82,
      metalness: 0.08
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#f0ca75',
      emissive: '#784e12',
      emissiveIntensity: 0.3,
      metalness: 0.92,
      roughness: 0.2,
      envMapIntensity: 1.7
    });
    const brightFactionMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const shadowFaceMat = new THREE.MeshBasicMaterial({ color: '#05060a' });
    const eyeMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
    const bootMat = new THREE.MeshStandardMaterial({ color: '#11141c', roughness: 0.9 });
    const exclMat = new THREE.MeshBasicMaterial({ color: '#fde68a' });
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.62
    });

    const makeBatch = (geo, mat, castShadow = false) => {
      const im = new THREE.InstancedMesh(geo, mat, N);
      im.count = 0;
      im.frustumCulled = false;
      im.castShadow = castShadow;
      im.receiveShadow = false;
      this.scene.add(im);
      return im;
    };

    this.instShadow = makeBatch(this.geos.shadowGeo, contactShadowMat, false);
    this.instCloak = makeBatch(this.geos.robeGeo, darkClothMat, true);
    this.instMantle = makeBatch(this.geos.mantleGeo, velvetFactionMat, false);
    this.instBelt = makeBatch(this.geos.beltGeo, goldMat, false);
    this.instStole = makeBatch(this.geos.stoleGeo, velvetFactionMat, false);
    this.instHood = makeBatch(this.geos.hoodGeo, velvetFactionMat, false);
    this.instScarf = makeBatch(this.geos.scarfGeo, velvetFactionMat, false);
    this.instFace = makeBatch(this.geos.faceGeo, shadowFaceMat, false);
    this.instEyeL = makeBatch(this.geos.eyeGeo, eyeMat, false);
    this.instEyeR = makeBatch(this.geos.eyeGeo, eyeMat, false);
    this.instArmL = makeBatch(this.geos.armGeo, darkClothMat, false);
    this.instArmR = makeBatch(this.geos.armGeo, darkClothMat, false);
    this.instBootL = makeBatch(this.geos.bootGeo, bootMat, false);
    this.instBootR = makeBatch(this.geos.bootGeo, bootMat, false);

    // 4 Archetype Props + Exclamation Mark
    this.instPropGPU = makeBatch(this.geos.gpuGeo, goldMat, false);
    this.instPropWoodfish = makeBatch(this.geos.woodfishGeo, goldMat, false);
    this.instPropLightL = makeBatch(this.geos.lightstickGeo, brightFactionMat, false);
    this.instPropLightR = makeBatch(this.geos.lightstickGeo, brightFactionMat, false);
    this.instPropTome = makeBatch(this.geos.tomeGeo, brightFactionMat, false);
    this.instExcl = makeBatch(this.geos.exclGeo, exclMat, false);

    this.allBatches = [
      this.instShadow,
      this.instCloak,
      this.instMantle,
      this.instBelt,
      this.instStole,
      this.instHood,
      this.instScarf,
      this.instFace,
      this.instEyeL,
      this.instEyeR,
      this.instArmL,
      this.instArmR,
      this.instBootL,
      this.instBootR,
      this.instPropGPU,
      this.instPropWoodfish,
      this.instPropLightL,
      this.instPropLightR,
      this.instPropTome,
      this.instExcl
    ];
    this.colorBatches = [this.instMantle, this.instStole, this.instHood, this.instScarf];
    this.brightColorBatches = [this.instPropLightL, this.instPropLightR, this.instPropTome];
  }

  syncBatchColorsForIndex(idx, vendorId) {
    const col = this.vendorColorMap.get(vendorId) || new THREE.Color('#eab308');
    const bCol = this.vendorBrightMap.get(vendorId) || col;
    for (let k = 0; k < this.colorBatches.length; k++) {
      this.colorBatches[k].setColorAt(idx, col);
      this.colorBatches[k].instanceColor.needsUpdate = true;
    }
    for (let k = 0; k < this.brightColorBatches.length; k++) {
      this.brightColorBatches[k].setColorAt(idx, bCol);
      this.brightColorBatches[k].instanceColor.needsUpdate = true;
    }
  }

  populateInitialFromData() {
    this.data.vendors.forEach((vendor) => {
      const count = vendor.initialPilgrims ?? 10;
      for (let i = 0; i < count; i++) {
        this.spawnPilgrim({ vendorId: vendor.id, instantAtAltar: true });
      }
    });
    this.reassignAllSlots();
    // Put ~12% of initial crowd into solemn circumambulation or meditation right away so scene feels alive immediately!
    this.pilgrims.forEach((p, idx) => {
      if (idx % 11 === 0) {
        p.state = 'CIRCUMAMBULATING';
        p.orbitAngle = Math.random() * Math.PI * 2;
        p.stateTimer = 14 + Math.random() * 18;
      }
    });
  }

  summonBatch({ vendorId, count, archetypeId = 'random', visitorMotto = '' }) {
    const maxP = this.maxCount;
    // Recycle oldest pilgrims if exceeding 1,200 cap
    if (this.pilgrims.length + count > maxP) {
      const drop = Math.min(this.pilgrims.length, this.pilgrims.length + count - maxP);
      this.pilgrims.splice(0, drop);
      // Re-sync instance colors after array shift
      this.pilgrims.forEach((p, idx) => this.syncBatchColorsForIndex(idx, p.vendorId));
    }

    const spawned = [];
    for (let i = 0; i < count; i++) {
      const p = this.spawnPilgrim({
        vendorId,
        instantAtAltar: false,
        archetypeId,
        customMotto: visitorMotto,
        spawnDelay: Math.min(2.8, i * 0.018),
        batchIndex: i,
        batchTotal: count
      });
      if (p) spawned.push(p);
    }
    this.reassignAllSlots();
    return spawned;
  }

  // One-click 1,000-Pilgrim Grand Spectacle distributed proportionally across all 22 shrines!
  summonToThousand(targetTotal = 1000) {
    const needed = Math.max(0, Math.min(this.maxCount, targetTotal) - this.pilgrims.length);
    if (needed <= 0) return 0;

    // Weight distribution by OpenRouter popularity + AA score so realistic frontier giants get grand crowds!
    const totalWeight = this.data.vendors.reduce(
      (acc, v) => acc + (v.orPopularity || 70) * (v.ring === 'inner' ? 1.7 : 0.85),
      0
    );

    let spawnedCount = 0;
    this.data.vendors.forEach((v) => {
      const w = (v.orPopularity || 70) * (v.ring === 'inner' ? 1.7 : 0.85);
      const n = Math.max(2, Math.round((w / totalWeight) * needed));
      for (let i = 0; i < n && this.pilgrims.length < Math.min(this.maxCount, targetTotal); i++) {
        this.spawnPilgrim({
          vendorId: v.id,
          instantAtAltar: false,
          spawnDelay: Math.random() * 2.4,
          batchIndex: i,
          batchTotal: n
        });
        spawnedCount++;
      }
    });
    this.reassignAllSlots();
    return spawnedCount;
  }

  spawnPilgrim({
    vendorId,
    instantAtAltar = false,
    archetypeId = 'random',
    customMotto = '',
    spawnDelay = 0,
    batchIndex = 0,
    batchTotal = 1
  }) {
    if (this.pilgrims.length >= this.maxCount) return null;

    const archetypes = this.data.pilgrimArchetypes;
    const archetype =
      archetypeId && archetypeId !== 'random'
        ? archetypes.find((a) => a.id === archetypeId) || archetypes[0]
        : archetypes[Math.floor(Math.random() * archetypes.length)];

    const id = this.nextId++;
    const name = `${PILGRIM_NAMES_ZH[id % PILGRIM_NAMES_ZH.length]}#${id}`;

    // Worship liturgical style: 0=Grand Kowtow, 1=Cyber Woodfish, 2=Chorus Lightsticks, 3=Levitate Meditation
    let worshipStyle = id % 4;
    if (archetype.accessory === 'woodfish') worshipStyle = 1;
    else if (archetype.accessory === 'lightsticks') worshipStyle = 2;
    else if (id % 9 === 0) worshipStyle = 3; // Elder levitating meditator monk!
    else worshipStyle = 0;

    const scale = 0.96 + Math.random() * 0.24;
    const loyalty = 0.12 + Math.random() * 0.82;

    const pilgrim = {
      id,
      name,
      archetype,
      vendorId,
      originVendorId: vendorId,
      defectCount: 0,
      loyalty,
      customMotto: customMotto ? customMotto.trim() : '',
      scale,
      worshipStyle,
      visible: instantAtAltar || spawnDelay <= 0.01,
      pos: new THREE.Vector3(0, 0, 0),
      yaw: 0,
      state: instantAtAltar ? 'WORSHIPPING' : 'SPAWNING',
      stateTimer: spawnDelay,
      spawnProgress: 0,
      animPhase: Math.random() * Math.PI * 2,
      blinkTimer: 1.5 + Math.random() * 4.5,
      woodfishTapTick: 0,
      faithTimer: 2.0 + Math.random() * 5.0,
      bubbleCooldown: 6.0 + Math.random() * 24.0,
      dustTimer: 0,
      slotIndex: 0,
      orbitAngle: Math.random() * Math.PI * 2,
      bellDelay: 0,
      debatePartner: null,
      debatePos: new THREE.Vector3(),
      fleeTargetPos: new THREE.Vector3(),
      targetPos: new THREE.Vector3(),
      spawnStart: new THREE.Vector3(0, 2.2, 0),
      spawnLand: new THREE.Vector3(),
      speed: (5.6 + Math.random() * 1.6) * (archetype.speed || 1.0)
    };

    const altar = this.world.altars.get(vendorId);
    if (instantAtAltar) {
      const idxInVendor = this.pilgrims.filter((p) => p.vendorId === vendorId).length;
      pilgrim.slotIndex = idxInVendor;
      const slot = this.world.getWorshipSlot(vendorId, idxInVendor);
      pilgrim.pos.copy(slot);
      pilgrim.targetPos.copy(slot);
      if (altar) {
        pilgrim.yaw = Math.atan2(
          altar.steleWorldPos.x - slot.x,
          altar.steleWorldPos.z - slot.z
        );
      }
    } else {
      // Burst from Central Pantheon Cathedral onto one of the 8 Grand Arched Bridges!
      const baseAngle = altar ? altar.angle : Math.random() * Math.PI * 2;
      // Snap spawn angle near nearest of the 8 grand bridges so they march cleanly across the mirror lake!
      const bridgeIdx = Math.round(((baseAngle + Math.PI / 2) / (Math.PI * 2)) * 8);
      const bridgeAngle = -Math.PI / 2 + (bridgeIdx * Math.PI * 2) / 8;
      pilgrim.bridgeAngle = bridgeAngle;
      const spread = ((batchIndex % 5) - 2) * 0.035;
      const landR = 14.8 + (batchIndex % 4) * 1.1;
      pilgrim.spawnLand.set(
        Math.cos(bridgeAngle + spread) * landR,
        0.38,
        Math.sin(bridgeAngle + spread) * landR
      );
      pilgrim.pos.copy(pilgrim.spawnStart);
    }

    const idx = this.pilgrims.length;
    this.pilgrims.push(pilgrim);
    this.syncBatchColorsForIndex(idx, vendorId);
    return pilgrim;
  }

  reassignAllSlots() {
    const counters = {};
    this.data.vendors.forEach((v) => {
      counters[v.id] = 0;
    });
    for (let i = 0; i < this.pilgrims.length; i++) {
      const p = this.pilgrims[i];
      const idx = counters[p.vendorId] ?? 0;
      counters[p.vendorId] = idx + 1;
      p.slotIndex = idx;
      p.targetPos.copy(this.world.getWorshipSlot(p.vendorId, idx));
    }
  }

  // === CORE GAMEPLAY & RANDOM EVENT TRIGGERS ===
  triggerNewModelMigration(newVendorId, defectionRate = 0.36) {
    const defectors = [];
    const loyalWitnesses = [];
    const newAltar = this.world.altars.get(newVendorId);
    const newVendor = this.data.vendors.find((v) => v.id === newVendorId);

    for (let i = 0; i < this.pilgrims.length; i++) {
      const p = this.pilgrims[i];
      if (p.vendorId === newVendorId) {
        p.animPhase = 0;
        continue;
      }
      const chance = Math.min(0.92, Math.max(0.06, defectionRate * (1.25 - p.loyalty * 0.55)));
      if (Math.random() < chance) {
        p.vendorId = newVendorId;
        p.defectCount += 1;
        p.state = 'SHOCK_JUMP';
        p.stateTimer = 0.38 + Math.random() * 0.24;
        p.visible = true;
        p.debatePartner = null;
        defectors.push(p);
      } else if (p.state === 'WORSHIPPING' && Math.random() < 0.4) {
        p.state = 'LOYAL_ANGRY';
        p.stateTimer = 1.6 + Math.random() * 0.6;
        if (newAltar) p.fleeTargetPos.copy(newAltar.position);
        loyalWitnesses.push(p);
      }
    }

    this.reassignAllSlots();

    // Sample comedic apostasy & loyalist bubbles
    defectors
      .sort(() => Math.random() - 0.5)
      .slice(0, 6)
      .forEach((p, idx) => {
        setTimeout(() => {
          if (this.callbacks.onBubble) {
            this.callbacks.onBubble(p, getRandomApostasyLine(newVendor), 'defect');
          }
        }, idx * 140);
      });

    loyalWitnesses
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .forEach((p, idx) => {
        setTimeout(() => {
          if (this.callbacks.onBubble) {
            this.callbacks.onBubble(p, getRandomLoyalistLine(), 'loyal');
          }
        }, 420 + idx * 200);
      });

    return { totalDefected: defectors.length };
  }

  // Event: Grand Cathedral Bell Synchronized Wave Prostration across ALL 1,000 pilgrims!
  triggerGlobalBellProstration() {
    for (let i = 0; i < this.pilgrims.length; i++) {
      const p = this.pilgrims[i];
      if (p.state === 'WORSHIPPING' || p.state === 'CIRCUMAMBULATING' || p.state === 'DEBATING') {
        const dist = Math.hypot(p.pos.x, p.pos.z);
        p.state = 'BELL_PROSTRATION';
        p.bellDelay = dist / 46.0; // ripple wave expands at 46 m/s matching the golden soundwave!
        p.stateTimer = 4.2 + p.bellDelay;
      }
    }
  }

  // Event: 503 Server Outage Wrath or Secret Quantization Lobotomy -> refugees scatter to other shrines!
  triggerShrineDisaster(victimVendorId, fleeRatio = 0.42, kind = 'outage') {
    const others = this.data.vendors.filter((v) => v.id !== victimVendorId);
    const refugees = [];
    for (let i = 0; i < this.pilgrims.length; i++) {
      const p = this.pilgrims[i];
      if (p.vendorId === victimVendorId && Math.random() < fleeRatio) {
        const dest = others[Math.floor(Math.random() * others.length)];
        p.vendorId = dest.id;
        p.defectCount += 1;
        p.state = 'SHOCK_JUMP';
        p.stateTimer = 0.35 + Math.random() * 0.2;
        refugees.push(p);
      }
    }
    this.reassignAllSlots();
    refugees.slice(0, 5).forEach((p, idx) => {
      setTimeout(() => {
        if (this.callbacks.onBubble) {
          const line = kind === 'outage' ? getRandomOutageCry() : getRandomLobotomyCry();
          this.callbacks.onBubble(p, line, 'defect');
        }
      }, idx * 150);
    });
    return refugees.length;
  }

  // Event: API Price-Slash Jubilee -> pulls bargain hunters to the generous shrine!
  triggerPriceJubilee(luckyVendorId, pullRate = 0.22) {
    const converts = [];
    for (let i = 0; i < this.pilgrims.length; i++) {
      const p = this.pilgrims[i];
      if (p.vendorId !== luckyVendorId && Math.random() < pullRate) {
        p.vendorId = luckyVendorId;
        p.defectCount += 1;
        p.state = 'STAMPEDING';
        converts.push(p);
      }
    }
    this.reassignAllSlots();
    converts.slice(0, 5).forEach((p, idx) => {
      setTimeout(() => {
        if (this.callbacks.onBubble) {
          this.callbacks.onBubble(p, getRandomJubileeCheer(), 'chant');
        }
      }, idx * 160);
    });
    return converts.length;
  }

  // Event: Theological Benchmark Debate between two rival sects!
  triggerTheologicalDebateWave(vendorAId, vendorBId, pairsCount = 10) {
    const altarA = this.world.altars.get(vendorAId);
    const altarB = this.world.altars.get(vendorBId);
    if (!altarA || !altarB) return 0;

    const poolA = this.pilgrims.filter((p) => p.vendorId === vendorAId && p.state === 'WORSHIPPING');
    const poolB = this.pilgrims.filter((p) => p.vendorId === vendorBId && p.state === 'WORSHIPPING');
    const pairs = Math.min(pairsCount, poolA.length, poolB.length);

    const mid = altarA.position.clone().lerp(altarB.position, 0.5);
    // Keep debate zone cleanly outside the Mirror Lake (`r >= 44`)!
    const mr = Math.hypot(mid.x, mid.z);
    if (mr < 46) {
      const a = Math.atan2(mid.z, mid.x);
      mid.set(Math.cos(a) * 48, 0, Math.sin(a) * 48);
    }

    for (let k = 0; k < pairs; k++) {
      const pA = poolA[k];
      const pB = poolB[k];
      const ang = (k / Math.max(1, pairs)) * Math.PI * 2;
      const spreadR = 2.5 + (k % 3) * 2.2;
      const spotX = mid.x + Math.cos(ang) * spreadR;
      const spotZ = mid.z + Math.sin(ang) * spreadR;

      pA.state = 'DEBATING';
      pB.state = 'DEBATING';
      pA.debatePartner = pB;
      pB.debatePartner = pA;
      pA.debatePos.set(spotX - 0.85, 0, spotZ);
      pB.debatePos.set(spotX + 0.85, 0, spotZ);
      pA.stateTimer = 8.5 + Math.random() * 3.0;
      pB.stateTimer = pA.stateTimer;

      if (k < 2 && this.callbacks.onBubble) {
        const [lineA, lineB] = getRandomDebatePair();
        setTimeout(() => this.callbacks.onBubble(pA, lineA, 'loyal'), 1800 + k * 700);
        setTimeout(() => this.callbacks.onBubble(pB, lineB, 'defect'), 2500 + k * 700);
      }
    }
    return pairs * 2;
  }

  getFollowerCounts() {
    const counts = {};
    this.data.vendors.forEach((v) => {
      counts[v.id] = 0;
    });
    for (let i = 0; i < this.pilgrims.length; i++) {
      const vid = this.pilgrims[i].vendorId;
      counts[vid] = (counts[vid] || 0) + 1;
    }
    return counts;
  }

  // Click detection uses instCloak directly -> hit.instanceId gives exact pilgrim!
  getClickableMesh() {
    return this.instCloak;
  }

  getPilgrimByInstanceId(instanceId) {
    return this.pilgrims[instanceId] || null;
  }

  getPilgrimById(id) {
    return this.pilgrims.find((p) => p.id === id) || null;
  }

  forceConvertSinglePilgrim(pilgrim, targetVendorId) {
    const idx = this.pilgrims.indexOf(pilgrim);
    if (idx < 0) return;
    pilgrim.vendorId = targetVendorId;
    pilgrim.defectCount += 1;
    pilgrim.state = 'SHOCK_JUMP';
    pilgrim.stateTimer = 0.45;
    this.reassignAllSlots();
    this.syncBatchColorsForIndex(idx, targetVendorId);
  }

  update(dt, elapsed) {
    const count = this.pilgrims.length;

    // Set active count on all 20 InstancedMesh batches
    for (let b = 0; b < this.allBatches.length; b++) {
      this.allBatches[b].count = count;
    }
    if (count === 0) return;

    // Organic autonomous crowd rituals (spontaneous circumambulation, central H100 pilgrimage, rival debates!)
    this.organicProcessionTimer -= dt;
    if (this.organicProcessionTimer <= 0) {
      this.organicProcessionTimer = 2.4;
      const p = this.pilgrims[Math.floor(Math.random() * count)];
      if (p && p.state === 'WORSHIPPING') {
        const roll = Math.random();
        if (roll < 0.55) {
          // Solemn clockwise circumambulation around their deity's stele!
          p.state = 'CIRCUMAMBULATING';
          p.orbitAngle = Math.random() * Math.PI * 2;
          p.stateTimer = 14 + Math.random() * 14;
        } else if (roll < 0.85) {
          // Walk to Central Golden H100 Cathedral to pray for VRAM & Tokens!
          p.state = 'CENTRE_PILGRIMAGE';
          const a = Math.random() * Math.PI * 2;
          p.debatePos.set(Math.cos(a) * 11.8, 1.38, Math.sin(a) * 11.8);
          p.stateTimer = 16;
        }
      }
    }

    this.organicDebateTimer -= dt;
    if (this.organicDebateTimer <= 0 && count > 20) {
      this.organicDebateTimer = 9.5;
      const vA = this.data.vendors[Math.floor(Math.random() * this.data.vendors.length)];
      const vB = this.data.vendors[Math.floor(Math.random() * this.data.vendors.length)];
      if (vA && vB && vA.id !== vB.id) {
        this.triggerTheologicalDebateWave(vA.id, vB.id, 1);
      }
    }

    // Main zero-GC articulated simulation & InstancedMesh matrix upload loop (1,000+ pilgrims in < 2ms!)
    for (let i = 0; i < count; i++) {
      const p = this.pilgrims[i];
      const altar = this.world.altars.get(p.vendorId);

      p.blinkTimer -= dt;
      const isBlinking = p.blinkTimer < 0.11;
      if (p.blinkTimer <= 0) p.blinkTimer = 2.5 + Math.random() * 4.5;

      // Pose parameters computed per state
      let bodyY = 0.06;
      let bodyPitch = 0;
      let bodyRoll = 0;
      let headPitch = 0;
      let headYaw = 0;
      let armLPitch = 0;
      let armLRoll = 0;
      let armRPitch = 0;
      let armRRoll = 0;
      let bootLStride = 0;
      let bootRStride = 0;
      let scarfPitch = 0.24;
      let eyeScaleX = 1.0;
      let eyeScaleY = isBlinking ? 0.12 : 1.0;
      let eyeTilt = 0;
      let showExcl = false;

      if (p.state === 'SPAWNING') {
        if (p.stateTimer > 0) {
          p.stateTimer -= dt;
          if (p.stateTimer <= 0) {
            p.visible = true;
            p.spawnProgress = 0;
          } else {
            this.writeHiddenInstance(i);
            continue;
          }
        }
        p.spawnProgress += dt * 1.65;
        const t = Math.min(1, p.spawnProgress);
        p.pos.lerpVectors(p.spawnStart, p.spawnLand, t);
        p.pos.y = (1 - t) * p.spawnStart.y + Math.sin(t * Math.PI) * 3.5;
        p.yaw += dt * 8.0;
        armLPitch = -2.2;
        armRPitch = -2.2;
        if (t >= 1) {
          p.pos.y = 0.38;
          p.state = 'WALKING';
        }
      } else if (p.state === 'SHOCK_JUMP') {
        p.stateTimer -= dt;
        const norm = Math.max(0, p.stateTimer / 0.5);
        p.pos.y = Math.sin(norm * Math.PI) * 1.15;
        bodyPitch = -0.22;
        armLPitch = -2.5;
        armLRoll = -0.45;
        armRPitch = -2.5;
        armRRoll = 0.45;
        eyeScaleX = 1.5;
        eyeScaleY = 1.6;
        showExcl = true;
        if (altar) p.yaw = Math.atan2(altar.position.x - p.pos.x, altar.position.z - p.pos.z);
        if (p.stateTimer <= 0) {
          p.pos.y = 0;
          p.state = 'HESITATE_LOOK';
          p.stateTimer = 0.48;
        }
      } else if (p.state === 'HESITATE_LOOK') {
        p.stateTimer -= dt;
        const lookOsc = Math.sin((0.48 - p.stateTimer) * 26.0);
        headYaw = lookOsc * 0.8;
        bodyRoll = lookOsc * 0.12;
        armLPitch = -1.3;
        armRPitch = -1.3;
        showExcl = true;
        if (p.stateTimer <= 0) {
          p.state = 'STAMPEDING';
        }
      } else if (p.state === 'LOYAL_ANGRY') {
        p.stateTimer -= dt;
        p.yaw = Math.atan2(p.fleeTargetPos.x - p.pos.x, p.fleeTargetPos.z - p.pos.z);
        const rage = elapsed * 18 + p.animPhase;
        p.pos.y = Math.abs(Math.sin(rage * 0.5)) * 0.16;
        eyeTilt = 0.4;
        eyeScaleY = 0.72;
        armRPitch = -2.45 + Math.sin(rage) * 0.42;
        armRRoll = 0.2;
        armLPitch = -0.5;
        bodyRoll = Math.sin(rage * 0.5) * 0.1;
        if (p.stateTimer <= 0) {
          p.pos.y = 0;
          p.state = 'WORSHIPPING';
        }
      } else if (p.state === 'CONVERT_FLASH') {
        p.stateTimer -= dt;
        const norm = 1 - Math.max(0, p.stateTimer / 0.48);
        p.yaw += dt * 13.5;
        p.pos.y = Math.sin(norm * Math.PI) * 0.5;
        armLPitch = -2.6;
        armRPitch = -2.6;
        if (p.stateTimer <= 0) {
          p.pos.y = 0;
          p.state = 'WORSHIPPING';
        }
      } else if (p.state === 'LOBOTOMIZED') {
        // 4-bit Quantization Ray victim: spinning wildly in circles with googly eyes shouting "9.11 > 9.9!"
        p.stateTimer -= dt;
        p.yaw += dt * 7.5;
        const wobble = elapsed * 16 + p.animPhase;
        p.pos.y = Math.abs(Math.sin(wobble * 0.6)) * 0.24;
        bodyPitch = Math.sin(wobble) * 0.32;
        bodyRoll = Math.cos(wobble * 0.8) * 0.28;
        headYaw = Math.sin(wobble * 1.4) * 0.95;
        armLPitch = -2.2 + Math.sin(wobble) * 0.7;
        armRPitch = -2.2 - Math.sin(wobble) * 0.7;
        eyeScaleX = 1.65;
        eyeScaleY = 1.65;
        showExcl = true;
        if (p.stateTimer <= 0) {
          p.pos.y = 0;
          p.state = 'WALKING';
        }
      } else if (p.state === 'RICE_FED') {
        // Hit by White Rice Cannon: happily bouncing & devouring rice before marching to new Patron!
        p.stateTimer -= dt;
        const nom = elapsed * 14 + p.animPhase;
        p.pos.y = Math.abs(Math.sin(nom)) * 0.26;
        bodyPitch = 0.22 + Math.sin(nom * 2) * 0.12;
        armLPitch = -1.6;
        armRPitch = -1.6;
        headPitch = Math.sin(nom * 2) * 0.25;
        if (p.stateTimer <= 0) {
          p.pos.y = 0;
          p.state = 'STAMPEDING';
        }
      } else if (p.state === 'VORTEX_SWIRL') {
        // Lifted into midair by Player's Cyber Vacuum Tornado! Position is updated by ChaosEngine.
        p.yaw += dt * 14.0;
        bodyPitch = 0.55;
        bodyRoll = Math.sin(elapsed * 20 + p.animPhase) * 0.45;
        armLPitch = -2.8;
        armRPitch = -2.8;
        eyeScaleX = 1.6;
        eyeScaleY = 1.6;
        showExcl = true;
      } else if (p.state === 'LAUNCHED') {
        // Yeeted across the 310m cathedral in a hilarious ballistic parabola!
        if (!p.vel) p.vel = new THREE.Vector3(0, 10, 0);
        p.vel.y -= 26.0 * dt;
        p.pos.addScaledVector(p.vel, dt);
        p.yaw += dt * 11.0;
        bodyPitch = 0.85;
        bodyRoll = elapsed * 8;
        armLPitch = -2.9;
        armRPitch = -2.9;
        showExcl = true;
        if (p.pos.y <= 0.04) {
          p.pos.y = 0;
          // Clamp inside outer island rim
          const rr = Math.hypot(p.pos.x, p.pos.z);
          if (rr > 144) {
            p.pos.x *= 144 / rr;
            p.pos.z *= 144 / rr;
          }
          p.state = 'WALKING';
          if (p.onLaunchLand) {
            const cb = p.onLaunchLand;
            p.onLaunchLand = null;
            cb(p);
          }
        }
      } else if (p.state === 'PARADE_FOLLOW') {
        // Joyfully marching in single-file parade behind the Player's Hero Avatar!
        const cyc = elapsed * 14 + p.animPhase;
        bodyY = Math.abs(Math.sin(cyc)) * 0.14;
        bodyPitch = 0.12;
        bodyRoll = Math.sin(cyc * 0.5) * 0.08;
        bootLStride = Math.sin(cyc) * 0.14;
        bootRStride = -bootLStride;
        armLPitch = -2.1 + Math.sin(cyc) * 0.35;
        armRPitch = -2.1 - Math.sin(cyc) * 0.35;
        scarfPitch = 0.42 + Math.sin(cyc) * 0.18;
      } else if (p.state === 'BELL_PROSTRATION') {
        p.stateTimer -= dt;
        if (p.bellDelay > 0) {
          p.bellDelay -= dt;
        } else {
          // Deep synchronized liturgical prostration as the golden cathedral bell sweeps over!
          if (altar) {
            p.yaw = Math.atan2(altar.steleWorldPos.x - p.pos.x, altar.steleWorldPos.z - p.pos.z);
          }
          const bT = Math.max(0, p.stateTimer / 4.2);
          const bow = Math.sin(Math.min(1, bT) * Math.PI);
          bodyPitch = bow * 1.2;
          bodyY = 0.06 - bow * 0.04;
          armLPitch = -bow * 2.1;
          armRPitch = -bow * 2.1;
          headPitch = -bow * 0.25;
          p.pos.y = 0;
        }
        if (p.stateTimer <= 0) {
          p.state = 'WORSHIPPING';
        }
      } else if (p.state === 'CIRCUMAMBULATING' && altar) {
        // Solemn clockwise devotional Kora/Tawaf procession around the Sacred Stele!
        p.stateTimer -= dt;
        const orbitR = 7.2 * altar.shrineScale;
        p.orbitAngle += (2.4 / orbitR) * dt;
        const destX = altar.position.x + Math.cos(p.orbitAngle) * orbitR;
        const destZ = altar.position.z + Math.sin(p.orbitAngle) * orbitR;
        const dx = destX - p.pos.x;
        const dz = destZ - p.pos.z;
        const d = Math.hypot(dx, dz) || 1;
        const step = Math.min(d, p.speed * 0.65 * dt);
        p.pos.x += (dx / d) * step;
        p.pos.z += (dz / d) * step;
        p.yaw = Math.atan2(dx, dz);

        const cyc = elapsed * 10 + p.animPhase;
        p.pos.y = Math.abs(Math.sin(cyc)) * 0.07;
        bootLStride = Math.sin(cyc) * 0.11;
        bootRStride = -bootLStride;
        armLPitch = -1.25; // hands clasped in solemn procession
        armRPitch = -1.25;
        scarfPitch = 0.34;

        if (p.stateTimer <= 0) {
          p.state = 'WALKING';
        }
      } else if (p.state === 'CENTRE_PILGRIMAGE') {
        // March to the Central Golden H100 Cathedral to offer prayer, then return!
        p.stateTimer -= dt;
        const dx = p.debatePos.x - p.pos.x;
        const dz = p.debatePos.z - p.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 1.2) {
          const dirX = dx / d;
          const dirZ = dz / d;
          const step = Math.min(d, p.speed * 1.1 * dt);
          p.pos.x += dirX * step;
          p.pos.z += dirZ * step;
          const newR = Math.hypot(p.pos.x, p.pos.z);
          const gY = newR > 13.8 && newR < 39.8 ? 0.38 : newR <= 13.8 ? 1.38 : 0;
          const cyc = elapsed * 12 + p.animPhase;
          p.pos.y = gY + Math.abs(Math.sin(cyc)) * 0.09;
          p.yaw = Math.atan2(dirX, dirZ);
          bootLStride = Math.sin(cyc) * 0.13;
          bootRStride = -bootLStride;
          armLPitch = -Math.sin(cyc) * 0.45;
          armRPitch = Math.sin(cyc) * 0.45;
        } else {
          // Bow deeply toward the Giant Spinning Golden H100 GPU!
          p.yaw = Math.atan2(-p.pos.x, -p.pos.z);
          p.pos.y = 1.38;
          const bow = 0.5 + 0.5 * Math.sin(elapsed * 2.5 + p.animPhase);
          bodyPitch = bow * 0.95;
          armLPitch = -bow * 1.9;
          armRPitch = -bow * 1.9;
        }
        if (p.stateTimer <= 0) {
          p.state = 'WALKING';
        }
      } else if (p.state === 'DEBATING') {
        // Theological Benchmark Debate between two rival sect monks!
        p.stateTimer -= dt;
        const dx = p.debatePos.x - p.pos.x;
        const dz = p.debatePos.z - p.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.45) {
          const step = Math.min(d, p.speed * 1.25 * dt);
          p.pos.x += (dx / d) * step;
          p.pos.z += (dz / d) * step;
          const cyc = elapsed * 15 + p.animPhase;
          p.pos.y = Math.abs(Math.sin(cyc)) * 0.12;
          p.yaw = Math.atan2(dx, dz);
          bootLStride = Math.sin(cyc) * 0.13;
          bootRStride = -bootLStride;
        } else {
          // Face rival partner & gesture passionately!
          if (p.debatePartner) {
            p.yaw = Math.atan2(
              p.debatePartner.pos.x - p.pos.x,
              p.debatePartner.pos.z - p.pos.z
            );
          }
          const arg = elapsed * 14 + p.animPhase;
          p.pos.y = Math.abs(Math.sin(arg * 0.5)) * 0.1;
          bodyPitch = 0.12;
          armLPitch = -1.6 + Math.sin(arg) * 0.55;
          armRPitch = -1.6 - Math.sin(arg) * 0.55;
          headPitch = Math.sin(arg * 1.2) * 0.22;
        }
        if (p.stateTimer <= 0) {
          // 25% chance a debater actually gets persuaded & converts to rival's god!
          if (p.debatePartner && Math.random() < 0.25) {
            const newId = p.debatePartner.vendorId;
            p.vendorId = newId;
            p.defectCount += 1;
            this.syncBatchColorsForIndex(i, newId);
            if (this.particles) {
              const col = this.vendorColorMap.get(newId);
              this.particles.emitConversionBurst(p.pos, col ? `#${col.getHexString()}` : '#fde68a');
            }
          }
          p.debatePartner = null;
          p.state = 'WALKING';
          p.targetPos.copy(this.world.getWorshipSlot(p.vendorId, p.slotIndex));
        }
      } else if (p.state === 'WALKING' || p.state === 'STAMPEDING') {
        const isStampede = p.state === 'STAMPEDING';
        const moveSpeed = p.speed * (isStampede ? 2.15 : 1.15);
        let dx = p.targetPos.x - p.pos.x;
        let dz = p.targetPos.z - p.pos.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.35) {
          p.pos.x = p.targetPos.x;
          p.pos.z = p.targetPos.z;
          p.pos.y = 0;
          if (isStampede) {
            this.syncBatchColorsForIndex(i, p.vendorId);
            if (altar && this.particles && Math.random() < 0.45) {
              this.particles.emitConversionBurst(p.pos, altar.vendor.color);
            }
            p.state = 'CONVERT_FLASH';
            p.stateTimer = 0.46;
          } else {
            p.state = 'WORSHIPPING';
          }
        } else {
          let dirX = dx / dist;
          let dirZ = dz / dist;

          // Keep newly summoned pilgrims marching cleanly along their Arched Marble Bridge across the Mirror Lake (`r < 40.2`)!
          const rCenter = Math.hypot(p.pos.x, p.pos.z);
          if (!isStampede && rCenter < 40.2 && rCenter > 12.0 && p.bridgeAngle !== undefined) {
            const bridgeExitX = Math.cos(p.bridgeAngle) * 41.5;
            const bridgeExitZ = Math.sin(p.bridgeAngle) * 41.5;
            const bdx = bridgeExitX - p.pos.x;
            const bdz = bridgeExitZ - p.pos.z;
            const bLen = Math.hypot(bdx, bdz) || 1;
            dirX = bdx / bLen;
            dirZ = bdz / bLen;
          } else if (isStampede && rCenter < 41.2 && rCenter > 0.1) {
            // Keep stampeding crowds sweeping gracefully around the 78m Mirror Lake (`r >= 40.5`)!
            const radX = p.pos.x / rCenter;
            const radZ = p.pos.z / rCenter;
            if (dirX * radX + dirZ * radZ < 0.35) {
              const tanX = -radZ;
              const tanZ = radX;
              const side = dirX * tanX + dirZ * tanZ >= 0 ? 1 : -1;
              dirX += tanX * side * 1.15 + radX * 0.85;
              dirZ += tanZ * side * 1.15 + radZ * 0.85;
              const nLen = Math.hypot(dirX, dirZ) || 1;
              dirX /= nLen;
              dirZ /= nLen;
            }
          }

          const step = Math.min(dist, moveSpeed * dt);
          p.pos.x += dirX * step;
          p.pos.z += dirZ * step;

          const newR = Math.hypot(p.pos.x, p.pos.z);
          const groundY = !isStampede && newR > 13.8 && newR < 39.8 ? 0.38 : 0;

          const freq = isStampede ? 22 : 13;
          const cyc = elapsed * freq + p.animPhase;
          p.pos.y = groundY + Math.abs(Math.sin(cyc)) * (isStampede ? 0.28 : 0.1);
          p.yaw = Math.atan2(dirX, dirZ);
          bootLStride = Math.sin(cyc) * 0.15;
          bootRStride = -bootLStride;
          scarfPitch = 0.3 + (isStampede ? 0.55 : 0.18) + Math.sin(cyc) * 0.22;

          if (isStampede) {
            bodyPitch = 0.28;
            bodyRoll = Math.sin(cyc) * 0.14;
            armLPitch = -2.55 + Math.sin(cyc * 1.3) * 0.45;
            armLRoll = -0.2;
            armRPitch = -2.55 - Math.sin(cyc * 1.3) * 0.45;
            armRRoll = 0.2;
            eyeScaleX = 1.3;
            eyeScaleY = 1.3;
            p.dustTimer -= dt;
            if (p.dustTimer <= 0 && this.particles) {
              if (Math.random() < 0.35) {
                this.particles.emitSprintDust(p.pos, altar ? altar.vendor.color : '#fde68a');
              }
              p.dustTimer = 0.16;
            }
          } else {
            bodyPitch = 0.08;
            bodyRoll = Math.sin(cyc * 0.5) * 0.05;
            armLPitch = -Math.sin(cyc) * 0.5;
            armRPitch = Math.sin(cyc) * 0.5;
          }
        }
      } else if (p.state === 'WORSHIPPING') {
        const dx = p.targetPos.x - p.pos.x;
        const dz = p.targetPos.z - p.pos.z;
        if (dx * dx + dz * dz > 0.35) {
          p.pos.x += dx * Math.min(1, dt * 3.0);
          p.pos.z += dz * Math.min(1, dt * 3.0);
        }
        if (altar) {
          p.yaw = Math.atan2(altar.steleWorldPos.x - p.pos.x, altar.steleWorldPos.z - p.pos.z);
        }
        eyeScaleY = isBlinking ? 0.12 : 0.7;

        const miracleExcite = this.feverDiscoActive ? 2.4 : altar && altar.miracleTimer > 0 ? 1.7 : 1.0;
        const t = elapsed * 2.3 * miracleExcite + p.animPhase;
        const activeStyle = this.feverDiscoActive ? 2 : p.worshipStyle;

        if (activeStyle === 0) {
          // Pose 0: Grand Five-Point Kowtow Prostration (`三跪九叩大礼拜`)
          const cycle = (t * 0.5) % (Math.PI * 2);
          const wave = Math.sin(cycle);
          if (wave > 0) {
            const bow = Math.pow(wave, 0.7);
            const doubleTap = wave > 0.7 ? Math.sin((wave - 0.7) * 32) * 0.1 : 0;
            bodyPitch = bow * 1.12 + doubleTap;
            bodyY = 0.06 - bow * 0.04;
            armLPitch = -bow * 1.85;
            armRPitch = -bow * 1.85;
            headPitch = -bow * 0.2 + doubleTap * 1.3;
          } else {
            const lift = -wave;
            bodyPitch = -lift * 0.15;
            armLPitch = -lift * 2.3;
            armLRoll = -lift * 0.22;
            armRPitch = -lift * 2.3;
            armRRoll = lift * 0.22;
            headPitch = -lift * 0.35;
          }
          p.pos.y = 0;
        } else if (activeStyle === 1) {
          // Pose 1: Tapping Cyber Wooden Fish (`敲赛博木鱼诵经`)
          bodyPitch = 0.18;
          bodyRoll = Math.sin(t * 0.8) * 0.05;
          armLPitch = -1.15;
          armLRoll = -0.2;
          const strike = Math.pow(Math.max(0, Math.sin((t * 2.2) % (Math.PI * 2))), 3.0);
          armRPitch = -1.45 + strike * 0.58;
          armRRoll = 0.18;
          headPitch = 0.12 + strike * 0.18;
          p.pos.y = 0;
          if (strike > 0.92 && elapsed - p.woodfishTapTick > 1.2) {
            p.woodfishTapTick = elapsed;
            if (Math.random() < 0.09 && this.particles) {
              this.particles.emitMeritSpark(p.pos);
            }
          }
        } else if (activeStyle === 2) {
          // Pose 2: Synchronized Choral Lightstick Hymn (`双持圣棒合唱应援`)
          const beat = t * 1.9;
          const bounce = Math.abs(Math.sin(beat));
          p.pos.y = bounce * 0.22;
          bodyPitch = 0.08 - bounce * 0.16;
          bodyRoll = Math.sin(beat * 0.5) * 0.16;
          const swing = Math.sin(beat * 0.5);
          armLPitch = -2.15 + Math.cos(beat) * 0.42;
          armLRoll = swing * 0.5 - 0.15;
          armRPitch = -2.15 + Math.cos(beat) * 0.42;
          armRRoll = swing * 0.5 + 0.15;
          headPitch = -0.22;
        } else {
          // Pose 3: Levitating Elder Meditation (`悬空打坐入定禅修`)
          p.pos.y = 0.46 + Math.sin(elapsed * 2.1 + p.animPhase) * 0.14;
          bodyPitch = -0.05;
          armLPitch = -0.9;
          armLRoll = -0.45;
          armRPitch = -0.9;
          armRRoll = 0.45;
          headPitch = 0.08;
        }

        // Throttled GPU faith streams so even 1,000 pilgrims keep the GPU particle pool silky!
        p.faithTimer -= dt;
        if (p.faithTimer <= 0 && altar) {
          p.faithTimer = 4.5 + Math.random() * 8.0;
          if (this.particles && Math.random() < Math.min(1, 90 / Math.max(40, count))) {
            this._pos.copy(p.pos);
            this._pos.y += 1.05;
            this.particles.emitFaithStream(
              this._pos,
              altar.steleWorldPos,
              altar.vendor.secondaryColor || altar.vendor.color
            );
          }
          if (this.callbacks.onFaithGain) this.callbacks.onFaithGain(altar.id, 2);
        }

        // Rich non-repetitive liturgical speech bubbles
        p.bubbleCooldown -= dt;
        if (p.bubbleCooldown <= 0 && altar) {
          p.bubbleCooldown = 14 + Math.random() * 28;
          if (Math.random() < Math.min(0.25, 14 / Math.max(40, count)) && this.callbacks.onBubble) {
            const text =
              p.customMotto && Math.random() < 0.5
                ? p.customMotto
                : generateDynamicChant(altar.vendor, this.data.vendors);
            this.callbacks.onBubble(p, text, 'chant');
          }
        }
      }

      // === COMPOSE & UPLOAD ARTICULATED INSTANCED MATRICES FOR PILGRIM `i` ===
      // 1. Contact Shadow Disc
      this._scale.set(p.scale, p.scale, p.scale);
      this._pos.set(p.pos.x, 0.025, p.pos.z);
      this._quat.identity();
      this._mTmp.compose(this._pos, this._quat, this._scale);
      this.instShadow.setMatrixAt(i, this._mTmp);

      // 2. Root Matrix
      this._euler.set(0, p.yaw, 0, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mRoot.compose(p.pos, this._quat, this._scale);

      // 3. Boots
      this._mLocal.makeTranslation(-0.1, 0.044, 0.03 + bootLStride);
      this._mTmp.multiplyMatrices(this._mRoot, this._mLocal);
      this.instBootL.setMatrixAt(i, this._mTmp);

      this._mLocal.makeTranslation(0.1, 0.044, 0.03 + bootRStride);
      this._mTmp.multiplyMatrices(this._mRoot, this._mLocal);
      this.instBootR.setMatrixAt(i, this._mTmp);

      // 4. Body Pivot (Cloak, Mantle, Belt, Stole)
      this._pos.set(0, bodyY, 0);
      this._euler.set(bodyPitch, 0, bodyRoll, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mLocal.compose(this._pos, this._quat, ONE_SCALE);
      this._mBody.multiplyMatrices(this._mRoot, this._mLocal);

      this.instCloak.setMatrixAt(i, this._mBody);
      this.instMantle.setMatrixAt(i, this._mBody);
      this.instBelt.setMatrixAt(i, this._mBody);
      this.instStole.setMatrixAt(i, this._mBody);

      // 5. Head Pivot (Hood, Face, Eyes, Scarf)
      this._pos.set(0, 0.87, 0);
      this._euler.set(headPitch, headYaw, 0, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mLocal.compose(this._pos, this._quat, ONE_SCALE);
      this._mHead.multiplyMatrices(this._mBody, this._mLocal);

      this.instHood.setMatrixAt(i, this._mHead);
      this.instFace.setMatrixAt(i, this._mHead);

      // Flowing back scarf
      this._pos.set(0, 0.04, -0.18);
      this._euler.set(scarfPitch, 0, 0, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mLocal.compose(this._pos, this._quat, ONE_SCALE);
      this._mTmp.multiplyMatrices(this._mHead, this._mLocal);
      this.instScarf.setMatrixAt(i, this._mTmp);

      // Expressive Left & Right Eyes
      this._pos.set(-0.056, 0.032, 0.165);
      this._euler.set(0, 0, -eyeTilt, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._scale.set(eyeScaleX, eyeScaleY, 1);
      this._mLocal.compose(this._pos, this._quat, this._scale);
      this._mTmp.multiplyMatrices(this._mHead, this._mLocal);
      this.instEyeL.setMatrixAt(i, this._mTmp);

      this._pos.set(0.056, 0.032, 0.165);
      this._euler.set(0, 0, eyeTilt, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mLocal.compose(this._pos, this._quat, this._scale);
      this._mTmp.multiplyMatrices(this._mHead, this._mLocal);
      this.instEyeR.setMatrixAt(i, this._mTmp);

      // 6. Articulated Arms
      this._pos.set(-0.22, 0.69, 0.02);
      this._euler.set(armLPitch, 0, armLRoll, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mLocal.compose(this._pos, this._quat, ONE_SCALE);
      this._mArmL.multiplyMatrices(this._mBody, this._mLocal);
      this.instArmL.setMatrixAt(i, this._mArmL);

      this._pos.set(0.22, 0.69, 0.02);
      this._euler.set(armRPitch, 0, armRRoll, 'YXZ');
      this._quat.setFromEuler(this._euler);
      this._mLocal.compose(this._pos, this._quat, ONE_SCALE);
      this._mArmR.multiplyMatrices(this._mBody, this._mLocal);
      this.instArmR.setMatrixAt(i, this._mArmR);

      // 7. Archetype Props (only show pilgrim's active prop batch!)
      const acc = p.archetype.accessory;
      this.instPropGPU.setMatrixAt(i, acc === 'gpu' ? this._mArmR : ZERO_MAT);
      this.instPropWoodfish.setMatrixAt(i, acc === 'woodfish' ? this._mArmL : ZERO_MAT);
      this.instPropLightL.setMatrixAt(i, acc === 'lightsticks' ? this._mArmL : ZERO_MAT);
      this.instPropLightR.setMatrixAt(i, acc === 'lightsticks' ? this._mArmR : ZERO_MAT);
      this.instPropTome.setMatrixAt(i, acc === 'tome' ? this._mBody : ZERO_MAT);

      // 8. Shock Exclamation Spike
      if (showExcl) {
        this._pos.set(0, 1.56, 0);
        this._euler.set(0, elapsed * 6, 0, 'YXZ');
        this._quat.setFromEuler(this._euler);
        this._mLocal.compose(this._pos, this._quat, ONE_SCALE);
        this._mTmp.multiplyMatrices(this._mRoot, this._mLocal);
        this.instExcl.setMatrixAt(i, this._mTmp);
      } else {
        this.instExcl.setMatrixAt(i, ZERO_MAT);
      }
    }

    for (let b = 0; b < this.allBatches.length; b++) {
      this.allBatches[b].instanceMatrix.needsUpdate = true;
    }
  }

  writeHiddenInstance(i) {
    for (let b = 0; b < this.allBatches.length; b++) {
      this.allBatches[b].setMatrixAt(i, ZERO_MAT);
    }
  }
}

const ONE_SCALE = new THREE.Vector3(1, 1, 1);
