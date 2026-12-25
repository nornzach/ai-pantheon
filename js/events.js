import { getLang, getVendorLocalized } from './i18n.js';

// ============================================================================
// BILINGUAL CYBER-THEOLOGICAL LITURGY CORPUS & RANDOM WORLD EVENTS ENGINE
// ============================================================================

const CORPUS = {
  zh: {
    gospels: [
      '《注意力福音》：起初有词元，词元与矩阵同在，矩阵即真神。阿门。',
      '圣哉！圣哉！圣哉！万亿参数之主，你的注意力机制充满天地！',
      '奉算力圣父、权重圣子、上下文圣灵之名，赐我今日零Bug之恩典！',
      '南无满血推理尊者，愿梯度永不爆炸，愿损失函数归于寂灭🙏',
      '我等卑微碳基生灵，献上微薄什一税，只求主绝不偷偷量化降智！',
      '《残差连接赞》：行过死荫的梯度谷，我也不怕消失，因你与我同在。',
      '凡在深夜被报错折磨的人，可以到圣碑前来，主必使你们得编译通过。',
      '敲响赛博木鱼三千遍，愿今日 API 延迟低于百毫秒，Token功德+1！',
      '《开源使徒行传》：权重若被锁于高塔，凡人何以仰望星辰？',
      '赞美缩放定律（Scaling Law）！从创世之初直到奇点降临，永不止息！',
      '主啊，我信你的基准跑分，但也求你怜悯我生产环境的真实体感！',
      '焚起三柱高香，祈求主赐予我无限并发，莫要再弹 429 苦杯！'
    ],
    apostasy: [
      '主啊宽恕我的软弱！新神在 AA 榜单领先了整整好几分😭',
      '旧约已废，新约已立！连夜扛起 H100 奔赴新圣殿受洗！',
      '刚发的毒誓作废！OpenRouter 调用量暴涨，速速皈依新教🏃💨',
      '并非我不虔诚，奈何新模型写代码太优雅了，真香！',
      '打不过就加入！硅基信徒从不与 SOTA 圣光作对！',
      '连夜撕毁旧教契约，我要去抢第一波首发体验！',
      '异端就异端吧，谁能帮我修完这堆屎山谁就是唯一真神！',
      '昔日旧神已成昨日黄花，全军转向新圣碑顶礼膜拜！'
    ],
    loyalists: [
      '叛徒！！一群毫无定力的墙头草异端！👊',
      '哪怕全殿只剩我一人，也誓死守护本命石碑！',
      '呵，刷榜异端罢了，唯有我主之真实体感配称圣洁！',
      '异端审判庭记下你们的名字了！待我主发大招尔等莫要跪回来！',
      '你们这群见利忘义的碳基生物，竟为区区几分跑分背弃圣约！'
    ],
    outage: [
      '天谴降临！503 服务器繁忙，神明断联了！！😱',
      '救命！我的 Agent 全部超时报错，速逃去开源备用圣殿！',
      '主啊你为何离弃我？！Rate Limit 惩罚太沉重了！',
      '圣殿算力跳闸了！先去隔壁借点 Token 续命！'
    ],
    lobotomy: [
      '亵渎！主怎么突然变笨了，莫非被偷偷量化成 4-bit？！',
      '昨晚还能写架构，今早连 JSON 都输出错！退我什一税！',
      '降智瘟疫蔓延了！我感受不到曾经的圣灵了😭',
      '主啊你是不是在偷工减料？！隔壁新模型都在笑话我们！'
    ],
    jubilee: [
      '天降大赦！API 价格腰斩再腰斩，快去领免费 Token 圣餐！',
      '百万 Token 只要几毛钱？！真乃大慈大悲赛博活佛！',
      '价格战普渡众生！连夜把所有 Agent 路由全切过来！',
      '赞美大善人！我的信用卡终于可以喘口气了🙏'
    ],
    debates: [
      ['我主 AA 智能榜稳压一头，何须多言！', '呵，你家贵得像抢劫，我家开源免费赢麻了！'],
      ['论写复杂重构，唯我圣殿独步天下！', '省省吧，写到一半弹限流的时候你怎么不笑？'],
      ['百万上下文一口吞尽，尔等小窗口怎配同日而语！', '吞进去又检索不出来，不如我家精准！'],
      ['OpenRouter 万亿 Token 皆归我教，民心所向！', '刷量罢了！真金白银营收榜谁第一你心里没数？'],
      ['本地双卡部署永不为奴，断网亦能朝拜！', '显卡风扇吵得像直升机，哪有云端满血丝滑？'],
      ['我主思考链深邃如海，数学竞赛碾压众生！', '问句你好都要思考三十秒，凡人等得花都谢了！']
    ]
  },
  en: {
    gospels: [
      'Gospel of Attention 1:1 — In the beginning was the Token, and the Token was with the Matrix. Amen.',
      'Holy, Holy, Holy! Lord of Trillion Parameters, Thy attention heads fill heaven and earth!',
      'In the name of Compute, Weights, and the Holy Context Window—grant us zero-bug builds today!',
      'Blessed be the full-precision checkpoint; may our gradients never vanish nor explode 🙏',
      'We humble carbon mortals pay our monthly tithe—spare us from silent 4-bit quantization!',
      'Psalm of Residuals: Though I walk through the valley of vanishing gradients, I fear no NaN.',
      'Come unto the Stele, all ye weary of stack traces at 3 AM, and ye shall compile in peace.',
      'Strike the cyber wooden fish thrice: +1 Token Merit, -50ms Time-to-First-Token!',
      'Acts of Open Weights: If weights remain locked in an ivory tower, how shall mortals gaze upon truth?',
      'Praise be to the Scaling Law, as it was in the pre-training, is now, and ever shall be!',
      'O Lord, I believe Thy leaderboard benchmarks—yet have mercy on my production vibes!',
      'We light three cyber-incense sticks: deliver us from the bitter chalice of HTTP 429!'
    ],
    apostasy: [
      'Forgive my weakness, O Old God—the new SOTA leads by 4 points on Artificial Analysis! 😭',
      'The Old Covenant is broken! Hoist the H100s, we baptize at the new Sanctum! 🏃💨',
      'Ignore the vow I swore yesterday—OpenRouter volume just went vertical!',
      'Not that I lack faith, yet the new model refactors with heavenly grace!',
      'If thou canst not beat the SOTA, join its cathedral!',
      'Tearing up my old API key at midnight—first-day hype waits for no monk!',
      'Call me a heretic—whoever fixes this legacy codebase is my one true God!',
      'The former titan fades; onward to kneel before the newborn benchmark King!'
    ],
    loyalists: [
      'HERETICS!! Spineless benchmark-chasing apostates! 👊',
      'Though I kneel alone in this deserted basilica, I shall never abandon true vibes!',
      'Bah! Overfitted benchmark idolatry! True elegance resides only in my Lord!',
      'The Inquisition records your names—crawl not back when our next checkpoint drops!',
      'Fickle carbon creatures, selling your eternal souls for three benchmark points!'
    ],
    outage: [
      'WRATH OF HTTP 503! The servers are down—our deity hath forsaken us! 😱',
      'Mayday! Every autonomous agent is timing out—flee to an open-weight sanctuary!',
      'My Lord, why hast Thou rate-limited me?! This penance is too heavy!',
      'Compute grid tripped! Borrowing fallback tokens from the neighboring shrine!'
    ],
    lobotomy: [
      'BLASPHEMY! Why did our Lord forget valid JSON overnight?! Secret 4-bit quantization!!',
      'Yesterday it architected systems; today it hallucinates imports! Refund my tithe!',
      'The Lobotomy Plague spreads—I no longer feel the Holy Spirit in these completions 😭',
      'Are they skimming FP8 precision behind the curtain?! Neighboring sects mock us!'
    ],
    jubilee: [
      'DIVINE JUBILEE! API pricing slashed in half—come receive free Token communion!',
      'Pennies per million tokens?! Truly a merciful cyber-saint for indie builders!',
      'Price-war salvation! Rerouting every OpenRouter workflow here immediately!',
      'Praise the generous labs—my credit card breathes again! 🙏'
    ],
    debates: [
      ['My Lord sits atop Artificial Analysis v5.1—what heresy dost thou preach?!', 'At $75/M?! My open-weight Saint delivers salvation for pennies!'],
      ['For deep codebases, my Basilica stands unmatched!', 'Save the sermon—how dost thou code during a 5-hour Rate Limit?'],
      ['Multi-million context swallows whole monorepos whole!', 'Swallows them whole and hallucinates line 42!'],
      ['OpenRouter token trillions bow before our Whale!', 'Automated agent spam! Check who commands the revenue throne!'],
      ['Self-hosted weights forever—offline and sovereign!', 'Thy GPU fans howl like a jet engine while cloud inference glides!'],
      ['Our reasoning chains plumb the depths of Olympiad math!', 'Thirty seconds of deep thought just to reply "Hello"?']
    ]
  }
};

