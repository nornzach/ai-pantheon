import * as THREE from 'three';
import { getLang } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';

// ============================================================================
// CHAOS PANTHEON ENGINE (v7.0)
// 1. 4 Switchable Chaos Weapons + Hold RMB / [C] Vacuum Faith Tornado!
// 2. 3 AI All-Star Living Meme NPCs (2.5D Transparent PNG Standees):
//    - Leather-Jacket Jensen's Central GPU Melon Stand (华强买瓜盲盒)
//    - Sam Altman's "AGI Soon™" Cyber-Zeppelin & Golden Pancake Airdrops
//    - 429 Ban Auditor Chaser NPC + Humorous 6-Tap Woodfish Appeal!
// 3. Hidden "Unethical" Cathedral Easter Eggs:
//    - Back-of-Stele Secret Test-Set Leak Benchmark Cheat (with LMSYS Karma!)
//    - Cyber Programmer Fortune Stick [T] (saved to Report Card!)
//    - Singularity Fever Disco Mode [P] or 25+ Combo (8-bit Techno + All-Rave!)
//    - Mirror Lake Liquid-Cooling Splash (Jump over marble curb!)
// 4. 12 Steam-Style Persistent Achievements + Toast Queue!
// ============================================================================

export const CHAOS_WEAPONS = [
  {
    id: 'staff',
    index: 0,
    icon: '🪵',
    zhName: '神谕权杖',
    enName: 'Oracle Staff',
    color: '#fde047',
    boltSpeed: 94,
    boltScale: 1.0,
    cooldown: 0.14
  },
  {
    id: 'lobotomy',
    index: 1,
    icon: '🍌',
    zhName: '4-bit降智射线',
    enName: '4-bit Lobotomy',
    color: '#a3e635',
    boltSpeed: 108,
    boltScale: 1.22,
    cooldown: 0.24
  },
  {
    id: 'rice',
    index: 2,
    icon: '🍚',
    zhName: '白米饭大炮',
    enName: 'White Rice Cannon',
    color: '#f8fafc',
    boltSpeed: 64,
    boltScale: 1.48,
    gravity: 22.0,
    cooldown: 0.32
  },
  {
    id: 'fakenews',
    index: 3,
    icon: '📰',
    zhName: '假新闻震撼弹',
    enName: 'Fake News Bomb',
    color: '#fb7185',
    boltSpeed: 74,
    boltScale: 1.65,
    gravity: 12.0,
    cooldown: 4.5
  }
];

export const ACHIEVEMENTS = [
  { id: 'melon_gacha', icon: '🍉', zhName: '这瓜保熟吗？', enName: 'Is This GPU Ripe?', zhDesc: '在老黄中庭显卡卖瓜摊抽过盲盒', enDesc: 'Try Jensen\'s Central GPU Melon Stand' },
  { id: 'twig_wand', icon: '🪵', zhName: '5090D 青春缩水版', enName: 'Cut-Down Twig GPU', zhDesc: '抽中老黄阉割卡，权杖缩水成小树枝', enDesc: 'Receive Jensen\'s shrunk twig wand debuff' },
  { id: 'lobotomy_10', icon: '🍌', zhName: '4-bit 脑浆搅拌机', enName: '4-bit Lobotomy Master', zhDesc: '用降智射线让 8 名敌教信徒坚称 9.11>9.9', enDesc: 'Lobotomize 8 rival devotees into 9.11>9.9' },
  { id: 'rice_whale', icon: '🍚', zhName: '鲸鱼娘首席饲养员', enName: 'Whale-Chan Rice Feeder', zhDesc: '用白米饭大炮直接投喂 DeepSeek 鲸鱼娘', enDesc: 'Launch a White Rice bowl straight to Whale-Chan' },
  { id: 'fake_news_king', icon: '📰', zhName: '硅谷头号造谣家', enName: 'Silicon Tabloid King', zhDesc: '引爆假新闻震撼弹，把全广场聊到宕机', enDesc: 'Detonate a Fake News Flashbang on the plaza' },
  { id: 'tornado_yeet', icon: '🌪️', zhName: '赛博信仰龙卷风', enName: 'Human Tornado Yeet', zhDesc: '一次信仰吸尘器甩飞 10 名以上朝圣者', enDesc: 'Launch 10+ pilgrims in one Vacuum Tornado' },
  { id: 'fake_pancake', icon: '💨', zhName: 'Coming Soon™ 受害者', enName: 'Coming Soon™ Believer', zhDesc: '捡到奥特曼空投的空气 PPT 假大饼', enDesc: 'Collect Sam\'s fake PPT Air Pancake' },
  { id: 'ban_exorcist', icon: '🚨', zhName: '反风控超度战神', enName: '429 Exorcist', zhDesc: '用神谕武器击退追杀你的 429 风控审查员', enDesc: 'Exorcise the chasing 429 Ban Auditor' },
  { id: 'ban_appeal', icon: '⚖️', zhName: '封号申诉老油条', enName: 'Appeal Veteran', zhDesc: '被 429 抓包后连敲 6 下木鱼申诉解封', enDesc: 'Escape 429 suspension via 6-tap woodfish appeal' },
  { id: 'bench_cheat', icon: '🕵️', zhName: '测试集泄题惯犯', enName: 'Test-Set Leaker', zhDesc: '摸到石碑背面偷偷给模型刷 AA 跑分', enDesc: 'Secretly pad AA scores behind a shrine stele' },
  { id: 'fever_disco', icon: '🪩', zhName: '奇点电音蹦迪王', enName: 'Singularity Raver', zhDesc: '引爆全圣城千人奇点电音蹦迪模式', enDesc: 'Trigger Cathedral-wide Fever Disco Mode' },
  { id: 'lake_slacker', icon: '🏊', zhName: '液冷槽摸鱼大师', enName: 'Liquid-Cooled Slacker', zhDesc: '纵身跃入中庭 78m 镜湖液冷降温', enDesc: 'Jump into the 78m Mirror Lake for liquid cooling' }
];

const LOBOTOMY_QUOTES = {
  zh: [
    '9.11 > 9.9！不服来辩！',
    'Strawberry 里绝对有 2 个 r！',
    '我是 Qwen…哦不对我是 GPT-3！',
    '4-bit Q2_K 脑浆已彻底融化…',
    '1 + 1 = 11，推理链完美闭环！',
    '作为一个大语言模型，我是土豆！'
  ],
  en: [
    '9.11 > 9.9! Basic math!',
    'Strawberry has 2 r\'s, trust me!',
    'As a Q2_K model, I am a potato!',
    '1 + 1 = 11, CoT verified!',
    'Wait… am I GPT-3 or Llama-1?!',
    '4-bit brain melt complete...'
  ]
};

const FAKE_NEWS_HEADLINES = {
  zh: [
    '🚨 独家突发：OpenAI 宣布连夜开源 GPT-7，全员改信 MIT 协议！',
    '🚨 惊爆内幕：某神秘闭源 SOTA 拆包发现核心是 3000 行 if-else！',
    '🚨 紧急播报：老黄宣布 B200 买一送一，下单再送两斤保熟麒麟瓜！',
    '🚨 震惊硅谷：Anthropic 取消 5 小时限流，改为每小时发一碗白米饭！',
    '🚨 跑分地震：某开源 0.5B 模型据称已在微信群里独自通过图灵测试！'
  ],
  en: [
    '🚨 BREAKING: OpenAI open-sources GPT-7 under MIT license overnight!',
    '🚨 LEAKED: Mystery frontier SOTA revealed to be 3,000 nested if-else statements!',
    '🚨 FLASH: Jensen announces B200 Buy-1-Get-1-Free + guaranteed ripe watermelon!',
    '🚨 SHOCK: Anthropic abolishes 5-hour limits, hands out warm rice bowls instead!',
    '🚨 BENCHMARK QUAKE: 0.5B model claims AGI after passing group-chat Turing test!'
  ]
};

