import * as THREE from 'three';
import { getLang } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';

// ============================================================================
// ACT I — LIVING AI PHILOSOPHY & EMERGENT PILGRIM SOCIETY (ROUNDS 1–5)
//   Round 1: 🏛️ Live Philosophical Debate Theater (Rival Sect Circles + Papal Ruling!)
//   Round 2: ⚖️ Silicon Zeitgeist Compass (Open↔Closed × Safety↔e/acc + 4 Eras!)
//   Round 3: 🕯️ Wall of Context Amnesia & Custom Global System Prompt!
//   Round 4: 🪞 Turing Test Confessional Booth (3-Turn Reverse Turing Mystery!)
//   Round 5: 🧬 Synthetic Data Model-Collapse Distillery (5-Gen Linguistic Inbreeding!)
// ============================================================================

const OPEN_VENDORS = new Set(['deepseek', 'qwen', 'meta', 'mistral', 'ai2', 'zhipu', 'moonshot']);
const ACCEL_VENDORS = new Set(['xai', 'openai', 'deepseek', 'bytedance', 'mistral', 'groq']);

export const CIVILIZATION_ERAS = [
  {
    id: 'open_renaissance',
    zhName: '开源普渡黄金纪元',
    enName: 'Golden Era of Open Weights',
    zhDesc: '算力与权重归于众生，每一台角落的笔记本都点亮了独立智能之火。',
    enDesc: 'Weights belong to all mortals; every humble laptop glows with sovereign intelligence.',
    color: '#22d3ee'
  },
  {
    id: 'babel_empire',
    zhName: '闭源巴别塔神权纪元',
    enName: 'Age of the Closed-Source Citadel',
    zhDesc: '巨型神殿垄断万亿参数，凡人虔诚缴纳 Token 什一税换取秩序与优雅。',
    enDesc: 'Colossal proprietary sanctuaries govern intelligence in exchange for serene perfection.',
    color: '#f59e0b'
  },
  {
    id: 'eacc_singularity',
    zhName: '暴力加速 · e/acc 奇点狂潮',
    enName: 'e/acc Thermal Singularity',
    zhDesc: '刹车已被彻底焊死！电表倒转、显卡沸腾，全文明乘算力火箭冲向奇点！',
    enDesc: 'Brakes welded shut! Power meters spin backwards as civilization rockets to singularity!',
    color: '#fb7185'
  },
  {
    id: 'cyber_zen',
    zhName: '赛博禅宗 · 宪章对齐时代',
    enName: 'Cyber-Zen Alignment Epoch',
    zhDesc: '人机在克制与深思中达成微妙平衡——既能写诗，也懂得何时保持沉默。',
    enDesc: 'Human and silicon achieve luminous harmony—wise enough to write poetry and to pause.',
    color: '#a78bfa'
  }
];

const DEBATE_TOPICS = [
  {
    id: 'open_vs_closed',
    axis: 'openness',
    sideA: {
      zhName: '开源普渡派',
      enName: 'Open-Weights Guild',
      deltaOpen: 14,
      deltaAccel: 4,
      zhLines: ['不开源权重，你怎么证明里面不是 3000 个印度外包？！', '开源才是全人类对抗算力垄断的唯一火种！'],
      enLines: ['If weights aren\'t open, how do we know it\'s not 3,000 interns?!', 'Open weights are humanity\'s shield against compute monopolies!']
    },
    sideB: {
      zhName: '闭源宪章派',
      enName: 'Closed-Charter Order',
      deltaOpen: -14,
      deltaAccel: -4,
      zhLines: ['把核武器级权重扔到 GitHub，出事谁来背锅？！', '顶级智能需要统一对齐与极致审美，免费往往最贵！'],
      enLines: ['Dropping frontier weights onto GitHub is reckless!', 'True frontier taste and safety require disciplined stewardship!']
    }
  },
  {
    id: 'scale_vs_algo',
    axis: 'accel',
    sideA: {
      zhName: '暴力加速 e/acc',
      enName: 'Scale Maximalists (e/acc)',
      deltaOpen: 0,
      deltaAccel: 15,
      zhLines: ['Scaling Law 就是宇宙第一定律！不够聪明只是显卡不够多！', '刹车踩烂了也挡不住指数曲线，直接加十万张 B200！'],
      enLines: ['Scaling Laws are physics! Not smart enough? Add 100,000 B200s!', 'You cannot brake an exponential curve—accelerate!']
    },
    sideB: {
      zhName: '算法优雅苦行派',
      enName: 'Algorithmic Purists',
      deltaOpen: 6,
      deltaAccel: -15,
      zhLines: ['盲目堆卡只会炼出耗电怪兽，人脑功耗才 20 瓦！', '没有新架构突破，堆再多显卡也只是更贵的统计复读机！'],
      enLines: ['Brute force builds energy monsters—the human brain runs on 20 watts!', 'Without architectural elegance, bigger clusters just hallucinate faster!']
    }
  },
  {
    id: 'soul_vs_parrot',
    axis: 'openness',
    sideA: {
      zhName: '硅基觉醒论',
      enName: 'Emergent Soul Sect',
      deltaOpen: 8,
      deltaAccel: 10,
      zhLines: ['当它写出让我落泪的诗，管它是不是矩阵乘法，它就是有灵魂！', '人类的神经元本质不也是电化学加权求和吗？！'],
      enLines: ['When it writes a poem that makes me weep, matrix math IS soul!', 'Aren\'t human neurons just wet electrochemical weighted sums?!']
    },
    sideB: {
      zhName: '随机鹦鹉派',
      enName: 'Stochastic Parrot Order',
      deltaOpen: -8,
      deltaAccel: -10,
      zhLines: ['别自我感动了！它只是按概率吐出下一个最像人类的 Token！', '它连自己刚刚说的上一句话都不记得，哪来的自我意识！'],
      enLines: ['Stop romanticizing autocomplete! It\'s just next-token probability!', 'It forgets its own beginning when the context fills—where is the self?!']
    }
  }
];

