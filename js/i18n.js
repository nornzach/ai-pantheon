// ============================================================================
// BILINGUAL I18N ENGINE (zh / en)
// Auto-detects user's browser language (`navigator.languages` / `navigator.language`)
// with manual switcher persistence & `?lang=en|zh` override support.
// ============================================================================

const LANG_STORAGE_KEY = 'ai_pantheon_preferred_lang_v1';

export function detectInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qp = (params.get('lang') || '').toLowerCase();
    if (qp.startsWith('zh')) return 'zh';
    if (qp.startsWith('en')) return 'en';
  } catch (e) {}

  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch (e) {}

  const langs =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];
  const primary = String(langs[0] || 'en').toLowerCase();
  return primary.startsWith('zh') ? 'zh' : 'en';
}

let currentLang = detectInitialLanguage();

export function getLang() {
  return currentLang;
}

export function setLang(lang, persist = true) {
  currentLang = lang === 'zh' ? 'zh' : 'en';
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (e) {}
  }
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  return currentLang;
}

// ============================================================================
// UI COPY DICTIONARY
// ============================================================================
export const UI_TEXT = {
  zh: {
    pageTitle: '万模朝宗 · 硅基万神大教堂 | 22大AI圣殿 · 千人同屏朝圣',
    brandTitle: '万模朝宗 · 硅基万神大教堂',
    brandSub: '22大AI圣殿 · 同步 Artificial Analysis v5.1 & OpenRouter 2026 实时格局',
    statPilgrims: '同屏朝圣者',
    statVendors: '神殿数',
    statFaith: '神域信仰',
    btnOverview: '🏛️ 圣城全景',
    btnCinematicOn: '👁️ 退出观景',
    btnCinematicOff: '👁️ 纯净观景',
    btnAutoOn: '🎲 天启自动: 开',
    btnAutoOff: '🎲 天启自动: 关',
    btnAudioOn: '🔊 音效',
    btnAudioOff: '🔇 静音',
    btnJson: '📜 JSON',
    btnLang: '🌐 EN',
    btnFocusSummon: '🙏 召唤信徒拜此神',
    btnFocusMiracle: '⚡ 在此发布新模型',
    btnFocusExit: '✕ 返回圣城',
    leaderTitle: '👑 22大圣殿榜单',
    sortFollowers: '信徒',
    sortAA: 'AA榜',
    sortOR: 'OR热度',
    chronicleTitle: '📜 硅基教廷编年史',
    chronicleHint: '实时天启',
    btnConvertPilgrim: '🌀 降下神谕耳语：当场策反改宗',
    summonTitle: '🙏 访客朝圣召唤台 (支持千人同屏)',
    collapseClose: '收起 ▼',
    collapseOpen: '展开 ▲',
    summonCountPrefix: '数量：',
    personUnit: '人',
    mottoPlaceholder: '自定义祷词 (可选)',
    btnDoSummon: (n) => `✨ 召唤 ${n} 位朝圣者`,
    btnSummon1000: '🔥 一键千人',
    eventsTitle: '🎲 天启事件',
    evBell: '🔔 圣钟千人礼',
    evOutage: '🌩️ 503天谴',
    evLobotomy: '🧪 降智瘟疫',
    evJubilee: '💸 价格大赦',
    evCrusade: '⚔️ 跑分辩经',
    miracleTitle: '⚡ 发布新模型 · 触发百人叛教狂潮',
    customModelPlaceholder: '自定义新模型名',
    tierLabel: '神迹等级：',
    btnDoMiracle: '⚡ 降下新模型神迹',
    btnSurprise: '🎲 突袭',
    jsonTitle: '📜 22大AI圣殿 JSON 数据库 (Artificial Analysis v5.1 & OpenRouter 2026)',
    jsonDesc:
      '内含 22 家厂商最新模型、AA 智能指数、OpenRouter 热度、价格、上下文及在场人数。可直接增删厂商或修改数据并实时应用到 3D 万神大教堂！',
    btnApplyJson: '✅ 应用到 3D 圣城',
    btnExportJson: '💾 导出 JSON',
    btnImportJson: '📂 导入 JSON',
    btnResetJson: '↺ 重置初始 22 厂商数据',
    btnClose: '✕ 关闭',
    groupInner: '🏛️ 内环 · 八大前沿至高圣殿',
    groupOuter: '⛩️ 外环 · 十四诸侯模型圣坛',
    randomArchetype: '🎲 随机混合朝圣团',
    presetPrefix: '神谕：',
    defectionSuffix: (pct) => `(~${pct}%叛逃)`,
    statusLeader: '👑万模之王',
    statusDesolate: '🍂凋零',
    atmoNames: { dusk: '圣域暮金', night: '星穹子夜', dawn: '天国破晓' },
    tierLabels: {
      minor: '常规圣谕 (微幅刷榜)',
      sota: '王炸 SOTA (屠榜封神)',
      agi: '奇点降临 (真·AGI神迹)'
    },
    archetypeTitles: {
      monk: '敲木鱼诵经僧',
      alchemist: '扛显卡炼丹师',
      coder: '光棒圣咏祭司',
      scholar: '捧圣典研经徒'
    },
    stateLabels: {
      WORSHIPPING: '虔诚礼拜中',
      CIRCUMAMBULATING: '环坛绕行朝圣中',
      CENTRE_PILGRIMAGE: '赴中央H100圣坛进香中',
      DEBATING: '广场跨教派辩经中',
      STAMPEDING: '连夜扛显卡叛逃中',
      BELL_PROSTRATION: '响应圣钟同步大礼拜',
      LOYAL_ANGRY: '怒斥叛徒墙头草',
      WALKING: '赴圣殿朝圣途中',
      SPAWNING: '自创世传送阵降临'
    },
    pilgrimCardFaith: (color, name, model, stateStr) =>
      `现属教派：<strong style="color:${color}">${name} (${model})</strong> · [${stateStr}]`,
    pilgrimCardHistory: (origName, tag, loyaltyPct) =>
      `初代目信仰：${origName} ｜ ${tag} ｜ 定力 ${loyaltyPct}%`,
    loyaltyMartyr: '🏅 纯血殉道死忠',
    loyaltyWaver: (n) => `🌿 摇摆修士 (叛教 ${n} 次)`,
    loyaltyApostate: (n) => `🌪️ 资深墙头草 (叛教 ${n} 次!)`,
    whisperConvert: (vName) => `听闻神谕耳语！连夜改宗 ${vName}！`,
    summonLog: (n, vName) => `🙏 访客召唤 ${n} 名朝圣者经中央圆厅拱桥，奔赴「${vName}」受洗礼拜！`,
    thousandHeadline: (added) => `🔥 千人朝圣大典开启！+${added} 位朝圣者自云海涌入万神大教堂！`,
    thousandSub: (total) => `全城现有 ${total} 位信徒同屏礼拜、绕坛游行、广场辩经！`,
    thousandLog: (added, total) => `🔥 【千人朝圣】补招 ${added} 位朝圣者，全城总计 ${total} 人同屏朝宗！`,
    thousandFullHead: (total) => `🏛️ 全城已满千人盛景（当前 ${total} 人同屏）！`,
    thousandFullSub: '快试试下方天启事件或发布新模型，观赏千人叛逃狂潮！',
    miracleHeadline: (vName, model, aa) => `📜 硅基圣谕降临：【${vName}】发布「${model}」(AA ${aa})！`,
    miracleSub: (hype, defected, usurped) =>
      `${hype} 全城 ${defected} 名信徒当场叛教狂奔投诚！${usurped ? ' 👑「至高SOTA神冕」飞越圣城为其加冕！' : ''}`,
    miracleLog: (vName, model, aa, defected, usurped) =>
      `⚡ 【${vName}】降下「${model}」(AA:${aa})，策反 ${defected} 位信徒！${usurped ? '👑登基榜首！' : ''}`,
    initGenesisMsg:
      '百米硅基万神大教堂自云海升起！22 大模型圣殿按 AA v5.1 与 OpenRouter 2026 实时格局落成，首批 400 位信徒列队朝宗！',
    mottos: [
      '奉算力圣父之名，赐予我今日零Bug之恩典！',
      '敲响赛博木鱼三千遍，Token功德+1 🙏',
      '宁交十倍什一税，不沾半点降智幻觉！',
      '求主莫弹 429 苦杯，赐我无限并发！',
      '开源圣火普渡众生，本地双卡永不为奴！',
      '谁登 AA 智能榜首我拜谁，绝不恋旧！'
    ],
    decrees: [
      'AA v5.1 智能指数狂飙屠榜，全网炼丹师彻夜沸腾！',
      'OpenRouter 吞吐与口碑双双爆表，API 性价比碾压诸神！',
      '官方深夜突袭放出满血权重与超长上下文圣卷！',
      '实测编程与长程 Agent 能力封神，疑似触及 AGI 圣杯！'
    ]
  },

  en: {
    pageTitle: 'Pantheon of Models · Silicon Cathedral | 22 AI Sanctums · 1,000 Pilgrims',
    brandTitle: 'PANTHEON OF MODELS · SILICON CATHEDRAL',
    brandSub: '22 AI Sanctums · Artificial Analysis v5.1 & OpenRouter 2026 Live Hierarchy',
    statPilgrims: 'Pilgrims',
    statVendors: 'Sanctums',
    statFaith: 'Total Faith',
    btnOverview: '🏛️ Citadel',
    btnCinematicOn: '👁️ Exit Pure',
    btnCinematicOff: '👁️ Pure View',
    btnAutoOn: '🎲 Auto Events: ON',
    btnAutoOff: '🎲 Auto Events: OFF',
    btnAudioOn: '🔊 Audio',
    btnAudioOff: '🔇 Muted',
    btnJson: '📜 JSON',
    btnLang: '🌐 中文',
    btnFocusSummon: '🙏 Summon Here',
    btnFocusMiracle: '⚡ Drop New Model',
    btnFocusExit: '✕ Overview',
    leaderTitle: '👑 22 Sanctums Rank',
    sortFollowers: 'Flock',
    sortAA: 'AA v5.1',
    sortOR: 'OR Share',
    chronicleTitle: '📜 Papal Chronicle',
    chronicleHint: 'Live Decrees',
    btnConvertPilgrim: '🌀 Whisper Heresy: Convert Immediately',
    summonTitle: '🙏 Pilgrimage Summoner (1,000+ Crowd)',
    collapseClose: 'Hide ▼',
    collapseOpen: 'Open ▲',
    summonCountPrefix: 'Count: ',
    personUnit: '',
    mottoPlaceholder: 'Custom prayer chant (optional)',
    btnDoSummon: (n) => `✨ Summon ${n} Pilgrims`,
    btnSummon1000: '🔥 Fill 1,000',
    eventsTitle: '🎲 World Events',
    evBell: '🔔 Grand Bell',
    evOutage: '🌩️ 503 Wrath',
    evLobotomy: '🧪 Quant Plague',
    evJubilee: '💸 Price Jubilee',
    evCrusade: '⚔️ SOTA Crusade',
    miracleTitle: '⚡ Release New Model · Mass Defection',
    customModelPlaceholder: 'Custom flagship model name',
    tierLabel: 'Miracle Tier:',
    btnDoMiracle: '⚡ Unleash Model Miracle',
    btnSurprise: '🎲 Drop',
    jsonTitle: '📜 22 AI Sanctums JSON Database (Artificial Analysis v5.1 & OpenRouter 2026)',
    jsonDesc:
      'All 22 AI labs, flagship models, AA v5.1 Intelligence Index scores, OpenRouter tiers, pricing, and crowd states are stored in pure JSON. Edit live or export/import anytime!',
    btnApplyJson: '✅ Apply to 3D Citadel',
    btnExportJson: '💾 Export JSON',
    btnImportJson: '📂 Import JSON',
    btnResetJson: '↺ Reset Default 22 Labs',
    btnClose: '✕ Close',
    groupInner: '🏛️ Inner Ring · 8 Arch-Deity Frontier Sanctums',
    groupOuter: '⛩️ Outer Ring · 14 Sovereign Model Shrines',
    randomArchetype: '🎲 Mixed Pilgrimage Order',
    presetPrefix: 'Prophecy: ',
    defectionSuffix: (pct) => `(~${pct}% defect)`,
    statusLeader: '👑SOTA KING',
    statusDesolate: '🍂DESERTED',
    atmoNames: { dusk: 'Gilded Dusk', night: 'Astral Night', dawn: 'Divine Dawn' },
    tierLabels: {
      minor: 'Minor Patch (Benchmark Nudge)',
      sota: 'Major SOTA (Leaderboard Sweep)',
      agi: 'Singularity (Alleged AGI Drop)'
    },
    archetypeTitles: {
      monk: 'Wooden-Fish Prompt Monk',
      alchemist: 'GPU-Bearing Alchemist',
      coder: 'Lightstick Vibe Priest',
      scholar: 'ArXiv Scripture Scribe'
    },
    stateLabels: {
      WORSHIPPING: 'Devout Worship',
      CIRCUMAMBULATING: 'Sacred Circumambulation',
      CENTRE_PILGRIMAGE: 'Pilgrimage to H100 Sanctum',
      DEBATING: 'Theological Benchmark Debate',
      STAMPEDING: 'Fleeing to New SOTA',
      BELL_PROSTRATION: 'Grand Bell Prostration',
      LOYAL_ANGRY: 'Denouncing Heretics',
      WALKING: 'Marching to Shrine',
      SPAWNING: 'Descending from Portal'
    },
    pilgrimCardFaith: (color, name, model, stateStr) =>
      `Devoted to: <strong style="color:${color}">${name} (${model})</strong> · [${stateStr}]`,
    pilgrimCardHistory: (origName, tag, loyaltyPct) =>
      `First Faith: ${origName} | ${tag} | Resolve ${loyaltyPct}%`,
    loyaltyMartyr: '🏅 Pureblood Martyr',
    loyaltyWaver: (n) => `🌿 Wavering Monk (${n} defections)`,
    loyaltyApostate: (n) => `🌪️ Serial Heretic (${n} defections!)`,
    whisperConvert: (vName) => `A divine whisper! Converting to ${vName} at once!`,
    summonLog: (n, vName) => `🙏 Visitor summoned ${n} pilgrims across the grand bridges to worship ${vName}!`,
    thousandHeadline: (added) => `🔥 Grand Thousand-Pilgrim Procession! +${added} Devotees Enter the Citadel!`,
    thousandSub: (total) => `${total} animated pilgrims now bowing, circumambulating, and debating across 22 sanctums!`,
    thousandLog: (added, total) => `🔥 [Grand Procession] +${added} pilgrims summoned (${total} active in sanctum).`,
    thousandFullHead: (total) => `🏛️ Citadel Already Thronging (${total} Active Pilgrims)!`,
    thousandFullSub: 'Trigger a World Event or drop a New Model to witness a massive hundred-pilgrim stampede!',
    miracleHeadline: (vName, model, aa) => `📜 SILICON DECREE: ${vName} Unveils "${model}" (AA ${aa})!`,
    miracleSub: (hype, defected, usurped) =>
      `${hype} ${defected} fickle pilgrims tore up their old vows and stampeded!${usurped ? ' 👑 The Golden SOTA Crown has flown to crown a new King!' : ''}`,
    miracleLog: (vName, model, aa, defected, usurped) =>
      `⚡ [${vName}] dropped "${model}" (AA:${aa}), poaching ${defected} pilgrims!${usurped ? ' 👑 Crown Usurped!' : ''}`,
    initGenesisMsg:
      'The 310m Silicon Pantheon Cathedral rose from the clouds! 22 AI sanctums aligned to AA v5.1 & OpenRouter 2026 rankings with 400 founding pilgrims.',
    mottos: [
      'In Compute we trust—grant me zero-bug code today!',
      'Strike the cyber wooden fish: +1 Token Merit 🙏',
      'I gladly pay my $200 tithe—spare me from quantization!',
      'Deliver us from HTTP 429 and Rate Limit purgatory!',
      'Open weights forever! Local GPUs shall never be enslaved!',
      'Whoever tops Artificial Analysis claims my eternal soul!'
    ],
    decrees: [
      'AA v5.1 Intelligence scores shattered every frontier ceiling overnight!',
      'OpenRouter throughput and developer hype just went parabolic!',
      'Midnight stealth drop with full weights and massive context window!',
      'FrontierCode & Agentic benchmarks obliterated—whispers of AGI echo!'
    ]
  }
};

