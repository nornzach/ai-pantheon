import { getLang, getVendorLocalized } from './i18n.js';
import { soundEngine } from './audio.js?v=4.0.0';

// ============================================================================
// GUIDED CRUSADE GAME ENGINE ("硅基教宗 · 护教圣战" / "CRUSADE OF THE PONTIFF")
// - 15s Guided Onboarding Ceremony (Direct Pick OR 3-Q AI Meme Destiny Quiz)
// - Non-blocking 3-Step Interactive Micro-Tutorial
// - Tactile Cyber Wooden-Fish Combo Clicker [Space] + 4 Active Pontiff Skills [1-4]
// - Dynamic Rival Crises & Interactive QTE Defense [R]
// - Street Debate Parade [E] + Patron Altar Offering [F]
// - High-DPI Client-Side Canvas PNG Shareable Crusade Report Card
// ============================================================================

const MATCH_DURATION_SEC = 180; // 3-minute exciting Crusade match

const DESTINY_QUIZ = [
  {
    zh: {
      q: '1/3 · 凌晨 3 点线上炸了，报错栈长到看不见底，你第一反应召唤哪位真神？',
      opts: [
        { text: '🧘 闭眼请出高贵架构师，贵点无所谓，一次编译通过就行', scores: { anthropic: 3, openai: 1 } },
        { text: '🔥 找性价比战神/开源老铁，先帮我 0.1 秒把日志吐明白', scores: { deepseek: 3, qwen: 2 } },
        { text: '📚 把整个代码库 500 个文件一股脑全塞进超大上下文', scores: { google: 3, moonshot: 2 } },
        { text: '⚡ 让最狂最敢说的模型一边吐槽我屎山一边修 Bug', scores: { xai: 3, openai: 1 } }
      ]
    },
    en: {
      q: '1/3 · Production explodes at 3 AM with an infinite stack trace. Who do you summon first?',
      opts: [
        { text: '🧘 The noble code-architect—worth every cent if it compiles on try #1', scores: { anthropic: 3, openai: 1 } },
        { text: '🔥 The open-weight speed demon—parse these logs for pennies!', scores: { deepseek: 3, qwen: 2 } },
        { text: '📚 Paste the entire 500-file monorepo into a mega context window', scores: { google: 3, moonshot: 2 } },
        { text: '⚡ Summon the unhinged rebel to roast my code while fixing it', scores: { xai: 3, openai: 1 } }
      ]
    }
  },
  {
    zh: {
      q: '2/3 · 写到兴头上突然弹出「503 服务器繁忙 / 5 小时限流」，你的真实反应是？',
      opts: [
        { text: '🙏 跪在终端前默默敲木鱼等解封，真爱从不轻易叛教', scores: { anthropic: 2, openai: 2 } },
        { text: '💻 冷笑一声，直接切本地/自建开源权重永不为奴', scores: { deepseek: 3, meta: 2, qwen: 2 } },
        { text: '🔀 秒切 OpenRouter 路由，谁快谁便宜我就拜谁', scores: { google: 2, bytedance: 2, zhipu: 1 } },
        { text: '🤬 上网发帖怒喷算力不够，顺手再开三个新模型标签页', scores: { xai: 3, openai: 2 } }
      ]
    },
    en: {
      q: '2/3 · Mid-flow you hit "HTTP 503 / 5-Hour Rate Limit". What is your instinct?',
      opts: [
        { text: '🙏 Kneel and tap the cyber wooden fish until cooldown ends—true faith endures', scores: { anthropic: 2, openai: 2 } },
        { text: '💻 Smirk and switch to sovereign open weights—never enslaved to cloud quotas', scores: { deepseek: 3, meta: 2, qwen: 2 } },
        { text: '🔀 Instantly reroute via OpenRouter to whoever is fastest and cheapest', scores: { google: 2, bytedance: 2, zhipu: 1 } },
        { text: '🤬 Post an angry thread about GPU shortages while opening 3 rival tabs', scores: { xai: 3, openai: 2 } }
      ]
    }
  },
  {
    zh: {
      q: '3/3 · 面对「$75/M 顶级闭源旗舰」和「近乎白嫖的开源猛兽」，你心中的信仰是？',
      opts: [
        { text: '👑 信仰无价！为了最顶的智能与美学，什一税我交定了', scores: { anthropic: 3, openai: 3 } },
        { text: '🐋 开源普渡众生！把百万 Token 打成白菜价才是真神迹', scores: { deepseek: 3, qwen: 2, meta: 1 } },
        { text: '🌐 多模态全能 + 生态无缝串联，一个入口统治所有任务', scores: { google: 3, bytedance: 2 } },
        { text: '🚀 只追最野的实时前沿，谁刚发 SOTA 我连夜扛着显卡去拜', scores: { xai: 3, moonshot: 2, zhipu: 1 } }
      ]
    },
    en: {
      q: '3/3 · Between a $75/M proprietary flagship and near-free open weights, where lies your soul?',
      opts: [
        { text: '👑 Intelligence has no price! Take my monthly tithe for peak taste', scores: { anthropic: 3, openai: 3 } },
        { text: '🐋 Open weights for all mortals! Pennies per million tokens is true salvation', scores: { deepseek: 3, qwen: 2, meta: 1 } },
        { text: '🌐 Multimodal mastery + massive context unifying every workflow', scores: { google: 3, bytedance: 2 } },
        { text: '🚀 Pure frontier chaos—whoever dropped SOTA 5 minutes ago gets my altar!', scores: { xai: 3, moonshot: 2, zhipu: 1 } }
      ]
    }
  }
];

const PATRON_TITLES = {
  anthropic: { zh: '五小时限流苦行教宗', en: 'Pontiff of the 5-Hour Rate Limit' },
  openai: { zh: '星际螺旋原初大祭司', en: 'Archpriest of the Prime Spiral' },
  google: { zh: '两百万上下文守墓圣者', en: 'Archivist of the Endless Context' },
  deepseek: { zh: '开源白嫖万亿词元教主', en: 'Sovereign of Zero-Cost Open Weights' },
  xai: { zh: '星穹狂飙异端审判官', en: 'Grand Inquisitor of Unhinged Compute' },
  qwen: { zh: '千问开源铸剑大长老', en: 'Elder Forgemaster of Open Checkpoints' },
  bytedance: { zh: '万亿并发豆包大法师', en: 'Archmage of Trillion-Token Flow' },
  moonshot: { zh: '月之暗面长文吟游教宗', en: 'Cantor of the Lunar Monolith' },
  default: { zh: '硅基万神殿护教大祭司', en: 'High Pontiff of the Silicon Cathedral' }
};

const SKILLS_DEF = [
  {
    slot: 1,
    key: '1',
    icon: '🙏',
    cost: 45,
    cooldown: 5,
    zhName: '布道招徒',
    enName: 'Rally Flock',
    zhDesc: '召唤 18 名新信徒跨桥奔赴本命圣殿',
    enDesc: 'Summon 18 loyal believers across the grand bridges'
  },
  {
    slot: 2,
    key: '2',
    icon: '⚡',
    cost: 110,
    cooldown: 14,
    zhName: '发版SOTA',
    enName: 'Drop SOTA',
    zhDesc: '降下新模型神迹，策反别家信徒并夺取黄金王冠',
    enDesc: 'Unleash SOTA beam, steal rival devotees & claim Crown'
  },
  {
    slot: 3,
    key: '3',
    icon: '💸',
    cost: 80,
    cooldown: 18,
    zhName: '价格屠夫',
    enName: 'Price Slash',
    zhDesc: '发动 API 价格大赦，吸引全城精明信徒转投而来',
    enDesc: 'Slash API prices to lure ~18% of rival devotees'
  },
  {
    slot: 4,
    key: '4',
    icon: '🛡️',
    cost: 60,
    cooldown: 12,
    zhName: '算力护盾',
    enName: 'H100 Shield',
    zhDesc: '立即扑灭当前危机，并张开 15 秒免伤信仰护盾',
    enDesc: 'Instantly extinguish crisis & raise 15s golden shield'
  }
];

function getPatronTitle(vendorId, lang) {
  const rec = PATRON_TITLES[vendorId] || PATRON_TITLES.default;
  return rec[lang] || rec.en;
}

export class CrusadeGameController {
  constructor(game, avatar) {
    this.game = game;
    this.avatar = avatar;

    this.mode = 'crusade'; // 'crusade' | 'sandbox'
    this.phase = 'onboarding'; // 'onboarding' | 'playing' | 'finished' | 'endless'

    this.patronVendorId = 'deepseek';
    this.nickname = '';
    this.destinedTitle = null;

    // Onboarding quiz state
    this.quizTab = 'pick'; // 'pick' | 'quiz'
    this.quizStep = 0;
    this.quizScores = {};

    // Match resources & stats
    this.mana = 50;
    this.combo = 1;
    this.maxCombo = 1;
    this.comboDecayTimer = 0;
    this.timeLeft = MATCH_DURATION_SEC;
    this.shieldTimer = 0;
    this.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };

    // Stats for shareable PNG report card
    this.stats = {
      woodfishTaps: 0,
      skillsCast: 0,
      defectorsStolen: 0,
      crisesSaved: 0,
      crisesFailed: 0,
      streetDebatesWon: 0,
      paradeOffered: 0,
      shrinesVisited: 1,
      bestRank: 22,
      crownSeconds: 0
    };

    // Micro-tutorial progress
    this.tutorial = {
      taps: 0,
      skills: 0,
      actionDone: false,
      completed: false
    };

    // Active Crisis QTE state
    this.activeCrisis = null;
    this.nextCrisisTimer = 21;
    this.rivalAmbushTimer = 36;
    this.toastTimeout = null;
    this.lastOfferToastTime = 0;

    this.bindUI();
    this.bindGlobalHotkeys();
  }

  // Decide initial experience cleanly
  bootInitialExperience() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'sandbox') {
      this.enterSandboxMode();
      return;
    }
    this.mode = 'crusade';
    this.phase = 'onboarding';
    document.body.classList.add('game-mode');
    document.body.classList.add('onboarding-active');
    if (this.game.eventEngine) this.game.eventEngine.enabled = false;
    this.renderOnboarding();
    document.getElementById('onboarding-overlay')?.classList.add('open');
    this.syncModeToggleButton();
  }

  enterSandboxMode() {
    this.mode = 'sandbox';
    this.phase = 'sandbox';
    document.body.classList.remove('game-mode');
    document.body.classList.remove('onboarding-active');
    document.getElementById('onboarding-overlay')?.classList.remove('open');
    document.getElementById('report-modal-backdrop')?.classList.remove('open');
    this.clearCrisis();
    this.avatar.despawn();
    if (this.game.eventEngine) {
      this.game.eventEngine.enabled = this.game.data.worldConfig.autoEvents !== false;
    }
    this.syncModeToggleButton();
  }

  enterCrusadeMode() {
    this.mode = 'crusade';
    document.body.classList.add('game-mode');
    if (this.game.eventEngine) this.game.eventEngine.enabled = false;
    if (!this.avatar.active || this.phase === 'sandbox') {
      this.phase = 'onboarding';
      document.body.classList.add('onboarding-active');
      this.renderOnboarding();
      document.getElementById('onboarding-overlay')?.classList.add('open');
    }
    this.syncModeToggleButton();
  }

  syncModeToggleButton() {
    const btn = document.getElementById('btn-mode-toggle');
    if (!btn) return;
    const isEn = getLang() === 'en';
    if (this.mode === 'crusade') {
      btn.textContent = isEn ? '🏛️ Sandbox Mode' : '🏛️ 切回上帝沙盒';
      btn.classList.remove('active');
    } else {
      btn.textContent = isEn ? '⚔️ Play Crusade' : '⚔️ 进入护教游戏';
      btn.classList.add('active');
    }
  }

  bindUI() {
    // Top-bar mode switcher
    document.getElementById('btn-mode-toggle')?.addEventListener('click', () => {
      if (this.mode === 'crusade') this.enterSandboxMode();
      else this.enterCrusadeMode();
    });

    // Onboarding language switch mirror
    document.getElementById('btn-onboard-lang')?.addEventListener('click', () => {
      document.getElementById('btn-lang')?.click();
    });

    // Onboarding tabs (Direct Pick vs 3-Q Destiny Quiz)
    document.getElementById('tab-onboard-pick')?.addEventListener('click', () => {
      this.quizTab = 'pick';
      this.renderOnboarding();
    });
    document.getElementById('tab-onboard-quiz')?.addEventListener('click', () => {
      this.quizTab = 'quiz';
      this.quizStep = 0;
      this.quizScores = {};
      this.renderOnboarding();
    });

    // Onboarding full 22-vendor select
    document.getElementById('onboard-vendor-select')?.addEventListener('change', (e) => {
      this.patronVendorId = e.target.value;
      this.destinedTitle = null;
      this.renderOnboardingCards();
    });

    // Start Crusade button!
    document.getElementById('btn-start-crusade')?.addEventListener('click', () => {
      const nickInput = document.getElementById('onboard-nickname');
      const rawNick = nickInput ? nickInput.value.trim() : '';
      this.nickname = rawNick || (getLang() === 'en' ? 'Silicon Pontiff' : '硅基教宗');
      this.startCrusadeMatch();
    });

    // Skip straight to sandbox
    document.getElementById('btn-skip-sandbox')?.addEventListener('click', () => {
      this.enterSandboxMode();
    });

    // Game HUD: Woodfish Clicker
    document.getElementById('btn-woodfish')?.addEventListener('click', (e) => {
      this.tapWoodfish(e.clientX, e.clientY);
    });

    // Game HUD: 4 Skills
    document.querySelectorAll('[data-skill-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.castSkill(Number(btn.dataset.skillSlot));
      });
    });

    // Game HUD: Avatar Action Buttons
    document.getElementById('btn-av-debate')?.addEventListener('click', () => {
      this.triggerStreetDebate();
    });
    document.getElementById('btn-av-offer')?.addEventListener('click', () => {
      this.triggerOfferOrWalkHome();
    });
    document.getElementById('btn-av-follow')?.addEventListener('click', () => {
      this.avatar.followCamera = !this.avatar.followCamera;
      this.updateGameHUD();
    });

    // Top Crusade Bar buttons: Finish & Report / Switch Patron
    document.getElementById('btn-finish-report')?.addEventListener('click', () => {
      this.finishMatchAndOpenReport();
    });
    document.getElementById('btn-repick-patron')?.addEventListener('click', () => {
      this.clearCrisis();
      this.phase = 'onboarding';
      document.body.classList.add('onboarding-active');
      this.renderOnboarding();
      document.getElementById('onboarding-overlay')?.classList.add('open');
    });

    // Crisis QTE button
    document.getElementById('btn-crisis-tap')?.addEventListener('click', () => {
      this.tapCrisisAction();
    });
    document.getElementById('btn-crisis-focus')?.addEventListener('click', () => {
      if (this.activeCrisis) this.game.focusOnAltar(this.activeCrisis.vendorId);
    });

    // Report Modal buttons
    document.getElementById('btn-report-download')?.addEventListener('click', () => {
      this.downloadReportPNG();
    });
    document.getElementById('btn-report-copy')?.addEventListener('click', () => {
      this.copyShareText();
    });
    document.getElementById('btn-report-replay')?.addEventListener('click', () => {
      document.getElementById('report-modal-backdrop')?.classList.remove('open');
      this.phase = 'onboarding';
      document.body.classList.add('onboarding-active');
      this.renderOnboarding();
      document.getElementById('onboarding-overlay')?.classList.add('open');
    });
    document.getElementById('btn-report-endless')?.addEventListener('click', () => {
      document.getElementById('report-modal-backdrop')?.classList.remove('open');
      this.phase = 'endless';
      this.updateGameHUD();
    });
    document.getElementById('btn-close-report')?.addEventListener('click', () => {
      document.getElementById('report-modal-backdrop')?.classList.remove('open');
      if (this.phase === 'finished') this.phase = 'endless';
      this.updateGameHUD();
    });
  }

  bindGlobalHotkeys() {
    window.addEventListener('keydown', (e) => {
      if (this.mode !== 'crusade') return;
      if (this.phase !== 'playing' && this.phase !== 'endless') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        const btn = document.getElementById('btn-woodfish');
        const rect = btn?.getBoundingClientRect();
        this.tapWoodfish(rect ? rect.left + rect.width / 2 : window.innerWidth / 2, rect ? rect.top : window.innerHeight - 100);
      } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        this.castSkill(Number(e.key));
      } else if (e.key.toLowerCase() === 'e') {
        this.triggerStreetDebate();
      } else if (e.key.toLowerCase() === 'f') {
        this.triggerOfferOrWalkHome();
      } else if (e.key.toLowerCase() === 'r' && this.activeCrisis) {
        this.tapCrisisAction();
      }
    });
  }

  // Handle ground click-to-move in Crusade Mode (called from main.js pointerup)
  handleWorldGroundClick(point) {
    if (this.mode !== 'crusade' || (this.phase !== 'playing' && this.phase !== 'endless')) return false;
    this.avatar.setMoveDestination(point);
    this.markTutorialAction();
    return true;
  }

  // Refresh all Crusade UI text cleanly whenever language toggles
  refreshLanguage() {
    this.syncModeToggleButton();
    if (this.phase === 'onboarding') this.renderOnboarding();
    this.renderSkillButtons();
    this.renderTutorial();
    this.updateGameHUD();
    if (this.activeCrisis) this.renderCrisisBanner();
    if (document.getElementById('report-modal-backdrop')?.classList.contains('open')) {
      this.renderReportCardModal();
    }
  }

  // ============================================================================
  // ONBOARDING CEREMONY (DIRECT PICK + 3-QUESTION MEME DESTINY QUIZ)
  // ============================================================================
  renderOnboarding() {
    const isEn = getLang() === 'en';
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    set('onboard-eyebrow', isEn ? 'WELCOME TO THE 310M SILICON CATHEDRAL' : '欢迎踏入百米硅基万神大教堂');
    set('onboard-title', isEn ? 'Take Your Vow · Claim the SOTA Crown' : '宣誓你的硅基信仰 · 争夺 SOTA 王冠');
    set(
      'onboard-subtitle',
      isEn
        ? 'Pick your Patron AI (or take a 15s destiny quiz), step onto the plaza as a gilded High Priest, tap the cyber wooden fish, steal rival devotees, and defend against 503 outages!'
        : '选择你的本命 AI 厂商（或 15 秒测测宿命），化身发光大祭司步入圣城：敲赛博木鱼攒信仰、放神迹抢夺王冠、街头辩经收小弟、化解 503 宕机危机！'
    );
    set('tab-onboard-pick', isEn ? '🏛️ Choose Patron Directly' : '🏛️ 直接钦定本命圣殿');
    set('tab-onboard-quiz', isEn ? '🔮 3-Q AI Destiny Quiz' : '🔮 3 题测测我的硅基宿命');
    set('onboard-nick-label', isEn ? 'Pontiff Name' : '教宗尊号');
    set('onboard-all-label', isEn ? 'Or pick any of the 22 shrines:' : '或从全部 22 座圣殿中任选：');
    set('btn-start-crusade', isEn ? '⛪ Take the Vow & Enter Cathedral' : '⛪ 宣誓就职 · 步入圣城');
    set('btn-skip-sandbox', isEn ? 'Skip game → Free God-Mode Sandbox' : '跳过引导，直接进入自由上帝沙盒 →');
    set('btn-onboard-lang', isEn ? '🌐 中文' : '🌐 EN');

    const nickInp = document.getElementById('onboard-nickname');
    if (nickInp) nickInp.placeholder = isEn ? 'e.g. Friar VibeCode (optional)' : '如：深夜炼丹教宗（可选）';

    document.getElementById('tab-onboard-pick')?.classList.toggle('active', this.quizTab === 'pick');
    document.getElementById('tab-onboard-quiz')?.classList.toggle('active', this.quizTab === 'quiz');

    const pickPane = document.getElementById('onboard-pick-pane');
    const quizPane = document.getElementById('onboard-quiz-pane');
    if (pickPane) pickPane.style.display = this.quizTab === 'pick' ? 'block' : 'none';
    if (quizPane) quizPane.style.display = this.quizTab === 'quiz' ? 'block' : 'none';

    // Populate all 22 vendors dropdown
    const sel = document.getElementById('onboard-vendor-select');
    if (sel) {
      sel.innerHTML = '';
      this.game.data.vendors.forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = `${v.name} — ${v.currentModel} (AA:${v.aaIndex})`;
        if (v.id === this.patronVendorId) opt.selected = true;
        sel.appendChild(opt);
      });
    }

    this.renderOnboardingCards();
    if (this.quizTab === 'quiz') this.renderQuizStep();
  }

  renderOnboardingCards() {
    const grid = document.getElementById('onboard-patron-grid');
    if (!grid) return;
    const lang = getLang();
    const counts = this.game.pilgrimMgr.getFollowerCounts();
    grid.innerHTML = '';

    // Featured 8 Inner-Ring Arch-Deities
    const featured = this.game.data.vendors.filter((v) => v.ring === 'inner');
    featured.forEach((v) => {
      const loc = getVendorLocalized(v, lang);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `patron-card ${v.id === this.patronVendorId ? 'selected' : ''}`;
      card.style.setProperty('--p-color', v.color);
      card.innerHTML = `
        <div class="pc-top">
          <span class="pc-dot" style="background:${v.color}"></span>
          <span class="pc-name">${v.name.replace('Alibaba ', '').replace('Google ', '').replace('ByteDance ', '').replace('Moonshot ', '')}</span>
          <span class="pc-aa">AA ${v.aaIndex}</span>
        </div>
        <div class="pc-model">${v.currentModel}</div>
        <div class="pc-meta">${loc.shrineTitle} · 🙏${counts[v.id] || 0}</div>
      `;
      card.addEventListener('click', () => {
        this.patronVendorId = v.id;
        this.destinedTitle = null;
        const sel = document.getElementById('onboard-vendor-select');
        if (sel) sel.value = v.id;
        this.renderOnboardingCards();
        soundEngine.playAltarFocus();
      });
      grid.appendChild(card);
    });

    const selBanner = document.getElementById('onboard-destiny-badge');
    if (selBanner) {
      const v = this.game.data.vendors.find((x) => x.id === this.patronVendorId);
      const title = this.destinedTitle || getPatronTitle(this.patronVendorId, lang);
      selBanner.textContent = lang === 'en'
        ? `Selected Patron: ${v?.name || ''} · Title: "${title}"`
        : `已选本命：${v?.name || ''} · 赐封教阶：「${title}」`;
    }
  }

  renderQuizStep() {
    const box = document.getElementById('onboard-quiz-pane');
    if (!box) return;
    const lang = getLang();
    if (this.quizStep >= DESTINY_QUIZ.length) {
      // Compute winner
      let bestId = 'deepseek';
      let bestScore = -1;
      Object.entries(this.quizScores).forEach(([id, sc]) => {
        if (sc > bestScore) {
          bestScore = sc;
          bestId = id;
        }
      });
      this.patronVendorId = bestId;
      this.destinedTitle = getPatronTitle(bestId, lang);
      const v = this.game.data.vendors.find((x) => x.id === bestId);
      const loc = getVendorLocalized(v, lang);

      box.innerHTML = `
        <div class="quiz-result">
          <div class="qr-tag">${lang === 'en' ? '✨ YOUR DESTINED SILICON PATRON' : '✨ 宿命神谕已揭晓'}</div>
          <div class="qr-vendor" style="color:${v.secondaryColor || v.color}">${v.name} · ${v.currentModel}</div>
          <div class="qr-title">${lang === 'en' ? 'Ordained Title:' : '获封尊号：'}「${this.destinedTitle}」</div>
          <div class="qr-sub">${loc.epithet} · AA ${v.aaIndex} · ${v.pricePerM}</div>
          <button type="button" class="hud-btn" id="btn-quiz-retry">${lang === 'en' ? '↺ Retake Quiz' : '↺ 重新测一次'}</button>
        </div>
      `;
      document.getElementById('btn-quiz-retry')?.addEventListener('click', () => {
        this.quizStep = 0;
        this.quizScores = {};
        this.renderQuizStep();
      });
      const sel = document.getElementById('onboard-vendor-select');
      if (sel) sel.value = bestId;
      this.renderOnboardingCards();
      soundEngine.playCrownUsurp();
      return;
    }

    const qObj = DESTINY_QUIZ[this.quizStep][lang];
    box.innerHTML = `
      <div class="quiz-question">${qObj.q}</div>
      <div class="quiz-options"></div>
    `;
    const optWrap = box.querySelector('.quiz-options');
    qObj.opts.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        Object.entries(opt.scores).forEach(([vid, pts]) => {
          this.quizScores[vid] = (this.quizScores[vid] || 0) + pts;
        });
        this.quizStep++;
        soundEngine.playWoodfish(this.quizStep * 3, false);
        this.renderQuizStep();
      });
      optWrap.appendChild(btn);
    });
  }

  // ============================================================================
  // START CRUSADE MATCH
  // ============================================================================
  startCrusadeMatch() {
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId) || this.game.data.vendors[0];
    this.patronVendorId = vendor.id;
    this.phase = 'playing';
    this.mode = 'crusade';

    // Reset match state
    this.mana = 65; // Give generous starter mana so player can cast Skill 1 within 3 taps!
    this.combo = 1;
    this.maxCombo = 1;
    this.comboDecayTimer = 0;
    this.timeLeft = MATCH_DURATION_SEC;
    this.shieldTimer = 0;
    this.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };
    this.clearCrisis();
    this.nextCrisisTimer = 22;
    this.rivalAmbushTimer = 38;

    this.stats = {
      woodfishTaps: 0,
      skillsCast: 0,
      defectorsStolen: 0,
      crisesSaved: 0,
      crisesFailed: 0,
      streetDebatesWon: 0,
      paradeOffered: 0,
      shrinesVisited: 1,
      bestRank: this.getPatronRank(),
      crownSeconds: 0
    };
    this.tutorial = { taps: 0, skills: 0, actionDone: false, completed: false };

    document.getElementById('onboarding-overlay')?.classList.remove('open');
    document.body.classList.remove('onboarding-active');
    document.body.classList.add('game-mode');

    // Spawn Hero 3D Avatar in front of Patron Shrine & swoop camera over to greet!
    this.avatar.spawnForPatron(vendor, this.nickname);
    this.avatar.followCamera = false;
    this.game.focusOnAltar(vendor.id);
    // Keep altar focus bar closed in game mode so top center stays clean for Crusade Bar
    document.getElementById('altar-focus-bar')?.classList.remove('visible');

    soundEngine.playCathedralBell();
    this.game.world.triggerAltarMiracle(vendor.id, 1.15);

    const isEn = getLang() === 'en';
    this.showGameToast(
      isEn
        ? `⛪ Ordained for ${vendor.name}! Tap [Space] Wooden Fish & claim #1 before 3:00 ends!`
        : `⛪ 已宣誓效忠【${vendor.name}】！敲木鱼 [Space] 攒信仰、放技能抢占全教廷第一！`
    );
    this.game.addChronicleEvent(
      'genesis',
      isEn
        ? `👑 ${this.nickname} took the vow as Pontiff of ${vendor.name}! Crusade begins!`
        : `👑 【${this.nickname}】宣誓就任 ${vendor.name} 护教大祭司，3 分钟硅基圣战打响！`
    );

    this.renderSkillButtons();
    this.renderTutorial();
    this.updateGameHUD();
    this.syncModeToggleButton();
  }

  // ============================================================================
  // CYBER WOODEN FISH COMBO CLICKER
  // ============================================================================
  tapWoodfish(clientX, clientY) {
    if (this.mode !== 'crusade' || (this.phase !== 'playing' && this.phase !== 'endless')) return;

    this.stats.woodfishTaps++;
    this.combo = Math.min(30, this.combo + 1);
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    this.comboDecayTimer = 2.6;

    const isCrit = Math.random() < 0.16 || this.combo % 10 === 0;
    const mult = (1 + Math.min(2.0, (this.combo - 1) * 0.08)) * (this.avatar.overclockTimer > 0 ? 2.0 : 1.0);
    const gain = Math.round((isCrit ? 15 : 8) * mult);
    this.mana = Math.min(999, this.mana + gain);

    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (vendor) vendor.faith += gain * 2;

    soundEngine.playWoodfish(this.combo, isCrit);
    this.avatar.pulseWoodfish();

    // Button pop animation + floating "+Faith" particle text
    const btn = document.getElementById('btn-woodfish');
    if (btn) {
      btn.classList.remove('hit');
      void btn.offsetWidth;
      btn.classList.add('hit');
    }
    this.spawnFloatingGain(
      clientX || window.innerWidth * 0.35,
      clientY || window.innerHeight - 95,
      isCrit ? `💥 +${gain}` : `+${gain}`,
      isCrit
    );

    if (!this.tutorial.completed) {
      this.tutorial.taps = Math.min(5, this.tutorial.taps + 1);
      this.checkTutorialCompletion();
      this.renderTutorial();
    }
    this.updateGameHUD();
  }

  spawnFloatingGain(x, y, text, isCrit = false) {
    const el = document.createElement('div');
    el.className = `float-merit ${isCrit ? 'crit' : ''}`;
    el.textContent = text;
    el.style.left = `${x + (Math.random() - 0.5) * 34}px`;
    el.style.top = `${y - 16}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 820);
  }

  // ============================================================================
  // 4 ACTIVE PONTIFF SKILLS [1-4]
  // ============================================================================
  castSkill(slot) {
    if (this.mode !== 'crusade' || (this.phase !== 'playing' && this.phase !== 'endless')) return;
    const def = SKILLS_DEF.find((s) => s.slot === slot);
    if (!def) return;
    const isEn = getLang() === 'en';

    if (this.cooldowns[slot] > 0) {
      this.showGameToast(isEn ? `⏳ ${def.enName} cooling down (${Math.ceil(this.cooldowns[slot])}s)` : `⏳ ${def.zhName} 冷却中 (${Math.ceil(this.cooldowns[slot])}s)`);
      return;
    }
    if (this.mana < def.cost) {
      this.showGameToast(
        isEn
          ? `🪵 Need ${def.cost} Faith! Tap Wooden Fish [Space] to charge!`
          : `🪵 信仰不足（需 ${def.cost}），快敲木鱼 [Space] 攒信仰！`
      );
      return;
    }

    this.mana -= def.cost;
    this.cooldowns[slot] = def.cooldown;
    this.stats.skillsCast++;
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (!vendor) return;

    if (slot === 1) {
      // Rally Flock: summon 18 loyal pilgrims
      soundEngine.playSkillCast(1);
      soundEngine.playSummon(18);
      this.game.pilgrimMgr.summonBatch({
        vendorId: vendor.id,
        count: 18,
        archetypeId: 'random',
        visitorMotto: isEn ? `Long live Pontiff ${this.nickname}!` : `追随${this.nickname}，护教必胜！`
      });
      vendor.faith += 240;
      this.showGameToast(isEn ? `🙏 +18 faithful believers marched to ${vendor.name}!` : `🙏 18 位虔诚信徒跨桥奔赴【${vendor.name}】圣殿！`);
      this.game.addChronicleEvent('summon', isEn ? `🙏 ${this.nickname} rallied +18 devotees for ${vendor.name}!` : `🙏 ${this.nickname} 施展【布道招徒】，18 名信徒加入 ${vendor.name}！`);
    } else if (slot === 2) {
      // Drop SOTA Miracle!
      const nextModel =
        vendor.upcomingModels?.[vendor.releaseCount % (vendor.upcomingModels.length || 1)] ||
        `${vendor.name} Next`;
      const before = this.game.pilgrimMgr.getFollowerCounts()[vendor.id] || 0;
      this.game.releaseNewModel(vendor.id, nextModel, 'sota');
      const after = this.game.pilgrimMgr.getFollowerCounts()[vendor.id] || 0;
      const gained = Math.max(0, after - before);
      this.stats.defectorsStolen += gained;
      this.showGameToast(
        isEn
          ? `⚡ SOTA Miracle! ${nextModel} converted ${gained} rival devotees!`
          : `⚡ SOTA 发版显圣！【${nextModel}】当场策反 ${gained} 名敌教信徒！`
      );
    } else if (slot === 3) {
      // Price-Slash Jubilee!
      soundEngine.playSkillCast(3);
      this.game.playJubileeSound();
      const gained = this.game.pilgrimMgr.triggerPriceJubilee(vendor.id, 0.19);
      this.game.world.triggerAltarMiracle(vendor.id, 1.35);
      vendor.faith += 520;
      this.stats.defectorsStolen += gained;
      this.showGameToast(
        isEn
          ? `💸 Price Slash! ${gained} thrifty devs switched routers to ${vendor.name}!`
          : `💸 价格屠夫大赦！全城 ${gained} 名开发者连夜切路由投奔 ${vendor.name}！`
      );
      this.game.addChronicleEvent('summon', isEn ? `💸 ${this.nickname} slashed API prices, drawing ${gained} converts!` : `💸 ${this.nickname} 发动【价格屠夫】，吸引 ${gained} 名信徒转投 ${vendor.name}！`);
    } else if (slot === 4) {
      // H100 Shield / Instant Crisis Extinguish
      soundEngine.playSkillCast(4);
      this.shieldTimer = 15.0;
      this.avatar.setShieldVisual(vendor.id, true);
      if (this.activeCrisis) {
        this.resolveCrisisSuccess(true);
      } else {
        this.showGameToast(
          isEn
            ? `🛡️ 15s Golden H100 Shield raised! Blocks crises & +8 Faith/sec!`
            : `🛡️ 15 秒黄金算力护盾已展开！免疫危机且每秒 +8 信仰！`
        );
      }
    }

    if (!this.tutorial.completed) {
      this.tutorial.skills = Math.min(1, this.tutorial.skills + 1);
      this.checkTutorialCompletion();
      this.renderTutorial();
    }
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  // ============================================================================
  // AVATAR STREET DEBATE [E] & PARADE ALTAR OFFERING [F]
  // ============================================================================
  triggerStreetDebate() {
    if (this.mode !== 'crusade' || !this.avatar.active) return;
    const isEn = getLang() === 'en';
    if (!this.avatar.nearbyEnemy) {
      this.showGameToast(
        isEn
          ? '🚶 Move closer to a rival-sect pilgrim (WASD or click ground) to debate [E]!'
          : '🚶 用 WASD 或点击广场地面走近异教信徒，即可按 [E] 街头辩经收小弟！'
      );
      return;
    }
    const res = this.avatar.debateNearestEnemy();
    if (!res) return;

    this.stats.streetDebatesWon++;
    this.stats.defectorsStolen++;
    this.mana = Math.min(999, this.mana + 18);
    soundEngine.playDebateWin(res.paradeSize);

    const patron = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    const quote = isEn
      ? `Convinced! Following Pontiff ${this.nickname} to ${patron?.name}!`
      : `辩输了！我服了，跟着${this.nickname}入教 ${patron?.name}！`;
    this.game.spawnSpeechBubble(res.pilgrim, quote, 'defect');

    this.showGameToast(
      isEn
        ? `💬 Debate Won! +1 follower in your parade (${res.paradeSize}) · Walk home to offer [F]!`
        : `💬 辩经反杀成功！身后小弟 +1（当前 ${res.paradeSize} 人）· 回本命圣殿按 [F] 献祭！`
    );
    this.markTutorialAction();
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  triggerOfferOrWalkHome() {
    if (this.mode !== 'crusade' || !this.avatar.active) return;
    const isEn = getLang() === 'en';
    if (this.avatar.paradePilgrims.length > 0 && this.avatar.nearPatronShrine) {
      this.completeParadeOffering();
    } else {
      this.avatar.walkHomeToPatron();
      this.game.focusOnAltar(this.patronVendorId);
      document.getElementById('altar-focus-bar')?.classList.remove('visible');
      this.showGameToast(
        isEn
          ? '⛪ Marching back to your Patron Shrine!'
          : '⛪ 正在带队返回本命圣殿！'
      );
      this.markTutorialAction();
    }
  }

  completeParadeOffering() {
    const count = this.avatar.offerParadeAtPatron();
    if (count <= 0) return;
    const bonusMana = count * 28;
    this.mana = Math.min(999, this.mana + bonusMana);
    this.stats.paradeOffered += count;
    const patron = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (patron) patron.faith += count * 120;
    soundEngine.playCrownUsurp();
    this.game.world.triggerAltarMiracle(this.patronVendorId, 1.15);

    const isEn = getLang() === 'en';
    this.showGameToast(
      isEn
        ? `⛪ Parade Offered! ${count} converts bowed at ${patron?.name} (+${bonusMana} Faith!)`
        : `⛪ 满载献祭！${count} 名收编小弟跪拜【${patron?.name}】，狂赚 +${bonusMana} 信仰！`
    );
    this.game.addChronicleEvent(
      'summon',
      isEn
        ? `⛪ ${this.nickname} led ${count} street-converted followers into ${patron?.name}!`
        : `⛪ ${this.nickname} 街头辩经带回 ${count} 名小弟，列队献祭给 ${patron?.name}！`
    );
    this.markTutorialAction();
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  // ============================================================================
  // INTERACTIVE CRISIS QTEs & RIVAL BOSS COUNTER-MOVES
  // ============================================================================
  spawnCrisis() {
    if (this.activeCrisis) return;
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (!vendor) return;

    if (this.shieldTimer > 0) {
      const isEn = getLang() === 'en';
      this.showGameToast(
        isEn
          ? `🛡️ Golden H100 Shield deflected an incoming 503 crisis on ${vendor.name}!`
          : `🛡️ 黄金算力护盾成功挡下一次针对【${vendor.name}】的突袭危机！`
      );
      this.stats.crisesSaved++;
      this.mana = Math.min(999, this.mana + 50);
      return;
    }

    const types = ['outage', 'lobotomy', 'raider'];
    const type = types[Math.floor(Math.random() * types.length)];
    const rivals = this.game.data.vendors.filter((v) => v.id !== vendor.id);
    const rival = rivals[Math.floor(Math.random() * Math.min(6, rivals.length))];

    this.activeCrisis = {
      type,
      vendorId: vendor.id,
      rivalName: rival?.name || 'Rival Lab',
      timeLeft: 11.5,
      maxTime: 11.5,
      taps: 0,
      requiredTaps: type === 'raider' ? 7 : 8
    };

    const colorHex = type === 'outage' ? '#ef4444' : type === 'lobotomy' ? '#a855f7' : '#f97316';
    this.avatar.setCrisisBeacon(vendor.id, colorHex);
    this.game.world.triggerAltarCurse(vendor.id, type === 'lobotomy' ? 'lobotomy' : 'outage');
    soundEngine.playCrisisAlarm();
    this.renderCrisisBanner();
  }

  tapCrisisAction() {
    if (!this.activeCrisis) return;
    this.activeCrisis.taps++;
    const prog = this.activeCrisis.taps / this.activeCrisis.requiredTaps;
    soundEngine.playRepairTick(prog);
    this.markTutorialAction();

    if (this.activeCrisis.taps >= this.activeCrisis.requiredTaps) {
      this.resolveCrisisSuccess(false);
    } else {
      this.renderCrisisBanner();
    }
  }

  resolveCrisisSuccess(viaShield = false) {
    if (!this.activeCrisis) return;
    const c = this.activeCrisis;
    const vendor = this.game.data.vendors.find((v) => v.id === c.vendorId);
    this.clearCrisis();

    this.stats.crisesSaved++;
    const bonusMana = viaShield ? 90 : 140;
    this.mana = Math.min(999, this.mana + bonusMana);
    soundEngine.playDebateWin(4);
    this.game.world.triggerAltarMiracle(c.vendorId, 1.1);

    const isEn = getLang() === 'en';
    if (c.type === 'raider') {
      // Counter-kill converts 10 enemy believers!
      const gained = this.game.pilgrimMgr.triggerPriceJubilee(c.vendorId, 0.08);
      this.stats.defectorsStolen += gained;
      this.showGameToast(
        isEn
          ? `⚔️ Heretic Raider Crushed! Counter-converted ${gained} devotees (+${bonusMana} Faith)!`
          : `⚔️ 踢馆异端已被辩经反杀！倒戈收编 ${gained} 名信徒（+${bonusMana} 信仰）！`
      );
    } else {
      this.game.pilgrimMgr.summonBatch({ vendorId: c.vendorId, count: 8, archetypeId: 'random' });
      this.showGameToast(
        isEn
          ? `✅ Crisis Averted on ${vendor?.name}! +${bonusMana} Faith & +8 grateful believers!`
          : `✅ 危机抢修成功！【${vendor?.name}】恢复满血，获赏 +${bonusMana} 信仰与 8 名忠实信徒！`
      );
    }
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  resolveCrisisFailure() {
    if (!this.activeCrisis) return;
    const c = this.activeCrisis;
    const vendor = this.game.data.vendors.find((v) => v.id === c.vendorId);
    this.clearCrisis();

    this.stats.crisesFailed++;
    const refugees = this.game.pilgrimMgr.triggerShrineDisaster(
      c.vendorId,
      0.26,
      c.type === 'lobotomy' ? 'lobotomy' : 'outage'
    );
    soundEngine.playDisaster();
    const isEn = getLang() === 'en';
    this.showGameToast(
      isEn
        ? `😱 Crisis Unchecked! ${refugees} panicked believers fled ${vendor?.name}!`
        : `😱 抢修超时！${refugees} 名恐慌信徒从【${vendor?.name}】溃逃出教！`
    );
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  clearCrisis() {
    this.activeCrisis = null;
    this.avatar.setCrisisBeacon(null);
    document.getElementById('crisis-alert-card')?.classList.remove('open');
  }

  renderCrisisBanner() {
    const card = document.getElementById('crisis-alert-card');
    if (!card || !this.activeCrisis) return;
    const c = this.activeCrisis;
    const isEn = getLang() === 'en';
    const vendor = this.game.data.vendors.find((v) => v.id === c.vendorId);

    const copy = {
      outage: {
        title: isEn ? `🌩️ HTTP 503 OUTAGE ON ${vendor?.name?.toUpperCase()}!` : `🌩️ 紧急危机：${vendor?.name} 突发 503 算力宕机！`,
        sub: isEn ? 'Reboot the H100 cluster before devotees flee!' : '信徒正在恐慌！狂点抢修重启 H100 集群（或按 4 开护盾）！',
        btn: isEn ? `🔧 REBOOT H100 [R] (${c.taps}/${c.requiredTaps})` : `🔧 狂点抢修 H100 [R] (${c.taps}/${c.requiredTaps})`
      },
      lobotomy: {
        title: isEn ? `🧪 QUANTIZATION SCANDAL ON ${vendor?.name?.toUpperCase()}!` : `🧪 紧急危机：${vendor?.name} 爆发量化降智谣言！`,
        sub: isEn ? 'Publish FP16 proof before believers cancel subscriptions!' : '谣言四起！速晒满血精度证明稳住军心（或按 4 开护盾）！',
        btn: isEn ? `📜 PROVE FULL PRECISION [R] (${c.taps}/${c.requiredTaps})` : `📜 晒满血权重证明 [R] (${c.taps}/${c.requiredTaps})`
      },
      raider: {
        title: isEn ? `⚔️ ${c.rivalName.toUpperCase()} HERETICS RAIDING YOUR SHRINE!` : `⚔️ 踢馆警报：${c.rivalName} 辩经官杀到门口挖墙脚！`,
        sub: isEn ? 'Crush them in benchmark debate to flip their squad!' : '连续点击以跑分与体感反杀，把踢馆小队当场策反！',
        btn: isEn ? `⚔️ DEBATE COUNTER-KILL [R] (${c.taps}/${c.requiredTaps})` : `⚔️ 跑分辩经反杀 [R] (${c.taps}/${c.requiredTaps})`
      }
    }[c.type];

    card.querySelector('.cr-title').textContent = copy.title;
    card.querySelector('.cr-sub').textContent = copy.sub;
    card.querySelector('.cr-timer').textContent = `${c.timeLeft.toFixed(1)}s`;
    const pct = Math.min(100, Math.round((c.taps / c.requiredTaps) * 100));
    card.querySelector('.cr-bar-fill').style.width = `${pct}%`;
    document.getElementById('btn-crisis-tap').textContent = copy.btn;
    document.getElementById('btn-crisis-focus').textContent = isEn ? '📍 Locate' : '📍 定位圣殿';
    card.classList.add('open');
  }

  triggerRivalAmbush() {
    // Pick a top rival (not player's patron) to launch a competitive SOTA drop!
    const counts = this.game.pilgrimMgr.getFollowerCounts();
    const rivals = this.game.data.vendors
      .filter((v) => v.id !== this.patronVendorId && v.ring === 'inner')
      .sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
    const rival = rivals[Math.floor(Math.random() * Math.min(4, rivals.length))];
    if (!rival) return;
    const model = rival.upcomingModels?.[rival.releaseCount % (rival.upcomingModels.length || 1)] || `${rival.name} Turbo`;
    this.game.releaseNewModel(rival.id, model, 'minor');
  }

  // ============================================================================
  // TUTORIAL & HUD UPDATES
  // ============================================================================
  markTutorialAction() {
    if (!this.tutorial.completed && !this.tutorial.actionDone) {
      this.tutorial.actionDone = true;
      this.checkTutorialCompletion();
      this.renderTutorial();
    }
  }

  checkTutorialCompletion() {
    if (this.tutorial.completed) return;
    if (this.tutorial.taps >= 5 && this.tutorial.skills >= 1 && this.tutorial.actionDone) {
      this.tutorial.completed = true;
      this.mana = Math.min(999, this.mana + 150);
      soundEngine.playVictoryFanfare();
      const isEn = getLang() === 'en';
      this.showGameToast(
        isEn
          ? '🎉 Initiation Complete! +150 Bonus Faith! Push your Patron to #1!'
          : '🎉 教宗启蒙仪式完成！获赠 +150 信仰启动金，全力冲刺全教廷第一！'
      );
    }
  }

  renderTutorial() {
    const el = document.getElementById('quest-tracker');
    if (!el) return;
    const isEn = getLang() === 'en';
    if (this.mode !== 'crusade' || this.phase === 'onboarding') {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'flex';
    if (this.tutorial.completed) {
      const rank = this.getPatronRank();
      const patron = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
      const goalTxt =
        rank === 1
          ? isEn
            ? `👑 HOLDING #1! Defend ${patron?.name}'s Golden SOTA Crown! · Shrines visited: ${this.avatar.visitedShrines.size}/22`
            : `👑 已登顶第 #1！死守【${patron?.name}】黄金王冠！· 巡游圣殿 ${this.avatar.visitedShrines.size}/22`
          : isEn
            ? `🎯 Objective: Push ${patron?.name} from #${rank} → #1 👑! · Walk center H100 for 2x Buff · Shrines: ${this.avatar.visitedShrines.size}/22`
            : `🎯 圣战目标：把【${patron?.name}】从 #${rank} 推上第 #1 👑！· 摸中庭 H100 获双倍 Buff · 巡游 ${this.avatar.visitedShrines.size}/22`;
      el.innerHTML = `<span class="qt-goal">${goalTxt}</span>`;
      return;
    }

    const s1 = this.tutorial.taps >= 5;
    const s2 = this.tutorial.skills >= 1;
    const s3 = this.tutorial.actionDone;
    el.innerHTML = `
      <span class="qt-step ${s1 ? 'done' : 'active'}">${s1 ? '✅' : '①'} ${isEn ? `Tap Woodfish [Space] (${this.tutorial.taps}/5)` : `敲木鱼 [Space] (${this.tutorial.taps}/5)`}</span>
      <span class="qt-step ${s2 ? 'done' : s1 ? 'active' : ''}">${s2 ? '✅' : '②'} ${isEn ? 'Cast Skill [1-4]' : '释放神谕技能 [1-4]'}</span>
      <span class="qt-step ${s3 ? 'done' : s2 ? 'active' : ''}">${s3 ? '✅' : '③'} ${isEn ? 'Move [WASD/Click] & Debate [E]' : '走动 [WASD/点地] 或辩经 [E]'}</span>
    `;
  }

  renderSkillButtons() {
    const isEn = getLang() === 'en';
    SKILLS_DEF.forEach((def) => {
      const btn = document.querySelector(`[data-skill-slot="${def.slot}"]`);
      if (!btn) return;
      btn.title = isEn ? def.enDesc : def.zhDesc;
      const nameEl = btn.querySelector('.sk-name');
      const costEl = btn.querySelector('.sk-cost');
      if (nameEl) nameEl.textContent = isEn ? def.enName : def.zhName;
      if (costEl) costEl.textContent = `⚡${def.cost}`;
    });
  }

  getPatronRank() {
    const counts = this.game.pilgrimMgr.getFollowerCounts();
    const sorted = [...this.game.data.vendors].sort((a, b) => {
      const d = (counts[b.id] || 0) - (counts[a.id] || 0);
      return d !== 0 ? d : (b.faith || 0) - (a.faith || 0);
    });
    const idx = sorted.findIndex((v) => v.id === this.patronVendorId);
    return idx >= 0 ? idx + 1 : 22;
  }

  updateGameHUD() {
    if (this.mode !== 'crusade') return;
    const isEn = getLang() === 'en';
    const patron = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    const counts = this.game.pilgrimMgr.getFollowerCounts();
    const rank = this.getPatronRank();
    if (rank < this.stats.bestRank) this.stats.bestRank = rank;

    // Top Crusade Scoreboard Pill
    const pDot = document.getElementById('cb-patron-dot');
    if (pDot && patron) pDot.style.background = patron.color;
    const pName = document.getElementById('cb-patron-name');
    if (pName && patron) pName.textContent = `${patron.name} · ${patron.currentModel}`;

    const rankEl = document.getElementById('cb-rank');
    if (rankEl) {
      rankEl.textContent = rank === 1 ? '👑 #1 / 22' : `#${rank} / 22`;
      rankEl.classList.toggle('rank-one', rank === 1);
    }

    const followersEl = document.getElementById('cb-followers');
    if (followersEl) followersEl.textContent = `🙏 ${counts[this.patronVendorId] || 0}`;

    const manaEl = document.getElementById('cb-mana');
    if (manaEl) manaEl.textContent = `⚡ ${Math.floor(this.mana)}`;

    const timerEl = document.getElementById('cb-timer');
    if (timerEl) {
      if (this.phase === 'endless') {
        timerEl.textContent = isEn ? '♾️ ENDLESS' : '♾️ 无尽模式';
      } else {
        const m = Math.floor(Math.max(0, this.timeLeft) / 60);
        const s = Math.floor(Math.max(0, this.timeLeft) % 60);
        timerEl.textContent = `⏱ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        timerEl.classList.toggle('urgent', this.timeLeft <= 25);
      }
    }

    const finishBtn = document.getElementById('btn-finish-report');
    if (finishBtn) finishBtn.textContent = isEn ? '📜 Report Card' : '📜 结算战报';
    const repickBtn = document.getElementById('btn-repick-patron');
    if (repickBtn) repickBtn.textContent = isEn ? '🔄 Switch' : '🔄 换教派';

    // Wooden-Fish button combo badge & label
    const wfLabel = document.getElementById('wf-label');
    if (wfLabel) wfLabel.textContent = isEn ? 'Tap Woodfish [Space]' : '敲赛博木鱼 [Space]';
    const wfCombo = document.getElementById('wf-combo');
    if (wfCombo) {
      const ocTag = this.avatar.overclockTimer > 0 ? ' ⚡2X' : '';
      wfCombo.textContent = this.combo > 1 ? `🔥 x${(1 + Math.min(2.0, (this.combo - 1) * 0.08)).toFixed(1)}${ocTag}` : ocTag || (isEn ? '+Faith' : '+信仰功德');
    }

    // Skill buttons ready/cooldown state
    SKILLS_DEF.forEach((def) => {
      const btn = document.querySelector(`[data-skill-slot="${def.slot}"]`);
      if (!btn) return;
      const cd = this.cooldowns[def.slot];
      const canCast = cd <= 0 && this.mana >= def.cost;
      btn.classList.toggle('ready', canCast);
      btn.classList.toggle('on-cd', cd > 0);
      const cdEl = btn.querySelector('.sk-cd');
      if (cdEl) cdEl.textContent = cd > 0 ? `${Math.ceil(cd)}s` : `[${def.key}]`;
    });

    // Avatar Street Action buttons
    const debateBtn = document.getElementById('btn-av-debate');
    if (debateBtn) {
      const hasEnemy = Boolean(this.avatar.nearbyEnemy);
      debateBtn.classList.toggle('highlight', hasEnemy);
      debateBtn.textContent = hasEnemy
        ? isEn
          ? '💬 Debate Now! [E]'
          : '💬 立即辩经收徒! [E]'
        : isEn
          ? '💬 Debate [E]'
          : '💬 辩经收徒 [E]';
    }

    const offerBtn = document.getElementById('btn-av-offer');
    if (offerBtn) {
      const pCount = this.avatar.paradePilgrims.length;
      const canOffer = pCount > 0 && this.avatar.nearPatronShrine;
      offerBtn.classList.toggle('highlight', canOffer);
      offerBtn.textContent = canOffer
        ? isEn
          ? `⛪ Offer +${pCount}! [F]`
          : `⛪ 献祭 ${pCount} 小弟! [F]`
        : pCount > 0
          ? isEn
            ? `⛪ Home (${pCount}) [F]`
            : `⛪ 带 ${pCount} 人回殿 [F]`
          : isEn
            ? '⛪ Patron Home [F]'
            : '⛪ 回到本命殿 [F]';
    }

    const followBtn = document.getElementById('btn-av-follow');
    if (followBtn) {
      followBtn.classList.toggle('active', this.avatar.followCamera);
      followBtn.textContent = this.avatar.followCamera
        ? isEn
          ? '🎥 Follow: ON'
          : '🎥 视角跟随: 开'
        : isEn
          ? '🎥 Follow: OFF'
          : '🎥 视角跟随: 关';
    }
  }

  showGameToast(text) {
    const el = document.getElementById('game-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => el.classList.remove('show'), 3800);
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt) {
    if (this.mode !== 'crusade') return;
    if (this.phase !== 'playing' && this.phase !== 'endless') return;

    // Passive faith income (2.5/s base + 8/s while shield active)
    this.mana = Math.min(999, this.mana + (this.shieldTimer > 0 ? 10.5 : 2.5) * dt);

    // Combo decay
    if (this.combo > 1) {
      this.comboDecayTimer -= dt;
      if (this.comboDecayTimer <= 0) {
        this.combo = Math.max(1, this.combo - 2);
        this.comboDecayTimer = 0.45;
      }
    }

    // Skill cooldowns & Shield timer
    for (let s = 1; s <= 4; s++) {
      if (this.cooldowns[s] > 0) this.cooldowns[s] = Math.max(0, this.cooldowns[s] - dt);
    }
    if (this.shieldTimer > 0) {
      this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.shieldTimer <= 0) this.avatar.setShieldVisual(this.patronVendorId, false);
    }

    // Track #1 crown time
    if (this.getPatronRank() === 1) {
      this.stats.crownSeconds += dt;
    }

    // Active Crisis countdown
    if (this.activeCrisis) {
      this.activeCrisis.timeLeft -= dt;
      const timerNode = document.querySelector('#crisis-alert-card .cr-timer');
      if (timerNode) timerNode.textContent = `${Math.max(0, this.activeCrisis.timeLeft).toFixed(1)}s`;
      if (this.activeCrisis.timeLeft <= 0) {
        this.resolveCrisisFailure();
      }
    } else {
      this.nextCrisisTimer -= dt;
      if (this.nextCrisisTimer <= 0) {
        this.nextCrisisTimer = 24 + Math.random() * 10;
        this.spawnCrisis();
      }
    }

    // Rival SOTA Ambush keeps the leaderboard dynamic & tense!
    this.rivalAmbushTimer -= dt;
    if (this.rivalAmbushTimer <= 0) {
      this.rivalAmbushTimer = 34 + Math.random() * 14;
      this.triggerRivalAmbush();
    }

    // Match timer (3-minute Crusade)
    if (this.phase === 'playing') {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.finishMatchAndOpenReport();
        return;
      }
    }

    this.stats.shrinesVisited = this.avatar.visitedShrines.size;

    // Periodic HUD refresh (5x/sec is plenty smooth & zero DOM churn)
    this._hudTick = (this._hudTick || 0) + dt;
    if (this._hudTick >= 0.2) {
      this._hudTick = 0;
      this.updateGameHUD();
      if (this.tutorial.completed) this.renderTutorial();
    }
  }

  // ============================================================================
  // END-OF-MATCH HIGH-DPI SHAREABLE PNG CRUSADE REPORT CARD
  // ============================================================================
  computeReportGrade(rank) {
    const isEn = getLang() === 'en';
    const score =
      (23 - rank) * 60 +
      this.stats.defectorsStolen * 8 +
      this.stats.crisesSaved * 140 +
      this.stats.woodfishTaps * 3 +
      Math.round(this.stats.crownSeconds * 4);

    if (rank === 1 && score >= 1400) {
      return {
        grade: 'S+',
        color: '#fde047',
        rankTitle: isEn ? 'SINGULARITY PONTIFF' : '奇点大教宗',
        verdict: isEn
          ? 'The 310m Cathedral trembles at your wooden fish! Rival labs are frantically rewriting their roadmaps.'
          : '全城 22 座圣殿匍匐在你的木鱼声下，竞品连夜召开紧急发布会试图挽回颜面！'
      };
    }
    if (rank <= 2 || score >= 1000) {
      return {
        grade: 'S',
        color: '#fbbf24',
        rankTitle: isEn ? 'ARCH-CARDINAL OF SOTA' : 'SOTA 护教枢机主教',
        verdict: isEn
          ? 'Masterful miracles and fearless outage fire-fighting! OpenRouter traffic bends to your will.'
          : '发版神迹与抢修手速皆为当世一绝，OpenRouter 路由为你自动改道！'
      };
    }
    if (rank <= 5 || score >= 650) {
      return {
        grade: 'A',
        color: '#38bdf8',
        rankTitle: isEn ? 'HIGH INQUISITOR' : '炼丹护法大祭司',
        verdict: isEn
          ? 'A formidable defender of the faith—just one more SOTA drop away from stealing the Golden Crown!'
          : '稳守本命圣殿、辩经收徒有声有色，距离抢下黄金王冠只差临门一脚！'
      };
    }
    return {
      grade: 'B',
      color: '#c084fc',
      rankTitle: isEn ? 'DEVOUT TOKEN ASCETIC' : '虔诚赛博苦行僧',
      verdict: isEn
        ? 'Your devotion shines even through HTTP 503 storms. Tap harder and summon the flock next crusade!'
        : '纵使 503 风暴不断，你依然坚守信仰！下局狂敲木鱼连放大招，必能逆袭封神！'
    };
  }

  finishMatchAndOpenReport() {
    this.phase = 'finished';
    this.clearCrisis();
    soundEngine.playVictoryFanfare();
    this.renderReportCardModal();
    document.getElementById('report-modal-backdrop')?.classList.add('open');
  }

  renderReportCardModal() {
    const isEn = getLang() === 'en';
    const dataUrl = this.generateReportCardDataURL();
    this._latestReportDataUrl = dataUrl;

    const img = document.getElementById('report-preview-img');
    if (img) img.src = dataUrl;

    const set = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    set('report-modal-title', isEn ? '🏆 Silicon Crusade Certificate' : '🏆 硅基朝圣护教战报卡');
    set('btn-report-download', isEn ? '💾 Save PNG Poster' : '💾 保存高清 PNG 战报');
    set('btn-report-copy', isEn ? '📋 Copy Share Text' : '📋 复制装杯战绩文案');
    set('btn-report-replay', isEn ? '🔄 New Crusade' : '🔄 重选教派再来一局');
    set('btn-report-endless', isEn ? '♾️ Continue Endless' : '♾️ 继续无尽自由游玩');
    set('btn-close-report', isEn ? '✕ Close' : '✕ 关闭');
  }

  generateReportCardDataURL() {
    const W = 900;
    const H = 1200;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const isEn = getLang() === 'en';
    const lang = getLang();
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId) || this.game.data.vendors[0];
    const loc = getVendorLocalized(vendor, lang);
    const counts = this.game.pilgrimMgr.getFollowerCounts();
    const finalFollowers = counts[vendor.id] || 0;
    const finalRank = this.getPatronRank();
    const evalRes = this.computeReportGrade(finalRank);
    const patronTitle = this.destinedTitle || getPatronTitle(vendor.id, lang);

    // 1. Luxury obsidian-indigo vertical gradient backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#070914');
    bg.addColorStop(0.5, '#121024');
    bg.addColorStop(1, '#080a12');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial patron aura behind emblem
    const aura = ctx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 380);
    aura.addColorStop(0, `${vendor.color}44`);
    aura.addColorStop(0.55, `${vendor.color}14`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);

    // 2. Double imperial gold cathedral border
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.58)';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // Corner gold diamonds
    [
      [42, 42],
      [W - 42, 42],
      [42, H - 42],
      [W - 42, H - 42]
    ].forEach(([cx, cy]) => {
      ctx.fillStyle = '#e8c77b';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx + 8, cy);
      ctx.lineTo(cx, cy + 8);
      ctx.lineTo(cx - 8, cy);
      ctx.closePath();
      ctx.fill();
    });

    // 3. Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e8c77b';
    ctx.font = '700 22px Georgia, "Songti SC", serif';
    ctx.fillText(
      isEn ? 'PANTHEON OF MODELS · SILICON CATHEDRAL' : '万模朝宗 · 硅基万神大教堂 圣战证书',
      W / 2,
      96
    );

    ctx.fillStyle = 'rgba(232, 199, 123, 0.55)';
    ctx.fillRect(W / 2 - 140, 114, 280, 1.5);

    // 4. Grade Seal Emblem
    ctx.save();
    ctx.translate(W / 2, 232);
    ctx.beginPath();
    ctx.arc(0, 0, 82, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 18, 32, 0.85)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = evalRes.color;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.stroke();

    ctx.fillStyle = evalRes.color;
    ctx.font = '900 74px Georgia, serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(evalRes.grade, 0, -4);
    ctx.restore();

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = evalRes.color;
    ctx.font = '800 28px "PingFang SC", -apple-system, sans-serif';
    ctx.fillText(evalRes.rankTitle, W / 2, 356);

    // 5. Pontiff Name + Patron Shrine Box
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 42px "PingFang SC", "Songti SC", sans-serif';
    ctx.fillText(this.nickname, W / 2, 422);

    ctx.fillStyle = '#fde68a';
    ctx.font = '600 22px "PingFang SC", sans-serif';
    ctx.fillText(`「${patronTitle}」`, W / 2, 462);

    // Patron Card Panel
    const cardX = 80;
    const cardY = 496;
    const cardW = W - 160;
    const cardH = 144;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.strokeStyle = vendor.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = vendor.secondaryColor || vendor.color;
    ctx.font = '800 32px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText(`${vendor.name} · ${vendor.currentModel}`, W / 2, cardY + 52);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 20px "PingFang SC", sans-serif';
    ctx.fillText(
      `${loc.shrineTitle}  |  AA Index: ${vendor.aaIndex}  |  ${isEn ? 'Final Rank' : '最终排名'}: #${finalRank} / 22`,
      W / 2,
      cardY + 96
    );

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "PingFang SC", sans-serif';
    ctx.fillText(
      isEn
        ? `Peak Rank: #${this.stats.bestRank}  ·  Shrines Explored: ${this.avatar.visitedShrines.size}/22`
        : `最高冲至第 #${this.stats.bestRank} 名  ·  圣城巡游探索：${this.avatar.visitedShrines.size} / 22 座圣殿`,
      W / 2,
      cardY + 126
    );

    // 6. 4 Stat Tiles (2x2 grid)
    const tiles = [
      {
        label: isEn ? 'FINAL DEVOTEES' : '本命最终信徒',
        value: `🙏 ${finalFollowers}`,
        sub: isEn ? `Crown held ${Math.round(this.stats.crownSeconds)}s` : `执掌王冠 ${Math.round(this.stats.crownSeconds)} 秒`
      },
      {
        label: isEn ? 'HERETICS CONVERTED' : '策反敌教异端',
        value: `🔄 ${this.stats.defectorsStolen}`,
        sub: isEn ? `Street debates: ${this.stats.streetDebatesWon}` : `街头辩经胜场：${this.stats.streetDebatesWon}`
      },
      {
        label: isEn ? 'CRISES DEFENDED' : '成功化解危机',
        value: `🛡️ ${this.stats.crisesSaved}`,
        sub: isEn ? `Skills cast: ${this.stats.skillsCast}` : `施展神谕技能：${this.stats.skillsCast} 次`
      },
      {
        label: isEn ? 'WOODFISH MERIT' : '赛博木鱼连击',
        value: `🪵 ${this.stats.woodfishTaps}`,
        sub: isEn ? `Max Combo: ${this.maxCombo}x` : `最高连击：${this.maxCombo} Combo`
      }
    ];

    const gap = 22;
    const tW = (cardW - gap) / 2;
    const tH = 128;
    const startY = 670;

    tiles.forEach((tile, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const tx = cardX + col * (tW + gap);
      const ty = startY + row * (tH + gap);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.strokeStyle = 'rgba(232, 199, 123, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(tx, ty, tW, tH, 14);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#9ca3af';
      ctx.font = '700 15px -apple-system, sans-serif';
      ctx.fillText(tile.label, tx + tW / 2, ty + 32);

      ctx.fillStyle = '#fef3c7';
      ctx.font = '800 38px -apple-system, "PingFang SC", sans-serif';
      ctx.fillText(tile.value, tx + tW / 2, ty + 82);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 15px "PingFang SC", sans-serif';
      ctx.fillText(tile.sub, tx + tW / 2, ty + 110);
    });

    // 7. Satirical Verdict Quote Box
    const qY = 964;
    ctx.fillStyle = 'rgba(232, 199, 123, 0.08)';
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cardX, qY, cardW, 114, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.font = '600 18.5px "PingFang SC", Georgia, serif';
    this._wrapText(ctx, `“${evalRes.verdict}”`, W / 2, qY + 46, cardW - 56, 32);

    // 8. Footer signature
    ctx.fillStyle = 'rgba(232, 199, 123, 0.72)';
    ctx.font = '700 18px -apple-system, sans-serif';
    ctx.fillText('https://zhaozachs.com  ·  Pantheon of Models 3D', W / 2, H - 72);

    return canvas.toDataURL('image/png');
  }

  _wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    let curY = y;
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, curY);
        line = chars[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  downloadReportPNG() {
    if (!this._latestReportDataUrl) return;
    const a = document.createElement('a');
    a.href = this._latestReportDataUrl;
    a.download = `ai-pantheon-crusade-${this.patronVendorId}.png`;
    a.click();
  }

  async copyShareText() {
    const isEn = getLang() === 'en';
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    const rank = this.getPatronRank();
    const evalRes = this.computeReportGrade(rank);
    const msg = isEn
      ? `⛪ I led ${vendor?.name} (${vendor?.currentModel}) to Rank #${rank}/22 in Pantheon of Models! Grade: ${evalRes.grade} (${evalRes.rankTitle}) · Converted ${this.stats.defectorsStolen} heretics · Tapped woodfish ${this.stats.woodfishTaps}x. Play: https://zhaozachs.com`
      : `⛪ 我在《万模朝宗·硅基万神大教堂》中率领【${vendor?.name} · ${vendor?.currentModel}】冲到全城第 #${rank}/22 名！评级 ${evalRes.grade}（${evalRes.rankTitle}），策反 ${this.stats.defectorsStolen} 名敌教异端，敲爆木鱼 ${this.stats.woodfishTaps} 次！来战：https://zhaozachs.com`;
    try {
      await navigator.clipboard.writeText(msg);
      this.showGameToast(isEn ? '📋 Share text copied to clipboard!' : '📋 战绩文案已复制，快去群里/朋友圈炫耀！');
    } catch (e) {
      this.showGameToast(msg);
    }
  }
}

export { SKILLS_DEF };
