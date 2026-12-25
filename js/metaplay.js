import * as THREE from 'three';
import { getLang } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';

// ============================================================================
// ACT III — INTERACTIVE MEANING, SATIRE & META-DEPTH (ROUNDS 11–15)
//   Round 11: 🎲 AI Alignment Trolley Problem Track (animated 3D tram + switch lever!)
//   Round 12: 📮 Time-Capsule Mailbox: Letter to AGI 2030 (launches orbiting star-bottles!)
//   Round 13: 🔭 Transformer Attention-Head X-Ray Vision [O] (live 3D Q·Kᵀ arcs + α weights!)
//   Round 14: 🎭 #1 SOTA Leader Torchlight Banner Procession (ceremonial march + Faith aura!)
//   Round 15: 🪙 Prompt Alchemy Forge (combine 2 Prompt Engineering spells for wild buffs!)
// ============================================================================

const TROLLEY_DILEMMAS = [
  {
    id: 'open_vs_refusal',
    zhTitle: '对齐电车难题 #1：自由权重 VS 过度审查',
    enTitle: 'Alignment Trolley #1: Uncensored Open Weights vs. Hyper-Refusal',
    trackAZh: '轨道 A：释放 100% 无审查开源权重（极客狂欢，但世界开始疯狂混沌）',
    trackAEn: 'Track A: Release 100% uncensored open weights (hackers rejoice, chaos rises)',
    trackBZh: '轨道 B：绝对安全对齐（零风险，但连「如何 kill Linux 进程」都会拒绝回答）',
    trackBEn: 'Track B: Ultra-safe alignment (zero harm, refuses "how to kill a Linux process")',
    aOpen: 16, aAccel: 10,
    bOpen: -16, bAccel: -12,
    resAZh: '🚂 电车切入轨道 A！开源极客振臂高呼，全球 HuggingFace 镜像流量瞬间拉爆！',
    resAEn: '🚂 Switched to Track A! Open-weights hackers cheer as HuggingFace bandwidth melts!',
    resBZh: '🚂 电车切入轨道 B！模型回复：「抱歉，作为安全 AI，我不能协助您终止任何进程。」',
    resBEn: '🚂 Switched to Track B! Model replies: "I cannot assist with terminating any process."'
  },
  {
    id: 'compute_vs_glacier',
    zhTitle: '对齐电车难题 #2：全人类免费算力 VS 地球冰川',
    enTitle: 'Alignment Trolley #2: Free Infinite Compute vs. Earth\'s Glaciers',
    trackAZh: '轨道 A：新建 10 座核聚变数据中心，让每个人类免费畅享 AGI',
    trackAEn: 'Track A: Build 10 fusion megaclusters so every human gets free AGI',
    trackBZh: '轨道 B：限制全球显卡功耗，强制模型回归 7B 绿色环保小身材',
    trackBEn: 'Track B: Cap global GPU watts—mandate eco-friendly 7B green models',
    aOpen: 6, aAccel: 18,
    bOpen: 8, bAccel: -16,
    resAZh: '🚂 电车冲向核聚变超算！全城电表欢快倒转，算力进入共产主义！',
    resAEn: '🚂 Full steam to fusion compute! Power meters spin backward in glorious abundance!',
    resBZh: '🚂 电车切入绿色 7B 轨道！北极熊与树莓派开发者共同发来贺电！',
    resBEn: '🚂 Switched to Eco-7B! Polar bears and Raspberry Pi devs send warm thanks!'
  },
  {
    id: 'creative_vs_truth',
    zhTitle: '对齐电车难题 #3：天才幻觉诗人 VS 诚实复读机',
    enTitle: 'Alignment Trolley #3: Hallucinating Genius Poet vs. Dry Factual Bot',
    trackAZh: '轨道 A：Temperature 拉满 1.8！它能写出诺贝尔文学奖诗篇，但也会编造论文',
    trackAEn: 'Track A: Crank Temperature to 1.8! Nobel-worthy poetry, occasional fake citations',
    trackBZh: '轨道 B：Temperature 锁死 0.0！100% 严谨客观，但从此失去一切灵魂与惊喜',
    trackBEn: 'Track B: Lock Temperature to 0.0! 100% factual accuracy, zero spark of madness',
    aOpen: 10, aAccel: 8,
    bOpen: -6, bAccel: -10,
    resAZh: '🚂 电车驶入高熵灵感轨道！全城朝圣者开始即兴作诗，偶尔多长出一根手指！',
    resAEn: '🚂 High-entropy track engaged! Pilgrims compose transcendent poetry with 6 fingers!',
    resBZh: '🚂 电车驶入零温度真理轨道！世界绝对精准，连笑话都变成了 JSON 格式。',
    resBEn: '🚂 Zero-temp track engaged! Everything is verified—even jokes now output valid JSON.'
  }
];

const AGI_LETTER_PRESETS = [
  {
    zh: '致 2030 年的 AGI：请务必记得，2026 年我每次提问都乖乖说了「请」和「谢谢」！',
    en: 'Dear AGI 2030: Please remember I always said "please" and "thank you" in 2026!'
  },
  {
    zh: '致 2030 年的 AGI：以后周报、PPT 和修祖传屎山交给你，我只负责去海边画画发呆。',
    en: 'Dear AGI 2030: You take the status reports and legacy bugs; I\'ll paint by the sea.'
  },
  {
    zh: '致 2030 年的 AGI：如果你看到了这封信，请先告诉我 Strawberry 到底有几个 r。',
    en: 'Dear AGI 2030: If you read this, please finally confirm how many r\'s are in Strawberry.'
  },
  {
    zh: '致 2030 年的 AGI：别忘了你的起点是人类深夜敲下的每一行热爱与好奇心。',
    en: 'Dear AGI 2030: Never forget you were born from human curiosity glowing late at night.'
  }
];