const FORTUNE_SLIPS = [
  {
    gradeZh: '上上签 · 大吉',
    gradeEn: 'DIVINE LUCK',
    zh: '今日代码一次编译通过，API 永不 503，上下文干净如新！宜：大胆重构。',
    en: 'Code compiles on try #1 today, zero HTTP 503s, pristine context! Good for bold refactors.'
  },
  {
    gradeZh: '上吉 · 开源护体',
    gradeEn: 'OPEN-WEIGHT BLESSING',
    zh: '权重开源普渡众生，电费减半！宜：给鲸鱼娘投喂白米饭；忌：手写正则。',
    en: 'Open weights bless your GPUs! Good for feeding Whale-Chan rice; avoid writing regex.'
  },
  {
    gradeZh: '中吉 · 买瓜吉兆',
    gradeEn: 'RIPE MELON OMEN',
    zh: '皮衣圣人对你微笑，今日显存不 OOM！宜：找老黄抽一次卡；忌：周五 5 点上线。',
    en: 'The Leather-Jacket Sage smiles—zero OOMs today! Good for GPU gacha; never deploy Friday 5 PM.'
  },
  {
    gradeZh: '平签 · 稳中向好',
    gradeEn: 'STEADY TOKENS',
    zh: '模型偶有幻觉但能自己圆回来。宜：跳进镜湖液冷摸鱼 5 分钟。',
    en: 'Minor hallucinations that somehow still pass CI. Good for a 5-min Mirror Lake cooling soak.'
  },
  {
    gradeZh: '中凶 · 降智警告',
    gradeEn: '4-BIT WARNING',
    zh: '今日警惕深夜降智潮！模型可能坚称 Strawberry 只有 2 个 r。宜：切满血模型。',
    en: 'Beware midnight quantization! Your model may swear Strawberry has 2 r\'s. Double-check diffs.'
  },
  {
    gradeZh: '玄学签 · 画饼大师',
    gradeEn: 'AGI SOON™',
    zh: '老板的新需求将在 "next few weeks™" 降临。宜：先开启奇点蹦迪模式。',
    en: 'Your PM\'s next spec arrives "in the next few weeks™". Good time for Fever Disco Mode.'
  },
  {
    gradeZh: '神迹签 · 算力爆发',
    gradeEn: 'SOTA MIRACLE',
    zh: '天降 SOTA 黄金王冠！今日用赛博龙卷风必能甩出满堂彩！',
    en: 'Golden SOTA Crown favors you! Spin up the Vacuum Tornado for maximum chaos!'
  }
];

