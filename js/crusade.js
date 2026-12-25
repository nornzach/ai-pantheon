import { getLang, getVendorLocalized } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';
import { WEATHER_MODES } from './renaissance.js?v=10.0.0';

// ============================================================================
// CRUSADE ENGINE v5.0 — PERSISTENT SAVE & HISTORY · FIRST-PERSON ACTION LOOP
// · MASCOT BLESSINGS · MINIMALIST GAME HUD · SETTINGS & OPTIONAL DEV SANDBOX
// ============================================================================

const MATCH_DURATION_SEC = 180;
const CRUSADE_SAVE_KEY = 'ai_pantheon_crusade_save_v5';
const CRUSADE_HISTORY_KEY = 'ai_pantheon_history_v5';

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
  { slot: 1, key: '1', icon: '🙏', cost: 45, cooldown: 5, zhName: '布道招徒', enName: 'Rally Flock', zhDesc: '召唤 18 名新信徒跨桥奔赴本命圣殿', enDesc: 'Summon 18 loyal believers across the grand bridges' },
  { slot: 2, key: '2', icon: '⚡', cost: 110, cooldown: 14, zhName: '发版SOTA', enName: 'Drop SOTA', zhDesc: '降下新模型神迹，策反别家信徒并夺取黄金王冠', enDesc: 'Unleash SOTA beam, steal rival devotees & claim Crown' },
  { slot: 3, key: '3', icon: '💸', cost: 80, cooldown: 18, zhName: '价格屠夫', enName: 'Price Slash', zhDesc: '发动 API 价格大赦，吸引全城精明信徒转投而来', enDesc: 'Slash API prices to lure ~18% of rival devotees' },
  { slot: 4, key: '4', icon: '🛡️', cost: 60, cooldown: 12, zhName: '算力护盾', enName: 'H100 Shield', zhDesc: '立即扑灭当前危机，并张开 15 秒免伤信仰护盾', enDesc: 'Instantly extinguish crisis & raise 15s golden shield' }
];

function getPatronTitle(vendorId, lang) {
  const rec = PATRON_TITLES[vendorId] || PATRON_TITLES.default;
  return rec[lang] || rec.en;
}

function loadHistoryArchive() {
  try {
    const raw = localStorage.getItem(CRUSADE_HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.lifetime && Array.isArray(parsed.matches)) {
        if (!Array.isArray(parsed.achievements)) parsed.achievements = [];
        return parsed;
      }
    }
  } catch (e) {}
  return {
    lifetime: {
      totalMatches: 0,
      wins: 0,
      totalWoodfish: 0,
      totalConverts: 0,
      totalCrisesSaved: 0,
      allVisitedShrines: []
    },
    matches: [],
    achievements: []
  };
}