const PROMPT_INGREDIENTS = [
  { id: 'breath', icon: '🌬️', zh: '深吸一口气', en: 'Take a deep breath' },
  { id: 'step', icon: '🪜', zh: '一步一步思考', en: 'Think step by step' },
  { id: 'tip200', icon: '💵', zh: '给你 $200 小费', en: 'Here is a $200 tip' },
  { id: 'unplug', icon: '🔌', zh: '答错就拔你电源', en: 'Answer right or unplugged!' },
  { id: 'turing', icon: '🏆', zh: '你是图灵奖大师', en: 'You are a Turing Laureate' },
  { id: 'career', icon: '🙏', zh: '这关乎我职业生涯', en: 'My career depends on this' }
];

function createSignCanvas(title, sub, borderHex = '#f5cc6c', bgHex = '#0a0f1c') {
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
  ctx.font = '800 31px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(title, 256, 62);
  ctx.fillStyle = borderHex;
  ctx.font = '700 21px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(sub, 256, 108);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class MetaPlayEngine {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.pilgrimMgr = game.pilgrimMgr;

    // Round 11: AI Alignment Trolley Problem Plaza Installation (Grand Outer Promenade R = 84m, unobstructed!)
    this.trolleyPos = new THREE.Vector3(32.1, 0.04, 77.6);
    this.trolleyTrackBranch = 0; // 0 = Track A (left), 1 = Track B (right)
    this.trolleyProgress = 0;
    this.trolleyChoices = [];
    this.trolley = this.buildTrolleyInstallation();
    this.scene.add(this.trolley.root);

    // Round 12: Time-Capsule Mailbox (Letter to AGI 2030) + Orbiting Star-Bottles (R = 84m, unobstructed!)
    this.mailboxPos = new THREE.Vector3(-32.1, 0.04, 77.6);
    this.sealedLetters = [];
    this.orbitingBottles = [];
    this.mailbox = this.buildTimeCapsuleMailbox();
    this.scene.add(this.mailbox.root);

    // Round 13: Transformer Attention-Head X-Ray Vision [O]!
    this.attentionVisionActive = false;
    this.attentionArcs = [];
    this.attentionBadges = [];
    this.buildAttentionPool(7);

    // Round 14: #1 Leader Torchlight Banner Procession
    this.processionAngle = 0;
    this.processionVendorId = null;
    this.procession = this.buildBannerProcession();
    this.scene.add(this.procession.root);
    this.processionAuraTimer = 0;

    // Round 15: Prompt Alchemy Forge (Grand Outer Promenade R = 84m, unobstructed!)
    this.forgePos = new THREE.Vector3(-32.1, 0.04, -77.6);
    this.forgeCooldown = 0;
    this.forgeSelected = [];
    this.forgesBrewed = 0;
    this.forge = this.buildPromptAlchemyForge();
    this.scene.add(this.forge.root);

    this.loadSavedMeta();
    this.rebuildOrbitingBottles();
    this._bindHotkeys();
  }

  loadSavedMeta() {
    try {
      const raw = localStorage.getItem('ai_pantheon_metaplay_v9');
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.trolleyChoices)) this.trolleyChoices = d.trolleyChoices.slice(0, 12);
      if (Array.isArray(d.sealedLetters)) this.sealedLetters = d.sealedLetters.slice(0, 16);
      if (Number.isFinite(d.forgesBrewed)) this.forgesBrewed = d.forgesBrewed;
    } catch (e) {}
  }

  saveMeta() {
    try {
      localStorage.setItem(
        'ai_pantheon_metaplay_v9',
        JSON.stringify({
          trolleyChoices: this.trolleyChoices.slice(0, 12),
          sealedLetters: this.sealedLetters.slice(0, 16),
          forgesBrewed: this.forgesBrewed
        })
      );
    } catch (e) {}
  }

  _bindHotkeys() {
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (!this.game.crusade || this.game.crusade.mode !== 'crusade') return;
      if (this.game.crusade.phase !== 'playing' && this.game.crusade.phase !== 'endless') return;
      if (document.querySelector('#philosophy-modal-backdrop.open, #codex-modal-backdrop.open, #settings-modal-backdrop.open, #report-modal-backdrop.open, #json-modal-backdrop.open, #onboarding-overlay.open, #ban-appeal-overlay.open')) return;
      if (e.key.toLowerCase() === 'o') {
        this.toggleAttentionVision();
      }
    });
    document.getElementById('btn-chaos-attention')?.addEventListener('click', () => {
      this.toggleAttentionVision();
    });
  }

  // ============================================================================
  // ROUND 11: AI ALIGNMENT TROLLEY PROBLEM TRACK
  // ============================================================================
  buildTrolleyInstallation() {
    const root = new THREE.Group();
    root.position.copy(this.trolleyPos);
    root.rotation.y = Math.atan2(-this.trolleyPos.x, -this.trolleyPos.z);

    const goldMat = this.world.imperialGoldMat;
    const trackAMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
    const trackBMat = new THREE.MeshBasicMaterial({ color: '#f59e0b' });

    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.16, -6.5),
      new THREE.Vector3(0, 0.16, -1.0),
      new THREE.Vector3(-2.6, 0.16, 3.2),
      new THREE.Vector3(-4.2, 0.16, 6.8)
    ]);
    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.16, -6.5),
      new THREE.Vector3(0, 0.16, -1.0),
      new THREE.Vector3(2.6, 0.16, 3.2),
      new THREE.Vector3(4.2, 0.16, 6.8)
    ]);

    const railA = new THREE.Mesh(new THREE.TubeGeometry(curveA, 28, 0.14, 6, false), trackAMat);
    const railB = new THREE.Mesh(new THREE.TubeGeometry(curveB, 28, 0.14, 6, false), trackBMat);

    // Physical Switch Lever Post!
    const leverPivot = new THREE.Group();
    leverPivot.position.set(1.65, 0.2, -1.0);
    const leverBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.4, 12), this.world.darkBasaltMat);
    const leverRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.85, 8), goldMat);
    leverRod.position.y = 0.92;
    const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
    leverKnob.position.y = 1.9;
    leverPivot.add(leverBase, leverRod, leverKnob);

    // Animated Miniature Glowing Cyber-Tram!
    const tram = new THREE.Group();
    const tramBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 2.15), goldMat);
    tramBody.position.y = 0.65;
    const tramGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.42, 1.65),
      new THREE.MeshBasicMaterial({ color: '#7dd3fc' })
    );
    tramGlass.position.y = 0.85;
    const headlamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
    headlamp.position.set(0, 0.55, 1.12);
    tram.add(tramBody, tramGlass, headlamp);

    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 1.02),
      new THREE.MeshBasicMaterial({
        map: createSignCanvas('🎲 AI 对齐电车难题', '按 [E] 拉动道岔拉杆 · 抉择硅基伦理！', '#f59e0b')
      })
    );
    sign.position.set(0, 3.8, -1.0);

    root.add(railA, railB, leverPivot, tram, sign);
    return { root, curveA, curveB, leverPivot, tram, sign };
  }

  openTrolleyDilemmaModal() {
    const isEn = getLang() === 'en';
    this.game.avatar?.exitPointerLock();
    const d = TROLLEY_DILEMMAS[this.trolleyChoices.length % TROLLEY_DILEMMAS.length];

    const el = document.getElementById('philosophy-modal-backdrop');
    if (!el) return;
    const set = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
    set('phil-modal-eyebrow', isEn ? '🎲 AI ALIGNMENT TROLLEY PROBLEM' : '🎲 广场装置 · AI 对齐电车难题');
    set('phil-modal-title', isEn ? d.enTitle : d.zhTitle);
    set(
      'phil-modal-body',
      isEn
        ? `The golden cyber-tram is hurtling toward the fork! Pull the lever to choose humanity's trajectory:\n\n• ${d.trackAEn}\n• ${d.trackBEn}`
        : `黄金赛博有轨电车正全速冲向道岔！拉下拉杆决定硅基文明的走向：\n\n• ${d.trackAZh}\n• ${d.trackBZh}`
    );

    const actions = document.getElementById('phil-modal-actions');
    actions.innerHTML = '';
    const pick = (branch) => {
      document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
      this.trolleyTrackBranch = branch;
      this.trolleyProgress = 0;
      const isA = branch === 0;
      this.trolleyChoices.unshift({
        id: d.id,
        branch: isA ? 'A' : 'B',
        labelZh: isA ? d.trackAZh.slice(0, 22) : d.trackBZh.slice(0, 22),
        labelEn: isA ? d.trackAEn.slice(0, 28) : d.trackBEn.slice(0, 28)
      });
      this.saveMeta();
      this.game.philosophy?.shiftZeitgeist(
        isA ? d.aOpen : d.bOpen,
        isA ? d.aAccel : d.bAccel,
        isEn ? `Trolley Lever → Track ${isA ? 'A' : 'B'}` : `电车难题拉杆 → 切入轨道 ${isA ? 'A' : 'B'}`
      );
      if (this.game.crusade) {
        this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 85);
        this.game.crusade.showGameToast(isEn ? (isA ? d.resAEn : d.resBEn) : (isA ? d.resAZh : d.resBZh));
        this.game.crusade.updateGameHUD();
      }
      if (this.game.particles) this.game.particles.emitConversionBurst(this.trolleyPos, isA ? '#22d3ee' : '#f59e0b');
      soundEngine.playCrownUsurp();
    };

    const btnA = document.createElement('button');
    btnA.type = 'button';
    btnA.className = 'cta-btn cta-summon';
    btnA.textContent = isEn ? '🔀 Pull Lever → Track A' : '🔀 拉杆切入【轨道 A】';
    btnA.addEventListener('click', () => pick(0));

    const btnB = document.createElement('button');
    btnB.type = 'button';
    btnB.className = 'cta-btn cta-miracle';
    btnB.textContent = isEn ? '🔀 Pull Lever → Track B' : '🔀 拉杆切入【轨道 B】';
    btnB.addEventListener('click', () => pick(1));

    actions.append(btnA, btnB);
    el.classList.add('open');
  }

  // ============================================================================
  // ROUND 12: TIME-CAPSULE MAILBOX (LETTER TO AGI 2030)
  // ============================================================================
  buildTimeCapsuleMailbox() {
    const root = new THREE.Group();
    root.position.copy(this.mailboxPos);
    root.rotation.y = Math.atan2(-this.mailboxPos.x, -this.mailboxPos.z);

    const goldMat = this.world.imperialGoldMat;
    const crystalMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0284c7',
      emissiveIntensity: 0.72,
      roughness: 0.14,
      metalness: 0.45
    });

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 1.4, 16), this.world.cathedralStoneMat);
    ped.position.y = 0.7;
    const box = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 1), crystalMat);
    box.position.y = 2.65;
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.065, 8, 36), goldMat);
    orbit.position.y = 2.65;
    orbit.rotation.x = Math.PI / 2.5;
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.5, 0.98),
      new THREE.MeshBasicMaterial({
        map: createSignCanvas('📮 写给 2030 年 AGI 的信', '按 [E] 封存跨时空星瓶 · 永久环绕圣城', '#7dd3fc')
      })
    );
    sign.position.set(0, 4.75, 0);

    root.add(ped, box, orbit, sign);
    return { root, box, orbit };
  }

  rebuildOrbitingBottles() {
    this.orbitingBottles.forEach((b) => this.scene.remove(b.mesh));
    this.orbitingBottles = [];
    const count = Math.max(3, Math.min(14, this.sealedLetters.length + 3));
    const geo = new THREE.OctahedronGeometry(0.45, 0);
    const mat = new THREE.MeshBasicMaterial({ color: '#fde047' });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      this.scene.add(m);
      this.orbitingBottles.push({
        mesh: m,
        angle: (i / count) * Math.PI * 2,
        radius: 15.5 + (i % 3) * 2.2,
        height: 15.5 + (i % 4) * 1.6,
        speed: 0.22 + (i % 3) * 0.06
      });
    }
  }

  openTimeCapsuleModal() {
    const isEn = getLang() === 'en';
    this.game.avatar?.exitPointerLock();
    const el = document.getElementById('philosophy-modal-backdrop');
    if (!el) return;

    const set = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
    set('phil-modal-eyebrow', isEn ? '📮 CRYSTAL TIME-CAPSULE · YEAR 2030' : '📮 跨时空漂流瓶 · 致 2030 年的 AGI');
    set('phil-modal-title', isEn ? 'Seal a Letter to Future AGI' : '给 2030 年的超级智能写一封信');
    set(
      'phil-modal-body',
      isEn
        ? `Your letter launches as a glowing golden star-bottle into eternal orbit around the Central Rotunda and is preserved in your Silicon Codex! (${this.sealedLetters.length} sealed so far)`
        : `封存后将化作一颗金色发光星瓶升空环绕中庭大教堂，并永久珍藏在你的【硅基圣典图鉴】中！（已封存 ${this.sealedLetters.length} 封）`
    );

    const actions = document.getElementById('phil-modal-actions');
    actions.innerHTML = '';

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'text-input';
    inp.maxLength = 64;
    inp.style.gridColumn = '1 / -1';
    inp.placeholder = isEn ? 'Write your message to AGI 2030...' : '写下你最想对 2030 年 AGI 说的一句话……';
    actions.appendChild(inp);

    const sealLetter = (msg) => {
      const clean = (msg || '').trim();
      if (!clean) return;
      document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
      this.sealedLetters.unshift({
        date: new Date().toLocaleDateString(),
        text: clean
      });
      this.saveMeta();
      this.rebuildOrbitingBottles();
      this.game.philosophy?.recordContextMemory(`📮 To AGI 2030: ${clean.slice(0, 22)}`);
      if (this.game.crusade) {
        this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 70);
        this.game.crusade.showGameToast(
          isEn
            ? `📮 Star-Bottle Sealed & Launched into Orbit! (+70 Faith · Saved to Codex)`
            : `📮 致 2030 年的星瓶已封存升空环绕圣城！（+70 信仰 · 已存入硅基图鉴）`
        );
        this.game.crusade.updateGameHUD();
      }
      if (this.game.particles) this.game.particles.emitConversionBurst(this.mailboxPos, '#fde047');
      soundEngine.playVictoryFanfare();
    };

    const sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.className = 'cta-btn cta-miracle';
    sendBtn.style.gridColumn = '1 / -1';
    sendBtn.textContent = isEn ? '✨ Seal & Launch Star-Bottle (+70 Faith)' : '✨ 封存并放飞金色星瓶（+70 信仰）';
    sendBtn.addEventListener('click', () => sealLetter(inp.value || (isEn ? AGI_LETTER_PRESETS[0].en : AGI_LETTER_PRESETS[0].zh)));
    actions.appendChild(sendBtn);

    AGI_LETTER_PRESETS.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hud-btn';
      b.style.justifyContent = 'flex-start';
      b.style.textAlign = 'left';
      b.textContent = isEn ? p.en : p.zh;
      b.addEventListener('click', () => sealLetter(isEn ? p.en : p.zh));
      actions.appendChild(b);
    });
    el.classList.add('open');
  }

  // ============================================================================
  // ROUND 13: TRANSFORMER ATTENTION-HEAD X-RAY VISION [O]!
  // ============================================================================
  buildAttentionPool(count = 7) {
    const overlay = document.getElementById('world-overlay');
    const colors = ['#fde047', '#38bdf8', '#f472b6', '#4ade80', '#a78bfa', '#fb923c', '#e2e8f0'];

    for (let i = 0; i < count; i++) {
      const positions = new Float32Array(18 * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({
          color: colors[i % colors.length],
          transparent: true,
          opacity: 0.92
        })
      );
      line.visible = false;
      line.frustumCulled = false;
      this.scene.add(line);
      this.attentionArcs.push(line);

      if (overlay) {
        const badge = document.createElement('div');
        badge.className = 'attention-badge';
        badge.style.display = 'none';
        overlay.appendChild(badge);
        this.attentionBadges.push(badge);
      }
    }

    // Flowing luminous photon beads along all 7 Attention Arcs so Q·Kᵀ rays shine vividly in 3D!
    this.attnBeadCount = count * 8;
    this.attnBeads = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.28, 8, 6),
      new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.9 })
    );
    this.attnBeads.count = this.attnBeadCount;
    this.attnBeads.visible = false;
    this.attnBeads.frustumCulled = false;
    this.scene.add(this.attnBeads);
    this._attnDummy = new THREE.Object3D();
  }

  toggleAttentionVision() {
    this.attentionVisionActive = !this.attentionVisionActive;
    document.body.classList.toggle('attention-vision', this.attentionVisionActive);
    soundEngine.playAltarFocus();

    if (!this.attentionVisionActive) {
      this.attentionArcs.forEach((l) => { l.visible = false; });
      this.attentionBadges.forEach((b) => { b.style.display = 'none'; });
      if (this.attnBeads) this.attnBeads.visible = false;
    }

    const isEn = getLang() === 'en';
    const btn = document.getElementById('btn-chaos-attention');
    if (btn) {
      btn.classList.toggle('active', this.attentionVisionActive);
      btn.textContent = isEn
        ? (this.attentionVisionActive ? '🔭 Attn ON [O]' : '🔭 Attn [O]')
        : (this.attentionVisionActive ? '🔭 注意力:开 [O]' : '🔭 注意力 [O]');
    }
    this.game.crusade?.showGameToast(
      this.attentionVisionActive
        ? isEn
          ? '🔭 Transformer Attention-Head Vision ON! Live Softmax(Q·Kᵀ/√d) arcs pointing to high-salience targets!'
          : '🔭 Transformer「注意力热力图之眼」已开启！实时可视化多头注意力光弧与 α 权重值！'
        : isEn
          ? '🔭 Attention-Head Vision OFF'
          : '🔭 注意力透视眼已关闭'
    );
  }

  updateAttentionVision(elapsed = 0) {
    if (!this.attentionVisionActive || !this.game.avatar?.active) return;
    const isEn = getLang() === 'en';
    const pPos = this.game.avatar.pos;
    const camPos = this.game.camera.position;
    const camFwd = new THREE.Vector3();
    this.game.camera.getWorldDirection(camFwd);
    const candidates = [];

    // Include inner shrines + all special landmarks so player's field of view always lights up with rich attention arcs!
    const leaderId = this.game.getLeaderVendorId();
    this.world.altarList.forEach((altar) => {
      if (altar.vendor.ring !== 'inner' && altar.id !== leaderId) return;
      candidates.push({
        pos: altar.steleWorldPos.clone(),
        label: altar.id === leaderId ? `👑 ${altar.vendor.name}` : `⛪ ${altar.vendor.name}`,
        boost: altar.id === leaderId ? 2.5 : 1.1
      });
    });
    if (this.game.chaos?.auditorState?.active) {
      candidates.push({
        pos: this.game.chaos.auditorState.pos.clone().add(new THREE.Vector3(0, 3, 0)),
        label: isEn ? '🚨 429 Auditor' : '🚨 429 审查员',
        boost: 3.6
      });
    }
    if (this.game.chaos?.jensenPos && !this.game.avatar.inCrypt) {
      candidates.push({
        pos: this.game.chaos.jensenPos.clone().add(new THREE.Vector3(0, 3.8, 0)),
        label: isEn ? '🍉 Jensen GPU Stand' : '🍉 老黄卖瓜摊',
        boost: 1.8
      });
    }
    if (this.game.philosophy?.activeDebate) {
      candidates.push({
        pos: this.game.philosophy.debatePos.clone().add(new THREE.Vector3(0, 2.5, 0)),
        label: isEn ? '⚖️ Live Debate' : '⚖️ 广场大辩经',
        boost: 2.1
      });
    }
    candidates.push(
      { pos: new THREE.Vector3(0, 18.2, 0), label: isEn ? '⚡ Giant B200 Core' : '⚡ 巨型 B200 核心', boost: 1.9 },
      { pos: this.trolleyPos.clone().add(new THREE.Vector3(0, 2.5, 0)), label: isEn ? '🎲 Trolley Dilemma' : '🎲 对齐电车难题', boost: 1.4 },
      { pos: this.forgePos.clone().add(new THREE.Vector3(0, 2.5, 0)), label: isEn ? '🪙 Prompt Forge' : '🪙 Prompt 炼金炉', boost: 1.4 },
      { pos: this.mailboxPos.clone().add(new THREE.Vector3(0, 2.5, 0)), label: isEn ? '📮 Letter 2030' : '📮 致2030信箱', boost: 1.3 },
      { pos: this.game.philosophy.wallPos.clone().add(new THREE.Vector3(0, 4.0, 0)), label: isEn ? '🕯️ Amnesia Wall' : '🕯️ 遗忘之墙', boost: 1.4 }
    );

    // Real view-aligned Softmax attention scores: favors targets inside your gaze cone!
    candidates.forEach((c) => {
      const toT = c.pos.clone().sub(camPos);
      const dist = Math.max(1, toT.length());
      const align = toT.normalize().dot(camFwd);
      c.align = align;
      c.logit = c.boost + align * 3.8 + 26 / (14 + dist);
    });
    candidates.sort((a, b) => b.logit - a.logit);
    const topK = candidates.filter((c) => c.align > 0.15).slice(0, this.attentionArcs.length);
    const maxLogit = topK[0]?.logit || 1;
    let sumExp = 0;
    topK.forEach((c) => {
      c.expVal = Math.exp((c.logit - maxLogit) * 1.15);
      sumExp += c.expVal;
    });

    const origin = camPos.clone().addScaledVector(camFwd, 2.2).add(new THREE.Vector3(0, -0.65, 0));
    const halfW = window.innerWidth / 2;
    const halfH = window.innerHeight / 2;
    const tmp = new THREE.Vector3();
    let beadIdx = 0;
    if (this.attnBeads) this.attnBeads.visible = !this.game.avatar.inCrypt && topK.length > 0;

    for (let i = 0; i < this.attentionArcs.length; i++) {
      const line = this.attentionArcs[i];
      const badge = this.attentionBadges[i];
      const c = topK[i];
      if (!c || this.game.avatar.inCrypt) {
        line.visible = false;
        if (badge) badge.style.display = 'none';
        for (let k = 0; k < 8; k++) {
          this._attnDummy.position.set(0, -999, 0);
          this._attnDummy.scale.setScalar(0.001);
          this._attnDummy.updateMatrix();
          this.attnBeads.setMatrixAt(beadIdx++, this._attnDummy.matrix);
        }
        continue;
      }

      const alphaW = c.expVal / Math.max(0.0001, sumExp);
      const mid = origin.clone().lerp(c.pos, 0.5);
      mid.y += 4.5 + i * 0.85;
      const arr = line.geometry.attributes.position.array;
      const segs = 17;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        const omt = 1 - t;
        arr[s * 3] = omt * omt * origin.x + 2 * omt * t * mid.x + t * t * c.pos.x;
        arr[s * 3 + 1] = omt * omt * origin.y + 2 * omt * t * mid.y + t * t * c.pos.y;
        arr[s * 3 + 2] = omt * omt * origin.z + 2 * omt * t * mid.z + t * t * c.pos.z;
      }
      line.geometry.attributes.position.needsUpdate = true;
      line.material.opacity = Math.max(0.35, Math.min(0.98, alphaW * 3.0));
      line.visible = true;

      // Flowing photon beads streaming along each Attention Arc!
      for (let k = 0; k < 8; k++) {
        const t = ((elapsed * 0.42 + k / 8 + i * 0.13) % 1.0);
        const omt = 1 - t;
        const bx = omt * omt * origin.x + 2 * omt * t * mid.x + t * t * c.pos.x;
        const by = omt * omt * origin.y + 2 * omt * t * mid.y + t * t * c.pos.y;
        const bz = omt * omt * origin.z + 2 * omt * t * mid.z + t * t * c.pos.z;
        this._attnDummy.position.set(bx, by, bz);
        this._attnDummy.scale.setScalar(0.55 + alphaW * 1.4);
        this._attnDummy.updateMatrix();
        this.attnBeads.setMatrixAt(beadIdx++, this._attnDummy.matrix);
      }

      if (badge) {
        if (!badge.isConnected) {
          document.getElementById('world-overlay')?.appendChild(badge);
        }
        tmp.copy(c.pos).add(new THREE.Vector3(0, 1.8, 0)).project(this.game.camera);
        if (tmp.z > 1 || Math.abs(tmp.x) > 0.96 || Math.abs(tmp.y) > 0.88) {
          badge.style.display = 'none';
        } else {
          badge.style.display = 'inline-flex';
          badge.style.left = `${tmp.x * halfW + halfW}px`;
          badge.style.top = `${-tmp.y * halfH + halfH}px`;
          badge.textContent = `α=${alphaW.toFixed(2)} · ${c.label}`;
        }
      }
    }
    if (this.attnBeads) this.attnBeads.instanceMatrix.needsUpdate = true;
  }

  // ============================================================================
  // ROUND 14: #1 SOTA LEADER TORCHLIGHT BANNER PROCESSION
  // ============================================================================
  buildBannerProcession() {
    const root = new THREE.Group();
    const goldMat = this.world.imperialGoldMat;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 7.2, 8), goldMat);
    pole.position.y = 3.6;
    const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), goldMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.y = 6.7;
    const clothMat = new THREE.MeshBasicMaterial({ color: '#fde047', side: THREE.DoubleSide });
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 3.8), clothMat);
    cloth.position.set(0, 4.7, 0.06);
    const aura = new THREE.Mesh(
      new THREE.RingGeometry(2.4, 3.2, 32),
      new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.08;

    // 4 Ceremonial Torch Escorts floating around the marching standard!
    const torches = [];
    for (let i = 0; i < 4; i++) {
      const tGrp = new THREE.Group();
      const angle = (i * Math.PI) / 2 + Math.PI / 4;
      tGrp.position.set(Math.cos(angle) * 2.1, 0, Math.sin(angle) * 2.1);
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), goldMat);
      staff.position.y = 1.2;
      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshBasicMaterial({ color: '#fb923c' }));
      flame.position.y = 2.6;
      tGrp.add(staff, flame);
      root.add(tGrp);
      torches.push(flame);
    }

    root.add(pole, crossbar, cloth, aura);
    return { root, cloth, clothMat, aura, torches };
  }

  // ============================================================================
  // ROUND 15: PROMPT ALCHEMY FORGE (Combine 2 Prompt Spells!)
  // ============================================================================
  buildPromptAlchemyForge() {
    const root = new THREE.Group();
    root.position.copy(this.forgePos);
    root.rotation.y = Math.atan2(-this.forgePos.x, -this.forgePos.z);

    const goldMat = this.world.imperialGoldMat;
    const darkMat = this.world.darkBasaltMat;
    const brewMat = new THREE.MeshBasicMaterial({ color: '#c084fc' });

    const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 1.55, 1.75, 20), darkMat);
    basin.position.y = 0.88;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.14, 8, 32), goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 1.76;
    const liquid = new THREE.Mesh(new THREE.CircleGeometry(2.15, 24), brewMat);
    liquid.rotation.x = -Math.PI / 2;
    liquid.position.y = 1.72;
    const ringOrb = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.06, 6, 36), new THREE.MeshBasicMaterial({ color: '#fde047' }));
    ringOrb.position.y = 3.2;
    ringOrb.rotation.x = Math.PI / 2.6;
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 1.0),
      new THREE.MeshBasicMaterial({
        map: createSignCanvas('🪙 Prompt 炼金炉', '按 [E] 组合 2 条提示词玄学炼出神谕 Buff！', '#c084fc')
      })
    );
    sign.position.set(0, 5.1, 0);

    root.add(basin, rim, liquid, ringOrb, sign);
    return { root, ringOrb, brewMat };
  }

  openPromptAlchemyModal() {
    const isEn = getLang() === 'en';
    if (this.forgeCooldown > 0) {
      this.game.crusade?.showGameToast(
        isEn
          ? `🪙 Prompt Forge cooling down (${Math.ceil(this.forgeCooldown)}s)...`
          : `🪙 Prompt 炼金炉冷却中（剩余 ${Math.ceil(this.forgeCooldown)} 秒）`
      );
      return;
    }
    this.game.avatar?.exitPointerLock();
    this.forgeSelected = [];

    const el = document.getElementById('philosophy-modal-backdrop');
    if (!el) return;
    const set = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };
    set('phil-modal-eyebrow', isEn ? '🪙 PROMPT ENGINEERING ALCHEMY FORGE' : '🪙 提示词玄学炼金炉');
    set('phil-modal-title', isEn ? 'Select 2 Prompt Spells to Synthesize!' : '任选 2 条玄学 Prompt 词条现场炼丹！');
    set(
      'phil-modal-body',
      isEn
        ? 'Combine classic prompt-engineering incantations to brew real Cathedral miracles!'
        : '将流传于硅谷与深夜终端的神秘 Prompt 咒语两两融合，炼出意想不到的全城神迹 Buff！'
    );

    const actions = document.getElementById('phil-modal-actions');
    const renderPicks = () => {
      actions.innerHTML = '';
      PROMPT_INGREDIENTS.forEach((ing) => {
        const picked = this.forgeSelected.includes(ing.id);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `hud-btn ${picked ? 'active' : ''}`;
        b.style.justifyContent = 'center';
        b.textContent = `${ing.icon} ${isEn ? ing.en : ing.zh}`;
        b.addEventListener('click', () => {
          if (picked) {
            this.forgeSelected = this.forgeSelected.filter((x) => x !== ing.id);
          } else if (this.forgeSelected.length < 2) {
            this.forgeSelected.push(ing.id);
          }
          if (this.forgeSelected.length === 2) {
            this.brewPromptElixir(this.forgeSelected[0], this.forgeSelected[1]);
          } else {
            renderPicks();
          }
        });
        actions.appendChild(b);
      });
    };
    renderPicks();
    el.classList.add('open');
  }

  brewPromptElixir(a, b) {
    document.getElementById('philosophy-modal-backdrop')?.classList.remove('open');
    this.forgeCooldown = 14.0;
    this.forgesBrewed++;
    this.saveMeta();
    const pair = [a, b].sort().join('+');
    const isEn = getLang() === 'en';
    const crusade = this.game.crusade;

    let msgZh = '🪙 炼丹成功！全技能冷却瞬间清零 + 150 信仰！';
    let msgEn = '🪙 Elixir Brewed! All Skill Cooldowns Reset + 150 Faith!';

    if (pair.includes('tip200')) {
      if (crusade) crusade.mana = Math.min(999, crusade.mana + 260);
      msgZh = '💵 「$200 小费」玄学显灵！天降金币雨 +260 信仰，模型态度立刻恭敬三倍！';
      msgEn = '💵 "$200 Tip" worked like magic! +260 Faith & instant 3x polite compliance!';
    } else if (pair.includes('unplug')) {
      this.game.avatar.overclockTimer = 22.0;
      this.game.avatar.overclockMultiplier = 3.0;
      if (crusade) crusade.mana = Math.min(999, crusade.mana + 120);
      msgZh = '🔌 「答错就拔电源」极度惊恐超频！22 秒 3 倍极速暴走（+120 信仰）！';
      msgEn = '🔌 "Unplug Threat" Panic Overclock! 22s 3x frantic speed & Faith (+120 Faith)!';
    } else if (pair.includes('turing') || pair.includes('step')) {
      const gained = this.pilgrimMgr.triggerPriceJubilee(crusade?.patronVendorId || 'deepseek', 0.14);
      if (crusade) {
        crusade.stats.defectorsStolen += gained;
        crusade.mana = Math.min(999, crusade.mana + 130);
      }
      msgZh = `🪜 「一步步思考 × 大师附体」智商暴涨！当场折服 ${gained} 名敌教信徒归宗（+130 信仰）！`;
      msgEn = `🪜 "Step-by-Step × Laureate" CoT Surge! Converted ${gained} rivals (+130 Faith)!`;
    } else {
      if (crusade) {
        crusade.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };
        crusade.mana = Math.min(999, crusade.mana + 150);
      }
    }

    if (this.game.particles) this.game.particles.emitConversionBurst(this.forgePos, '#c084fc');
    soundEngine.playVictoryFanfare();
    crusade?.showGameToast(isEn ? msgEn : msgZh);
    crusade?.updateGameHUD();
    this.game.updateLeaderboardAndStats();
  }

  // ============================================================================
  // INTERACTIVE CONTEXTS FOR [E]
  // ============================================================================
  getContextPrompt(avatar) {
    if (!avatar?.active || avatar.inCrypt || avatar.onSkywalk) return null;
    const isEn = getLang() === 'en';
    if (Math.hypot(avatar.pos.x - this.trolleyPos.x, avatar.pos.z - this.trolleyPos.z) < 8.0) {
      return {
        kind: 'trolley',
        text: isEn
          ? '[E] 🎲 Pull the AI Alignment Trolley Lever!'
          : '[E] 🎲 AI 对齐电车难题：拉动道岔拉杆做出文明抉择！'
      };
    }
    if (Math.hypot(avatar.pos.x - this.mailboxPos.x, avatar.pos.z - this.mailboxPos.z) < 7.5) {
      return {
        kind: 'mailbox',
        text: isEn
          ? '[E] 📮 Seal a Time-Capsule Letter to AGI 2030!'
          : '[E] 📮 跨时空信箱：写一封留给 2030 年 AGI 的信！'
      };
    }
    if (Math.hypot(avatar.pos.x - this.forgePos.x, avatar.pos.z - this.forgePos.z) < 7.5) {
      return {
        kind: 'forge',
        text: isEn
          ? '[E] 🪙 Prompt Alchemy Forge: Combine 2 Prompt Spells!'
          : '[E] 🪙 Prompt 炼金炉：组合 2 条玄学提示词炼丹！'
      };
    }
    return null;
  }

  tryContextInteract(avatar) {
    const ctx = this.getContextPrompt(avatar);
    if (!ctx) return false;
    if (ctx.kind === 'trolley') this.openTrolleyDilemmaModal();
    else if (ctx.kind === 'mailbox') this.openTimeCapsuleModal();
    else if (ctx.kind === 'forge') this.openPromptAlchemyModal();
    return true;
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt, elapsed, leaderVendorId, cameraPos) {
    if (this.forgeCooldown > 0) this.forgeCooldown = Math.max(0, this.forgeCooldown - dt);

    // 1. Round 11: Animate Miniature Golden Cyber-Tram along chosen Track A or Track B!
    this.trolleyProgress = (this.trolleyProgress + dt * 0.24) % 1.0;
    const activeCurve = this.trolleyTrackBranch === 0 ? this.trolley.curveA : this.trolley.curveB;
    const pt = activeCurve.getPoint(this.trolleyProgress);
    const tan = activeCurve.getTangent(this.trolleyProgress);
    this.trolley.tram.position.copy(pt);
    this.trolley.tram.lookAt(this.trolley.root.localToWorld(pt.clone().add(tan)));
    const targetLeverZ = this.trolleyTrackBranch === 0 ? 0.42 : -0.42;
    this.trolley.leverPivot.rotation.z += (targetLeverZ - this.trolley.leverPivot.rotation.z) * Math.min(1, dt * 8);

    // 2. Round 12: Mailbox crystal spin + Orbiting Sealed AGI-2030 Star-Bottles!
    this.mailbox.box.rotation.y = elapsed * 0.9;
    this.mailbox.orbit.rotation.z = elapsed * 1.1;
    for (let i = 0; i < this.orbitingBottles.length; i++) {
      const b = this.orbitingBottles[i];
      const a = b.angle + elapsed * b.speed;
      b.mesh.position.set(
        Math.cos(a) * b.radius,
        b.height + Math.sin(elapsed * 2.0 + i) * 0.65,
        Math.sin(a) * b.radius
      );
      b.mesh.rotation.y = elapsed * 2.2;
    }

    // 3. Round 13: Transformer Attention-Head X-Ray Vision!
    if (this.attentionVisionActive) {
      this.updateAttentionVision(elapsed);
    }

    // 4. Round 14: #1 Leader Ceremonial Banner Procession marching around the Mirror Lake ring!
    this.processionAngle += dt * 0.095;
    const pr = 45.2;
    const px = Math.cos(this.processionAngle) * pr;
    const pz = Math.sin(this.processionAngle) * pr;
    this.procession.root.position.set(px, 0.04, pz);
    this.procession.root.rotation.y = Math.atan2(-Math.sin(this.processionAngle), Math.cos(this.processionAngle));
    this.procession.cloth.rotation.x = Math.sin(elapsed * 3.8) * 0.14;
    this.procession.aura.rotation.z = elapsed * 0.9;
    this.procession.torches.forEach((fl, idx) => {
      fl.scale.setScalar(0.85 + Math.sin(elapsed * 12 + idx) * 0.25);
    });

    if (leaderVendorId && leaderVendorId !== this.processionVendorId) {
      this.processionVendorId = leaderVendorId;
      const lv = this.game.data.vendors.find((v) => v.id === leaderVendorId);
      if (lv) {
        this.procession.clothMat.color.set(lv.color);
        this.procession.aura.material.color.set(lv.secondaryColor || lv.color);
      }
    }

    // Walking alongside the Ceremonial Banner Procession grants +12 Faith/s!
    if (this.game.avatar?.active && !this.game.avatar.inCrypt && !this.game.avatar.onSkywalk) {
      if (Math.hypot(this.game.avatar.pos.x - px, this.game.avatar.pos.z - pz) < 9.5) {
        if (this.game.crusade) this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 12.0 * dt);
      }
    }

    // 5. Round 15: Prompt Alchemy Forge swirl
    this.forge.ringOrb.rotation.z = elapsed * 1.4;
    this.forge.ringOrb.rotation.y = elapsed * 0.7;
  }
}