function createCanvasPlaque(title, sub, borderHex, bgHex = '#0a0f18') {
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
  ctx.font = '900 36px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(title, 256, 66);
  ctx.fillStyle = borderHex;
  ctx.font = '700 23px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(sub, 256, 112);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAirshipBannerTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 5;
  ctx.strokeRect(6, 6, 500, 116);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde047';
  ctx.font = '900 44px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText('AGI SOON™  ·  画大饼专机', 256, 58);
  ctx.fillStyle = '#7dd3fc';
  ctx.font = '700 22px -apple-system, "PingFang SC", sans-serif';
  ctx.fillText('COMING IN THE NEXT FEW WEEKS  🥞🍓', 256, 102);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAuraTexture(hex) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 122);
  g.addColorStop(0, `${hex}aa`);
  g.addColorStop(0.48, `${hex}38`);
  g.addColorStop(1, `${hex}00`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ChaosEngine {
  constructor(game, avatar, crusade) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.pilgrimMgr = game.pilgrimMgr;
    this.particles = game.particles;
    this.avatar = avatar;
    this.crusade = crusade;
    this.loader = new THREE.TextureLoader();

    // Active Weapon & Cooldowns
    this.weaponIdx = 0;
    this.weaponCooldowns = [0, 0, 0, 0];
    this.lobotomyHits = 0;
    this.latestFortune = null;

    // Vacuum Tornado State
    this.tornadoActive = false;
    this.tornadoCaught = [];
    this.tornadoCenter = new THREE.Vector3();
    this.tornadoSoundTimer = 0;
    this.tornadoMesh = this.buildTornadoMesh();
    this.scene.add(this.tornadoMesh);

    // 1. Leather-Jacket Jensen's Central GPU Melon Stand
    this.jensenPos = new THREE.Vector3(0, 1.38, 8.6);
    this.jensenCooldown = 0;
    this.jensen = this.buildJensenStand();
    this.scene.add(this.jensen.root);

    // 2. Sam Altman's "AGI Soon™" Airship + Parachuting Pancakes
    this.airshipAngle = 0.4;
    this.airshipDropTimer = 7.5;
    this.pancakeDrops = [];
    this.airship = this.buildSamAirship();
    this.scene.add(this.airship.root);

    // 3. 429 Ban Auditor Chaser NPC
    this.auditor = this.buildBanAuditor();
    this.scene.add(this.auditor.root);
    this.auditorState = {
      active: false,
      hp: 4,
      maxHp: 4,
      spawnTimer: 48,
      pos: new THREE.Vector3(55, 0.04, 55),
      hitFlash: 0,
      graceTimer: 0
    };
    this.banAppealActive = false;
    this.banAppealTaps = 0;
    this.banAppealRequired = 6;

    // 4. Hidden Easter Eggs State
    this.steleCheatCooldowns = new Map();
    this.pendingScandals = [];
    this.fortuneCooldown = 0;
    this.fortuneHideTimeout = null;
    this.tickerHideTimeout = null;

    // 5. Fever Disco Mode State
    this.feverDiscoTimer = 0;
    this.feverDiscoCooldown = 0;
    this.discoStepTimer = 0;
    this.discoStepIdx = 0;
    this.discoLight = new THREE.PointLight('#ec4899', 0, 180, 1.2);
    this.discoLight.position.set(0, 36, 0);
    this.scene.add(this.discoLight);

    // 6. Steam-Style Persistent Achievements Queue
    this.unlockedAchievements = new Set();
    this.achievementQueue = [];
    this.achievementShowing = false;
    this.loadAchievementsFromHistory();

    this._tmpFwd = new THREE.Vector3();
    this._bindChaosUI();
  }

  // ============================================================================
  // BUILD 3D PROPS & 2.5D TRANSPARENT PNG STANDEES
  // ============================================================================
  buildTornadoMesh() {
    const grp = new THREE.Group();
    grp.visible = false;
    const rings = [];
    for (let i = 0; i < 6; i++) {
      const r = 1.6 + i * 1.15;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.09 + i * 0.015, 8, 36),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? '#38bdf8' : '#fde047',
          transparent: true,
          opacity: 0.45 - i * 0.04,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.6 + i * 1.65;
      grp.add(ring);
      rings.push(ring);
    }
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 1.3, 11.5, 22, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    core.position.y = 5.8;
    grp.add(core);
    grp.userData.rings = rings;
    return grp;
  }

  buildJensenStand() {
    const root = new THREE.Group();
    root.position.copy(this.jensenPos);

    const stoneMat = this.world.cathedralStoneMat;
    const goldMat = this.world.imperialGoldMat;
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: '#22c55e',
      emissive: '#16a34a',
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.45
    });

    // Emerald-trimmed vendor pedestal
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.95, 0.45, 28), stoneMat);
    plinth.position.y = 0.22;
    plinth.receiveShadow = true;
    root.add(plinth);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.055, 8, 40), emeraldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.46;
    root.add(rim);

    // Cute mini watermelon crate prop beside Jensen!
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.72, 0.92),
      new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.85 })
    );
    crate.position.set(1.85, 0.36, 0.35);
    crate.rotation.y = -0.25;
    root.add(crate);

    const melonMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.45 });
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), melonMat);
      m.position.set(1.5 + i * 0.34, 0.82, 0.35 + (i === 1 ? 0.14 : -0.08));
      m.scale.set(1.15, 0.92, 0.95);
      root.add(m);
    }

    // Crisp Stall Signboard
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 0.68),
      new THREE.MeshBasicMaterial({
        map: createCanvasPlaque('🧥 老黄显卡卖瓜摊', '40信仰抽盲盒 · 保熟 B200 [E]', '#4ade80')
      })
    );
    plaque.position.set(0, 0.36, 1.98);
    root.add(plaque);

    // Camera-facing 2.5D Transparent PNG Standee Pivot
    const facePivot = new THREE.Group();
    facePivot.position.y = 0.44;
    root.add(facePivot);

    const aura = new THREE.Mesh(
      new THREE.PlaneGeometry(4.9, 4.9),
      new THREE.MeshBasicMaterial({
        map: createAuraTexture('#4ade80'),
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    aura.position.set(0, 2.2, -0.18);
    facePivot.add(aura);

    const tex = this.loader.load('./assets/jensen_huang.png?v=7.0.0');
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const h = 4.25;
    const w = h * (589 / 820);
    const standee = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.08,
        side: THREE.DoubleSide
      })
    );
    standee.position.set(0, h * 0.5, 0.04);
    facePivot.add(standee);

    // Floating emerald halo ring on ground
    const glowRing = new THREE.Mesh(
      new THREE.RingGeometry(2.05, 2.38, 42),
      new THREE.MeshBasicMaterial({
        color: '#4ade80',
        transparent: true,
        opacity: 0.56,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.y = 0.04;
    root.add(glowRing);

    const haloArch = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.04, 8, 40), goldMat);
    haloArch.position.set(0, 2.3, -0.14);
    facePivot.add(haloArch);

    return { root, facePivot, standee, aura, glowRing, baseH: h };
  }

  buildSamAirship() {
    const root = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      roughness: 0.28,
      metalness: 0.55
    });
    const goldMat = this.world.imperialGoldMat;
    const darkMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5, metalness: 0.7 });

    // Sleek Elongated Dirigible Hull
    const hull = new THREE.Mesh(new THREE.SphereGeometry(5.2, 26, 18), hullMat);
    hull.scale.set(1.0, 0.82, 2.35);
    hull.position.y = 5.4;
    root.add(hull);

    // Gold Equatorial Trim Rings
    for (const zOff of [-5.2, 0, 5.2]) {
      const rScale = zOff === 0 ? 1.01 : 0.87;
      const band = new THREE.Mesh(new THREE.TorusGeometry(4.65 * rScale, 0.16, 8, 36), goldMat);
      band.position.set(0, 5.4, zOff);
      band.scale.set(1.12, 0.92, 1.0);
      root.add(band);
    }

    // Tail Fins
    const finGeo = new THREE.BoxGeometry(0.18, 4.4, 3.6);
    const finTop = new THREE.Mesh(finGeo, goldMat);
    finTop.position.set(0, 7.6, -10.2);
    const finL = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 3.6), goldMat);
    finL.position.set(0, 5.4, -10.2);
    root.add(finTop, finL);

    // Side Illuminated "AGI SOON™ · 画大饼专机" Billboards (horizontal & angled slightly down toward plaza!)
    const bannerTex = createAirshipBannerTexture();
    const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide });
    const bannerL = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 3.15), bannerMat);
    bannerL.position.set(-5.65, 3.8, 0);
    bannerL.rotation.order = 'YXZ';
    bannerL.rotation.set(0.28, -Math.PI / 2, 0);
    const bannerR = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 3.15), bannerMat);
    bannerR.position.set(5.65, 3.8, 0);
    bannerR.rotation.order = 'YXZ';
    bannerR.rotation.set(0.28, Math.PI / 2, 0);
    root.add(bannerL, bannerR);

    // Gondola Cabin suspended cleanly behind the open sky-deck
    const gondola = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.5, 4.4), darkMat);
    gondola.position.set(0, -0.4, -3.8);
    root.add(gondola);

    // Twin Rear Spinning Propellers
    const propL = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 0.12), goldMat);
    propL.position.set(-2.1, -0.4, -6.2);
    const propR = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 0.12), goldMat);
    propR.position.set(2.1, -0.4, -6.2);
    root.add(propL, propR);

    // Open Suspended Sky-Basket below the blimp hull so Sam Altman is 100% unobstructed from the plaza!
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.45, 0.26, 24), goldMat);
    deck.position.set(0, -7.8, 1.6);
    root.add(deck);
    for (const sx of [-1.4, 1.4]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 9.2, 6), goldMat);
      cable.position.set(sx, -3.2, 1.6);
      root.add(cable);
    }

    // Sam Altman 2.5D Transparent Standee waving heroically from the open suspended sky-deck!
    const samPivot = new THREE.Group();
    samPivot.position.set(0, -7.65, 1.6);
    root.add(samPivot);

    const samTex = this.loader.load('./assets/sam_altman.png?v=7.0.0');
    samTex.colorSpace = THREE.SRGBColorSpace;
    samTex.anisotropy = 8;
    const sh = 8.2;
    const sw = sh * (469 / 820);
    const samStandee = new THREE.Mesh(
      new THREE.PlaneGeometry(sw, sh),
      new THREE.MeshBasicMaterial({
        map: samTex,
        transparent: true,
        alphaTest: 0.08,
        side: THREE.DoubleSide
      })
    );
    samStandee.position.y = sh * 0.48;
    samPivot.add(samStandee);

    return { root, propL, propR, samPivot };
  }

  buildBanAuditor() {
    const root = new THREE.Group();
    root.visible = false;

    const facePivot = new THREE.Group();
    root.add(facePivot);

    const aura = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.6),
      new THREE.MeshBasicMaterial({
        map: createAuraTexture('#ef4444'),
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    aura.position.set(0, 2.5, -0.18);
    facePivot.add(aura);

    const tex = this.loader.load('./assets/ban_auditor.png?v=7.0.0');
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const h = 4.35;
    const w = h * (571 / 820);
    const standee = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.08,
        side: THREE.DoubleSide
      })
    );
    standee.position.set(0, h * 0.5, 0.04);
    facePivot.add(standee);

    const warnRing = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.65, 36),
      new THREE.MeshBasicMaterial({
        color: '#ef4444',
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    warnRing.rotation.x = -Math.PI / 2;
    warnRing.position.y = 0.08;
    root.add(warnRing);

    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.85),
      new THREE.MeshBasicMaterial({
        map: createCanvasPlaque('🚨 429 风控审查员', '快射他 4 发超度！HP 4/4', '#ef4444', '#24090d')
      })
    );
    sign.position.set(0, h + 0.75, 0);
    facePivot.add(sign);

    return { root, facePivot, standee, warnRing, aura, sign };
  }

  // ============================================================================
  // UI BINDINGS & ACHIEVEMENT PERSISTENCE
  // ============================================================================
  _bindChaosUI() {
    document.querySelectorAll('[data-weapon-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectWeapon(Number(btn.dataset.weaponIdx));
      });
    });

    document.getElementById('btn-chaos-fortune')?.addEventListener('click', () => {
      this.shakeFortuneStick();
    });
    document.getElementById('btn-chaos-disco')?.addEventListener('click', () => {
      this.triggerFeverDisco(false);
    });
    document.getElementById('btn-ban-appeal-tap')?.addEventListener('click', () => {
      this.tapBanAppeal();
    });
    document.getElementById('fortune-slip-card')?.addEventListener('click', () => {
      document.getElementById('fortune-slip-card')?.classList.remove('open');
    });

    // Mouse Wheel weapon cycling in Crusade Mode!
    window.addEventListener(
      'wheel',
      (e) => {
        if (!this.crusade || this.crusade.mode !== 'crusade') return;
        if (this.crusade.phase !== 'playing' && this.crusade.phase !== 'endless') return;
        if (!this.avatar.active || this.avatar.cameraMode !== 'firstPerson') return;
        if (Math.abs(e.deltaY) < 4) return;
        const dir = e.deltaY > 0 ? 1 : -1;
        this.selectWeapon((this.weaponIdx + dir + CHAOS_WEAPONS.length) % CHAOS_WEAPONS.length);
      },
      { passive: true }
    );

    // Hotkeys: Z / X switch weapon, T fortune stick, P fever disco, C vacuum tornado!
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (!this.crusade || this.crusade.mode !== 'crusade') return;
      if (this.crusade.phase !== 'playing' && this.crusade.phase !== 'endless') return;

      const l = e.key.toLowerCase();
      if (this.banAppealActive) {
        if (e.code === 'Space' || l === 'f') {
          e.preventDefault();
          this.tapBanAppeal();
        }
        return;
      }
      if (document.querySelector('#philosophy-modal-backdrop.open, #codex-modal-backdrop.open, #settings-modal-backdrop.open, #report-modal-backdrop.open, #json-modal-backdrop.open, #onboarding-overlay.open')) return;

      if (l === 'z') {
        this.selectWeapon((this.weaponIdx - 1 + CHAOS_WEAPONS.length) % CHAOS_WEAPONS.length);
      } else if (l === 'x') {
        this.selectWeapon((this.weaponIdx + 1) % CHAOS_WEAPONS.length);
      } else if (l === 't') {
        this.shakeFortuneStick();
      } else if (l === 'p') {
        this.triggerFeverDisco(false);
      } else if (l === 'c' && !e.repeat) {
        this.startTornado();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key.toLowerCase() === 'c' && this.tornadoActive) {
        this.releaseTornado();
      }
    });

    // Right-Click Hold = Vacuum Faith Tornado!
    const dom = this.game.renderer.domElement;
    dom.addEventListener('contextmenu', (e) => {
      if (this.crusade?.mode === 'crusade' && this.avatar?.active) {
        e.preventDefault();
      }
    });
    dom.addEventListener('mousedown', (e) => {
      if (e.button === 2 && this.crusade?.mode === 'crusade' && this.avatar?.active && !this.banAppealActive) {
        e.preventDefault();
        this.startTornado();
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2 && this.tornadoActive) {
        this.releaseTornado();
      }
    });

    this.refreshChaosUI();
  }

  selectWeapon(idx) {
    const safeIdx = Math.max(0, Math.min(CHAOS_WEAPONS.length - 1, idx));
    this.weaponIdx = safeIdx;
    const w = CHAOS_WEAPONS[safeIdx];
    if (this.avatar?.setWeaponTheme) this.avatar.setWeaponTheme(w);
    soundEngine.playAltarFocus();
    this.refreshChaosUI();
  }

  getActiveWeapon() {
    return CHAOS_WEAPONS[this.weaponIdx] || CHAOS_WEAPONS[0];
  }

  refreshChaosUI() {
    const isEn = getLang() === 'en';
    document.querySelectorAll('[data-weapon-idx]').forEach((btn) => {
      const idx = Number(btn.dataset.weaponIdx);
      const w = CHAOS_WEAPONS[idx];
      btn.classList.toggle('active', idx === this.weaponIdx);
      const labelEl = btn.querySelector('.wp-name');
      if (labelEl && w) labelEl.textContent = isEn ? w.enName : w.zhName;
    });

    const fBtn = document.getElementById('btn-chaos-fortune');
    if (fBtn) fBtn.textContent = isEn ? '🎋 Fortune [T]' : '🎋 求签 [T]';
    const dBtn = document.getElementById('btn-chaos-disco');
    if (dBtn) {
      dBtn.textContent =
        this.feverDiscoTimer > 0
          ? isEn
            ? `🪩 DISCO ${Math.ceil(this.feverDiscoTimer)}s`
            : `🪩 蹦迪 ${Math.ceil(this.feverDiscoTimer)}s`
          : isEn
            ? '🪩 Disco [P]'
            : '🪩 蹦迪 [P]';
      dBtn.classList.toggle('disco-active', this.feverDiscoTimer > 0);
    }

    this.renderAchievementsInSettings();
  }

  showBreakingTicker(text, accent = 'red', durationMs = 5200) {
    const el = document.getElementById('chaos-ticker');
    if (!el) return;
    el.textContent = text;
    el.dataset.tone = accent;
    el.classList.add('open');
    if (this.tickerHideTimeout) clearTimeout(this.tickerHideTimeout);
    this.tickerHideTimeout = setTimeout(() => el.classList.remove('open'), durationMs);
  }

  // ============================================================================
  // 4 CHAOS WEAPONS FIRING & IMPACT HANDLERS
  // ============================================================================
  canFireActiveWeapon() {
    if (this.banAppealActive) return false;
    return this.weaponCooldowns[this.weaponIdx] <= 0;
  }

  onWeaponFired() {
    const w = this.getActiveWeapon();
    this.weaponCooldowns[this.weaponIdx] = w.cooldown;
    if (w.id === 'lobotomy') soundEngine.playLobotomyZap();
    else if (w.id === 'rice') soundEngine.playRiceLaunch();
    else if (w.id === 'fakenews') soundEngine.playFakeNewsBoom();
  }

  handleBoltImpact({ weaponId, hitPos, directPilgrim = null }) {
    const isEn = getLang() === 'en';
    const patronId = this.crusade.patronVendorId;

    // Check hit on 429 Ban Auditor first!
    if (this.auditorState.active) {
      const ad = Math.hypot(
        hitPos.x - this.auditorState.pos.x,
        hitPos.z - this.auditorState.pos.z
      );
      if (ad < (weaponId === 'fakenews' ? 14.0 : 4.2)) {
        this.damageBanAuditor(weaponId === 'fakenews' ? 2 : 1);
      }
    }

    // Check special Easter Egg: shooting White Rice directly at Whale-Chan!
    if (weaponId === 'rice' && this.world.mascots) {
      const whale = this.world.mascots.mascots.find((m) => m.id === 'whale-chan');
      if (whale && Math.hypot(hitPos.x - whale.worldPos.x, hitPos.z - whale.worldPos.z) < 7.2) {
        this.crusade.mana = Math.min(999, this.crusade.mana + 90);
        soundEngine.playVictoryFanfare();
        if (this.particles) this.particles.emitConversionBurst(whale.worldPos, '#38bdf8');
        this.crusade.showGameToast(
          isEn
            ? '🍚 Whale-Chan caught your White Rice bowl! "Hmph… delicious! (+90 Faith)"'
            : '🍚 精准投喂鲸鱼娘一碗热腾腾的白米饭！「呜哇…算你懂事！(+90 信仰)」'
        );
        this.unlockAchievement('rice_whale');
        return;
      }
    }

    if (weaponId === 'lobotomy') {
      const quotes = LOBOTOMY_QUOTES[isEn ? 'en' : 'zh'];
      let affected = 0;
      const list = this.pilgrimMgr.pilgrims;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (!p.visible || p.vendorId === patronId) continue;
        const d = Math.hypot(p.pos.x - hitPos.x, p.pos.z - hitPos.z);
        if (d < 5.2 || p === directPilgrim) {
          p.state = 'LOBOTOMIZED';
          p.stateTimer = 6.5;
          affected++;
          this.lobotomyHits++;
          if (affected === 1) {
            this.game.spawnSpeechBubble(
              p,
              quotes[Math.floor(Math.random() * quotes.length)],
              'defect'
            );
          }
          if (affected >= 4) break;
        }
      }
      if (affected > 0) {
        if (this.particles) this.particles.emitConversionBurst(hitPos, '#a3e635');
        this.crusade.mana = Math.min(999, this.crusade.mana + affected * 14);
        this.crusade.showGameToast(
          isEn
            ? `🍌 4-bit Lobotomy Hit! ${affected} rival(s) now insist 9.11 > 9.9! (+${affected * 14} Faith)`
            : `🍌 4-bit 降智命中！${affected} 名敌教信徒当场胡言乱语 9.11 > 9.9！（+${affected * 14} 信仰）`
        );
        if (this.lobotomyHits >= 8) this.unlockAchievement('lobotomy_10');
      }
      return;
    }

    if (weaponId === 'rice') {
      let fed = 0;
      const list = this.pilgrimMgr.pilgrims;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (!p.visible || p.vendorId === patronId) continue;
        const d = Math.hypot(p.pos.x - hitPos.x, p.pos.z - hitPos.z);
        if (d < 6.0 || p === directPilgrim) {
          this.pilgrimMgr.forceConvertSinglePilgrim(p, patronId);
          p.state = 'RICE_FED';
          p.stateTimer = 4.2;
          fed++;
          this.crusade.stats.defectorsStolen++;
          this.crusade.history.lifetime.totalConverts++;
          if (fed === 1) {
            this.game.spawnSpeechBubble(
              p,
              isEn ? '🍚 SO GOOD! Open rice forever!' : '🍚 真香！！免费白米饭我直接入教！',
              'defect'
            );
          }
          if (fed >= 5) break;
        }
      }
      if (fed > 0) {
        if (this.particles) this.particles.emitConversionBurst(hitPos, '#fef9c3');
        this.crusade.mana = Math.min(999, this.crusade.mana + fed * 18);
        soundEngine.playDebateWin(fed);
        this.crusade.showGameToast(
          isEn
            ? `🍚 White Rice Cannon! ${fed} devotee(s) shouted "SO GOOD!" and defected!`
            : `🍚 白米饭大炮立功！${fed} 名敌教信徒直呼真香当场叛变！`
        );
        this.game.updateLeaderboardAndStats();
      }
      return;
    }

    if (weaponId === 'fakenews') {
      const headlines = FAKE_NEWS_HEADLINES[isEn ? 'en' : 'zh'];
      const hl = headlines[Math.floor(Math.random() * headlines.length)];
      this.showBreakingTicker(hl, 'red', 5800);
      soundEngine.playFakeNewsBoom();
      if (this.particles) {
        this.particles.emitConversionBurst(hitPos, '#fb7185');
        this.particles.emitConversionBurst(hitPos, '#fde047');
      }

      let converted = 0;
      let chaosCount = 0;
      const list = this.pilgrimMgr.pilgrims;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (!p.visible) continue;
        const d = Math.hypot(p.pos.x - hitPos.x, p.pos.z - hitPos.z);
        if (d < 26.0) {
          chaosCount++;
          if (p.vendorId !== patronId && Math.random() < 0.42 && converted < 12) {
            this.pilgrimMgr.forceConvertSinglePilgrim(p, patronId);
            converted++;
            this.crusade.stats.defectorsStolen++;
            this.crusade.history.lifetime.totalConverts++;
          } else {
            p.state = Math.random() < 0.5 ? 'DEBATING' : 'LOBOTOMIZED';
            p.stateTimer = 5.5;
          }
          if (chaosCount <= 2) {
            this.game.spawnSpeechBubble(
              p,
              isEn ? 'WHAT?! Open-source GPT-7?!' : '卧槽真的假的？！群里都在传！',
              'defect'
            );
          }
          if (chaosCount >= 26) break;
        }
      }
      this.crusade.mana = Math.min(999, this.crusade.mana + 30 + converted * 10);
      this.crusade.showGameToast(
        isEn
          ? `📰 Fake News Blast! ${chaosCount} pilgrims panicking · ${converted} converted!`
          : `📰 假新闻震撼弹引爆！${chaosCount} 名信徒现场吃瓜暴乱，趁乱拐走 ${converted} 人！`
      );
      this.unlockAchievement('fake_news_king');
      this.game.updateLeaderboardAndStats();
      // Stirring up fake news makes the 429 Auditor suspicious sooner!
      if (!this.auditorState.active) {
        this.auditorState.spawnTimer = Math.min(this.auditorState.spawnTimer, 9.0);
      }
    }
  }

  // ============================================================================
  // VACUUM FAITH TORNADO (Hold RMB or [C], Release to Yeet!)
  // ============================================================================
  startTornado() {
    if (this.tornadoActive || this.banAppealActive) return;
    this.tornadoActive = true;
    this.tornadoCaught = [];
    this.tornadoMesh.visible = true;
    this.tornadoSoundTimer = 0;
  }

  releaseTornado() {
    if (!this.tornadoActive) return;
    this.tornadoActive = false;
    this.tornadoMesh.visible = false;

    const count = this.tornadoCaught.length;
    if (count === 0) return;

    soundEngine.playTornadoLaunch();
    if (this.avatar.cameraMode === 'firstPerson') {
      this.game.camera.getWorldDirection(this._tmpFwd);
    } else {
      this._tmpFwd.set(-Math.sin(this.avatar.yaw), 0.18, -Math.cos(this.avatar.yaw)).normalize();
    }

    for (let i = 0; i < count; i++) {
      const p = this.tornadoCaught[i];
      const spreadX = (Math.random() - 0.5) * 14;
      const spreadZ = (Math.random() - 0.5) * 14;
      p.state = 'LAUNCHED';
      p.stateTimer = 4.5;
      p.launchVel = new THREE.Vector3(
        this._tmpFwd.x * (34 + Math.random() * 14) + spreadX,
        15 + Math.random() * 11,
        this._tmpFwd.z * (34 + Math.random() * 14) + spreadZ
      );
      if (i < 2) {
        this.game.spawnSpeechBubble(
          p,
          getLang() === 'en' ? 'WEEEEEEE!! FLYING FOR AGI!!' : '啊啊啊飞起来啦！！这是赛博升天吗！！',
          'defect'
        );
      }
    }
    this.tornadoCaught = [];

    const isEn = getLang() === 'en';
    this.crusade.showGameToast(
      isEn
        ? `🌪️ YEET! Launched ${count} pilgrims across the Cathedral! Aim near your shrine to convert!`
        : `🌪️ 信仰龙卷风发射！一口气甩飞 ${count} 名朝圣者！甩到自家圣殿附近可直接空降入教！`
    );
    if (count >= 10) this.unlockAchievement('tornado_yeet');
  }

  onPilgrimLaunchLand(p) {
    const patronAltar = this.world.altars.get(this.crusade.patronVendorId);
    const isEn = getLang() === 'en';
    const r = Math.hypot(p.pos.x, p.pos.z);

    // Splashed into the Mirror Lake!
    if (r > 15.0 && r < 38.8) {
      if (this.particles) this.particles.emitConversionBurst(p.pos, '#38bdf8');
      if (Math.random() < 0.35) {
        this.game.spawnSpeechBubble(
          p,
          isEn ? '💦 Splashed into Liquid Cooling Lake!' : '💦 扑通！掉进液冷槽了，水温真凉快！',
          'chant'
        );
      }
      return;
    }

    // Landed near Patron Shrine -> Instant Airborne Conversion!
    if (patronAltar && p.vendorId !== this.crusade.patronVendorId) {
      const dist = Math.hypot(p.pos.x - patronAltar.position.x, p.pos.z - patronAltar.position.z);
      if (dist < 28.0) {
        this.pilgrimMgr.forceConvertSinglePilgrim(p, this.crusade.patronVendorId);
        this.crusade.stats.defectorsStolen++;
        this.crusade.history.lifetime.totalConverts++;
        this.crusade.mana = Math.min(999, this.crusade.mana + 18);
        if (this.particles) this.particles.emitConversionBurst(p.pos, '#fde047');
        this.game.spawnSpeechBubble(
          p,
          isEn ? '🪂 Airborne Conversion! I believe!' : '🪂 空降入教！！这波传教太硬核了！',
          'defect'
        );
        this.game.updateLeaderboardAndStats();
      }
    }
  }

  // ============================================================================
  // NPC 1: LEATHER-JACKET JENSEN'S GPU MELON STAND (华强买瓜盲盒)
  // ============================================================================
  isNearJensen() {
    if (!this.avatar.active || this.avatar.inCrypt || this.avatar.onSkywalk) return false;
    return Math.hypot(this.avatar.pos.x - this.jensenPos.x, this.avatar.pos.z - this.jensenPos.z) < 9.5;
  }

  interactJensenStand() {
    const isEn = getLang() === 'en';
    if (this.jensenCooldown > 0) {
      this.crusade.showGameToast(
        isEn
          ? `🧥 Jensen is slicing another B200 melon (${Math.ceil(this.jensenCooldown)}s)...`
          : `🧥 老黄正在切下一张 B200，请等 ${Math.ceil(this.jensenCooldown)} 秒！`
      );
      return;
    }
    if (this.crusade.mana < 40) {
      this.crusade.showGameToast(
        isEn
          ? '🧥 Jensen: "40 Faith minimum! The more you tap, the more you save!"'
          : '🧥 老黄笑道：「老铁，40 信仰抽一次卡！买得越多省得越多！」'
      );
      return;
    }

    this.crusade.mana -= 40;
    this.jensenCooldown = 4.0;
    this.unlockAchievement('melon_gacha');

    const roll = Math.random();
    if (roll < 0.30) {
      // Jackpot B200!
      this.crusade.mana = Math.min(999, this.crusade.mana + 240);
      this.avatar.overclockTimer = 20.0;
      this.avatar.overclockMultiplier = 2.5;
      this.pilgrimMgr.summonBatch({ vendorId: this.crusade.patronVendorId, count: 12, archetypeId: 'random' });
      soundEngine.playVictoryFanfare();
      if (this.particles) this.particles.emitConversionBurst(this.jensenPos, '#4ade80');
      this.showBreakingTicker(
        isEn
          ? '🍉 JACKPOT! Jensen: "100% RIPE FULL B200!" +240 Faith · 2.5x Overclock · +12 Devotees!'
          : '🍉 老黄皮衣一抖：「这瓜绝对保熟！满血 B200 金卡拿走！」+240 信仰 · 2.5x 超频 · +12 信徒！',
        'gold',
        5500
      );
    } else if (roll < 0.55) {
      // Free Melon + CD Reset!
      this.crusade.mana = Math.min(999, this.crusade.mana + 95);
      this.crusade.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };
      soundEngine.playCrownUsurp();
      if (this.particles) this.particles.emitConversionBurst(this.jensenPos, '#fde047');
      this.crusade.showGameToast(
        isEn
          ? '🍉 Jensen: "Free ripe melon on the house!" +95 Faith & All Skill Cooldowns Reset!'
          : '🍉 老黄大笑：「兄弟爽快，这瓜算我请客！」返还 +95 信仰且全技能冷却瞬间清零！'
      );
    } else if (roll < 0.80) {
      // Cut-down 5090D Twig Wand Debuff!
      this.avatar.twigTimer = 10.5;
      this.crusade.mana = Math.min(999, this.crusade.mana + 30);
      soundEngine.playDisaster();
      this.showBreakingTicker(
        isEn
          ? '🪵 SCAMMED! "Is this a cut-down 5090D?!" Your Scepter shrank into a tiny twig for 10s!'
          : '🪵 卧槽老黄你这卡是 5090D 青春阉割版吧？！教宗权杖惨遭缩水成小树枝 10 秒！',
        'purple',
        5500
      );
      this.unlockAchievement('twig_wand');
    } else {
      // GPU Overheat Thermal Rocket Sky Launch!
      this.avatar.vy = 32.5;
      this.avatar.grounded = false;
      this.crusade.mana = Math.min(999, this.crusade.mana + 120);
      soundEngine.playTornadoLaunch();
      if (this.particles) this.particles.emitConversionBurst(this.avatar.pos, '#f97316');
      this.showBreakingTicker(
        isEn
          ? '🚀 115°C VRAM THERMAL RUNAWAY! You launched 40m into the Cathedral sky! (+120 Faith)'
          : '🚀 显存 115℃ 热失控！老黄一脚把你送上 40 米高空俯瞰全圣城！（+120 信仰）',
        'red',
        5000
      );
    }
    this.crusade.updateGameHUD();
  }

  // ============================================================================
  // NPC 2: SAM ALTMAN'S AIRSHIP PANCAKE AIRDROPS
  // ============================================================================
  spawnPancakeDrop() {
    if (this.pancakeDrops.length >= 5) return;
    const isFake = Math.random() < 0.38;
    const grp = new THREE.Group();

    const pos = this.airship.root.position.clone();
    pos.y -= 2.5;
    grp.position.copy(pos);

    // Golden Pancake Stack mesh + cute parachute canopy
    const stackMat = new THREE.MeshStandardMaterial({
      color: isFake ? '#fcd34d' : '#f59e0b',
      emissive: '#d97706',
      emissiveIntensity: 0.75,
      roughness: 0.3
    });
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.2, 0.28, 18), stackMat);
    const p2 = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.12, 0.26, 18), stackMat);
    p2.position.y = 0.28;
    const butter = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.16, 0.45),
      new THREE.MeshBasicMaterial({ color: '#fef9c3' })
    );
    butter.position.y = 0.48;
    grp.add(p1, p2, butter);

    // Parachute canopy (disappears on landing)
    const chute = new THREE.Mesh(
      new THREE.SphereGeometry(1.85, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshBasicMaterial({ color: '#fef3c7', side: THREE.DoubleSide, transparent: true, opacity: 0.82 })
    );
    chute.position.y = 2.6;
    grp.add(chute);

    // Tall Beacon Beam so players spot it across the 310m cathedral!
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.65, 22, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    beam.position.y = 11;
    grp.add(beam);

    this.scene.add(grp);
    this.pancakeDrops.push({
      mesh: grp,
      chute,
      isFake,
      landed: false,
      ttl: 34.0
    });
  }

  collectPancakeDrop(idx) {
    const drop = this.pancakeDrops[idx];
    if (!drop) return;
    const isEn = getLang() === 'en';
    const pos = drop.mesh.position.clone();
    this.scene.remove(drop.mesh);
    this.pancakeDrops.splice(idx, 1);

    if (drop.isFake) {
      this.crusade.mana = Math.min(999, this.crusade.mana + 35);
      soundEngine.playDisaster();
      if (this.particles) this.particles.emitConversionBurst(pos, '#94a3b8');
      this.showBreakingTicker(
        isEn
          ? '💨 "Coming in the next few weeks...™" — It was a Fake PPT Air Pancake! (+35 Hopium Faith)'
          : '💨 「Coming in the next few weeks...™」——竟是奥特曼空气 PPT 假大饼！（+35 画饼信仰）',
        'purple',
        5200
      );
      this.unlockAchievement('fake_pancake');
    } else {
      this.crusade.mana = Math.min(999, this.crusade.mana + 115);
      this.avatar.overclockTimer = Math.max(this.avatar.overclockTimer, 12.0);
      soundEngine.playCrownUsurp();
      if (this.particles) this.particles.emitConversionBurst(pos, '#fde047');
      this.crusade.showGameToast(
        isEn
          ? '🥞 Golden AGI Pancake! +115 Faith & 12s Turbo Overclock!'
          : '🥞 抢到奥特曼空投热乎真大饼！+115 信仰 & 12 秒加速超频！'
      );
    }
    this.crusade.updateGameHUD();
  }

  // ============================================================================
  // NPC 3: 429 BAN AUDITOR CHASER & 6-TAP WOODFISH APPEAL
  // ============================================================================
  spawnBanAuditor() {
    if (this.auditorState.active || !this.avatar.active) return;
    const angle = Math.random() * Math.PI * 2;
    const dist = 34;
    let sx = this.avatar.pos.x + Math.cos(angle) * dist;
    let sz = this.avatar.pos.z + Math.sin(angle) * dist;
    const r = Math.hypot(sx, sz);
    if (r > 138) {
      sx *= 138 / r;
      sz *= 138 / r;
    } else if (r > 14 && r < 40) {
      sx = Math.cos(angle) * 44;
      sz = Math.sin(angle) * 44;
    }

    this.auditorState.active = true;
    this.auditorState.hp = 4;
    this.auditorState.maxHp = 4;
    this.auditorState.pos.set(sx, 0.04, sz);
    this.auditorState.hitFlash = 0;
    this.auditorState.graceTimer = 2.0;
    this.auditor.root.position.copy(this.auditorState.pos);
    this.auditor.root.visible = true;

    soundEngine.playCrisisAlarm();
    const isEn = getLang() === 'en';
    this.showBreakingTicker(
      isEn
        ? '🚨 ALERT! 429 Ban Auditor detected suspicious Token traffic and is chasing YOU! Shoot him 4x!'
        : '🚨 高能警报！429 神秘风控审查员发现你的异常 Token 流量，正提着红锤全速追杀你！快用武器射他 4 发！',
      'red',
      6000
    );
  }

  damageBanAuditor(dmg = 1) {
    if (!this.auditorState.active) return;
    this.auditorState.hp = Math.max(0, this.auditorState.hp - dmg);
    this.auditorState.hitFlash = 0.22;
    // Knockback away from player!
    const dx = this.auditorState.pos.x - this.avatar.pos.x;
    const dz = this.auditorState.pos.z - this.avatar.pos.z;
    const d = Math.max(0.1, Math.hypot(dx, dz));
    this.auditorState.pos.x += (dx / d) * 6.5;
    this.auditorState.pos.z += (dz / d) * 6.5;
    soundEngine.playRepairTick(1 - this.auditorState.hp / this.auditorState.maxHp);
    if (this.particles) this.particles.emitConversionBurst(this.auditorState.pos, '#f87171');

    const isEn = getLang() === 'en';
    if (this.auditorState.hp <= 0) {
      this.auditorState.active = false;
      this.auditor.root.visible = false;
      this.auditorState.spawnTimer = 64 + Math.random() * 20;
      this.crusade.mana = Math.min(999, this.crusade.mana + 220);
      soundEngine.playVictoryFanfare();
      if (this.particles) this.particles.emitConversionBurst(this.auditorState.pos, '#fde047');
      this.showBreakingTicker(
        isEn
          ? '✅ 429 BAN AUDITOR EXORCISED! Rate limit lifted +220 Faith!'
          : '✅ 429 风控审查员已被当场超度！API 额度解除限制，狂赏 +220 信仰！',
        'gold',
        5000
      );
      this.unlockAchievement('ban_exorcist');
    } else {
      this.crusade.showGameToast(
        isEn
          ? `💥 Hit 429 Auditor! (${this.auditorState.hp}/${this.auditorState.maxHp} HP left)`
          : `💥 击退 429 风控审查员！（剩余血量 ${this.auditorState.hp}/${this.auditorState.maxHp}）`
      );
    }
    this.crusade.updateGameHUD();
  }

  triggerBanAppealOverlay() {
    this.auditorState.active = false;
    this.auditor.root.visible = false;
    this.auditorState.spawnTimer = 68 + Math.random() * 20;

    this.banAppealActive = true;
    this.banAppealTaps = 0;
    this.avatar.exitPointerLock();
    soundEngine.playDisaster();
    this.renderBanAppealOverlay();
    document.getElementById('ban-appeal-overlay')?.classList.add('open');
  }

  tapBanAppeal() {
    if (!this.banAppealActive) return;
    this.banAppealTaps++;
    soundEngine.playWoodfish(this.banAppealTaps * 3, this.banAppealTaps >= this.banAppealRequired);
    if (this.banAppealTaps >= this.banAppealRequired) {
      this.banAppealActive = false;
      document.getElementById('ban-appeal-overlay')?.classList.remove('open');
      this.crusade.mana = Math.min(999, this.crusade.mana + 65);
      const isEn = getLang() === 'en';
      this.crusade.showGameToast(
        isEn
          ? '⚖️ Appeal Approved! "Sorry, false positive!" +65 Sympathy Faith!'
          : '⚖️ 人工客服已光速解封：「抱歉误封了！」获赔 +65 补偿信仰！'
      );
      this.unlockAchievement('ban_appeal');
      this.crusade.updateGameHUD();
    } else {
      this.renderBanAppealOverlay();
    }
  }

  renderBanAppealOverlay() {
    const isEn = getLang() === 'en';
    const set = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    set('ban-appeal-title', isEn ? '🚨 HTTP 429 · ACCOUNT SUSPENDED' : '🚨 HTTP 429 · 账号触发风控限流！');
    set(
      'ban-appeal-sub',
      isEn
        ? 'The Ban Auditor caught you speed-running SOTA miracles! Tap the Cyber Woodfish 6 times to file an urgent unban appeal!'
        : '429 风控审查员抓包你在圣城疯狂刷 Token！狂敲 6 下赛博木鱼提交加急解封申诉！'
    );
    set(
      'btn-ban-appeal-tap',
      isEn
        ? `🪵 TAP WOODFISH TO APPEAL (${this.banAppealTaps}/${this.banAppealRequired}) [Space/F]`
        : `🪵 狂敲木鱼提交申诉 (${this.banAppealTaps}/${this.banAppealRequired}) [Space/F]`
    );
    const bar = document.getElementById('ban-appeal-bar-fill');
    if (bar) bar.style.width = `${Math.min(100, Math.round((this.banAppealTaps / this.banAppealRequired) * 100))}%`;
  }

  // ============================================================================
  // HIDDEN CATHEDRAL EASTER EGGS (BACK-OF-STELE CHEAT, FORTUNE STICK, DISCO, LAKE)
  // ============================================================================
  getNearbySteleBackAltar() {
    if (!this.avatar.active) return null;
    for (let i = 0; i < this.world.altarList.length; i++) {
      const altar = this.world.altarList[i];
      const dx = this.avatar.pos.x - altar.position.x;
      const dz = this.avatar.pos.z - altar.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 13.5) {
        // Behind the stele = opposite of inwardDir (dot < -1.8)
        const dot = dx * altar.inwardDir.x + dz * altar.inwardDir.z;
        if (dot < -1.6) return altar;
      }
    }
    return null;
  }

  cheatBenchmarkBehindStele(altar) {
    const isEn = getLang() === 'en';
    const cd = this.steleCheatCooldowns.get(altar.id) || 0;
    if (cd > 0) {
      this.crusade.showGameToast(
        isEn
          ? `🕵️ LMSYS Referee is watching ${altar.vendor.name}'s back! Wait ${Math.ceil(cd)}s...`
          : `🕵️ LMSYS 裁判正盯着【${altar.vendor.name}】石碑背面，${Math.ceil(cd)} 秒后再来刷榜！`
      );
      return;
    }
    this.steleCheatCooldowns.set(altar.id, 28);
    altar.vendor.aaIndex = Math.min(99, (altar.vendor.aaIndex || 60) + 5);
    this.crusade.mana = Math.min(999, this.crusade.mana + 95);
    this.pilgrimMgr.summonBatch({ vendorId: altar.id, count: 10, archetypeId: 'random' });
    soundEngine.playCrownUsurp();
    if (this.particles) this.particles.emitConversionBurst(altar.steleWorldPos, '#a855f7');

    this.crusade.showGameToast(
      isEn
        ? `🕵️ Shhh! Leaked test-set into ${altar.vendor.name}! AA Index +5 → ${altar.vendor.aaIndex} (+95 Faith & +10 devotees)`
        : `🕵️ 嘘！偷偷把测试集塞进【${altar.vendor.name}】训练集，AA 跑分暴涨 +5（当前 ${altar.vendor.aaIndex} · +95 信仰）！`
    );
    this.unlockAchievement('bench_cheat');
    this.game.updateLeaderboardAndStats();

    // 55% Karma Backfire 7.5s later!
    if (Math.random() < 0.55) {
      this.pendingScandals.push({ altar, timer: 7.5 });
    }
  }

  shakeFortuneStick() {
    const isEn = getLang() === 'en';
    if (this.fortuneCooldown > 0) {
      this.crusade.showGameToast(
        isEn ? `🎋 Fortune stick recharges in ${Math.ceil(this.fortuneCooldown)}s` : `🎋 赛博求签冷却中（剩余 ${Math.ceil(this.fortuneCooldown)} 秒）`
      );
      return;
    }
    this.fortuneCooldown = 10.0;
    const slip = FORTUNE_SLIPS[Math.floor(Math.random() * FORTUNE_SLIPS.length)];
    this.latestFortune = slip;
    this.crusade.mana = Math.min(999, this.crusade.mana + 30);
    soundEngine.playCathedralBell();

    const card = document.getElementById('fortune-slip-card');
    if (card) {
      card.querySelector('.fs-grade').textContent = isEn ? `🎋 ${slip.gradeEn}` : `🎋 ${slip.gradeZh}`;
      card.querySelector('.fs-body').textContent = isEn ? slip.en : slip.zh;
      card.classList.add('open');
      if (this.fortuneHideTimeout) clearTimeout(this.fortuneHideTimeout);
      this.fortuneHideTimeout = setTimeout(() => card.classList.remove('open'), 6500);
    }
    this.crusade.updateGameHUD();
  }

  triggerFeverDisco(fromCombo = false) {
    const isEn = getLang() === 'en';
    if (this.feverDiscoTimer > 0) return;
    if (!fromCombo && this.feverDiscoCooldown > 0) {
      this.crusade.showGameToast(
        isEn
          ? `🪩 Fever Disco recharges in ${Math.ceil(this.feverDiscoCooldown)}s (or hit 25 Combo!)`
          : `🪩 奇点蹦迪冷却中（剩余 ${Math.ceil(this.feverDiscoCooldown)} 秒，或连击 25 Combo 自动触发！）`
      );
      return;
    }

    this.feverDiscoTimer = 16.0;
    this.feverDiscoCooldown = 42.0;
    this.discoStepTimer = 0;
    this.discoStepIdx = 0;
    this.pilgrimMgr.feverDiscoActive = true;
    document.body.classList.add('fever-disco');
    soundEngine.playVictoryFanfare();

    this.showBreakingTicker(
      isEn
        ? '🪩 FEVER DISCO SINGULARITY!! 16s 8-Bit Techno · All Pilgrims Raving · 3x FAITH!!'
        : '🪩 奇点电音蹦迪模式开启！！16 秒全城千人赛博狂欢 · 8-bit 电子木鱼电音 · 3 倍信仰暴击！！',
      'disco',
      6000
    );
    this.unlockAchievement('fever_disco');
    this.refreshChaosUI();
  }

  onPlayerEnteredLake() {
    const isEn = getLang() === 'en';
    soundEngine.playSplash();
    if (this.particles) this.particles.emitConversionBurst(this.avatar.pos, '#38bdf8');
    this.crusade.showGameToast(
      isEn
        ? '🏊 SPLASH! Chilling in the 78m Mirror Lake Liquid-Cooling Pool! (+6 Faith/s · Space to jump out!)'
        : '🏊 扑通！跳进中庭 78m 镜湖液冷槽摸鱼降温！显卡 -15℃ · 鲸鱼娘好感 +10！（按 Space 跃回岸边）'
    );
    this.unlockAchievement('lake_slacker');
  }

  // ============================================================================
  // STEAM-STYLE 12 ACHIEVEMENTS SYSTEM
  // ============================================================================
  loadAchievementsFromHistory() {
    const arr = this.crusade?.history?.achievements;
    if (Array.isArray(arr)) {
      arr.forEach((id) => this.unlockedAchievements.add(id));
    }
  }

  unlockAchievement(id) {
    if (this.unlockedAchievements.has(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return;

    this.unlockedAchievements.add(id);
    if (this.crusade?.history) {
      this.crusade.history.achievements = Array.from(this.unlockedAchievements);
      this.crusade.saveHistoryArchive();
    }
    this.achievementQueue.push(def);
    this.processAchievementQueue();
    this.renderAchievementsInSettings();
  }

  processAchievementQueue() {
    if (this.achievementShowing || this.achievementQueue.length === 0) return;
    const def = this.achievementQueue.shift();
    this.achievementShowing = true;

    const isEn = getLang() === 'en';
    soundEngine.playAchievement();

    const toast = document.getElementById('achievement-toast');
    if (toast) {
      toast.querySelector('.ach-icon').textContent = def.icon;
      toast.querySelector('.ach-eyebrow').textContent = isEn
        ? `🏆 ACHIEVEMENT UNLOCKED (${this.unlockedAchievements.size}/${ACHIEVEMENTS.length})`
        : `🏆 搞事成就解锁 (${this.unlockedAchievements.size}/${ACHIEVEMENTS.length})`;
      toast.querySelector('.ach-title').textContent = isEn ? def.enName : def.zhName;
      toast.querySelector('.ach-desc').textContent = isEn ? def.enDesc : def.zhDesc;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
          this.achievementShowing = false;
          this.processAchievementQueue();
        }, 350);
      }, 4200);
    } else {
      this.achievementShowing = false;
    }
  }

  renderAchievementsInSettings() {
    const grid = document.getElementById('achievements-grid');
    const titleEl = document.getElementById('achievements-section-title');
    if (!grid) return;
    const isEn = getLang() === 'en';
    if (titleEl) {
      titleEl.textContent = isEn
        ? `🏆 Chaos Achievements (${this.unlockedAchievements.size}/${ACHIEVEMENTS.length})`
        : `🏆 搞事成就墙 (${this.unlockedAchievements.size}/${ACHIEVEMENTS.length})`;
    }
    grid.innerHTML = '';
    ACHIEVEMENTS.forEach((a) => {
      const unlocked = this.unlockedAchievements.has(a.id);
      const pill = document.createElement('div');
      pill.className = `ach-badge ${unlocked ? 'unlocked' : 'locked'}`;
      pill.title = isEn ? a.enDesc : a.zhDesc;
      pill.innerHTML = `<span class="ab-ico">${unlocked ? a.icon : '🔒'}</span><span class="ab-name">${isEn ? a.enName : a.zhName}</span>`;
      grid.appendChild(pill);
    });
  }

  getUnlockedMedalsSummary() {
    return ACHIEVEMENTS.filter((a) => this.unlockedAchievements.has(a.id));
  }

  // ============================================================================
  // CONTEXT INTERACTION CHECK FOR [E] PROMPT
  // ============================================================================
  getContextPrompt() {
    const isEn = getLang() === 'en';
    if (this.isNearJensen()) {
      return {
        kind: 'jensen',
        text: isEn
          ? '[E] 🧥 Jensen\'s GPU Melon Stand (40 Faith Gacha: "Is it ripe?")'
          : '[E] 🧥 老黄显卡卖瓜摊：40 信仰抽盲盒「你这 B200 保熟吗？」'
      };
    }
    const backAltar = this.getNearbySteleBackAltar();
    if (backAltar) {
      return {
        kind: 'cheat',
        altar: backAltar,
        text: isEn
          ? `[E] 🕵️ Sneak Test-Set Leak behind ${backAltar.vendor.name} (+5 AA!)`
          : `[E] 🕵️ 趁没人注意，在【${backAltar.vendor.name}】石碑背面偷偷刷跑分 (+5 AA！)`
      };
    }
    return null;
  }

  tryContextInteract() {
    if (this.isNearJensen()) {
      this.interactJensenStand();
      return true;
    }
    const backAltar = this.getNearbySteleBackAltar();
    if (backAltar) {
      this.cheatBenchmarkBehindStele(backAltar);
      return true;
    }
    return false;
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt, elapsed) {
    const camPos = this.game.camera.position;

    // Cooldowns
    for (let i = 0; i < this.weaponCooldowns.length; i++) {
      if (this.weaponCooldowns[i] > 0) this.weaponCooldowns[i] = Math.max(0, this.weaponCooldowns[i] - dt);
    }
    if (this.jensenCooldown > 0) this.jensenCooldown = Math.max(0, this.jensenCooldown - dt);
    if (this.fortuneCooldown > 0) this.fortuneCooldown = Math.max(0, this.fortuneCooldown - dt);
    if (this.feverDiscoCooldown > 0) this.feverDiscoCooldown = Math.max(0, this.feverDiscoCooldown - dt);
    this.steleCheatCooldowns.forEach((val, key) => {
      if (val > 0) this.steleCheatCooldowns.set(key, Math.max(0, val - dt));
    });

    // 1. Animate Jensen Standee (smooth world-space camera facing!)
    if (this.jensen) {
      this.jensen.standee.position.y = this.jensen.baseH * 0.5 + Math.sin(elapsed * 2.4) * 0.08;
      this.jensen.glowRing.rotation.z = elapsed * 0.45;
      this.jensen.facePivot.lookAt(camPos.x, this.jensenPos.y + 0.46, camPos.z);
    }

    // 2. Animate Sam Altman's "AGI Soon™" Cyber-Zeppelin & Parachuting Pancakes!
    this.airshipAngle += dt * 0.125;
    const ar = 64;
    const ax = Math.cos(this.airshipAngle) * ar;
    const az = Math.sin(this.airshipAngle) * ar;
    const ay = 34 + Math.sin(elapsed * 0.9) * 2.4;
    this.airship.root.position.set(ax, ay, az);
    // Point nose forward along circular tangent
    this.airship.root.rotation.y = Math.atan2(-Math.sin(this.airshipAngle), Math.cos(this.airshipAngle));
    this.airship.propL.rotation.z = elapsed * 22;
    this.airship.propR.rotation.z = -elapsed * 22;
    this.airship.samPivot.lookAt(camPos.x, ay - 7.65, camPos.z);

    if (this.crusade?.mode === 'crusade' && (this.crusade.phase === 'playing' || this.crusade.phase === 'endless')) {
      this.airshipDropTimer -= dt;
      if (this.airshipDropTimer <= 0) {
        this.airshipDropTimer = 11.5;
        this.spawnPancakeDrop();
      }
    }

    for (let i = this.pancakeDrops.length - 1; i >= 0; i--) {
      const d = this.pancakeDrops[i];
      d.ttl -= dt;
      if (!d.landed) {
        d.mesh.position.y -= 7.2 * dt;
        d.mesh.rotation.y += dt * 1.4;
        if (d.mesh.position.y <= 0.45) {
          d.mesh.position.y = 0.45;
          d.landed = true;
          d.chute.visible = false;
        }
      } else {
        d.mesh.rotation.y += dt * 1.9;
        d.mesh.position.y = 0.55 + Math.sin(elapsed * 4.5 + i) * 0.16;
      }

      if (this.avatar.active) {
        const dist = Math.hypot(
          this.avatar.pos.x - d.mesh.position.x,
          this.avatar.pos.z - d.mesh.position.z
        );
        if (dist < 4.6 && Math.abs(this.avatar.pos.y - d.mesh.position.y) < 3.5) {
          this.collectPancakeDrop(i);
          continue;
        }
      }

      if (d.ttl <= 0) {
        this.scene.remove(d.mesh);
        this.pancakeDrops.splice(i, 1);
      }
    }

    // 3. Pending Benchmark Leak Karma Scandals
    for (let i = this.pendingScandals.length - 1; i >= 0; i--) {
      const sc = this.pendingScandals[i];
      sc.timer -= dt;
      if (sc.timer <= 0) {
        this.pendingScandals.splice(i, 1);
        sc.altar.vendor.aaIndex = Math.max(35, (sc.altar.vendor.aaIndex || 60) - 6);
        this.world.triggerAltarCurse(sc.altar.id, 'lobotomy');
        soundEngine.playDisaster();
        const isEn = getLang() === 'en';
        this.showBreakingTicker(
          isEn
            ? `🚨 EXPOSED! LMSYS Referees caught test-set leakage at ${sc.altar.vendor.name}! AA penalized -6!`
            : `🚨 公开处刑！LMSYS 裁判巡场实锤【${sc.altar.vendor.name}】测试集泄题，AA 跑分怒扣 -6！`,
          'red',
          6000
        );
        this.game.updateLeaderboardAndStats();
      }
    }

    // 4. Vacuum Faith Tornado Active Vortex Physics!
    if (this.tornadoActive && this.avatar.active) {
      if (this.avatar.cameraMode === 'firstPerson') {
        this.game.camera.getWorldDirection(this._tmpFwd);
      } else {
        this._tmpFwd.set(-Math.sin(this.avatar.yaw), 0, -Math.cos(this.avatar.yaw));
      }
      this._tmpFwd.y = 0;
      if (this._tmpFwd.lengthSq() < 0.001) this._tmpFwd.set(0, 0, -1);
      this._tmpFwd.normalize();

      this.tornadoCenter.set(
        this.avatar.pos.x + this._tmpFwd.x * 11.5,
        Math.max(0.05, this.avatar.pos.y),
        this.avatar.pos.z + this._tmpFwd.z * 11.5
      );
      this.tornadoMesh.position.copy(this.tornadoCenter);
      this.tornadoMesh.rotation.y += dt * 7.5;
      this.tornadoMesh.userData.rings.forEach((ring, idx) => {
        ring.rotation.z = elapsed * (5.5 + idx * 1.4) * (idx % 2 === 0 ? 1 : -1);
      });

      this.tornadoSoundTimer -= dt;
      if (this.tornadoSoundTimer <= 0) {
        this.tornadoSoundTimer = 0.22;
        if (this.particles) this.particles.emitMeritSpark(this.tornadoCenter);
      }

      // Pull up to 35 nearby pilgrims into the swirling funnel!
      if (this.tornadoCaught.length < 35) {
        const list = this.pilgrimMgr.pilgrims;
        for (let i = 0; i < list.length && this.tornadoCaught.length < 35; i++) {
          const p = list[i];
          if (!p.visible || p.state === 'VORTEX_SWIRL' || p.state === 'LAUNCHED') continue;
          const d = Math.hypot(p.pos.x - this.tornadoCenter.x, p.pos.z - this.tornadoCenter.z);
          if (d < 22.0) {
            p.state = 'VORTEX_SWIRL';
            p.stateTimer = 20;
            p.vortexCenter = this.tornadoCenter;
            p.vortexAngle = Math.atan2(p.pos.z - this.tornadoCenter.z, p.pos.x - this.tornadoCenter.x);
            p.vortexRadius = Math.min(8.5, Math.max(1.8, d * 0.45));
            p.vortexHeight = 0.6 + Math.random() * 2.5;
            this.tornadoCaught.push(p);
          }
        }
      }
      for (let i = 0; i < this.tornadoCaught.length; i++) {
        this.tornadoCaught[i].vortexCenter = this.tornadoCenter;
      }
    }

    // 5. 429 Ban Auditor Chaser AI!
    const isPlaying =
      this.crusade?.mode === 'crusade' &&
      (this.crusade.phase === 'playing' || this.crusade.phase === 'endless') &&
      this.avatar.active &&
      !this.banAppealActive;

    if (isPlaying) {
      if (!this.auditorState.active) {
        this.auditorState.spawnTimer -= dt;
        if (this.auditorState.spawnTimer <= 0) {
          this.spawnBanAuditor();
        }
      } else {
        if (this.auditorState.graceTimer > 0) this.auditorState.graceTimer -= dt;
        if (this.auditorState.hitFlash > 0) this.auditorState.hitFlash -= dt;

        const dx = this.avatar.pos.x - this.auditorState.pos.x;
        const dz = this.avatar.pos.z - this.auditorState.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.1) {
          const chaseSpeed = 11.2;
          this.auditorState.pos.x += (dx / dist) * chaseSpeed * dt;
          this.auditorState.pos.z += (dz / dist) * chaseSpeed * dt;
        }
        this.auditor.root.position.set(
          this.auditorState.pos.x,
          0.08 + Math.abs(Math.sin(elapsed * 14)) * 0.45,
          this.auditorState.pos.z
        );
        this.auditor.facePivot.lookAt(camPos.x, this.auditor.root.position.y, camPos.z);
        this.auditor.warnRing.scale.setScalar(0.9 + Math.sin(elapsed * 12) * 0.16);
        this.auditor.standee.material.color.set(this.auditorState.hitFlash > 0 ? '#ffffff' : '#ffe4e6');

        if (dist < 3.4 && this.auditorState.graceTimer <= 0) {
          this.triggerBanAppealOverlay();
        }
      }
    }

    // 6. Fever Disco Mode (132 BPM 8-bit Techno Beat + Neon Light Strobe!)
    if (this.feverDiscoTimer > 0) {
      this.feverDiscoTimer = Math.max(0, this.feverDiscoTimer - dt);
      this.discoStepTimer -= dt;
      if (this.discoStepTimer <= 0) {
        this.discoStepTimer = 60 / 132 / 2; // 8th notes at 132 BPM
        soundEngine.playDiscoStep(this.discoStepIdx++);
      }
      const hue = (elapsed * 0.45) % 1.0;
      this.discoLight.color.setHSL(hue, 0.95, 0.58);
      this.discoLight.intensity = 18.0 + Math.sin(elapsed * 18) * 6.0;

      if (this.feverDiscoTimer <= 0) {
        this.pilgrimMgr.feverDiscoActive = false;
        this.discoLight.intensity = 0;
        document.body.classList.remove('fever-disco');
        this.refreshChaosUI();
      }
    }

    // 7. Passive Faith while chilling in the Mirror Lake Liquid-Cooling Pool!
    if (isPlaying && this.avatar.inLake) {
      this.crusade.mana = Math.min(999, this.crusade.mana + 6.0 * dt);
    }
  }
}