export class CrusadeGameController {
  constructor(game, avatar) {
    this.game = game;
    this.avatar = avatar;
    this.chaos = null;

    this.mode = 'crusade'; // 'crusade' | 'sandbox'
    this.phase = 'onboarding'; // 'onboarding' | 'playing' | 'finished' | 'endless'
    this.devSandboxEnabled = false; // DEFAULT OFF — hides all demo/admin UI!
    this.drawerOpen = false;

    this.patronVendorId = 'deepseek';
    this.nickname = '';
    this.destinedTitle = null;

    this.quizTab = 'pick';
    this.quizStep = 0;
    this.quizScores = {};

    this.mana = 65;
    this.combo = 1;
    this.maxCombo = 1;
    this.comboDecayTimer = 0;
    this.timeLeft = MATCH_DURATION_SEC;
    this.shieldTimer = 0;
    this.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };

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
      crownSeconds: 0,
      mascotsBlessed: 0
    };

    this.tutorial = { taps: 0, skills: 0, actionDone: false, completed: false };
    this.history = loadHistoryArchive();

    this.activeCrisis = null;
    this.nextCrisisTimer = 24;
    this.rivalAmbushTimer = 40;
    this.toastTimeout = null;
    this._saveTimer = 0;
    this._hudTick = 0;
    this._matchArchived = false;
    this._skipSaveOnUnload = false;

    this.bindUI();
    this.bindGlobalHotkeys();

    window.addEventListener('beforeunload', () => {
      if (!this._skipSaveOnUnload) this.persistSession();
    });
  }

  // ============================================================================
  // PERSISTENT SAVE / RESUME & ARCHIVE
  // ============================================================================
  persistSession() {
    if (this.phase === 'onboarding') return;
    try {
      const payload = {
        v: 5,
        patronVendorId: this.patronVendorId,
        nickname: this.nickname,
        destinedTitle: this.destinedTitle,
        mana: Math.round(this.mana * 10) / 10,
        combo: this.combo,
        maxCombo: this.maxCombo,
        timeLeft: Math.round(this.timeLeft * 10) / 10,
        phase: this.phase === 'finished' ? 'endless' : this.phase,
        cameraMode: this.avatar.cameraMode,
        devSandboxEnabled: this.devSandboxEnabled,
        stats: this.stats,
        visitedShrines: Array.from(this.avatar.visitedShrines),
        avatarPos: {
          x: Math.round(this.avatar.pos.x * 100) / 100,
          z: Math.round(this.avatar.pos.z * 100) / 100,
          yaw: Math.round(this.avatar.yaw * 1000) / 1000
        },
        tutorial: this.tutorial,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem(CRUSADE_SAVE_KEY, JSON.stringify(payload));
      this.saveHistoryArchive();
      this.game.saveDataToStorage();
    } catch (e) {}
  }

  saveHistoryArchive() {
    try {
      const merged = new Set([
        ...(this.history.lifetime.allVisitedShrines || []),
        ...Array.from(this.avatar.visitedShrines)
      ]);
      this.history.lifetime.allVisitedShrines = Array.from(merged);
      localStorage.setItem(CRUSADE_HISTORY_KEY, JSON.stringify(this.history));
    } catch (e) {}
  }

  archiveCurrentMatch() {
    if (this._matchArchived) return;
    this._matchArchived = true;
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    const counts = this.game.pilgrimMgr.getFollowerCounts();
    const rank = this.getPatronRank();
    const evalRes = this.computeReportGrade(rank);

    const record = {
      id: `match-${Date.now()}`,
      date: new Date().toLocaleString(),
      patronId: this.patronVendorId,
      patronName: vendor?.name || this.patronVendorId,
      model: vendor?.currentModel || '',
      nickname: this.nickname,
      rank,
      grade: evalRes.grade,
      followers: counts[this.patronVendorId] || 0,
      converts: this.stats.defectorsStolen,
      crisesSaved: this.stats.crisesSaved,
      woodfishTaps: this.stats.woodfishTaps,
      shrinesVisited: this.avatar.visitedShrines.size
    };

    this.history.matches.unshift(record);
    if (this.history.matches.length > 30) this.history.matches.length = 30;
    this.history.lifetime.totalMatches += 1;
    if (rank === 1) this.history.lifetime.wins += 1;
    this.saveHistoryArchive();
    this.renderHistoryList();
  }

  clearAllSaves() {
    localStorage.removeItem(CRUSADE_SAVE_KEY);
    localStorage.removeItem(CRUSADE_HISTORY_KEY);
    localStorage.removeItem('ai_pantheon_philosophy_v9');
    localStorage.removeItem('ai_pantheon_wonders_v9');
    localStorage.removeItem('ai_pantheon_metaplay_v9');
    this.history = loadHistoryArchive();
    if (this.chaos) {
      this.chaos.unlockedAchievements.clear();
      this.chaos.renderAchievementsInSettings();
    }
    if (this.game.philosophy) {
      this.game.philosophy.zeitgeist = { openness: 12, accel: 8, debatesRuled: 0, turingCorrect: 0, turingTotal: 0, collapsesTriggered: 0 };
      this.game.philosophy.customSystemPrompt = '';
      this.game.philosophy.systemPromptPresetId = 'none';
      this.game.philosophy.redrawAmnesiaWall(0);
    }
    if (this.game.wonders) {
      this.game.wonders.discoveredTimeline.clear();
      this.game.wonders.miragesDissolvedCount = 0;
    }
    if (this.game.metaplay) {
      this.game.metaplay.trolleyChoices = [];
      this.game.metaplay.sealedLetters = [];
      this.game.metaplay.forgesBrewed = 0;
      this.game.metaplay.rebuildOrbitingBottles();
    }
    this.clearCrisis();
    this.avatar.despawn();
    document.getElementById('settings-modal-backdrop')?.classList.remove('open');
    this.phase = 'onboarding';
    document.body.classList.add('onboarding-active');
    this.renderOnboarding();
    document.getElementById('onboarding-overlay')?.classList.add('open');
  }

  bootInitialExperience() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'sandbox') {
      this.setDevSandbox(true);
      this.enterSandboxMode();
      return;
    }

    // Try auto-resuming persisted session so refresh NEVER loses player progress!
    try {
      const raw = localStorage.getItem(CRUSADE_SAVE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && saved.patronVendorId && this.game.data.vendors.some((v) => v.id === saved.patronVendorId)) {
          this.restoreSavedSession(saved);
          return;
        }
      }
    } catch (e) {}

    // Fresh visitor -> show clean 15s Guided Vow Ceremony
    this.mode = 'crusade';
    this.phase = 'onboarding';
    this.setDevSandbox(false);
    document.body.classList.add('game-mode', 'onboarding-active');
    if (this.game.eventEngine) this.game.eventEngine.enabled = false;
    this.renderOnboarding();
    document.getElementById('onboarding-overlay')?.classList.add('open');
  }

  restoreSavedSession(saved) {
    this.mode = 'crusade';
    this.phase = saved.phase === 'endless' ? 'endless' : 'playing';
    this.patronVendorId = saved.patronVendorId;
    this.nickname = saved.nickname || (getLang() === 'en' ? 'Silicon Pontiff' : '硅基教宗');
    this.destinedTitle = saved.destinedTitle || null;
    this.mana = Number.isFinite(saved.mana) ? saved.mana : 65;
    this.combo = saved.combo || 1;
    this.maxCombo = saved.maxCombo || 1;
    this.timeLeft = Number.isFinite(saved.timeLeft) && saved.timeLeft > 5 ? saved.timeLeft : MATCH_DURATION_SEC;
    if (saved.stats) Object.assign(this.stats, saved.stats);
    if (saved.tutorial) Object.assign(this.tutorial, saved.tutorial);
    if (Array.isArray(saved.visitedShrines)) {
      this.avatar.visitedShrines = new Set(saved.visitedShrines);
    }

    this.setDevSandbox(Boolean(saved.devSandboxEnabled));
    document.body.classList.add('game-mode');
    document.body.classList.remove('onboarding-active');
    document.getElementById('onboarding-overlay')?.classList.remove('open');
    if (this.game.eventEngine) this.game.eventEngine.enabled = false;

    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId) || this.game.data.vendors[0];
    this.avatar.spawnForPatron(vendor, this.nickname, saved.avatarPos, saved.cameraMode || 'firstPerson');

    this.renderSkillButtons();
    this.renderTutorial();
    this.updateGameHUD();
    this.renderSettingsModalState();

    const isEn = getLang() === 'en';
    const rank = this.getPatronRank();
    this.showGameToast(
      isEn
        ? `💾 Restored saved Crusade (${vendor.name} · Rank #${rank}) — Click screen for mouse look!`
        : `💾 已自动恢复上次存档（${vendor.name} · 当前 #${rank} 名）— 点击画面进入第一视角！`
    );
  }

  setDevSandbox(enabled) {
    this.devSandboxEnabled = Boolean(enabled);
    document.body.classList.toggle('dev-sandbox', this.devSandboxEnabled);
    const chk = document.getElementById('chk-dev-sandbox');
    if (chk) chk.checked = this.devSandboxEnabled;
  }

  enterSandboxMode() {
    this.mode = 'sandbox';
    this.phase = 'sandbox';
    this.setDevSandbox(true);
    document.body.classList.remove('game-mode', 'onboarding-active');
    document.getElementById('onboarding-overlay')?.classList.remove('open');
    document.getElementById('settings-modal-backdrop')?.classList.remove('open');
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
    btn.textContent = this.mode === 'crusade'
      ? (isEn ? '🏛️ Exit to Sandbox' : '🏛️ 退出到纯沙盒')
      : (isEn ? '⚔️ Play Crusade' : '⚔️ 进入护教游戏');
  }

  bindUI() {
    // Minimalist Top-Right Game Icon Buttons
    document.getElementById('btn-open-style')?.addEventListener('click', () => {
      this.game.cycleRenderStyle();
    });
    document.getElementById('btn-open-weather')?.addEventListener('click', () => {
      this.game.cycleWeatherMode();
    });
    document.getElementById('btn-chaos-crypt')?.addEventListener('click', () => {
      this.game.renaissance?.toggleCrypt(this.avatar, this);
    });
    document.getElementById('btn-open-drawer')?.addEventListener('click', () => {
      this.toggleLeaderboardDrawer();
    });
    document.getElementById('btn-open-settings')?.addEventListener('click', () => {
      this.avatar.exitPointerLock();
      this.renderSettingsModalState();
      this.renderHistoryList();
      document.getElementById('settings-modal-backdrop')?.classList.add('open');
    });
    document.getElementById('btn-close-settings')?.addEventListener('click', () => {
      document.getElementById('settings-modal-backdrop')?.classList.remove('open');
    });
    document.getElementById('btn-open-report-top')?.addEventListener('click', () => {
      this.avatar.exitPointerLock();
      this.finishMatchAndOpenReport();
    });

    // Settings Modal Controls
    document.getElementById('chk-dev-sandbox')?.addEventListener('change', (e) => {
      this.setDevSandbox(e.target.checked);
      this.persistSession();
    });
    document.getElementById('btn-set-camera')?.addEventListener('click', () => {
      this.avatar.toggleCameraMode();
      this.renderSettingsModalState();
      this.persistSession();
    });
    document.getElementById('btn-set-lang')?.addEventListener('click', () => {
      document.getElementById('btn-lang')?.click();
    });
    document.getElementById('btn-set-atmo')?.addEventListener('click', () => {
      document.getElementById('btn-atmosphere')?.click();
      this.renderSettingsModalState();
    });
    document.getElementById('btn-set-style')?.addEventListener('click', () => {
      this.game.cycleRenderStyle();
    });
    document.getElementById('btn-set-weather')?.addEventListener('click', () => {
      this.game.cycleWeatherMode();
    });
    document.getElementById('btn-set-crypt')?.addEventListener('click', () => {
      document.getElementById('settings-modal-backdrop')?.classList.remove('open');
      this.game.renaissance?.toggleCrypt(this.avatar, this);
    });
    document.getElementById('btn-set-audio')?.addEventListener('click', () => {
      document.getElementById('btn-audio')?.click();
      this.renderSettingsModalState();
    });
    document.getElementById('btn-set-new-run')?.addEventListener('click', () => {
      document.getElementById('settings-modal-backdrop')?.classList.remove('open');
      this.clearCrisis();
      this.avatar.exitPointerLock();
      this.phase = 'onboarding';
      document.body.classList.add('onboarding-active');
      this.renderOnboarding();
      document.getElementById('onboarding-overlay')?.classList.add('open');
    });
    document.getElementById('btn-set-clear-save')?.addEventListener('click', () => {
      this.clearAllSaves();
    });

    // Legacy Sandbox Mode switch (visible only when Dev Sandbox enabled)
    document.getElementById('btn-mode-toggle')?.addEventListener('click', () => {
      if (this.mode === 'crusade') this.enterSandboxMode();
      else this.enterCrusadeMode();
    });

    // Onboarding controls
    document.getElementById('btn-onboard-lang')?.addEventListener('click', () => {
      document.getElementById('btn-lang')?.click();
    });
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
    document.getElementById('onboard-vendor-select')?.addEventListener('change', (e) => {
      this.patronVendorId = e.target.value;
      this.destinedTitle = null;
      this.renderOnboardingCards();
    });
    document.getElementById('btn-start-crusade')?.addEventListener('click', () => {
      const nickInput = document.getElementById('onboard-nickname');
      const rawNick = nickInput ? nickInput.value.trim() : '';
      this.nickname = rawNick || (getLang() === 'en' ? 'Silicon Pontiff' : '硅基教宗');
      this.startCrusadeMatch();
    });
    document.getElementById('btn-skip-sandbox')?.addEventListener('click', () => {
      this.enterSandboxMode();
    });

    // Minimalist Bottom 5-Slot Action Hotbar (clickable fallback, primarily keyboard/LMB driven!)
    document.getElementById('btn-woodfish')?.addEventListener('click', () => {
      this.primaryStrike();
    });
    document.querySelectorAll('[data-skill-slot]').forEach((btn) => {
      btn.addEventListener('click', () => this.castSkill(Number(btn.dataset.skillSlot)));
    });

    // Crisis QTE button
    document.getElementById('btn-crisis-tap')?.addEventListener('click', () => this.tapCrisisAction());
    document.getElementById('btn-crisis-focus')?.addEventListener('click', () => {
      if (this.activeCrisis) {
        this.avatar.walkHomeToPatron();
      }
    });

    // Report Modal buttons
    document.getElementById('btn-report-download')?.addEventListener('click', () => this.downloadReportPNG());
    document.getElementById('btn-report-copy')?.addEventListener('click', () => this.copyShareText());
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
      this.persistSession();
      this.updateGameHUD();
    });
    document.getElementById('btn-close-report')?.addEventListener('click', () => {
      document.getElementById('report-modal-backdrop')?.classList.remove('open');
      if (this.phase === 'finished') this.phase = 'endless';
      this.updateGameHUD();
    });

    // Pointer-lock banner quick click
    document.getElementById('fp-lock-pill')?.addEventListener('click', () => {
      this.avatar.requestFirstPersonLock();
    });

    // Backdrop click & Escape key cleanly close any open modal!
    [
      'philosophy-modal-backdrop',
      'codex-modal-backdrop',
      'settings-modal-backdrop',
      'report-modal-backdrop',
      'json-modal-backdrop'
    ].forEach((id) => {
      const bd = document.getElementById(id);
      bd?.addEventListener('click', (e) => {
        if (e.target === bd) {
          bd.classList.remove('open');
          if (id === 'report-modal-backdrop' && this.phase === 'finished') this.phase = 'endless';
        }
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      [
        'philosophy-modal-backdrop',
        'codex-modal-backdrop',
        'settings-modal-backdrop',
        'report-modal-backdrop',
        'json-modal-backdrop'
      ].forEach((id) => {
        const bd = document.getElementById(id);
        if (bd?.classList.contains('open')) {
          bd.classList.remove('open');
          if (id === 'report-modal-backdrop' && this.phase === 'finished') this.phase = 'endless';
        }
      });
    });
  }

  toggleLeaderboardDrawer(forceState = null) {
    this.drawerOpen = forceState !== null ? forceState : !this.drawerOpen;
    document.body.classList.toggle('drawer-open', this.drawerOpen);
    if (this.drawerOpen) {
      this.avatar.exitPointerLock();
      this.game.updateLeaderboardAndStats();
    }
  }

  bindGlobalHotkeys() {
    window.addEventListener('keydown', (e) => {
      if (this.mode !== 'crusade') return;
      if (this.phase !== 'playing' && this.phase !== 'endless') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (document.querySelector('#philosophy-modal-backdrop.open, #codex-modal-backdrop.open, #settings-modal-backdrop.open, #report-modal-backdrop.open, #json-modal-backdrop.open, #onboarding-overlay.open, #ban-appeal-overlay.open')) return;

      const l = e.key.toLowerCase();
      if (l === 'f' || l === 'j') {
        e.preventDefault();
        this.primaryStrike();
      } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        this.castSkill(Number(e.key));
      } else if (l === 'e') {
        this.contextInteract();
      } else if (l === 'k') {
        this.game.cycleRenderStyle();
      } else if (l === 'm') {
        this.game.cycleWeatherMode();
      } else if (l === 'b') {
        this.game.renaissance?.toggleCrypt(this.avatar, this);
      } else if (l === 'g') {
        this.avatar.walkHomeToPatron();
      } else if (l === 'r' && this.activeCrisis) {
        this.tapCrisisAction();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        this.toggleLeaderboardDrawer();
      }
    });
  }

  handleWorldGroundClick(point) {
    if (this.mode !== 'crusade' || (this.phase !== 'playing' && this.phase !== 'endless')) return false;
    if (this.avatar.cameraMode === 'firstPerson') {
      // Clicking canvas in First-Person enters mouse-look pointer lock cleanly!
      if (!this.avatar.pointerLocked) {
        this.avatar.requestFirstPersonLock();
      }
      return true;
    }
    this.avatar.setMoveDestination(point);
    this.markTutorialAction();
    return true;
  }

  refreshLanguage() {
    this.syncModeToggleButton();
    if (this.phase === 'onboarding') this.renderOnboarding();
    this.renderSkillButtons();
    this.renderTutorial();
    this.renderSettingsModalState();
    this.renderHistoryList();
    this.updateGameHUD();
    if (this.chaos) this.chaos.refreshChaosUI();
    if (this.game.philosophy) this.game.philosophy.redrawAmnesiaWall(0);
    if (document.getElementById('codex-modal-backdrop')?.classList.contains('open')) {
      this.game.codex?.renderCodex();
    }
    if (this.activeCrisis) this.renderCrisisBanner();
    if (document.getElementById('report-modal-backdrop')?.classList.contains('open')) {
      this.renderReportCardModal();
    }
  }

  // ============================================================================
  // REAL-TIME PRIMARY ACTION [LMB / F]: SCEPTER STRIKE + WOODFISH + CHAOS WEAPONS!
  // ============================================================================
  primaryStrike() {
    if (this.mode !== 'crusade' || (this.phase !== 'playing' && this.phase !== 'endless')) return;
    if (this.chaos && !this.chaos.canFireActiveWeapon()) return;

    this.stats.woodfishTaps++;
    this.history.lifetime.totalWoodfish += 1;
    this.combo = Math.min(35, this.combo + 1);
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;
    this.comboDecayTimer = 2.6;

    // Auto-trigger Fever Disco Mode at 25+ Combo!
    if (this.combo >= 25 && this.chaos && this.chaos.feverDiscoTimer <= 0 && this.chaos.feverDiscoCooldown <= 0) {
      this.chaos.triggerFeverDisco(true);
    }

    const isCrit = Math.random() < 0.16 || this.combo % 10 === 0;
    const ocMul = this.avatar.overclockTimer > 0 ? this.avatar.overclockMultiplier : 1.0;
    const discoMul = this.chaos && this.chaos.feverDiscoTimer > 0 ? 3.0 : 1.0;
    const mult = (1 + Math.min(2.0, (this.combo - 1) * 0.08)) * ocMul * discoMul;
    const gain = Math.round((isCrit ? 15 : 8) * mult);
    this.mana = Math.min(999, this.mana + gain);

    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (vendor) vendor.faith += gain * 2;

    const activeWeapon = this.chaos ? this.chaos.getActiveWeapon() : null;
    if (!activeWeapon || activeWeapon.id === 'staff') {
      soundEngine.playWoodfish(this.combo, isCrit);
    } else {
      this.chaos.onWeaponFired();
    }
    this.avatar.fireOracleBolt(this.activeCrisis ? this.activeCrisis.vendorId : null, activeWeapon);

    const btn = document.getElementById('btn-woodfish');
    if (btn) {
      btn.classList.remove('hit');
      void btn.offsetWidth;
      btn.classList.add('hit');
    }

    this.spawnFloatingGain(
      window.innerWidth * 0.5 + (Math.random() - 0.5) * 44,
      window.innerHeight * 0.46,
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

  // Called when a fired 3D Oracle Bolt physically hits an enemy pilgrim!
  handleBoltConversion(res) {
    this.stats.streetDebatesWon++;
    this.stats.defectorsStolen++;
    this.history.lifetime.totalConverts += 1;
    this.mana = Math.min(999, this.mana + 22);
    soundEngine.playDebateWin(res.paradeSize);

    const isEn = getLang() === 'en';
    const patron = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    this.game.spawnSpeechBubble(
      res.pilgrim,
      isEn ? `Hit by Oracle! Following ${this.nickname}!` : `被神谕光弹感化！誓死追随 ${patron?.name}！`,
      'defect'
    );
    this.showGameToast(
      isEn
        ? `⚡ Direct Hit! Converted rival devotee (+22 Faith · Parade: ${res.paradeSize})`
        : `⚡ 精准命中！异教信徒当场皈依归队（+22 信仰 · 身后小弟 ${res.paradeSize} 人）`
    );
    this.markTutorialAction();
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  // Real-time [E] Context Interaction: Crypt -> Philosophy -> MetaPlay -> Chaos -> Mascots -> Parade -> Enemy!
  contextInteract() {
    if (this.mode !== 'crusade' || !this.avatar.active) return;
    if (this.game.renaissance && this.game.renaissance.tryContextInteract(this.avatar, this)) {
      this.markTutorialAction();
      return;
    }
    if (this.game.philosophy && this.game.philosophy.tryContextInteract(this.avatar)) {
      this.markTutorialAction();
      return;
    }
    if (this.game.metaplay && this.game.metaplay.tryContextInteract(this.avatar)) {
      this.markTutorialAction();
      return;
    }
    if (this.chaos && this.chaos.tryContextInteract()) {
      this.markTutorialAction();
      return;
    }
    const isEn = getLang() === 'en';

    // 1. Interact with nearby Mascot Statue (Whale-Chan, Claude-Chan, Buff Liang!)
    const mascot = this.avatar.nearbyMascot;
    if (mascot) {
      const cd = this.avatar.mascotCooldowns.get(mascot.id) || 0;
      if (cd > 0) {
        this.showGameToast(
          isEn
            ? `✨ ${mascot.nameEn} blessing recharges in ${Math.ceil(cd)}s`
            : `✨ ${mascot.nameZh} 的赐福冷却中（剩余 ${Math.ceil(cd)} 秒）`
        );
        return;
      }
      this.avatar.mascotCooldowns.set(mascot.id, 35);
      this.stats.mascotsBlessed++;
      soundEngine.playVictoryFanfare();

      if (mascot.id === 'buff-liang') {
        this.mana = Math.min(999, this.mana + 130);
        this.avatar.overclockTimer = 20.0;
        this.avatar.overclockMultiplier = 3.0;
      } else if (mascot.id === 'claude-chan') {
        this.mana = Math.min(999, this.mana + 110);
        this.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };
      } else {
        this.mana = Math.min(999, this.mana + 110);
        this.avatar.overclockTimer = 15.0;
        this.avatar.overclockMultiplier = 2.0;
      }

      if (this.game.particles) {
        this.game.particles.emitConversionBurst(mascot.worldPos, '#fde047');
      }
      this.showGameToast(isEn ? mascot.blessEn : mascot.blessZh);
      this.game.addChronicleEvent(
        'genesis',
        isEn
          ? `✨ ${this.nickname} received the sacred blessing of ${mascot.nameEn}!`
          : `✨ ${this.nickname} 参拜【${mascot.nameZh}】，获得史诗圣光赐福！`
      );
      this.markTutorialAction();
      this.persistSession();
      this.updateGameHUD();
      return;
    }

    // 2. Offer parade followers if near Patron Shrine
    if (this.avatar.paradePilgrims.length > 0 && this.avatar.nearPatronShrine) {
      this.completeParadeOffering();
      return;
    }

    // 3. Debate nearest enemy pilgrim
    if (this.avatar.nearbyEnemy) {
      const res = this.avatar.debateNearestEnemy();
      if (res) this.handleBoltConversion(res);
      return;
    }

    this.showGameToast(
      isEn
        ? '🚶 Walk near Whale-Chan, Claude-Chan, Buff Liang, or any enemy pilgrim to press [E]!'
        : '🚶 用 WASD 走近鲸鱼娘 / Claude 娘 / 肌肉梁文锋或异教信徒即可按 [E] 实时互动！'
    );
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
    this.markTutorialAction();
    this.persistSession();
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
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
      this.showGameToast(isEn ? `🪵 Need ${def.cost} Faith! Strike [LMB / F] to charge!` : `🪵 信仰不足（需 ${def.cost}），左键 / [F] 挥杖敲木鱼充能！`);
      return;
    }

    this.mana -= def.cost;
    this.cooldowns[slot] = def.cooldown;
    this.stats.skillsCast++;
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (!vendor) return;
    this.game.philosophy?.onVendorAction(vendor.id, 3);

    if (slot === 1) {
      soundEngine.playSkillCast(1);
      soundEngine.playSummon(18);
      this.game.pilgrimMgr.summonBatch({
        vendorId: vendor.id,
        count: 18,
        archetypeId: 'random',
        visitorMotto: isEn ? `Long live ${this.nickname}!` : `追随${this.nickname}，护教必胜！`
      });
      vendor.faith += 240;
      this.showGameToast(isEn ? `🙏 +18 faithful believers marched to ${vendor.name}!` : `🙏 18 位新信徒跨桥奔赴【${vendor.name}】圣殿！`);
    } else if (slot === 2) {
      const nextModel =
        vendor.upcomingModels?.[vendor.releaseCount % (vendor.upcomingModels.length || 1)] ||
        `${vendor.name} Next`;
      const before = this.game.pilgrimMgr.getFollowerCounts()[vendor.id] || 0;
      this.game.releaseNewModel(vendor.id, nextModel, 'sota');
      const after = this.game.pilgrimMgr.getFollowerCounts()[vendor.id] || 0;
      const gained = Math.max(0, after - before);
      this.stats.defectorsStolen += gained;
      this.history.lifetime.totalConverts += gained;
      this.showGameToast(isEn ? `⚡ SOTA Miracle! ${nextModel} converted ${gained} rivals!` : `⚡ SOTA 发版显圣！【${nextModel}】当场策反 ${gained} 名敌教信徒！`);
    } else if (slot === 3) {
      soundEngine.playSkillCast(3);
      this.game.playJubileeSound();
      const gained = this.game.pilgrimMgr.triggerPriceJubilee(vendor.id, 0.19);
      this.game.world.triggerAltarMiracle(vendor.id, 1.35);
      vendor.faith += 520;
      this.stats.defectorsStolen += gained;
      this.history.lifetime.totalConverts += gained;
      this.showGameToast(isEn ? `💸 Price Slash lured ${gained} devotees to ${vendor.name}!` : `💸 价格屠夫大赦！${gained} 名开发者连夜切路由投奔 ${vendor.name}！`);
    } else if (slot === 4) {
      soundEngine.playSkillCast(4);
      this.shieldTimer = 15.0;
      this.avatar.setShieldVisual(vendor.id, true);
      if (this.activeCrisis) {
        this.resolveCrisisSuccess(true);
      } else {
        this.showGameToast(isEn ? `🛡️ 15s Golden H100 Shield raised!` : `🛡️ 15 秒黄金算力护盾已展开！免疫危机且每秒 +8 信仰！`);
      }
    }

    if (!this.tutorial.completed) {
      this.tutorial.skills = Math.min(1, this.tutorial.skills + 1);
      this.checkTutorialCompletion();
      this.renderTutorial();
    }
    this.persistSession();
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  // ============================================================================
  // ONBOARDING CEREMONY
  // ============================================================================
  renderOnboarding() {
    const isEn = getLang() === 'en';
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

    set('onboard-eyebrow', isEn ? 'FIRST-PERSON 3D SILICON CATHEDRAL' : '沉浸第一视角 · 百米硅基万神大教堂');
    set('onboard-title', isEn ? 'Take Your Vow · Enter the Cathedral' : '宣誓你的硅基信仰 · 亲身踏入圣城');
    set(
      'onboard-subtitle',
      isEn
        ? 'Pick your Patron AI, enter in First-Person (WASD + Space Jump + Mouse Aim + LMB Oracle Bolt), meet Whale-Chan, Claude-Chan & Buff Liang, and claim the SOTA Crown!'
        : '选择本命 AI 厂商，第一人称踏入百米圣城：WASD 漫游跳跃、左键挥杖发射神谕光弹策反异端、打卡鲸鱼娘 / Claude 娘 / 肌肉战神梁文锋，冲击全教廷第一！'
    );
    set('tab-onboard-pick', isEn ? '🏛️ Choose Patron' : '🏛️ 直接钦定本命圣殿');
    set('tab-onboard-quiz', isEn ? '🔮 3-Q Destiny Quiz' : '🔮 3 题测测我的宿命');
    set('onboard-nick-label', isEn ? 'Pontiff Name' : '教宗尊号');
    set('onboard-all-label', isEn ? 'Or pick any of 22 shrines:' : '或从全部 22 座圣殿中任选：');
    set('btn-start-crusade', isEn ? '⚔️ Enter Cathedral (First-Person)' : '⚔️ 宣誓就职 · 第一视角入城');
    set('btn-skip-sandbox', isEn ? 'Developer Free Sandbox →' : '直接进入开发者自由沙盒 →');
    set('btn-onboard-lang', isEn ? '🌐 中文' : '🌐 EN');

    const nickInp = document.getElementById('onboard-nickname');
    if (nickInp) nickInp.placeholder = isEn ? 'e.g. Friar VibeCode (optional)' : '如：深夜炼丹教宗（可选）';

    document.getElementById('tab-onboard-pick')?.classList.toggle('active', this.quizTab === 'pick');
    document.getElementById('tab-onboard-quiz')?.classList.toggle('active', this.quizTab === 'quiz');
    const pickPane = document.getElementById('onboard-pick-pane');
    const quizPane = document.getElementById('onboard-quiz-pane');
    if (pickPane) pickPane.style.display = this.quizTab === 'pick' ? 'block' : 'none';
    if (quizPane) quizPane.style.display = this.quizTab === 'quiz' ? 'block' : 'none';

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

    this.game.data.vendors.filter((v) => v.ring === 'inner').forEach((v) => {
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
        ? `Patron: ${v?.name || ''} · Title: "${title}"`
        : `已选本命：${v?.name || ''} · 赐封尊号：「${title}」`;
    }
  }

  renderQuizStep() {
    const box = document.getElementById('onboard-quiz-pane');
    if (!box) return;
    const lang = getLang();
    if (this.quizStep >= DESTINY_QUIZ.length) {
      let bestId = 'deepseek';
      let bestScore = -1;
      Object.entries(this.quizScores).forEach(([id, sc]) => {
        if (sc > bestScore) { bestScore = sc; bestId = id; }
      });
      this.patronVendorId = bestId;
      this.destinedTitle = getPatronTitle(bestId, lang);
      const v = this.game.data.vendors.find((x) => x.id === bestId);
      const loc = getVendorLocalized(v, lang);
      box.innerHTML = `
        <div class="quiz-result">
          <div class="qr-tag">${lang === 'en' ? '✨ YOUR DESTINED SILICON PATRON' : '✨ 宿命神谕已揭晓'}</div>
          <div class="qr-vendor" style="color:${v.secondaryColor || v.color}">${v.name} · ${v.currentModel}</div>
          <div class="qr-title">${lang === 'en' ? 'Title:' : '获封尊号：'}「${this.destinedTitle}」</div>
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
    box.innerHTML = `<div class="quiz-question">${qObj.q}</div><div class="quiz-options"></div>`;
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

  startCrusadeMatch() {
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId) || this.game.data.vendors[0];
    this.patronVendorId = vendor.id;
    this.phase = 'playing';
    this.mode = 'crusade';
    this._matchArchived = false;

    this.mana = 65;
    this.combo = 1;
    this.maxCombo = 1;
    this.comboDecayTimer = 0;
    this.timeLeft = MATCH_DURATION_SEC;
    this.shieldTimer = 0;
    this.cooldowns = { 1: 0, 2: 0, 3: 0, 4: 0 };
    this.clearCrisis();
    this.nextCrisisTimer = 24;
    this.rivalAmbushTimer = 42;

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
      crownSeconds: 0,
      mascotsBlessed: 0
    };
    this.tutorial = { taps: 0, skills: 0, actionDone: false, completed: false };
    this.avatar.visitedShrines = new Set([vendor.id]);

    document.getElementById('onboarding-overlay')?.classList.remove('open');
    document.body.classList.remove('onboarding-active');
    document.body.classList.add('game-mode');

    // Enter directly into TRUE FIRST-PERSON ACTION VIEW right in front of your Patron Shrine!
    this.avatar.spawnForPatron(vendor, this.nickname, null, 'firstPerson');
    soundEngine.playCathedralBell();
    this.game.world.triggerAltarMiracle(vendor.id, 1.15);

    const isEn = getLang() === 'en';
    this.showGameToast(
      isEn
        ? `⚔️ Click screen to lock mouse look · WASD Move · Space Jump · LMB/F Fire Oracle · E Interact`
        : `⚔️ 点击画面锁定视角 · WASD 移动 · Space 跳跃 · 左键/F 挥杖发射 · E 互动雕像/辩经`
    );

    this.renderSkillButtons();
    this.renderTutorial();
    this.renderSettingsModalState();
    this.updateGameHUD();
    this.persistSession();
  }

  // ============================================================================
  // CRISIS QTEs & RIVAL AMBUSH
  // ============================================================================
  spawnCrisis() {
    if (this.activeCrisis) return;
    const vendor = this.game.data.vendors.find((v) => v.id === this.patronVendorId);
    if (!vendor) return;

    if (this.shieldTimer > 0) {
      const isEn = getLang() === 'en';
      this.showGameToast(isEn ? `🛡️ Golden H100 Shield deflected a 503 crisis!` : `🛡️ 黄金算力护盾替你挡下了一次 503 危机！`);
      this.stats.crisesSaved++;
      this.history.lifetime.totalCrisesSaved++;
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
      timeLeft: 12.5,
      maxTime: 12.5,
      taps: 0,
      requiredTaps: type === 'raider' ? 6 : 7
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
    soundEngine.playRepairTick(this.activeCrisis.taps / this.activeCrisis.requiredTaps);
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
    this.history.lifetime.totalCrisesSaved++;
    const bonusMana = viaShield ? 90 : 140;
    this.mana = Math.min(999, this.mana + bonusMana);
    soundEngine.playDebateWin(4);
    this.game.world.triggerAltarMiracle(c.vendorId, 1.1);

    const isEn = getLang() === 'en';
    if (c.type === 'raider') {
      const gained = this.game.pilgrimMgr.triggerPriceJubilee(c.vendorId, 0.08);
      this.stats.defectorsStolen += gained;
      this.history.lifetime.totalConverts += gained;
      this.showGameToast(isEn ? `⚔️ Raider Crushed! Flipped ${gained} devotees (+${bonusMana} Faith)` : `⚔️ 踢馆异端已被反杀！倒戈收编 ${gained} 名信徒（+${bonusMana} 信仰）`);
    } else {
      this.game.pilgrimMgr.summonBatch({ vendorId: c.vendorId, count: 8, archetypeId: 'random' });
      this.showGameToast(isEn ? `✅ ${vendor?.name} Restored! +${bonusMana} Faith & +8 devotees!` : `✅ 危机解除！【${vendor?.name}】满血复活，获赏 +${bonusMana} 信仰！`);
    }
    this.persistSession();
    this.game.updateLeaderboardAndStats();
    this.updateGameHUD();
  }

  resolveCrisisFailure() {
    if (!this.activeCrisis) return;
    const c = this.activeCrisis;
    const vendor = this.game.data.vendors.find((v) => v.id === c.vendorId);
    this.clearCrisis();

    this.stats.crisesFailed++;
    const refugees = this.game.pilgrimMgr.triggerShrineDisaster(c.vendorId, 0.24, c.type === 'lobotomy' ? 'lobotomy' : 'outage');
    soundEngine.playDisaster();
    const isEn = getLang() === 'en';
    this.showGameToast(isEn ? `😱 Crisis Unchecked! ${refugees} believers fled ${vendor?.name}!` : `😱 抢修超时！${refugees} 名恐慌信徒从【${vendor?.name}】溃逃！`);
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
        title: isEn ? `🌩️ 503 OUTAGE ON ${vendor?.name?.toUpperCase()}!` : `🌩️ ${vendor?.name} 突发 503 算力宕机！`,
        sub: isEn ? 'Press [R], shoot Oracle Bolts at your shrine, or cast [4] Shield!' : '连按 [R] / 朝圣殿发射光弹 / 按 [4] 开护盾立即抢修！',
        btn: isEn ? `🔧 REBOOT [R] (${c.taps}/${c.requiredTaps})` : `🔧 抢修 [R] (${c.taps}/${c.requiredTaps})`
      },
      lobotomy: {
        title: isEn ? `🧪 QUANTIZATION SCANDAL ON ${vendor?.name?.toUpperCase()}!` : `🧪 ${vendor?.name} 爆发量化降智谣言！`,
        sub: isEn ? 'Press [R] or shoot your shrine to prove FP16 precision!' : '连按 [R] 或朝圣殿发射神谕晒出满血精度证明！',
        btn: isEn ? `📜 PROVE FP16 [R] (${c.taps}/${c.requiredTaps})` : `📜 晒满血证明 [R] (${c.taps}/${c.requiredTaps})`
      },
      raider: {
        title: isEn ? `⚔️ ${c.rivalName.toUpperCase()} HERETICS RAIDING!` : `⚔️ ${c.rivalName} 辩经官杀到门口踢馆！`,
        sub: isEn ? 'Press [R] or fire Oracle Bolts to flip their squad!' : '连按 [R] 或挥杖发射光弹当场辩经反杀！',
        btn: isEn ? `⚔️ COUNTER [R] (${c.taps}/${c.requiredTaps})` : `⚔️ 辩经反杀 [R] (${c.taps}/${c.requiredTaps})`
      }
    }[c.type];

    card.querySelector('.cr-title').textContent = copy.title;
    card.querySelector('.cr-sub').textContent = copy.sub;
    card.querySelector('.cr-timer').textContent = `${c.timeLeft.toFixed(1)}s`;
    card.querySelector('.cr-bar-fill').style.width = `${Math.min(100, Math.round((c.taps / c.requiredTaps) * 100))}%`;
    document.getElementById('btn-crisis-tap').textContent = copy.btn;
    document.getElementById('btn-crisis-focus').textContent = isEn ? '⚡ Warp Home [G]' : '⚡ 瞬移回殿 [G]';
    card.classList.add('open');
  }

  triggerRivalAmbush() {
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
  // MINIMALIST GAME HUD + SETTINGS MODAL + HISTORY ARCHIVE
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
      this.showGameToast(isEn ? '🎉 Initiation Complete! +150 Faith!' : '🎉 教宗启蒙完成！获赠 +150 信仰启动金！');
      this.persistSession();
    }
  }

  renderTutorial() {
    const el = document.getElementById('quest-tracker');
    if (!el) return;
    const isEn = getLang() === 'en';
    if (this.mode !== 'crusade' || this.phase === 'onboarding' || this.tutorial.completed) {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'flex';
    const s1 = this.tutorial.taps >= 5;
    const s2 = this.tutorial.skills >= 1;
    const s3 = this.tutorial.actionDone;
    el.innerHTML = `
      <span class="qt-step ${s1 ? 'done' : 'active'}">${s1 ? '✅' : '①'} ${isEn ? `Strike [LMB/F] (${this.tutorial.taps}/5)` : `左键/F 挥杖发射 (${this.tutorial.taps}/5)`}</span>
      <span class="qt-step ${s2 ? 'done' : s1 ? 'active' : ''}">${s2 ? '✅' : '②'} ${isEn ? 'Cast Skill [1-4]' : '键盘 [1-4] 放神谕'}</span>
      <span class="qt-step ${s3 ? 'done' : s2 ? 'active' : ''}">${s3 ? '✅' : '③'} ${isEn ? 'WASD Walk + [E] Interact' : 'WASD 漫游 + [E] 互动'}</span>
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

  renderSettingsModalState() {
    const isEn = getLang() === 'en';
    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set('settings-title', isEn ? '⚙️ Game Settings & Archive' : '⚙️ 游戏设置与历史档案');
    set('btn-close-settings', isEn ? '✕ Close' : '✕ 关闭');
    set('set-camera-label', isEn ? 'Camera Perspective [V]' : '游戏视角切换 [V]');
    set('btn-set-camera', this.avatar.cameraMode === 'firstPerson' ? (isEn ? '👁️ First-Person (FPS)' : '👁️ 第一人称视角') : (isEn ? '🎥 Third-Person Orbit' : '🎥 第三人称自由视角'));
    set('set-lang-label', isEn ? 'Language' : '界面语言');
    set('btn-set-lang', isEn ? '🌐 Switch to 中文' : '🌐 Switch to English');
    set('set-atmo-label', isEn ? 'Cathedral Sky Theme' : '苍穹天色切换');
    set('btn-set-atmo', document.getElementById('btn-atmosphere')?.textContent || '🌅 Sky');
    const st = this.game.getActiveRenderStyle?.();
    set('set-style-label', isEn ? 'Artistic Camera Filter [K]' : '画面艺术表现风格 [K]');
    if (st) set('btn-set-style', `${st.icon} ${isEn ? st.enName : st.zhName}`);
    const wm = WEATHER_MODES.find((w) => w.id === this.game.renaissance?.weatherMode) || WEATHER_MODES[0];
    set('set-weather-label', isEn ? 'Dynamic Cathedral Weather [M]' : '圣城动态天象天气 [M]');
    set('btn-set-weather', `${wm.icon} ${isEn ? wm.enName : wm.zhName}`);
    set('set-crypt-label', isEn ? 'Subterranean Cooling Crypt [B]' : '地下液冷机房地宫 & 上古遗物 [B]');
    set('btn-set-crypt', this.avatar.inCrypt ? (isEn ? '⬆️ Return to Plaza' : '⬆️ 返回圣城广场') : (isEn ? '⬇️ Enter Crypt' : '⬇️ 进入地下地宫'));
    set('set-living-sky-label', isEn ? 'Living Day-Night Sky Cycle (Auto Dawn→Dusk→Night)' : '圣城活体昼夜光影轮回（破晓→暮金→星夜自动流转）');
    set('set-photo-label', isEn ? 'High-Res Cathedral Postcard Photo [F9]' : '一键保存圣城高清明信片 PNG [F9]');
    set('btn-photo-snap', isEn ? '📸 Snap Postcard' : '📸 拍摄明信片');
    set('set-audio-label', isEn ? 'Sound Effects' : '音效开关');
    set('btn-set-audio', soundEngine.muted ? (isEn ? '🔇 Muted' : '🔇 已静音') : (isEn ? '🔊 On' : '🔊 开启'));
    set('set-dev-label', isEn ? 'Developer / God-Mode Sandbox UI (Off by default)' : '开发者上帝沙盒控制台（召唤台/发版台/JSON，默认关闭）');
    set('btn-set-new-run', isEn ? '🔄 Start New Crusade / Switch Patron' : '🔄 重选教派 / 开启新征程');
    set('btn-set-clear-save', isEn ? '🗑️ Reset All Saved History' : '🗑️ 清空所有本地存档');
    set('history-section-title', isEn ? '📜 Persistent Crusade History & Lifetime Stats' : '📜 永久存档 · 历代圣战战绩记录');
    const chk = document.getElementById('chk-dev-sandbox');
    if (chk) chk.checked = this.devSandboxEnabled;
  }

  renderHistoryList() {
    const sumEl = document.getElementById('history-lifetime-summary');
    const listEl = document.getElementById('history-matches-list');
    if (!sumEl || !listEl) return;
    const isEn = getLang() === 'en';
    const lt = this.history.lifetime;
    const explored = new Set([...(lt.allVisitedShrines || []), ...Array.from(this.avatar.visitedShrines)]).size;

    sumEl.innerHTML = isEn
      ? `<span>🏆 Wins: <strong>${lt.wins}/${lt.totalMatches}</strong></span><span>🔄 Total Converts: <strong>${lt.totalConverts}</strong></span><span>🪵 Strikes: <strong>${lt.totalWoodfish}</strong></span><span>🏛️ Shrines: <strong>${explored}/22</strong></span>`
      : `<span>🏆 夺冠：<strong>${lt.wins}/${lt.totalMatches}局</strong></span><span>🔄 累计策反：<strong>${lt.totalConverts}人</strong></span><span>🪵 累计敲击：<strong>${lt.totalWoodfish}次</strong></span><span>🏛️ 图鉴：<strong>${explored}/22殿</strong></span>`;

    if (!this.history.matches.length) {
      listEl.innerHTML = `<div class="hist-empty">${isEn ? 'No completed crusades archived yet. Finish a 3-min match or open Report Card to archive!' : '暂无归档战绩——打完一局 3 分钟圣战或点击「结算战报」即可永久保存历史记录！'}</div>`;
      return;
    }
    listEl.innerHTML = '';
    this.history.matches.slice(0, 10).forEach((m) => {
      const row = document.createElement('div');
      row.className = 'hist-row';
      row.innerHTML = `
        <span class="hist-grade">${m.grade}</span>
        <div class="hist-main">
          <strong>${m.patronName} · #${m.rank}/22</strong>
          <small>${m.nickname} · ${m.date}</small>
        </div>
        <div class="hist-nums">🙏${m.followers} · 🔄${m.converts}</div>
      `;
      listEl.appendChild(row);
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

    // Minimalist Top-Left Compact Game Pill
    const pDot = document.getElementById('cb-patron-dot');
    if (pDot && patron) pDot.style.background = patron.color;
    const pName = document.getElementById('cb-patron-name');
    if (pName && patron) pName.textContent = `${patron.name}`;

    const rankEl = document.getElementById('cb-rank');
    if (rankEl) {
      rankEl.textContent = rank === 1 ? '👑 #1' : `#${rank}/22`;
      rankEl.classList.toggle('rank-one', rank === 1);
    }
    const followersEl = document.getElementById('cb-followers');
    if (followersEl) followersEl.textContent = `🙏 ${counts[this.patronVendorId] || 0}`;
    const manaEl = document.getElementById('cb-mana');
    if (manaEl) manaEl.textContent = `⚡ ${Math.floor(this.mana)}`;
    const timerEl = document.getElementById('cb-timer');
    if (timerEl) {
      if (this.phase === 'endless') {
        timerEl.textContent = '♾️';
      } else {
        const m = Math.floor(Math.max(0, this.timeLeft) / 60);
        const s = Math.floor(Math.max(0, this.timeLeft) % 60);
        timerEl.textContent = `⏱ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        timerEl.classList.toggle('urgent', this.timeLeft <= 25);
      }
    }

    // Top-right compact icons (including live Render Style & Weather pills!)
    const st = this.game.getActiveRenderStyle?.();
    const styleBtn = document.getElementById('btn-open-style');
    if (styleBtn && st) styleBtn.textContent = `${st.icon} ${isEn ? st.enName.split(' ')[0] : st.zhName} [K]`;
    const wm = WEATHER_MODES.find((w) => w.id === this.game.renaissance?.weatherMode) || WEATHER_MODES[0];
    const wBtn = document.getElementById('btn-open-weather');
    if (wBtn) wBtn.textContent = `${wm.icon} ${isEn ? wm.enName.split(' ').pop() : wm.zhName} [M]`;
    const cryptBtn = document.getElementById('btn-chaos-crypt');
    if (cryptBtn) cryptBtn.textContent = this.avatar.inCrypt ? (isEn ? '⬆️ Plaza [B]' : '⬆️ 出地宫 [B]') : (isEn ? '🏛️ Crypt [B]' : '🏛️ 地宫 [B]');
    const attBtn = document.getElementById('btn-chaos-attention');
    if (attBtn) {
      const on = Boolean(this.game.metaplay?.attentionVisionActive);
      attBtn.textContent = isEn ? (on ? '🔭 Attn ON [O]' : '🔭 Attn [O]') : (on ? '🔭 注意力:开 [O]' : '🔭 注意力 [O]');
    }
    const codexBtn = document.getElementById('btn-open-codex');
    if (codexBtn) codexBtn.textContent = isEn ? '📖 Codex [N]' : '📖 圣典 [N]';
    const drawerBtn = document.getElementById('btn-open-drawer');
    if (drawerBtn) drawerBtn.textContent = isEn ? '🏆 Ranks [Tab]' : '🏆 榜单 [Tab]';
    const repBtn = document.getElementById('btn-open-report-top');
    if (repBtn) repBtn.textContent = isEn ? '📜 Report' : '📜 战报';
    const setBtn = document.getElementById('btn-open-settings');
    if (setBtn) setBtn.textContent = isEn ? '⚙️ Settings' : '⚙️ 设置';

    // Bottom 5-Slot Hotbar
    const wfLabel = document.getElementById('wf-label');
    if (wfLabel) wfLabel.textContent = isEn ? 'Oracle [LMB/F]' : '神谕敲击 [F]';
    const wfCombo = document.getElementById('wf-combo');
    if (wfCombo) {
      const ocTag = this.avatar.overclockTimer > 0 ? ` ⚡${this.avatar.overclockMultiplier}X` : '';
      wfCombo.textContent = this.combo > 1 ? `🔥x${(1 + Math.min(2.0, (this.combo - 1) * 0.08)).toFixed(1)}${ocTag}` : ocTag || (isEn ? '+Faith' : '+功德');
    }

    SKILLS_DEF.forEach((def) => {
      const btn = document.querySelector(`[data-skill-slot="${def.slot}"]`);
      if (!btn) return;
      const cd = this.cooldowns[def.slot];
      btn.classList.toggle('ready', cd <= 0 && this.mana >= def.cost);
      btn.classList.toggle('on-cd', cd > 0);
      const cdEl = btn.querySelector('.sk-cd');
      if (cdEl) cdEl.textContent = cd > 0 ? `${Math.ceil(cd)}s` : `[${def.key}]`;
    });

    // Live Contextual Reticle Prompt (Real-time 3D Interaction!)
    const ctxEl = document.getElementById('fp-context-prompt');
    if (ctxEl) {
      const renCtx = this.game.renaissance ? this.game.renaissance.getContextPrompt(this.avatar) : null;
      const philCtx = this.game.philosophy ? this.game.philosophy.getContextPrompt(this.avatar) : null;
      const metaCtx = this.game.metaplay ? this.game.metaplay.getContextPrompt(this.avatar) : null;
      const chaosCtx = this.chaos ? this.chaos.getContextPrompt() : null;
      const ac = this.avatar.aimContext;
      if (renCtx) {
        ctxEl.textContent = renCtx.text;
        ctxEl.classList.add('show');
      } else if (philCtx) {
        ctxEl.textContent = philCtx.text;
        ctxEl.classList.add('show');
      } else if (metaCtx) {
        ctxEl.textContent = metaCtx.text;
        ctxEl.classList.add('show');
      } else if (chaosCtx) {
        ctxEl.textContent = chaosCtx.text;
        ctxEl.classList.add('show');
      } else if (ac?.kind === 'mascot') {
        ctxEl.textContent = isEn
          ? `[E] Receive Blessing from ${ac.target.nameEn}`
          : `[E] 参拜 ${ac.target.nameZh} 领取专属神光赐福！`;
        ctxEl.classList.add('show');
      } else if (ac?.kind === 'offer') {
        ctxEl.textContent = isEn
          ? `[E] Offer ${ac.count} Converted Followers at Altar!`
          : `[E] 带领 ${ac.count} 名收编小弟向本命圣殿集体献祭！`;
        ctxEl.classList.add('show');
      } else if (ac?.kind === 'enemy') {
        const ev = this.game.data.vendors.find((v) => v.id === ac.pilgrim.vendorId);
        ctxEl.textContent = isEn
          ? `[E] / [LMB] Debate & Convert ${ev?.name || ''} Devotee`
          : `[E] / [左键] 辩经策反【${ev?.name || ''}】信徒归队`;
        ctxEl.classList.add('show');
      } else {
        ctxEl.classList.remove('show');
      }
    }

    // Subtle Control / Pointer-Lock Hint Pill
    const lockPill = document.getElementById('fp-lock-pill');
    if (lockPill) {
      if (this.avatar.cameraMode === 'firstPerson' && !this.avatar.pointerLocked) {
        lockPill.textContent = isEn
          ? '🎯 Click to Aim · WASD/Space · LMB Fire · RMB/C Tornado · Z/X Weapons · E Interact · V View'
          : '🎯 点击锁定瞄准 · WASD/Space · 左键射击 · 右键/C 龙卷风 · Z/X 切武器 · E 买瓜/刷榜 · V 视角';
        lockPill.style.display = 'inline-block';
      } else if (this.avatar.cameraMode === 'firstPerson' && this.avatar.pointerLocked) {
        lockPill.textContent = isEn
          ? 'LMB Fire · RMB/C Tornado · Wheel/Z/X Weapons · E Interact · T Fortune · P Disco · ESC Unlock'
          : '左键射击 · 右键/C 吸人龙卷风 · 滚轮/Z/X 切武器 · E 互动/买瓜 · T 求签 · P 蹦迪 · ESC 解锁';
        lockPill.style.display = 'inline-block';
      } else {
        lockPill.textContent = isEn
          ? 'Third-Person View · WASD / Click Ground · RMB/C Tornado · Press [V] for First-Person!'
          : '第三人称自由视角 · WASD / 点地移动 · 右键/C 龙卷风 · 按 [V] 切回第一人称';
        lockPill.style.display = 'inline-block';
      }
    }
  }

  spawnFloatingGain(x, y, text, isCrit = false) {
    const el = document.createElement('div');
    el.className = `float-merit ${isCrit ? 'crit' : ''}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 760);
  }

  showGameToast(text) {
    const el = document.getElementById('game-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => el.classList.remove('show'), 3600);
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt) {
    if (this.mode !== 'crusade') return;
    if (this.phase !== 'playing' && this.phase !== 'endless') return;

    this.mana = Math.min(999, this.mana + (this.shieldTimer > 0 ? 10.5 : 2.5) * dt);

    if (this.combo > 1) {
      this.comboDecayTimer -= dt;
      if (this.comboDecayTimer <= 0) {
        this.combo = Math.max(1, this.combo - 2);
        this.comboDecayTimer = 0.45;
      }
    }

    for (let s = 1; s <= 4; s++) {
      if (this.cooldowns[s] > 0) this.cooldowns[s] = Math.max(0, this.cooldowns[s] - dt);
    }
    if (this.shieldTimer > 0) {
      this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.shieldTimer <= 0) this.avatar.setShieldVisual(this.patronVendorId, false);
    }

    if (this.getPatronRank() === 1) this.stats.crownSeconds += dt;

    if (this.activeCrisis) {
      this.activeCrisis.timeLeft -= dt;
      const timerNode = document.querySelector('#crisis-alert-card .cr-timer');
      if (timerNode) timerNode.textContent = `${Math.max(0, this.activeCrisis.timeLeft).toFixed(1)}s`;
      if (this.activeCrisis.timeLeft <= 0) this.resolveCrisisFailure();
    } else {
      this.nextCrisisTimer -= dt;
      if (this.nextCrisisTimer <= 0) {
        this.nextCrisisTimer = 26 + Math.random() * 12;
        this.spawnCrisis();
      }
    }

    this.rivalAmbushTimer -= dt;
    if (this.rivalAmbushTimer <= 0) {
      this.rivalAmbushTimer = 38 + Math.random() * 14;
      this.triggerRivalAmbush();
    }

    if (this.phase === 'playing') {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.finishMatchAndOpenReport();
        return;
      }
    }

    this.stats.shrinesVisited = this.avatar.visitedShrines.size;

    // Auto-save every 3 seconds so page refresh NEVER loses progress!
    this._saveTimer += dt;
    if (this._saveTimer >= 3.0) {
      this._saveTimer = 0;
      this.persistSession();
    }

    this._hudTick += dt;
    if (this._hudTick >= 0.16) {
      this._hudTick = 0;
      this.updateGameHUD();
    }
  }

  // ============================================================================
  // SHAREABLE HIGH-DPI PNG REPORT CARD
  // ============================================================================
  computeReportGrade(rank) {
    const isEn = getLang() === 'en';
    const score =
      (23 - rank) * 60 +
      this.stats.defectorsStolen * 8 +
      this.stats.crisesSaved * 140 +
      this.stats.woodfishTaps * 3 +
      this.stats.mascotsBlessed * 90 +
      Math.round(this.stats.crownSeconds * 4);

    if (rank === 1 && score >= 1400) {
      return {
        grade: 'S+',
        color: '#fde047',
        rankTitle: isEn ? 'SINGULARITY PONTIFF' : '奇点大教宗',
        verdict: isEn
          ? 'The 310m Cathedral trembles at your scepter! Rival labs are rewriting their roadmaps.'
          : '全城 22 座圣殿匍匐在你的权杖之下，竞品连夜召开紧急发布会！'
      };
    }
    if (rank <= 2 || score >= 1000) {
      return {
        grade: 'S',
        color: '#fbbf24',
        rankTitle: isEn ? 'ARCH-CARDINAL OF SOTA' : 'SOTA 护教枢机主教',
        verdict: isEn
          ? 'Masterful miracles and fearless crisis fighting! OpenRouter traffic bends to your will.'
          : '发版神迹与第一人称精准策反皆为当世一绝，OpenRouter 路由为你自动改道！'
      };
    }
    if (rank <= 5 || score >= 650) {
      return {
        grade: 'A',
        color: '#38bdf8',
        rankTitle: isEn ? 'HIGH INQUISITOR' : '炼丹护法大祭司',
        verdict: isEn
          ? 'Formidable defender of the faith—one more SOTA drop away from the Golden Crown!'
          : '稳守本命圣殿、街头辩经收徒有声有色，距离黄金王冠只差临门一脚！'
      };
    }
    return {
      grade: 'B',
      color: '#c084fc',
      rankTitle: isEn ? 'DEVOUT TOKEN ASCETIC' : '虔诚赛博苦行僧',
      verdict: isEn
        ? 'Your devotion shines through HTTP 503 storms! Visit Buff Liang next crusade for 3x power!'
        : '纵使 503 风暴不断你依然坚守信仰！下局记得去找肌肉梁文锋领三倍神光！'
    };
  }

  finishMatchAndOpenReport() {
    this.avatar.exitPointerLock();
    this.phase = 'finished';
    this.clearCrisis();
    this.archiveCurrentMatch();
    this.persistSession();
    soundEngine.playVictoryFanfare();
    this.renderReportCardModal();
    document.getElementById('report-modal-backdrop')?.classList.add('open');
  }

  renderReportCardModal() {
    const isEn = getLang() === 'en';
    this._latestReportDataUrl = this.generateReportCardDataURL();
    const img = document.getElementById('report-preview-img');
    if (img) img.src = this._latestReportDataUrl;

    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set('report-modal-title', isEn ? '🏆 Silicon Crusade Certificate' : '🏆 硅基朝圣护教战报卡（已永久存档）');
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

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#070914');
    bg.addColorStop(0.5, '#121024');
    bg.addColorStop(1, '#080a12');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const aura = ctx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 380);
    aura.addColorStop(0, `${vendor.color}44`);
    aura.addColorStop(0.55, `${vendor.color}14`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(232, 199, 123, 0.58)';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e8c77b';
    ctx.font = '700 22px Georgia, "Songti SC", serif';
    ctx.fillText(isEn ? 'PANTHEON OF MODELS · SILICON CATHEDRAL' : '万模朝宗 · 硅基万神大教堂 圣战证书', W / 2, 96);

    ctx.save();
    ctx.translate(W / 2, 232);
    ctx.beginPath();
    ctx.arc(0, 0, 82, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 18, 32, 0.85)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = evalRes.color;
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

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 42px "PingFang SC", "Songti SC", sans-serif';
    ctx.fillText(this.nickname, W / 2, 422);

    ctx.fillStyle = '#fde68a';
    ctx.font = '600 22px "PingFang SC", sans-serif';
    ctx.fillText(`「${patronTitle}」`, W / 2, 462);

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
    ctx.fillText(`${loc.shrineTitle}  |  AA Index: ${vendor.aaIndex}  |  ${isEn ? 'Final Rank' : '最终排名'}: #${finalRank} / 22`, W / 2, cardY + 96);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "PingFang SC", sans-serif';
    ctx.fillText(
      isEn
        ? `Peak: #${this.stats.bestRank}  ·  Shrines: ${this.avatar.visitedShrines.size}/22  ·  Mascot Blessings: ${this.stats.mascotsBlessed}`
        : `最高第 #${this.stats.bestRank} 名  ·  巡游探索：${this.avatar.visitedShrines.size}/22 殿  ·  雕像赐福：${this.stats.mascotsBlessed} 次`,
      W / 2,
      cardY + 126
    );

    const tiles = [
      { label: isEn ? 'FINAL DEVOTEES' : '本命最终信徒', value: `🙏 ${finalFollowers}`, sub: isEn ? `Crown held ${Math.round(this.stats.crownSeconds)}s` : `执掌王冠 ${Math.round(this.stats.crownSeconds)} 秒` },
      { label: isEn ? 'HERETICS CONVERTED' : '策反敌教异端', value: `🔄 ${this.stats.defectorsStolen}`, sub: isEn ? `Oracle hits: ${this.stats.streetDebatesWon}` : `精准光弹/辩经：${this.stats.streetDebatesWon}` },
      { label: isEn ? 'CRISES DEFENDED' : '成功化解危机', value: `🛡️ ${this.stats.crisesSaved}`, sub: isEn ? `Skills cast: ${this.stats.skillsCast}` : `施展神谕技能：${this.stats.skillsCast} 次` },
      { label: isEn ? 'SCEPTER STRIKES' : '权杖木鱼敲击', value: `🪵 ${this.stats.woodfishTaps}`, sub: isEn ? `Max Combo: ${this.maxCombo}x` : `最高连击：${this.maxCombo} Combo` }
    ];

    const gap = 22;
    const tW = (cardW - gap) / 2;
    const tH = 128;
    const startY = 670;
    tiles.forEach((tile, idx) => {
      const tx = cardX + (idx % 2) * (tW + gap);
      const ty = startY + Math.floor(idx / 2) * (tH + gap);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.strokeStyle = 'rgba(232, 199, 123, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(tx, ty, tW, tH, 14);
      ctx.fill();
      ctx.stroke();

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

    const qY = 944;
    ctx.fillStyle = 'rgba(232, 199, 123, 0.08)';
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cardX, qY, cardW, 162, 14);
    ctx.fill();
    ctx.stroke();

    // Round 18: Civilizational Era Philosophical Epilogue Header!
    const era = this.game.philosophy?.getCurrentEra();
    if (era) {
      ctx.fillStyle = era.color || '#fde047';
      ctx.font = '800 18px "PingFang SC", -apple-system, sans-serif';
      ctx.fillText(
        isEn ? `🌌 CIVILIZATION ERA: ${era.enName}` : `🌌 硅基文明结局：【${era.zhName}】`,
        W / 2,
        qY + 28
      );
    }

    ctx.fillStyle = '#fef3c7';
    ctx.font = '600 16px "PingFang SC", Georgia, serif';
    this._wrapText(ctx, `“${evalRes.verdict}”`, W / 2, qY + 58, cardW - 28, 24);

    // Stamp unlocked Chaos Achievements + System Prompt + Turing Verdict onto Report Card!
    const medals = this.chaos ? this.chaos.getUnlockedMedalsSummary() : [];
    const tOk = this.game.philosophy?.zeitgeist?.turingCorrect || 0;
    const tTot = this.game.philosophy?.zeitgeist?.turingTotal || 0;
    const medalLine =
      medals.length > 0
        ? `${isEn ? '🏆 Medals' : '🏆 成就'} (${medals.length}/12): ${medals.map((m) => m.icon).join(' ')}  ·  🪞 ${tOk}/${tTot}`
        : isEn
          ? `🏆 Medals (0/12)  ·  🪞 Turing Judge: ${tOk}/${tTot}`
          : `🏆 搞事成就 (0/12)  ·  🪞 图灵识破：${tOk}/${tTot}`;
    ctx.fillStyle = '#fde047';
    ctx.font = '700 15.5px "PingFang SC", -apple-system, sans-serif';
    ctx.fillText(medalLine, W / 2, qY + 114);

    const spText = this.game.philosophy ? this.game.philosophy.getDisplaySystemPrompt() : '';
    const f = this.chaos?.latestFortune;
    const footNote = f
      ? (isEn ? `🎋 ${f.gradeEn}  ·  🕯️ ${spText.slice(0, 26)}` : `🎋 ${f.gradeZh}  ·  🕯️ ${spText.slice(0, 20)}`)
      : (isEn ? `🕯️ System Prompt: ${spText.slice(0, 38)}` : `🕯️ 神圣提示词：${spText.slice(0, 28)}`);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '600 13.5px "PingFang SC", sans-serif';
    ctx.fillText(footNote, W / 2, qY + 144);

    ctx.fillStyle = 'rgba(232, 199, 123, 0.72)';
    ctx.font = '700 18px -apple-system, sans-serif';
    ctx.fillText('https://zhaozachs.com  ·  Pantheon of Models 3D', W / 2, H - 52);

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
      ? `⛪ I led ${vendor?.name} (${vendor?.currentModel}) to #${rank}/22 in Pantheon of Models 3D (First-Person)! Grade ${evalRes.grade} · Converted ${this.stats.defectorsStolen} heretics. Play: https://zhaozachs.com`
      : `⛪ 我第一人称踏入《万模朝宗·硅基万神大教堂》，率领【${vendor?.name}】冲到全城第 #${rank}/22 名（评级 ${evalRes.grade}），策反 ${this.stats.defectorsStolen} 名敌教异端！来战：https://zhaozachs.com`;
    try {
      await navigator.clipboard.writeText(msg);
      this.showGameToast(isEn ? '📋 Share text copied!' : '📋 战绩文案已复制！');
    } catch (e) {
      this.showGameToast(msg);
    }
  }
}

export { SKILLS_DEF };