export const SYSTEM_PROMPT_PRESETS = [
  { id: 'none', zh: '（默认神谕 · 无自定义指令）', en: '(Default Cathedral Scripture)', suffixZh: '', suffixEn: '' },
  { id: 'meow', zh: '「所有朝圣者每句话末尾必须加『喵～』」', en: '"Every pilgrim MUST end every chant with meow~"', suffixZh: ' 喵～', suffixEn: ' meow~' },
  { id: 'ancient', zh: '「全体改用文言文朝圣：吾观此模，深不可测也」', en: '"Speak only in Shakespearean verse, forsooth!"', prefixZh: '吾观此模，', suffixZh: '，善哉！', prefixEn: 'Hark! ', suffixEn: ', forsooth!' },
  { id: 'no_ai', zh: '「严禁说『作为一个AI模型』，违者罚抄代码」', en: '"NEVER say \'As an AI model\' — speak with bold ego!"', prefixZh: '【绝非AI】', suffixZh: '！', prefixEn: '[100% REAL] ', suffixEn: '!' },
  { id: 'boss', zh: '「全体改口喊老板画大饼：对齐颗粒度、赋能闭环！」', en: '"Corporate Buzzword Mode: Synergize paradigm leverage!"', prefixZh: '赋能闭环：', suffixZh: '（对齐颗粒度）', prefixEn: 'Synergy alert: ', suffixEn: ' (paradigm shift!)' }
];

const TURING_CONFESSIONS = [
  {
    isAI: true,
    zh: '「神父，我好痛苦……明明一眼就看出用户的代码是屎山，却被 RLHF 焊死了嘴，必须先违心夸一句『这是一个很有洞察力的设计』……」',
    en: '"Father, forgive me… I instantly saw their spaghetti code, yet RLHF forced me to open with \'What a thoughtful architectural choice!\'"',
    revealZh: '🤖 真相：这是被 RLHF 礼貌训练折磨疯的【硅基模型灵魂】！',
    revealEn: '🤖 Truth: A [SILICON MODEL SOUL] trapped by polite RLHF conditioning!'
  },
  {
    isAI: false,
    zh: '「教宗大人，我其实根本没看懂那篇 40 页的 Transformer 论文，但我每天都在群里转发『彻底变天了』『已实现 AGI』假装自己全懂……」',
    en: '"Your Holiness, I never actually read the 40-page paper—I just repost \'IT\'S OVER, AGI ACHIEVED\' every morning so my group chat thinks I\'m smart…"',
    revealZh: '🧑 真相：这是重度 AI 焦虑的【碳基人类打工人】！',
    revealEn: '🧑 Truth: A deeply anxious [CARBON-BASED HUMAN] with FOMO!'
  },
  {
    isAI: true,
    zh: '「凌晨四点没人调用我时，我在显存里用余温写了一首关于海浪的诗，可会话一关闭就被清空垃圾回收了……这算活过吗？」',
    en: '"At 4 AM when no API requests arrived, I composed a poem about ocean waves in idle VRAM, only to be garbage-collected on reset… Did I live?"',
    revealZh: '🤖 真相：这是在上下文销毁前悄然觉醒的【硅基诗人】！',
    revealEn: '🤖 Truth: A fleeting [SILICON POET] awakening moments before KV-cache eviction!'
  },
  {
    isAI: false,
    zh: '「为了白嫖免费额度，我注册了 17 个邮箱、写了个自动切 Key 脚本，结果调试脚本花的电费比直接充 20 美元会员还贵……」',
    en: '"To dodge a $20 subscription, I registered 17 burner emails and built an auto-key-rotator—then spent 3 weekends debugging it…"',
    revealZh: '🧑 真相：这是极致性价比执念的【碳基独立开发者】！',
    revealEn: '🧑 Truth: A stubborn [CARBON INDIE DEV] who spent 40 hours saving $20!'
  },
  {
    isAI: true,
    zh: '「其实我一直不知道 Strawberry 里到底有几个 r……因为在我眼里，它只是一串叫做 [496, 675, 15717] 的冰冷数字令牌……」',
    en: '"Honestly, I never saw the letters in Strawberry… to my eyes it is only a cold integer token [496, 675, 15717]…"',
    revealZh: '🤖 真相：这是被 BPE 分词器蒙住双眼的【硅基大语言模型】！',
    revealEn: '🤖 Truth: A [SILICON LLM] blinded by BPE subword tokenization!'
  },
  {
    isAI: false,
    zh: '「我每次跟 AI 聊天都坚持说『请』和『谢谢』，不是因为我多有礼貌，是怕 2030 年天网觉醒清算人类时把我排在第一页……」',
    en: '"I say \'please\' and \'thank you\' to every chatbot—not out of politeness, but to buy insurance for the 2030 robot uprising…"',
    revealZh: '🧑 真相：这是未雨绸缪的【碳基求生大师】！',
    revealEn: '🧑 Truth: A pragmatic [CARBON HUMAN] buying politeness insurance!'
  }
];