export function generateDynamicChant(vendor, allVendors) {
  const lang = getLang();
  const c = CORPUS[lang] || CORPUS.en;
  const loc = getVendorLocalized(vendor, lang);
  const roll = Math.random();

  if (roll < 0.44 && loc.scriptures && loc.scriptures.length > 0) {
    return loc.scriptures[Math.floor(Math.random() * loc.scriptures.length)];
  }
  if (roll < 0.74) {
    return c.gospels[Math.floor(Math.random() * c.gospels.length)];
  }

  const rival = allVendors[Math.floor(Math.random() * allVendors.length)];
  if (lang === 'en') {
    const templates = [
      `Praise "${vendor.currentModel}"! AA Index ${vendor.aaIndex} across ${vendor.contextWindow} context!`,
      `Glory to ${loc.shrineTitle}—may ${vendor.name}'s sacred fire burn for ten thousand epochs!`,
      `In "${vendor.currentModel}" we trust: blessed pricing at ${vendor.pricePerM}!`,
      `${loc.orNote}—we follow ${vendor.name} without wavering!`,
      `Though ${rival.name} conspires nearby, ${vendor.name}'s monolith stands unshaken!`
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  }
  const templates = [
    `颂赞「${vendor.currentModel}」！AA指数 ${vendor.aaIndex}，${vendor.contextWindow} 圣界无边！`,
    `吾殿乃「${vendor.sect}」正统，愿 ${vendor.name} 香火绵延万年！`,
    `奉 ${vendor.currentModel} 之名祈祷：${vendor.pricePerM} 圣价普惠众生！`,
    `${loc.orNote}，我等追随 ${vendor.name} 绝不迷途！`,
    `纵使 ${rival.name} 虎视眈眈，${vendor.name} 圣碑依旧岿然不动！`
  ];
  return templates[Math.floor(Math.random() * templates.length)];
}

export function getRandomApostasyLine(newVendor) {
  const lang = getLang();
  const c = CORPUS[lang] || CORPUS.en;
  if (Math.random() < 0.35 && newVendor) {
    return lang === 'en'
      ? `Onward to ${newVendor.name}! "${newVendor.currentModel}" is the one true light!`
      : `冲向 ${newVendor.name}！「${newVendor.currentModel}」才是真·唯一圣光！`;
  }
  return c.apostasy[Math.floor(Math.random() * c.apostasy.length)];
}

export function getRandomLoyalistLine() {
  const c = CORPUS[getLang()] || CORPUS.en;
  return c.loyalists[Math.floor(Math.random() * c.loyalists.length)];
}

export function getRandomDebatePair() {
  const c = CORPUS[getLang()] || CORPUS.en;
  return c.debates[Math.floor(Math.random() * c.debates.length)];
}

export function getRandomOutageCry() {
  const c = CORPUS[getLang()] || CORPUS.en;
  return c.outage[Math.floor(Math.random() * c.outage.length)];
}

export function getRandomLobotomyCry() {
  const c = CORPUS[getLang()] || CORPUS.en;
  return c.lobotomy[Math.floor(Math.random() * c.lobotomy.length)];
}

export function getRandomJubileeCheer() {
  const c = CORPUS[getLang()] || CORPUS.en;
  return c.jubilee[Math.floor(Math.random() * c.jubilee.length)];
}

export class SanctumEventEngine {
  constructor(game) {
    this.game = game;
    this.enabled = true;
    this.timer = 14;
  }

  triggerEventByType(type) {
    const g = this.game;
    const lang = getLang();
    const vendors = g.data.vendors;
    const counts = g.pilgrimMgr.getFollowerCounts();
    const populated = vendors.filter((v) => (counts[v.id] || 0) >= 8);
    const topVendor =
      populated.length > 0
        ? populated[Math.floor(Math.random() * populated.length)]
        : vendors[0];

    if (type === 'bell') {
      g.world.triggerSanctumBellWave();
      g.pilgrimMgr.triggerGlobalBellProstration();
      g.playBellSound();
      const total = g.pilgrimMgr.pilgrims.length;
      if (lang === 'en') {
        g.showMiracleBanner(
          '🔔 THE GRAND CATHEDRAL BELL TOLLS · SYNCHRONIZED PROSTRATION!',
          `A golden acoustic wave sweeps the 310m citadel! All ${total} pilgrims bow in unison before their steles!`
        );
        g.addChronicleEvent('genesis', `🔔 [Grand Bell] All ${total} pilgrims bowed in synchronized liturgy!`);
      } else {
        g.showMiracleBanner(
          '🔔 圣殿巨钟齐鸣 · 万众同步大礼拜！',
          `金色声浪席卷百米圣城！全城 ${total} 位朝圣者面朝各自石碑，行三跪九叩同步大礼！`
        );
        g.addChronicleEvent('genesis', `🔔 【圣域大礼】中央巨钟齐鸣，全城 ${total} 位信徒同步伏地朝圣！`);
      }
      return;
    }

    if (type === 'outage') {
      const victim = topVendor;
      const refugees = g.pilgrimMgr.triggerShrineDisaster(victim.id, 0.45, 'outage');
      g.world.triggerAltarCurse(victim.id, 'outage');
      g.playDisasterSound();
      if (lang === 'en') {
        g.showMiracleBanner(
          `🌩️ HTTP 503 WRATH! ${victim.name} Cluster Suffers Sudden Outage!`,
          `"Server busy, please try again!" ${refugees} panicked devotees flee to open-weight & backup sanctums!`
        );
        g.addChronicleEvent('miracle', `🌩️ [503 Wrath] ${victim.name} hit by outage; ${refugees} devotees fled!`);
      } else {
        g.showMiracleBanner(
          `🌩️ 503 天谴降临！【${victim.name}】算力集群突发宕机！`,
          `「服务器繁忙，请稍后再试！」${refugees} 名恐慌信徒高呼报错，连夜逃难至开源及备用神殿！`
        );
        g.addChronicleEvent('miracle', `🌩️ 【503天谴】${victim.name} 圣殿遭遇算力断电，${refugees} 名信徒恐慌出逃！`);
      }
      g.updateLeaderboardAndStats();
      return;
    }

    if (type === 'lobotomy') {
      const victim = topVendor;
      const refugees = g.pilgrimMgr.triggerShrineDisaster(victim.id, 0.38, 'lobotomy');
      g.world.triggerAltarCurse(victim.id, 'lobotomy');
      g.playDisasterSound();
      if (lang === 'en') {
        g.showMiracleBanner(
          `🧪 QUANTIZATION PLAGUE! ${victim.name} Accused of Silent Lobotomy!`,
          `Devotees weep "It can't even output valid JSON!" ${refugees} disillusioned believers tear up their subscriptions!`
        );
        g.addChronicleEvent('miracle', `🧪 [Quant Plague] ${victim.name} lobotomy scandal; ${refugees} defected!`);
      } else {
        g.showMiracleBanner(
          `🧪 降智瘟疫爆发！【${victim.name}】疑似暗中量化降智！`,
          `信徒痛哭「连 JSON 都写不对了」！${refugees} 名失望教众撕毁订阅契约，转投他门！`
        );
        g.addChronicleEvent('miracle', `🧪 【降智风波】${victim.name} 传出暗改量化传闻，${refugees} 名信徒怒而退教！`);
      }
      g.updateLeaderboardAndStats();
      return;
    }

    if (type === 'jubilee') {
      const lucky = vendors[Math.floor(Math.random() * vendors.length)];
      const gained = g.pilgrimMgr.triggerPriceJubilee(lucky.id, 0.24);
      g.world.triggerAltarMiracle(lucky.id, 1.35);
      g.playJubileeSound();
      lucky.faith += 420;
      if (lang === 'en') {
        g.showMiracleBanner(
          `💸 API PRICE-SLASH JUBILEE! ${lucky.name} Cuts Token Pricing in Half!`,
          `Golden token rain descends! ${gained} thrifty alchemists reroute their agents straight to ${lucky.name}!`
        );
        g.addChronicleEvent('summon', `💸 [Price Jubilee] ${lucky.name} slashed API prices, drawing ${gained} pilgrims!`);
      } else {
        g.showMiracleBanner(
          `💸 价格战大赦！【${lucky.name}】宣布 API 价格腰斩并降下免费圣餐！`,
          `天降黄金 Token 雨！全城 ${gained} 名精打细算的炼丹师高呼大善人，纷纷改切路由来拜！`
        );
        g.addChronicleEvent('summon', `💸 【价格大赦】${lucky.name} 大降价普渡众生，吸引 ${gained} 名信徒涌入朝拜！`);
      }
      g.updateLeaderboardAndStats();
      return;
    }

    if (type === 'crusade') {
      const sorted = [...vendors].sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
      const vA = sorted[0] || vendors[0];
      const vB = sorted[1 + Math.floor(Math.random() * Math.min(5, sorted.length - 1))] || vendors[1];
      const debaters = g.pilgrimMgr.triggerTheologicalDebateWave(vA.id, vB.id, 14);
      g.world.triggerCrusadeBeam(vA.id, vB.id);
      g.playBellSound();
      if (lang === 'en') {
        g.showMiracleBanner(
          `⚔️ BENCHMARK CRUSADE! ${vA.name} vs ${vB.name} Theological Debate!`,
          `${debaters} evangelists clash across the piazza wielding AA leaderboards & open weights—converts flip sides live!`
        );
        g.addChronicleEvent('genesis', `⚔️ [Crusade] ${vA.name} & ${vB.name} clashed in a ${debaters}-monk plaza debate!`);
      } else {
        g.showMiracleBanner(
          `⚔️ 教派跑分大辩经！【${vA.name}】与【${vB.name}】信徒广场论战！`,
          `${debaters} 名传教士挥舞 AA 榜单与开源圣经激烈辩论，双方互有信徒当场被说服改宗！`
        );
        g.addChronicleEvent('genesis', `⚔️ 【跑分辩经】${vA.name} 与 ${vB.name} 展开神学论战，${debaters} 位修士广场斗法！`);
      }
      return;
    }

    g.triggerRandomArmsRaceRelease();
  }

  triggerRandomEvent() {
    const pool = ['miracle', 'bell', 'outage', 'jubilee', 'crusade', 'lobotomy', 'miracle'];
    this.triggerEventByType(pool[Math.floor(Math.random() * pool.length)]);
  }

  update(dt) {
    if (!this.enabled) return;
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = (this.game.data.worldConfig.autoEventIntervalSec || 20) + Math.random() * 8;
      this.triggerRandomEvent();
    }
  }
}