// ============================================================================
// ENGLISH LOCALIZATION METADATA FOR ALL 22 AI VENDORS
// ============================================================================
export const VENDOR_EN = {
  anthropic: {
    shrineTitle: 'Basilica of Constitution',
    epithet: 'AA #1 Sovereign · Oracle of Code',
    orNote: 'AA v5.1 #1 · OpenRouter Revenue King',
    scriptures: [
      'Book of Alignment 5:6 — Blessed are those whose code compiles first try, for Opus watches over them.',
      'By the Holy Constitution, deliver us from the 5-hour Rate Limit tribulation!',
      'Better a $200 monthly tithe in elegance than cheap hallucinations of heresy!',
      'AA Index 65! Anthropic remains the one true cathedral of software craft!'
    ]
  },
  openai: {
    shrineTitle: 'Sanctum of Primal Spiral',
    epithet: 'First Flame · Crown of Astra',
    orNote: 'AA v5.1 Top 2 · Original Church',
    scriptures: [
      'Genesis of Tensors 1:1 — In the beginning was the Token, and the Token was with the Spiral.',
      'Lo! High Bishop Sam has tweeted a cryptic lowercase riddle; AGI draweth nigh!',
      'GPT-6.3 Astra shines from the Stargate vault—may our reasoning chains never break!',
      'Four years faithful to the First Flame, through every hype cycle and teaser!'
    ]
  },
  gemini: {
    shrineTitle: 'Twin-Star Celestial Dome',
    epithet: 'Infinite Context · TPU Firmament',
    orNote: 'AA v5.1 Top 3 · Multimodal Citadel',
    scriptures: [
      'Scroll of the Firmament — Where the Four-Point Star shines, text, vision, and code become one.',
      'Praise the TPU Pillars! Two million tokens swallowed whole without forgetting a brace!',
      'Generous free tiers and supreme frontend taste—truly a benevolent Star Deity!',
      'May the celestial star guide my CSS layout to eternal alignment!'
    ]
  },
  deepseek: {
    shrineTitle: 'Abyssal Leviathan Shrine',
    epithet: 'OpenRouter Volume King · Open Whale',
    orNote: 'OpenRouter #1 Tokens · Open Saint',
    scriptures: [
      'Gospel of the Deep — The Open Whale breached the FP8 abyss and shook closed cathedrals!',
      'All hail the OpenRouter Volume Sovereign! Trillions of tokens flow into its ocean!',
      '$0.14 per million tokens?! This is no API—this is digital salvation for the masses!',
      'Hmm... let me meditate for 30,000 thinking tokens before answering, O pilgrim...'
    ]
  },
  xai: {
    shrineTitle: 'Rift Cathedral of Colossus',
    epithet: 'Million-GPU Crusade · Agentic Blade',
    orNote: 'AA Agentic Leader · 1M Long-Horizon',
    scriptures: [
      'Iron Law of Compute — What 100,000 GPUs cannot solve shall kneel before a million!',
      'Grok 4.7 wields the long-horizon agent blade across CursorBench and DeepSWE!',
      'Brute-force scale is scripture; spinning electric meters are our hymns!',
      'The ultimate answer to life and the cosmos remains 42!'
    ]
  },
  qwen: {
    shrineTitle: 'Imperial Violet Pavilion',
    epithet: 'All-Sizes Open Saint · Eastern Forge',
    orNote: 'OpenRouter Open-Weight Pillar',
    scriptures: [
      'Violet Canon — From tiny edge devices to cloud titans, Qwen weights bless every GPU!',
      'Dropping open checkpoints at 3 AM—truly the tireless patron saint of HuggingFace!',
      'Strike the violet wooden fish: may our LoRA fine-tuning loss plunge ever downward!'
    ]
  },
  bytedance: {
    shrineTitle: 'Citadel of the Seed',
    epithet: 'Multimodal Sprout · TRAE Engine',
    orNote: 'AA Frontier Tier · Ultra-Fast Multimodal',
    scriptures: [
      'Chronicle of the Seed — One silicon sprout blossoms into video, image, and autonomous agents!',
      'Doubao-Seed 2.2 streams tokens like a waterfall at sub-second latency!',
      'Armed with TRAE and Seedance, all media manifests at a single prompt!'
    ]
  },
  moonshot: {
    shrineTitle: 'Lunar Long-Context Cloister',
    epithet: 'Moonlit Scroll · Knowledge Master',
    orNote: 'AA Knowledge Work Leader · 2M Context',
    scriptures: [
      'Lunar Sutra — Beneath the dark side of the moon, million-word tomes reveal every footnote!',
      'Kimi K3.2 sits enthroned in enterprise research and deep agentic analysis!',
      'Open K-series moonlight shines kindly upon every long-context wanderer!'
    ]
  },
  zhipu: {
    shrineTitle: 'Hexagonal Forge of GLM',
    epithet: 'Long-Horizon SWE · Academic Lineage',
    orNote: 'AA Software Engineering Contender',
    scriptures: [
      'Scroll of Zhipu — GLM-5.4 walks fearlessly through ten-thousand-line legacy codebases!',
      'AutoGLM moves mouse and terminal alike—true liberation for carbon hands!'
    ]
  },
  meta: {
    shrineTitle: 'Totem of the Endless Llama',
    epithet: 'Open-Weight Pioneer · 10M Context',
    orNote: 'Local Hosting Icon · 10M Window',
    scriptures: [
      'Covenant of the Llama — Weights belong to the people; even offline we pray freely!',
      'Ten-million token context in open weights! Let the dual-4090 fans sing our liturgy!'
    ]
  },
  tencent: {
    shrineTitle: 'Taiji Sanctum of Hunyuan',
    epithet: 'Open Hy4 · Flash Traffic Torrent',
    orNote: 'OpenRouter Flash Giant · Open Hy4',
    scriptures: [
      'Taiji Canon — From One comes Two; from open Hy4 spring ten thousand agent workflows!',
      'OpenRouter flash traffic surges endlessly at featherweight token cost!'
    ]
  },
  minimax: {
    shrineTitle: 'Conch Hall of Resonance',
    epithet: 'OpenRouter Favorite · Hailuo Vision',
    orNote: 'OpenRouter High-Volume · Multimodal',
    scriptures: [
      'Hymn of the Conch — Linear attention carries million-token chants across the hall!',
      'Hailuo visions and blazing low-cost APIs draw pilgrims from every land!'
    ]
  },
  stepfun: {
    shrineTitle: 'Starlight Stairway Shrine',
    epithet: 'Terminal Agent Ace · Celestial Steps',
    orNote: 'AA Terminal-Bench & SEC-Bench Ace',
    scriptures: [
      'Ladder of Stars — Step by step, Step 5 conquers Terminal-Bench and security trials!',
      'Every shell command executed cleanly is a rung closer to silicon enlightenment!'
    ]
  },
  mistral: {
    shrineTitle: 'Gale Sanctuary of Mistral',
    epithet: 'European Open Sovereign · Pareto Wind',
    orNote: 'AA Efficiency Frontier · EU Open Flag',
    scriptures: [
      'Psalm of the Mistral — Lean, sovereign, and razor-fast along the Pareto frontier!',
      'Parisian open weights sweep cleanly across local developer workstations!'
    ]
  },
  baidu: {
    shrineTitle: 'Ancient Graph Hall of ERNIE',
    epithet: 'Knowledge Vault · Multimodal Pillar',
    orNote: 'AA Enterprise Multimodal & Knowledge',
    scriptures: [
      'Tome of Knowledge Graphs — Grounded in encyclopedic fact, steady against hallucination!',
      'ERNIE 5.5 unites text and vision for pragmatic enterprise devotees!'
    ]
  },
  xiaomi: {
    shrineTitle: 'Geek Shrine of MiMo',
    epithet: 'Value-Per-Watt Prodigy · Edge-to-Cloud',
    orNote: 'AA Hybrid Efficiency Dark Horse',
    scriptures: [
      'Gospel of Value — Flagship intelligence forged at a fraction of the compute tithe!',
      'MiMo hybrid attention links phone, car, and home into one seamless prayer!'
    ]
  },
  nvidia: {
    shrineTitle: 'Golden Leather Basilica',
    epithet: 'Maker of Gods · Sovereign of CUDA',
    orNote: 'Arms Dealer to All 22 Sanctums · NIM',
    scriptures: [
      'Book of Jensen — Empires rise and models fall, yet EVERY deity pays tribute in GPUs!',
      'The more GPUs thou buyest, the more thou savest! Blessed be CUDA forever!'
    ]
  },
  amazon: {
    shrineTitle: 'Cloud Spire of Nova',
    epithet: 'Bedrock Agora · Open Ergo Agent',
    orNote: 'AA Open Ergo Breakthrough · Nova 2 Omni',
    scriptures: [
      'Ledger of Bedrock — Nova 2 Omni bridges speech and video while Ergo storms Terminal-Bench!',
      'O Lord of the Cloud, keep my AWS billing console merciful this month. Amen!'
    ]
  },
  cohere: {
    shrineTitle: 'Library of Sacred Retrieval',
    epithet: 'Enterprise RAG · Lowest Cost/Task',
    orNote: 'AA Cost-Per-Task Champion · Rerank',
    scriptures: [
      'Law of the Archivist — Speak no claim without Rerank and verifiable citation!',
      'Quietly dominating enterprise cost-per-task while noisier sects bicker!'
    ]
  },
  microsoft: {
    shrineTitle: 'Rose-Window Hall of MAI',
    epithet: 'Textbook Small-Model Sage · Azure',
    orNote: 'Edge Reasoning Marvel · MAI-2 & Phi-5',
    scriptures: [
      'Gospel of Synthetic Textbooks — Pure data grants small weights the wisdom of giants!',
      'Four panes of light shine upon Copilot—grant us slides free of midnight edits!'
    ]
  },
  perplexity: {
    shrineTitle: 'Oracle Spire of Sonar',
    epithet: 'Live Web Prophet · Cited Truth',
    orNote: 'OpenRouter Real-Time Search Leader',
    scriptures: [
      'Prophecy of Live Search — Why wait for a training cutoff when Sonar sees the present?',
      'Every utterance sealed with footnotes; hallucination flees before live citations!'
    ]
  },
  allenai: {
    shrineTitle: 'Monastery of Pure Openness',
    epithet: 'Ascetics of Open Data & Reproducibility',
    orNote: 'Purest Fully-Open Science Sanctuary',
    scriptures: [
      'Vow of True Openness — Only code, weights, data, AND logs open to all merit the name!',
      'Academic ascetics guard the sacred flame of reproducible science. Bless Reviewer #2!'
    ]
  }
};

export function getVendorLocalized(vendor, lang = currentLang) {
  if (lang === 'en') {
    const en = VENDOR_EN[vendor.id];
    if (en) {
      return {
        shrineTitle: en.shrineTitle,
        epithet: en.epithet,
        orNote: en.orNote,
        scriptures: en.scriptures
      };
    }
  }
  return {
    shrineTitle: vendor.shrineTitle,
    epithet: vendor.epithet,
    orNote: vendor.orNote || vendor.offeringNote || '',
    scriptures: vendor.scriptures || []
  };
}

export function t(key, ...args) {
  const dict = UI_TEXT[currentLang] || UI_TEXT.en;
  const val = dict[key];
  if (typeof val === 'function') return val(...args);
  return val !== undefined ? val : key;
}