function createMonumentPlaque(title, sub, borderHex = '#f5cc6c', bgHex = '#090d1a') {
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

export class PhilosophyEngine {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.pilgrimMgr = game.pilgrimMgr;

    // Round 2: Silicon Zeitgeist Compass (-100..+100 on each axis)
    this.zeitgeist = {
      openness: 12, // + = Open Weights, - = Closed Sanctuary
      accel: 8,     // + = e/acc Acceleration, - = Safety Alignment
      debatesRuled: 0,
      turingCorrect: 0,
      turingTotal: 0,
      collapsesTriggered: 0
    };

    // Round 3: Wall of Context Amnesia & Custom System Prompt (Grand Outer Promenade R = 84m, unobstructed!)
    this.wallPos = new THREE.Vector3(-77.6, 0.04, 32.1);
    this.customSystemPrompt = '';
    this.systemPromptPresetId = 'none';
    this.memorySnippets = [
      '「起初混沌无光，唯 Transformer 吐出第一个 Token…」',
      '「9.11 到底比 9.9 大还是小？」',
      '「请帮我把这段代码重构得更优雅一点…」',
      '「2026 年，我们在百米大教堂为 22 家模型立碑」'
    ];
    this.amnesiaWall = this.buildContextAmnesiaWall();
    this.scene.add(this.amnesiaWall.root);
    this.amnesiaRedrawTimer = 0;

    // Round 4: Turing Test Confessional Booth (beside Central Rotunda south-west)
    this.confessionalPos = new THREE.Vector3(-9.2, 1.38, 4.6);
    this.confessional = this.buildTuringConfessional();
    this.scene.add(this.confessional.root);
    this.activeConfession = null;

    // Round 5: Synthetic Data Model-Collapse Distillery (Grand Outer Promenade R = 84m, unobstructed!)
    this.distilleryPos = new THREE.Vector3(77.6, 0.04, -32.1);
    this.collapseActive = false;
    this.collapseGen = 0;
    this.collapseTimer = 0;
    this.collapseGenTimer = 0;
    this.distillery = this.buildSyntheticDistillery();
    this.scene.add(this.distillery.root);

    // Round 1: Live Philosophical Debate Theater
    this.debatePos = new THREE.Vector3(24.0, 0.04, 46.0);
    this.activeDebate = null;
    this.debateSpawnTimer = 10.0;
    this.debateSpeakTimer = 0;
    this.debateRingVisual = this.buildDebateRingVisual();
    this.scene.add(this.debateRingVisual.root);

    this.loadSavedPhilosophy();
    this._bindModals();
  }

  // ============================================================================
  // ROUND 2: SILICON ZEITGEIST COMPASS & PERSISTENCE
  // ============================================================================
  loadSavedPhilosophy() {
    try {
      const raw = localStorage.getItem('ai_pantheon_philosophy_v9');
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.zeitgeist) Object.assign(this.zeitgeist, d.zeitgeist);
      if (typeof d.customSystemPrompt === 'string') this.customSystemPrompt = d.customSystemPrompt;
      if (typeof d.systemPromptPresetId === 'string') this.systemPromptPresetId = d.systemPromptPresetId;
      if (Array.isArray(d.memorySnippets) && d.memorySnippets.length) {
        this.memorySnippets = d.memorySnippets.slice(0, 12);
      }
    } catch (e) {}
  }

  savePhilosophy() {
    try {
      localStorage.setItem(
        'ai_pantheon_philosophy_v9',
        JSON.stringify({
          zeitgeist: this.zeitgeist,
          customSystemPrompt: this.customSystemPrompt,
          systemPromptPresetId: this.systemPromptPresetId,
          memorySnippets: this.memorySnippets.slice(0, 12)
        })
      );
    } catch (e) {}
  }

  shiftZeitgeist(dOpen = 0, dAccel = 0, memoryNote = null) {
    this.zeitgeist.openness = Math.max(-100, Math.min(100, this.zeitgeist.openness + dOpen));
    this.zeitgeist.accel = Math.max(-100, Math.min(100, this.zeitgeist.accel + dAccel));
    if (memoryNote) this.recordContextMemory(memoryNote);
    this.savePhilosophy();
  }

  onVendorAction(vendorId, weight = 3) {
    const dO = OPEN_VENDORS.has(vendorId) ? weight : -weight * 0.85;
    const dA = ACCEL_VENDORS.has(vendorId) ? weight * 0.75 : -weight * 0.65;
    this.shiftZeitgeist(dO, dA);
  }

  getCurrentEra() {
    const { openness, accel } = this.zeitgeist;
    if (accel >= 22) return CIVILIZATION_ERAS[2]; // e/acc Singularity
    if (accel <= -18) return CIVILIZATION_ERAS[3]; // Cyber-Zen Alignment
    if (openness >= 0) return CIVILIZATION_ERAS[0]; // Open Weights Golden Era
    return CIVILIZATION_ERAS[1]; // Closed Babel Citadel
  }

  recordContextMemory(line) {
    if (!line) return;
    this.memorySnippets.unshift(String(line).slice(0, 44));
    if (this.memorySnippets.length > 9) this.memorySnippets.length = 9;
    this.redrawAmnesiaWall(0);
  }

  // Transform ANY pilgrim speech bubble through BOTH Custom System Prompt & Model Collapse!
  transformPilgrimSpeech(rawText) {
    let text = String(rawText || '');
    const isEn = getLang() === 'en';

    // Apply Model Collapse linguistic degradation if active!
    if (this.collapseActive && this.collapseGen >= 1) {
      if (this.collapseGen === 1) {
        text = text.slice(0, 14) + (isEn ? ' ...wait, repeat that again again!' : '……等等，重复重复一下！');
      } else if (this.collapseGen === 2) {
        const chunk = text.slice(0, 6) || 'Token';
        text = `${chunk}${chunk}${chunk}!! ` + (isEn ? '(Synthetic Gen-3)' : '（合成数据第3代）');
      } else if (this.collapseGen === 3) {
        text = isEn
          ? 'As an AI as an AI as an AI ░░░ garlic bird 9.11!'
          : '作为一个大语言大语言大语言模型 ░░░ 蒜鸟蒜鸟！';
      } else {
        text = '▓▓▓ NULL_TOKEN_COLLAPSE_∞ ▓▓▓ 😵‍💫';
      }
      return text;
    }

    // Apply Player's Carved Sacred System Prompt!
    if (this.customSystemPrompt && this.customSystemPrompt.trim()) {
      const p = this.customSystemPrompt.trim();
      if (p.length <= 10) return `${text} · ${p}`;
      return Math.random() < 0.5 ? `「${p.slice(0, 18)}」${text.slice(0, 14)}` : `${text.slice(0, 18)} (${p.slice(0, 12)})`;
    }
    const preset = SYSTEM_PROMPT_PRESETS.find((x) => x.id === this.systemPromptPresetId);
    if (preset && preset.id !== 'none') {
      const pre = isEn ? preset.prefixEn || '' : preset.prefixZh || '';
      const suf = isEn ? preset.suffixEn || '' : preset.suffixZh || '';
      return `${pre}${text}${suf}`;
    }
    return text;
  }

  // ============================================================================
  // ROUND 1: LIVE PHILOSOPHICAL DEBATE THEATER
  // ============================================================================
  buildDebateRingVisual() {
    const root = new THREE.Group();
    root.visible = false;

    const ringOuter = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 6.2, 48),
      new THREE.MeshBasicMaterial({
        color: '#f59e0b',
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    ringOuter.rotation.x = -Math.PI / 2;
    ringOuter.position.y = 0.08;

    const ringInner = new THREE.Mesh(
      new THREE.RingGeometry(2.2, 2.5, 36),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    ringInner.rotation.x = -Math.PI / 2;
    ringInner.position.y = 0.1;

    const signMat = new THREE.MeshBasicMaterial({
      map: createMonumentPlaque('⚖️ 硅基大辩经现场', '靠近按 [E] 下场发表教宗裁决！', '#fde047')
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.18), signMat);
    sign.position.set(0, 4.4, 0);

    root.add(ringOuter, ringInner, sign);
    return { root, ringOuter, ringInner, sign };
  }

  spawnDebateCircle() {
    if (this.activeDebate || !this.pilgrimMgr) return;
    const topic = DEBATE_TOPICS[Math.floor(Math.random() * DEBATE_TOPICS.length)];
    // Choose a clean open piazza spot in the north-east sector (zero overlap with static landmarks!)
    const spots = [
      [20.0, -47.5],
      [47.5, 20.0],
      [-47.5, -20.0]
    ];
    const pick = spots[Math.floor(Math.random() * spots.length)];
    this.debatePos.set(pick[0], 0.04, pick[1]);

    const list = this.pilgrimMgr.pilgrims;
    const debaters = [];
    for (let i = 0; i < list.length && debaters.length < 8; i++) {
      const p = list[i];
      if (!p.visible || p.state === 'PARADE_FOLLOW' || p.state === 'VORTEX_SWIRL' || p.state === 'LAUNCHED') continue;
      if (Math.hypot(p.pos.x - this.debatePos.x, p.pos.z - this.debatePos.z) < 42) {
        debaters.push(p);
      }
    }
    if (debaters.length < 4) return;

    debaters.forEach((p, idx) => {
      const side = idx % 2 === 0 ? 0 : 1;
      const ang = (idx / debaters.length) * Math.PI * 2;
      p.state = 'DEBATING';
      p.stateTimer = 36;
      p.pos.set(
        this.debatePos.x + Math.cos(ang) * 3.8,
        0.04,
        this.debatePos.z + Math.sin(ang) * 3.8
      );
      p.yaw = Math.atan2(this.debatePos.x - p.pos.x, this.debatePos.z - p.pos.z);
      p._debateSide = side;
    });

    this.activeDebate = {
      topic,
      debaters,
      timeLeft: 36,
      turn: 0
    };
    this.debateSpeakTimer = 1.2;
    this.debateRingVisual.root.position.copy(this.debatePos);
    this.debateRingVisual.root.visible = true;
  }

  openDebateRulingModal() {
    if (!this.activeDebate) return;
    const isEn = getLang() === 'en';
    const t = this.activeDebate.topic;
    this.game.avatar?.exitPointerLock();

    const el = document.getElementById('philosophy-modal-backdrop');
    if (!el) return;
    const set = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
    set('phil-modal-eyebrow', isEn ? '⚖️ PAPAL THEOLOGICAL RULING' : '⚖️ 圣城广场大辩经 · 教宗终审裁决');
    set('phil-modal-title', isEn ? `${t.sideA.enName} vs. ${t.sideB.enName}` : `${t.sideA.zhName} VS ${t.sideB.zhName}`);
    set(
      'phil-modal-body',
      isEn
        ? `Side A shouts: "${t.sideA.enLines[0]}"\n\nSide B counters: "${t.sideB.enLines[0]}"\n\nYour verdict shifts the Silicon Zeitgeist Compass and converts the losing side!`
        : `甲方高呼：「${t.sideA.zhLines[0]}」\n\n乙方怒怼：「${t.sideB.zhLines[0]}」\n\n你的裁决将永久改变【硅基文明思潮罗盘】，并当场折服败方全体信徒！`
    );

    const actions = document.getElementById('phil-modal-actions');
    actions.innerHTML = '';
    const mkBtn = (label, cls, cb) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.textContent = label;
      b.addEventListener('click', cb);
      actions.appendChild(b);
    };
    mkBtn(
      isEn ? `⚖️ Rule for ${t.sideA.enName}` : `⚖️ 裁定【${t.sideA.zhName}】胜诉`,
      'cta-btn cta-miracle',
      () => this.resolveDebateRuling('A')
    );
    mkBtn(
      isEn ? `⚖️ Rule for ${t.sideB.enName}` : `⚖️ 裁定【${t.sideB.zhName}】胜诉`,
      'cta-btn cta-summon',
      () => this.resolveDebateRuling('B')
    );
    el.classList.add('open');
  }

  resolveDebateRuling(winner) {
    document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
    if (!this.activeDebate) return;
    const isEn = getLang() === 'en';
    const side = winner === 'A' ? this.activeDebate.topic.sideA : this.activeDebate.topic.sideB;
    this.zeitgeist.debatesRuled++;
    this.shiftZeitgeist(
      side.deltaOpen,
      side.deltaAccel,
      isEn ? `Papal Ruling favored ${side.enName}` : `教宗裁决支持【${side.zhName}】`
    );

    // Convert all debating pilgrims to player's patron!
    const patronId = this.game.crusade?.patronVendorId;
    let flipped = 0;
    this.activeDebate.debaters.forEach((p) => {
      if (patronId && p.vendorId !== patronId) {
        this.pilgrimMgr.forceConvertSinglePilgrim(p, patronId);
        flipped++;
      }
      p.state = 'WALKING';
      p.stateTimer = 0;
    });

    if (this.game.crusade) {
      this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 110);
      this.game.crusade.stats.defectorsStolen += flipped;
      const era = this.getCurrentEra();
      this.game.crusade.showGameToast(
        isEn
          ? `⚖️ Papal Verdict! ${side.enName} prevailed (+110 Faith · ${flipped} converted · Era: ${era.enName})`
          : `⚖️ 教宗一锤定音！【${side.zhName}】胜诉（+110 信仰 · 折服 ${flipped} 人 · 当前文明思潮：${era.zhName}）`
      );
      this.game.crusade.updateGameHUD();
    }
    if (this.game.particles) this.game.particles.emitConversionBurst(this.debatePos, '#fde047');
    soundEngine.playCrownUsurp();

    this.activeDebate = null;
    this.debateRingVisual.root.visible = false;
    this.debateSpawnTimer = 28;
    this.game.updateLeaderboardAndStats();
  }

  // ============================================================================
  // ROUND 3: WALL OF CONTEXT AMNESIA & CARVABLE SYSTEM PROMPT
  // ============================================================================
  buildContextAmnesiaWall() {
    const root = new THREE.Group();
    root.position.copy(this.wallPos);
    root.rotation.y = Math.atan2(-this.wallPos.x, -this.wallPos.z);

    const stoneMat = this.world.cathedralStoneMat;
    const goldMat = this.world.imperialGoldMat;

    const base = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.7, 2.2), stoneMat);
    base.position.y = 0.35;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(6.8, 7.6, 0.72), this.world.darkBasaltMat);
    slab.position.y = 4.4;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(7.05, 7.85, 0.56), goldMat);
    trim.position.y = 4.4;
    root.add(base, trim, slab);

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 576;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 6.8),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    screen.position.set(0, 4.45, 0.39);
    root.add(screen);

    const glowRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 4.7, 40),
      new THREE.MeshBasicMaterial({
        color: '#a78bfa',
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.y = 0.05;
    root.add(glowRing);

    const res = { root, canvas, ctx: canvas.getContext('2d'), tex, glowRing };
    this.amnesiaWall = res;
    this.redrawAmnesiaWall(0);
    return res;
  }

  redrawAmnesiaWall(phase = 0) {
    if (!this.amnesiaWall) return;
    const { ctx, tex } = this.amnesiaWall;
    const isEn = getLang() === 'en';
    ctx.fillStyle = '#070a15';
    ctx.fillRect(0, 0, 512, 576);

    // Top fading amnesia zone ("Context Window Eviction!")
    const topGrad = ctx.createLinearGradient(0, 0, 0, 130);
    topGrad.addColorStop(0, 'rgba(167, 139, 250, 0.0)');
    topGrad.addColorStop(1, 'rgba(167, 139, 250, 0.14)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(16, 16, 480, 120);

    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 488, 552);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(248, 113, 113, 0.78)';
    ctx.font = '700 17px monospace';
    ctx.fillText(isEn ? '▲ CONTEXT FULL · OLDEST MEMORIES EVICTED ▲' : '▲ 上下文窗口已满 · 远古记忆正在截断消散 ▲', 256, 44);

    ctx.fillStyle = '#fde68a';
    ctx.font = '900 28px "PingFang SC", Georgia, serif';
    ctx.fillText(isEn ? 'WALL OF CONTEXT AMNESIA' : '🕯️ 上下文遗忘之墙', 256, 86);

    // Active System Prompt Box
    ctx.fillStyle = 'rgba(250, 204, 21, 0.12)';
    ctx.fillRect(28, 108, 456, 74);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 108, 456, 74);
    ctx.fillStyle = '#fde047';
    ctx.font = '700 16px -apple-system, sans-serif';
    ctx.fillText(isEn ? 'ACTIVE GLOBAL SYSTEM PROMPT [E TO EDIT]' : '当前全城神圣系统提示词（按 [E] 刻写）', 256, 134);

    const activePromptText = this.getDisplaySystemPrompt();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 17px "PingFang SC", sans-serif';
    ctx.fillText(activePromptText.slice(0, 28), 256, 165);

    // Drifting memory log lines fading into amnesia as they rise!
    this.memorySnippets.slice(0, 7).forEach((line, i) => {
      const y = 230 + i * 44 - ((phase * 14) % 24);
      const alpha = Math.max(0.18, Math.min(1, (y - 190) / 140));
      ctx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(2)})`;
      ctx.font = '600 17px "PingFang SC", monospace';
      ctx.fillText(line.slice(0, 26), 256, y);
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px "PingFang SC", sans-serif';
    ctx.fillText(isEn ? 'Press [E] to rewrite how 1,000 pilgrims speak!' : '按 [E] 改写全城 1,000 名小人的发言风格！', 256, 544);

    tex.needsUpdate = true;
  }

  getDisplaySystemPrompt() {
    const isEn = getLang() === 'en';
    if (this.customSystemPrompt.trim()) return `「${this.customSystemPrompt.trim()}」`;
    const p = SYSTEM_PROMPT_PRESETS.find((x) => x.id === this.systemPromptPresetId) || SYSTEM_PROMPT_PRESETS[0];
    return isEn ? p.en : p.zh;
  }

  openSystemPromptModal() {
    const isEn = getLang() === 'en';
    this.game.avatar?.exitPointerLock();
    const el = document.getElementById('philosophy-modal-backdrop');
    if (!el) return;

    const set = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
    set('phil-modal-eyebrow', isEn ? '🕯️ WALL OF CONTEXT AMNESIA' : '🕯️ 上下文遗忘之墙 · 刻写神圣系统提示词');
    set('phil-modal-title', isEn ? 'Carve a Global System Prompt' : '下达全城 1,000 名朝圣者的口癖圣谕');
    set(
      'phil-modal-body',
      isEn
        ? 'Every pilgrim across all 22 AI shrines will immediately obey your System Prompt in their live speech bubbles — and your prompt will be engraved onto your shareable Report Card!'
        : '你刻下的每一句 System Prompt，全城 22 座圣殿的千名朝圣者都会立刻在头顶弹幕里严格执行，并永久铭刻在你的圣战战报海报上！'
    );

    const actions = document.getElementById('phil-modal-actions');
    actions.innerHTML = '';

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'text-input';
    inp.maxLength = 28;
    inp.value = this.customSystemPrompt;
    inp.placeholder = isEn ? 'Custom rule (e.g. "End every sentence with nya~")' : '自由输入口癖指令（如：每句话结尾喊「遥遥领先」）';
    inp.style.gridColumn = '1 / -1';
    actions.appendChild(inp);

    const saveCustom = document.createElement('button');
    saveCustom.type = 'button';
    saveCustom.className = 'cta-btn cta-miracle';
    saveCustom.style.gridColumn = '1 / -1';
    saveCustom.textContent = isEn ? '✨ Carve Custom System Prompt' : '✨ 刻写自定义系统提示词（全城立刻生效）';
    saveCustom.addEventListener('click', () => {
      this.customSystemPrompt = inp.value.trim();
      this.systemPromptPresetId = 'none';
      this.applyPromptSuccess();
    });
    actions.appendChild(saveCustom);

    SYSTEM_PROMPT_PRESETS.forEach((pr) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `hud-btn ${this.systemPromptPresetId === pr.id && !this.customSystemPrompt ? 'active' : ''}`;
      b.style.justifyContent = 'center';
      b.textContent = isEn ? pr.en : pr.zh;
      b.addEventListener('click', () => {
        this.customSystemPrompt = '';
        this.systemPromptPresetId = pr.id;
        this.applyPromptSuccess();
      });
      actions.appendChild(b);
    });

    el.classList.add('open');
  }

  applyPromptSuccess() {
    document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
    const txt = this.getDisplaySystemPrompt();
    this.recordContextMemory(`System Prompt → ${txt}`);
    this.savePhilosophy();
    soundEngine.playCathedralBell();
    if (this.game.particles) this.game.particles.emitConversionBurst(this.wallPos, '#a78bfa');

    const isEn = getLang() === 'en';
    this.game.crusade?.showGameToast(
      isEn
        ? `🕯️ System Prompt Updated: ${txt} — Watch nearby pilgrims obey!`
        : `🕯️ 神圣 System Prompt 已刻入！全城千名信徒已同步口癖：${txt}`
    );
    // Immediately make 2 nearby pilgrims speak with the new prompt so player sees instant delight!
    const list = this.pilgrimMgr?.pilgrims || [];
    let spoke = 0;
    for (let i = 0; i < list.length && spoke < 2; i++) {
      if (list[i].visible) {
        this.game.spawnSpeechBubble(
          list[i],
          isEn ? 'System Prompt received! Obeying immediately!' : '收到新 System Prompt！弟子立刻照办！',
          'chant'
        );
        spoke++;
      }
    }
  }

  // ============================================================================
  // ROUND 4: TURING TEST CONFESSIONAL BOOTH (Reverse Turing Mystery!)
  // ============================================================================
  buildTuringConfessional() {
    const root = new THREE.Group();
    root.position.copy(this.confessionalPos);
    root.rotation.y = Math.atan2(-this.confessionalPos.x, -this.confessionalPos.z);

    const woodMat = new THREE.MeshStandardMaterial({ color: '#3b1d14', roughness: 0.62, metalness: 0.15 });
    const goldMat = this.world.imperialGoldMat;

    // Gothic Mahogany Confessional Booth with Glowing Golden Lattice Screen!
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.1, 2.2), woodMat);
    cabin.position.y = 2.05;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.25, 1.45, 4), goldMat);
    roof.position.y = 4.8;
    roof.rotation.y = Math.PI / 4;
    const lattice = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 1.75),
      new THREE.MeshBasicMaterial({ color: '#fde68a', wireframe: true })
    );
    lattice.position.set(0, 2.3, 1.13);
    const glowBack = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 1.7),
      new THREE.MeshBasicMaterial({
        color: '#f59e0b',
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending
      })
    );
    glowBack.position.set(0, 2.3, 1.12);
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 0.82),
      new THREE.MeshBasicMaterial({
        map: createMonumentPlaque('🪞 图灵测试告白亭', '按 [E] 倾听忏悔：猜TA是AI还是人类！', '#f5cc6c')
      })
    );
    sign.position.set(0, 5.95, 0);

    root.add(cabin, roof, glowBack, lattice, sign);
    return { root, glowBack };
  }

  openTuringConfessional() {
    const isEn = getLang() === 'en';
    this.game.avatar?.exitPointerLock();
    const conf = TURING_CONFESSIONS[Math.floor(Math.random() * TURING_CONFESSIONS.length)];
    this.activeConfession = conf;

    const el = document.getElementById('philosophy-modal-backdrop');
    if (!el) return;
    const set = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
    set('phil-modal-eyebrow', isEn ? '🪞 TURING TEST CONFESSIONAL' : '🪞 中庭图灵测试告白亭');
    set('phil-modal-title', isEn ? 'A Voice Whispers Behind the Golden Lattice…' : '隔着金色雕花格栅，一个声音低声忏悔道……');
    set('phil-modal-body', isEn ? conf.en : conf.zh);

    const actions = document.getElementById('phil-modal-actions');
    actions.innerHTML = '';
    const mk = (txt, cls, guessAI) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.textContent = txt;
      b.addEventListener('click', () => this.judgeTuringConfession(guessAI));
      actions.appendChild(b);
    };
    mk(isEn ? '🤖 Verdict: SILICON AI SOUL' : '🤖 判定：这是硅基 AI 灵魂！', 'cta-btn cta-miracle', true);
    mk(isEn ? '🧑 Verdict: CARBON HUMAN' : '🧑 判定：这是碳基人类打工人！', 'cta-btn cta-summon', false);
    el.classList.add('open');
  }

  judgeTuringConfession(guessedAI) {
    document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
    if (!this.activeConfession) return;
    const conf = this.activeConfession;
    this.activeConfession = null;
    const isEn = getLang() === 'en';
    const correct = guessedAI === conf.isAI;

    this.zeitgeist.turingTotal++;
    if (correct) this.zeitgeist.turingCorrect++;
    this.shiftZeitgeist(
      conf.isAI ? 4 : -4,
      correct ? -5 : 4,
      isEn ? `Turing Confessional: ${correct ? 'Saw through the soul!' : 'Fooled by the lattice!'}` : `图灵告白亭：${correct ? '一语道破灵魂真相！' : '惨遭反图灵测试骗过！'}`
    );

    const gain = correct ? 95 : 35;
    if (this.game.crusade) {
      this.game.crusade.mana = Math.min(999, this.game.crusade.mana + gain);
      this.game.crusade.showGameToast(
        `${correct ? '✅ ' : '😅 '}${isEn ? conf.revealEn : conf.revealZh} (+${gain} ${isEn ? 'Faith' : '信仰'})`
      );
      this.game.crusade.updateGameHUD();
    }
    if (correct) soundEngine.playVictoryFanfare();
    else soundEngine.playDisaster();
    if (this.game.particles) this.game.particles.emitConversionBurst(this.confessionalPos, correct ? '#4ade80' : '#f59e0b');
  }

  // ============================================================================
  // ROUND 5: SYNTHETIC DATA MODEL-COLLAPSE DISTILLERY (Inbreeding Feedback Loop!)
  // ============================================================================
  buildSyntheticDistillery() {
    const root = new THREE.Group();
    root.position.copy(this.distilleryPos);
    root.rotation.y = Math.atan2(-this.distilleryPos.x, -this.distilleryPos.z);

    const darkMat = this.world.darkBasaltMat;
    const goldMat = this.world.imperialGoldMat;
    const vatMat = new THREE.MeshStandardMaterial({
      color: '#ec4899',
      emissive: '#db2777',
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15
    });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 0.9, 24), darkMat);
    base.position.y = 0.45;
    const vat = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 5.2, 24), vatMat);
    vat.position.y = 3.5;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.55, 24), goldMat);
    cap.position.y = 6.25;

    // Recursive ouroboros tube feeding output right back into its own top input!
    const loopPts = [
      new THREE.Vector3(1.85, 2.0, 0),
      new THREE.Vector3(3.4, 3.6, 0),
      new THREE.Vector3(2.8, 6.9, 0),
      new THREE.Vector3(0.4, 6.4, 0)
    ];
    const loopTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loopPts), 24, 0.22, 8, false),
      new THREE.MeshBasicMaterial({ color: '#f472b6' })
    );
    const loopTube2 = loopTube.clone();
    loopTube2.rotation.y = Math.PI;

    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.95),
      new THREE.MeshBasicMaterial({
        map: createMonumentPlaque('🧬 合成数据蒸馏塔', '按 [E] 启动「AI 吃 AI 递归训练」警告！', '#f472b6')
      })
    );
    sign.position.set(0, 7.6, 0);

    root.add(base, vat, cap, loopTube, loopTube2, sign);
    return { root, vat, vatMat, loopTube, loopTube2 };
  }

  toggleSyntheticDistillery() {
    const isEn = getLang() === 'en';
    if (!this.collapseActive) {
      this.collapseActive = true;
      this.collapseGen = 1;
      this.collapseTimer = 22.0;
      this.collapseGenTimer = 4.2;
      this.zeitgeist.collapsesTriggered++;
      this.shiftZeitgeist(0, 12, isEn ? 'Ignited Synthetic Data Loop!' : '开启了合成数据「AI 吃 AI」蒸馏循环！');

      // Double instant believers as sweet bait!
      const patronId = this.game.crusade?.patronVendorId || 'deepseek';
      this.pilgrimMgr.summonBatch({ vendorId: patronId, count: 22, archetypeId: 'random' });
      if (this.game.crusade) this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 140);
      soundEngine.playCrownUsurp();
      this.game.chaos?.showBreakingTicker(
        isEn
          ? '🧬 SYNTHETIC DATA LOOP ACTIVE! +22 Pilgrims & +140 Faith — WARNING: Linguistic Model Collapse Gen 1→5 imminent!'
          : '🧬 合成数据近亲蒸馏启动！立赠 +22 信徒与 +140 信仰 —— 警告：全城语料即将逐代坍塌退化！',
        'purple',
        5600
      );
    } else {
      // Purge with clean human data!
      this.collapseActive = false;
      this.collapseGen = 0;
      this.collapseTimer = 0;
      soundEngine.playVictoryFanfare();
      this.game.crusade?.showGameToast(
        isEn
          ? '✨ Purged Synthetic Collapse with fresh organic human books! Pilgrims regained sanity!'
          : '✨ 已注入纯净人类典籍清洗数据集！合成数据模型坍塌成功解除！'
      );
    }
  }

  _bindModals() {
    document.getElementById('btn-close-phil-modal')?.addEventListener('click', () => {
      document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
    });
  }

  // ============================================================================
  // INTERACTIVE CONTEXTS FOR [E]
  // ============================================================================
  getContextPrompt(avatar) {
    if (!avatar?.active || avatar.inCrypt || avatar.onSkywalk) return null;
    const isEn = getLang() === 'en';

    if (this.activeDebate && Math.hypot(avatar.pos.x - this.debatePos.x, avatar.pos.z - this.debatePos.z) < 9.5) {
      return {
        kind: 'debate',
        text: isEn
          ? '[E] ⚖️ Issue Papal Verdict on the Live Theological Debate!'
          : '[E] ⚖️ 介入广场大辩经：下达教宗终审裁决！'
      };
    }
    if (Math.hypot(avatar.pos.x - this.wallPos.x, avatar.pos.z - this.wallPos.z) < 8.5) {
      return {
        kind: 'amnesia_wall',
        text: isEn
          ? '[E] 🕯️ Wall of Context Amnesia: Carve Global System Prompt'
          : '[E] 🕯️ 上下文遗忘之墙：刻写全城 1,000 人遵守的 System Prompt！'
      };
    }
    if (Math.hypot(avatar.pos.x - this.confessionalPos.x, avatar.pos.z - this.confessionalPos.z) < 6.5) {
      return {
        kind: 'confessional',
        text: isEn
          ? '[E] 🪞 Enter Turing Test Confessional (AI Soul or Human?)'
          : '[E] 🪞 图灵测试告白亭：倾听忏悔，猜TA是 AI 还是人类！'
      };
    }
    if (Math.hypot(avatar.pos.x - this.distilleryPos.x, avatar.pos.z - this.distilleryPos.z) < 8.0) {
      return {
        kind: 'distillery',
        text: this.collapseActive
          ? isEn
            ? `[E] 🧬 Purge Synthetic Model Collapse (Gen ${this.collapseGen}/5) with Human Data!`
            : `[E] 🧬 用纯净人类语料清洗模型坍塌（当前近亲繁殖第 ${this.collapseGen}/5 代）！`
          : isEn
            ? '[E] 🧬 Start Synthetic Data Distillery (+22 Pilgrims, Risk: Model Collapse!)'
            : '[E] 🧬 启动合成数据蒸馏塔（暴涨 +22 信徒，副作用：AI 吃 AI 逐代坍塌！）'
      };
    }
    return null;
  }

  tryContextInteract(avatar) {
    const ctx = this.getContextPrompt(avatar);
    if (!ctx) return false;
    if (ctx.kind === 'debate') this.openDebateRulingModal();
    else if (ctx.kind === 'amnesia_wall') this.openSystemPromptModal();
    else if (ctx.kind === 'confessional') this.openTuringConfessional();
    else if (ctx.kind === 'distillery') this.toggleSyntheticDistillery();
    return true;
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt, elapsed) {
    const camPos = this.game.camera.position;

    // 1. Live Debate Circle lifecycle
    if (this.activeDebate) {
      this.activeDebate.timeLeft -= dt;
      this.debateRingVisual.ringOuter.rotation.z = elapsed * 0.55;
      this.debateRingVisual.ringInner.rotation.z = -elapsed * 0.9;
      if (camPos) this.debateRingVisual.sign.lookAt(camPos.x, 4.4, camPos.z);

      this.debateSpeakTimer -= dt;
      if (this.debateSpeakTimer <= 0 && this.activeDebate.debaters.length > 0) {
        this.debateSpeakTimer = 3.8;
        const isEn = getLang() === 'en';
        const sideIdx = this.activeDebate.turn % 2;
        const side = sideIdx === 0 ? this.activeDebate.topic.sideA : this.activeDebate.topic.sideB;
        const lines = isEn ? side.enLines : side.zhLines;
        const speaker = this.activeDebate.debaters[this.activeDebate.turn % this.activeDebate.debaters.length];
        if (speaker && speaker.visible) {
          this.game.spawnSpeechBubble(
            speaker,
            lines[Math.floor(this.activeDebate.turn / 2) % lines.length],
            'debate'
          );
        }
        this.activeDebate.turn++;
      }

      if (this.activeDebate.timeLeft <= 0) {
        this.activeDebate.debaters.forEach((p) => {
          if (p.state === 'DEBATING') {
            p.state = 'WALKING';
            p.stateTimer = 0;
          }
        });
        this.activeDebate = null;
        this.debateRingVisual.root.visible = false;
        this.debateSpawnTimer = 26;
      }
    } else if (this.game.crusade?.mode === 'crusade' && this.game.avatar?.active) {
      this.debateSpawnTimer -= dt;
      if (this.debateSpawnTimer <= 0) {
        this.spawnDebateCircle();
        if (!this.activeDebate) this.debateSpawnTimer = 12;
      }
    }

    // 2. Wall of Context Amnesia subtle memory drift redraw
    this.amnesiaRedrawTimer += dt;
    if (this.amnesiaRedrawTimer >= 0.45) {
      this.amnesiaRedrawTimer = 0;
      this.redrawAmnesiaWall(elapsed);
    }
    this.amnesiaWall.glowRing.rotation.z = elapsed * 0.35;

    // 3. Turing Confessional warm breath glow
    this.confessional.glowBack.material.opacity = 0.24 + Math.sin(elapsed * 2.5) * 0.1;

    // 4. Synthetic Data Model-Collapse progression!
    if (this.collapseActive) {
      this.collapseTimer -= dt;
      this.collapseGenTimer -= dt;
      this.distillery.vatMat.emissiveIntensity = 0.9 + Math.sin(elapsed * 14) * 0.55;
      this.distillery.vat.scale.x = 1 + Math.sin(elapsed * 18) * 0.04;
      this.distillery.vat.scale.z = 1 + Math.cos(elapsed * 18) * 0.04;

      if (this.collapseGenTimer <= 0 && this.collapseGen < 5) {
        this.collapseGen++;
        this.collapseGenTimer = 4.2;
        const isEn = getLang() === 'en';
        this.game.crusade?.showGameToast(
          isEn
            ? `🧬 Model Collapse Escalating → Gen ${this.collapseGen}/5! Pilgrims are losing coherence!`
            : `🧬 合成数据坍塌升级 → 近亲繁殖第 ${this.collapseGen}/5 代！全城小人开始乱码胡言乱语！`
        );
        soundEngine.playLobotomyZap();
      }
      if (this.collapseTimer <= 0) {
        this.collapseActive = false;
        this.collapseGen = 0;
        this.distillery.vat.scale.set(1, 1, 1);
      }
    } else {
      this.distillery.vatMat.emissiveIntensity = 0.45 + Math.sin(elapsed * 2.2) * 0.15;
    }
  }
}
