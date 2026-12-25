import * as THREE from 'three';
import { getLang } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';
import {
  buildSculptedTimelineLectern,
  buildSculptedTowerOfBabel
} from './sculpts.js?v=10.0.0';

// ============================================================================
// ACT II — POETIC SYMBOLIC ARCHITECTURE & LIVING ATMOSPHERE (ROUNDS 6–10)
//   Round 6: 🗼 Dynamic Horizon Silicon Tower of Babel (scales live 38m → 220m!)
//   Round 7: ⏳ 1950→2026 Walkable AI Timeline Promenade (8 Pentatonic Glass Tablets!)
//   Round 8: 🌌 3 "Hallucination Mirage" Floating Isles (dissolve & apologize on gaze/approach!)
//   Round 9: 🎻 Adaptive Spatial Biome Soundscape Driver
//   Round 10: 🕯️ Cyber Sky-Lantern Night Vigil (floating warm golden devotion lanterns!)
// ============================================================================

export const AI_TIMELINE_EVENTS = [
  {
    id: 't1950',
    year: '1950',
    zhTitle: '图灵 · 模仿游戏',
    enTitle: 'Turing · Imitation Game',
    zhQuote: '「机器能思考吗？」——艾伦·图灵在一页论文里埋下整个硅基文明的种子。',
    enQuote: '"Can machines think?" — Alan Turing planted the seed of silicon civilization.'
  },
  {
    id: 't1956',
    year: '1956',
    zhTitle: '达特茅斯会议',
    enTitle: 'Dartmouth Workshop',
    zhQuote: '十位学者在夏日草坪上正式命名了「Artificial Intelligence」，以为一个夏天就能搞定。',
    enQuote: 'Ten scholars coined "Artificial Intelligence", believing one summer would solve it.'
  },
  {
    id: 't1997',
    year: '1997',
    zhTitle: '深蓝击败卡斯帕罗夫',
    enTitle: 'Deep Blue vs. Kasparov',
    zhQuote: '人类棋王第一次在 64 格棋盘上感到了来自硅晶片的深寒凝视。',
    enQuote: 'Humanity\'s chess champion felt the cool gaze of silicon logic for the first time.'
  },
  {
    id: 't2012',
    year: '2012',
    zhTitle: 'AlexNet · 双卡 GTX 580',
    enTitle: 'AlexNet · Twin GTX 580s',
    zhQuote: '两张游戏显卡点燃了深度学习的普罗米修斯之火，显卡从此成为圣器。',
    enQuote: 'Two gaming GPUs lit the Promethean flame of Deep Learning forever.'
  },
  {
    id: 't2016',
    year: '2016',
    zhTitle: 'AlphaGo 第 37 手',
    enTitle: 'AlphaGo · Move 37',
    zhQuote: '五路肩冲惊艳世人——机器第一次下出了超越两千年人类直觉的「神之一手」。',
    enQuote: 'A fifth-line shoulder hit—the first machine move that transcended millennia of intuition.'
  },
  {
    id: 't2017',
    year: '2017',
    zhTitle: 'Attention Is All You Need',
    enTitle: 'Attention Is All You Need',
    zhQuote: '八位作者写下 Transformer 圣经，万模朝宗的建筑基石就此奠定。',
    enQuote: 'Eight authors penned the Transformer scripture—the foundation of all 22 shrines.'
  },
  {
    id: 't2022',
    year: '2022',
    zhTitle: 'ChatGPT 寒武纪大爆发',
    enTitle: 'ChatGPT Cambrian Moment',
    zhQuote: '对话窗口第一次向全人类敞开，一个亿人彻夜与光标后的灵魂交谈。',
    enQuote: 'A blinking cursor opened to 100 million mortals who spoke into the night.'
  },
  {
    id: 't2026',
    year: '2026',
    zhTitle: '万模朝宗 · 百花齐放',
    enTitle: '2026 · Pantheon of Models',
    zhQuote: '开源与闭源同辉，人类与硅基在百米大教堂里共同书写智能的新纪元。',
    enQuote: 'Open weights and frontier sanctuaries shine together in the Silicon Cathedral.'
  }
];

function createBabelRuneBandTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 128);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
  ctx.fillRect(0, 16, 1024, 96);
  ctx.strokeStyle = '#f5cc6c';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 18, 1024, 92);
  ctx.fillStyle = '#fde68a';
  ctx.font = '700 30px monospace';
  ctx.fillText('01001001  Attention(Q,K,V)  道可道非常道  def think():  Σwᵢxᵢ  COGITO ERGO SUM  ', 16, 76);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTimelineTabletTexture(ev) {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#070b18';
  ctx.fillRect(0, 0, 384, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
  g.addColorStop(0.5, 'rgba(245, 204, 108, 0.08)');
  g.addColorStop(1, 'rgba(56, 189, 248, 0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(10, 10, 364, 492);
  ctx.strokeStyle = '#f5cc6c';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 360, 488);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#38bdf8';
  ctx.font = '900 72px Georgia, serif';
  ctx.fillText(ev.year, 192, 128);

  ctx.fillStyle = '#fef3c7';
  ctx.font = '800 28px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(ev.zhTitle, 192, 194);

  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 18px -apple-system, sans-serif';
  ctx.fillText(ev.enTitle, 192, 232);

  // Word-wrap Chinese quote
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 20px "PingFang SC", sans-serif';
  const chars = Array.from(ev.zhQuote);
  let line = '';
  let y = 296;
  for (let i = 0; i < chars.length; i++) {
    const test = line + chars[i];
    if (ctx.measureText(test).width > 316) {
      ctx.fillText(line, 192, y);
      line = chars[i];
      y += 32;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 192, y);

  ctx.fillStyle = '#fde047';
  ctx.font = '700 15px monospace';
  ctx.fillText('✦ AI CHRONICLE · 1950–2026 ✦', 192, 472);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMiragePlaque(text, hex = '#f472b6') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(15, 10, 28, 0.85)';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = hex;
  ctx.lineWidth = 5;
  ctx.strokeRect(6, 6, 500, 116);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fdf4ff';
  ctx.font = '800 30px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(text, 256, 74);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class CathedralWondersEngine {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.pilgrimMgr = game.pilgrimMgr;

    // Round 6: Dynamic Horizon Silicon Tower of Babel
    this.babel = this.buildTowerOfBabel();
    this.scene.add(this.babel.root);

    // Round 7: 1950→2026 Walkable AI Timeline Promenade
    this.discoveredTimeline = new Set();
    this.timelineCooldowns = new Map();
    this.timelineTablets = this.buildTimelinePromenade();

    // Round 8: 3 Ethereal Hallucination Mirage Floating Isles
    this.miragesDissolvedCount = 0;
    this.mirages = this.buildHallucinationMirages();

    // Round 9: Adaptive Spatial Biome Soundscape timer
    this.soundscapeTimer = 2.8;
    this.soundscapeStep = 0;

    // Round 10: Cyber Sky-Lantern Night Vigil pool (48 warm floating lanterns!)
    this.lanterns = this.buildSkyLanternPool(48);
    this.lanternSpawnTimer = 0.6;

    this.loadSavedWonders();
  }

  loadSavedWonders() {
    try {
      const raw = localStorage.getItem('ai_pantheon_wonders_v9');
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.discoveredTimeline)) d.discoveredTimeline.forEach((id) => this.discoveredTimeline.add(id));
      if (Number.isFinite(d.miragesDissolvedCount)) this.miragesDissolvedCount = d.miragesDissolvedCount;
    } catch (e) {}
  }

  saveWonders() {
    try {
      localStorage.setItem(
        'ai_pantheon_wonders_v9',
        JSON.stringify({
          discoveredTimeline: Array.from(this.discoveredTimeline),
          miragesDissolvedCount: this.miragesDissolvedCount
        })
      );
    } catch (e) {}
  }

  // ============================================================================
  // ROUND 6: DYNAMIC HORIZON SILICON TOWER OF BABEL
  // ============================================================================
  buildTowerOfBabel() {
    const loader = new THREE.TextureLoader();
    return buildSculptedTowerOfBabel(
      {
        stoneMat: this.world.cathedralStoneMat,
        darkMat: this.world.darkBasaltMat,
        goldMat: this.world.imperialGoldMat
      },
      loader,
      createBabelRuneBandTexture(),
      null
    );
  }

  // ============================================================================
  // ROUND 7: 1950 → 2026 WALKABLE AI TIMELINE PROMENADE (8 Art-Deco Museum Lecterns!)
  // ============================================================================
  buildTimelinePromenade() {
    const mats = {
      stoneMat: this.world.cathedralStoneMat,
      darkMat: this.world.darkBasaltMat,
      goldMat: this.world.imperialGoldMat
    };
    const items = [];

    AI_TIMELINE_EVENTS.forEach((ev, idx) => {
      const a = -Math.PI / 2 + Math.PI / 8 + (idx * Math.PI * 2) / 8;
      const r = 42.6;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;

      const { grp, halo } = buildSculptedTimelineLectern(createTimelineTabletTexture(ev), mats);
      grp.position.set(x, 0.04, z);
      grp.rotation.y = Math.atan2(-x, -z);
      this.scene.add(grp);
      items.push({ ev, idx, group: grp, halo, pos: new THREE.Vector3(x, 0.04, z) });
    });
    return items;
  }

  // ============================================================================
  // ROUND 8: 3 ETHEREAL "HALLUCINATION MIRAGE" FLOATING ISLES (Sculpted Fine-Art!)
  // ============================================================================
  buildHallucinationMirages() {
    const loader = new THREE.TextureLoader();
    const handTex = loader.load('./assets/mirage_hand.png?v=10.0.0');
    handTex.colorSpace = THREE.SRGBColorSpace;
    handTex.anisotropy = 8;

    const mirageConfigs = [
      {
        id: 'six_fingers',
        angle: -Math.PI * 0.35,
        r: 86,
        y: 11.5,
        labelZh: '🏛️ 大理石金缮手掌幻觉雕塑',
        labelEn: '🏛️ Marble Kintsugi Hand Mirage',
        apologyZh: '💨 「抱歉，那座大理石雕塑是我以 99.7% 置信度编造的视觉幻觉！」（+35 信仰）',
        apologyEn: '💨 "Apologies, I hallucinated that marble sculpture with 99.7% confidence!" (+35 Faith)'
      },
      {
        id: 'escher_stairs',
        angle: Math.PI * 0.42,
        r: 88,
        y: 12.5,
        labelZh: '🪜 永无止境的幻觉回环阶梯',
        labelEn: '🪜 Infinite Hallucinated Escher Staircase',
        apologyZh: '💨 「啊这…刚才那条通往 AGI 的楼梯其实根本不存在，是我顺口瞎编的！」（+35 信仰）',
        apologyEn: '💨 "Oops—that staircase to AGI doesn\'t actually exist, I made it up!" (+35 Faith)'
      },
      {
        id: 'gpt99_fake',
        angle: Math.PI * 1.12,
        r: 86,
        y: 11.8,
        labelZh: '🗿 「GPT-99 昨日已开源」虚假神碑',
        labelEn: '🗿 "GPT-99 Open-Sourced Yesterday" Mirage',
        apologyZh: '💨 「经核实，『GPT-99 昨日发布』纯属模型幻觉引用的虚假文献！」（+35 信仰）',
        apologyEn: '💨 "Correction: \'GPT-99 Released Yesterday\' was a fabricated citation!" (+35 Faith)'
      }
    ];

    const list = [];
    const goldMat = this.world.imperialGoldMat;
    mirageConfigs.forEach((cfg) => {
      const grp = new THREE.Group();
      const x = Math.cos(cfg.angle) * cfg.r;
      const z = Math.sin(cfg.angle) * cfg.r;
      grp.position.set(x, cfg.y, z);

      const crystalRockMat = new THREE.MeshStandardMaterial({
        color: '#2e1065',
        emissive: '#7e22ce',
        emissiveIntensity: 0.42,
        roughness: 0.25,
        metalness: 0.55
      });
      const marbleGhostMat = new THREE.MeshStandardMaterial({
        color: '#f5f3ff',
        emissive: '#a855f7',
        emissiveIntensity: 0.35,
        roughness: 0.22,
        metalness: 0.25,
        transparent: true,
        opacity: 0.85
      });

      // Sculpted faceted floating crystal archipelago plinth + gilded rim!
      const rock = new THREE.Mesh(new THREE.ConeGeometry(3.8, 4.2, 8), crystalRockMat);
      rock.rotation.x = Math.PI;
      rock.position.y = -2.1;
      const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.8, 0.38, 16), goldMat);
      topDisc.position.y = 0.1;
      grp.add(rock, topDisc);

      let handPivot = null;
      if (cfg.id === 'six_fingers') {
        handPivot = new THREE.Group();
        handPivot.position.y = 0.3;
        const hh = 6.2;
        const hw = hh * (377 / 760);
        const standee = new THREE.Mesh(
          new THREE.PlaneGeometry(hw, hh),
          new THREE.MeshBasicMaterial({ map: handTex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide })
        );
        standee.position.y = hh * 0.5;
        const halo = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.07, 8, 42), goldMat);
        halo.position.set(0, 3.4, -0.15);
        handPivot.add(standee, halo);
        grp.add(handPivot);
      } else if (cfg.id === 'escher_stairs') {
        // Refined Spiral Marble Temple Staircase with gilded handrails!
        for (let s = 0; s < 14; s++) {
          const sa = (s / 14) * Math.PI * 2;
          const step = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.26, 0.72), marbleGhostMat);
          step.position.set(Math.cos(sa) * 2.1, 0.45 + s * 0.36, Math.sin(sa) * 2.1);
          step.rotation.y = -sa;
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 6), goldMat);
          post.position.set(Math.cos(sa) * 2.95, 0.9 + s * 0.36, Math.sin(sa) * 2.95);
          grp.add(step, post);
        }
        const arch = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.14, 8, 28, Math.PI), goldMat);
        arch.position.y = 5.4;
        grp.add(arch);
      } else {
        // Shattered Levitating Holographic Monolith with Orbiting Gold Rings!
        const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 3.2, 6), marbleGhostMat);
        lower.position.y = 1.8;
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.88, 2.4, 6), goldMat);
        upper.position.set(0.25, 5.1, 0);
        upper.rotation.z = -0.18;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.07, 8, 36), goldMat);
        ring.position.y = 3.8;
        ring.rotation.x = Math.PI / 2.6;
        grp.add(lower, upper, ring);
      }

      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(5.6, 1.4),
        new THREE.MeshBasicMaterial({
          map: createMiragePlaque(cfg.labelZh, '#e879f9'),
          transparent: true,
          opacity: 0.9,
          side: THREE.DoubleSide
        })
      );
      sign.position.y = 7.4;
      grp.add(sign);

      this.scene.add(grp);
      list.push({
        cfg,
        group: grp,
        handPivot,
        sign,
        respawnTimer: 0,
        dissolved: false
      });
    });

    return list;
  }

  // ============================================================================
  // ROUND 10: CYBER SKY-LANTERN NIGHT VIGIL POOL (48 Floating Golden Lanterns!)
  // ============================================================================
  buildSkyLanternPool(count = 48) {
    const geo = new THREE.CylinderGeometry(0.32, 0.22, 0.58, 8);
    const mat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.88
    });
    const inst = new THREE.InstancedMesh(geo, mat, count);
    inst.frustumCulled = false;
    this.scene.add(inst);

    const dummy = new THREE.Object3D();
    const state = [];
    for (let i = 0; i < count; i++) {
      dummy.position.set(0, -999, 0);
      dummy.scale.setScalar(0.001);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      state.push({ active: false, pos: new THREE.Vector3(), vy: 2.2, age: 0, maxAge: 14, seed: Math.random() * 10 });
    }
    inst.instanceMatrix.needsUpdate = true;
    return { inst, state, dummy, cursor: 0 };
  }

  releaseLanternFrom(x, y, z) {
    const idx = this.lanterns.cursor;
    this.lanterns.cursor = (this.lanterns.cursor + 1) % this.lanterns.state.length;
    const st = this.lanterns.state[idx];
    st.active = true;
    st.pos.set(x, y + 1.4, z);
    st.vy = 2.0 + Math.random() * 1.4;
    st.age = 0;
    st.maxAge = 12 + Math.random() * 8;
  }

  // ============================================================================
  // FRAME UPDATE
  // ============================================================================
  update(dt, elapsed, cameraPos) {
    const avatar = this.game.avatar;
    const isEn = getLang() === 'en';

    // 1. Round 6: Dynamic Tower of Babel grows with total Cathedral Faith!
    const totalFaith = this.game.data.vendors.reduce((acc, v) => acc + (v.faith || 0), 0);
    const targetScaleY = Math.max(0.45, Math.min(1.55, 0.45 + (totalFaith - 35000) / 80000));
    this.babel.currentScaleY += (targetScaleY - this.babel.currentScaleY) * Math.min(1, dt * 1.2);
    this.babel.root.scale.set(1, this.babel.currentScaleY, 1);
    this.babel.tiers.forEach((t) => {
      t.band.rotation.y += dt * 0.22 * t.dir;
    });
    if (this.babel.ast1) this.babel.ast1.rotation.y += dt * 0.45;
    if (this.babel.ast2) this.babel.ast2.rotation.x -= dt * 0.35;
    this.babel.spireBeam.material.opacity = 0.14 + Math.sin(elapsed * 1.6) * 0.08 + (this.babel.currentScaleY - 0.45) * 0.18;

    // 2. Round 7: 1950→2026 Walkable AI Timeline Proximity Discovery + Pentatonic Chime!
    this.timelineCooldowns.forEach((v, k) => {
      if (v > 0) this.timelineCooldowns.set(k, Math.max(0, v - dt));
    });
    for (let i = 0; i < this.timelineTablets.length; i++) {
      const item = this.timelineTablets[i];
      item.halo.rotation.z = elapsed * 0.4 + i;
      if (avatar?.active && !avatar.inCrypt && !avatar.onSkywalk) {
        const d = Math.hypot(avatar.pos.x - item.pos.x, avatar.pos.z - item.pos.z);
        if (d < 5.2 && (this.timelineCooldowns.get(item.ev.id) || 0) <= 0) {
          this.timelineCooldowns.set(item.ev.id, 18.0);
          const isNew = !this.discoveredTimeline.has(item.ev.id);
          this.discoveredTimeline.add(item.ev.id);
          if (isNew) {
            this.saveWonders();
            if (this.game.crusade) this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 30);
          }
          if (soundEngine.playTimelineChime) soundEngine.playTimelineChime(item.idx);
          else soundEngine.playAltarFocus();
          this.game.crusade?.showGameToast(
            isEn
              ? `⏳ [${item.ev.year} · ${item.ev.enTitle}] ${item.ev.enQuote}${isNew ? ' (+30 Faith)' : ''}`
              : `⏳ 【${item.ev.year} · ${item.ev.zhTitle}】${item.ev.zhQuote}${isNew ? '（+30 信仰）' : ''}`
          );
        }
      }
    }

    // 3. Round 8: Hallucination Mirage Floating Isles (dissolve when player gets close!)
    for (let i = 0; i < this.mirages.length; i++) {
      const m = this.mirages[i];
      if (m.dissolved) {
        m.respawnTimer -= dt;
        if (m.respawnTimer <= 0) {
          m.dissolved = false;
          m.group.visible = true;
          const newAng = Math.random() * Math.PI * 2;
          m.group.position.set(Math.cos(newAng) * m.cfg.r, m.cfg.y, Math.sin(newAng) * m.cfg.r);
        }
        continue;
      }
      m.group.position.y = m.cfg.y + Math.sin(elapsed * 1.4 + i * 2.1) * 1.2;
      if (m.handPivot && cameraPos) {
        m.handPivot.lookAt(cameraPos.x, m.group.position.y + 0.3, cameraPos.z);
      } else {
        m.group.rotation.y += dt * 0.28;
      }
      if (cameraPos) m.sign.lookAt(cameraPos.x, m.group.position.y + 7.4, cameraPos.z);

      if (avatar?.active && !avatar.inCrypt) {
        const d = Math.hypot(avatar.pos.x - m.group.position.x, avatar.pos.z - m.group.position.z);
        if (d < 22.0) {
          m.dissolved = true;
          m.respawnTimer = 26.0;
          m.group.visible = false;
          this.miragesDissolvedCount++;
          this.saveWonders();
          if (this.game.particles) this.game.particles.emitConversionBurst(m.group.position, '#e879f9');
          soundEngine.playDefectionChirp();
          if (this.game.crusade) {
            this.game.crusade.mana = Math.min(999, this.game.crusade.mana + 35);
            this.game.crusade.showGameToast(isEn ? m.cfg.apologyEn : m.cfg.apologyZh);
            this.game.crusade.updateGameHUD();
          }
          this.game.philosophy?.recordContextMemory(
            isEn ? `Dissolved Hallucination: ${m.cfg.enTitle || m.cfg.id}` : `戳破幻觉蜃景：${m.cfg.labelZh.slice(0, 14)}`
          );
        }
      }
    }

    // 4. Round 9: Adaptive Spatial Biome Soundscape!
    if (avatar?.active && this.game.crusade?.mode === 'crusade' && !soundEngine.muted) {
      this.soundscapeTimer -= dt;
      if (this.soundscapeTimer <= 0) {
        this.soundscapeTimer = 3.8 + Math.random() * 1.8;
        let biome = 'vatican';
        if (avatar.inCrypt) biome = 'crypt';
        else if (avatar.onSkywalk) biome = 'skywalk';
        else {
          const ang = Math.atan2(avatar.pos.z, avatar.pos.x);
          if (ang > 0.35 && ang < 2.7) biome = 'bamboo';
          else biome = 'vatican';
        }
        if (soundEngine.playAmbientBiomeNote) {
          soundEngine.playAmbientBiomeNote(biome, this.soundscapeStep++);
        }
      }
    }

    // 5. Round 10: Cyber Sky-Lantern Night Vigil (auto-launches during Night / Eclipse / Outage / Dusk ambiance!)
    const atmoKey = this.game.atmosphereKeys?.[this.game.currentAtmoIdx] || 'dusk';
    const vigilActive =
      atmoKey === 'night' ||
      this.game.renaissance?.weatherMode === 'eclipse' ||
      Boolean(this.game.crusade?.activeCrisis) ||
      this.game.world.altarList.some((a) => a.curseTimer > 0);

    this.lanternSpawnTimer -= dt;
    if (this.lanternSpawnTimer <= 0 && this.pilgrimMgr?.pilgrims?.length) {
      this.lanternSpawnTimer = vigilActive ? 0.42 : 1.9;
      const list = this.pilgrimMgr.pilgrims;
      const p = list[Math.floor(Math.random() * list.length)];
      if (p && p.visible) {
        this.releaseLanternFrom(p.pos.x, p.pos.y, p.pos.z);
      }
    }

    const { inst, state, dummy } = this.lanterns;
    let dirty = false;
    for (let i = 0; i < state.length; i++) {
      const st = state[i];
      if (!st.active) continue;
      dirty = true;
      st.age += dt;
      if (st.age >= st.maxAge) {
        st.active = false;
        dummy.position.set(0, -999, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      } else {
        st.pos.y += st.vy * dt;
        st.pos.x += Math.sin(elapsed * 0.9 + st.seed) * 0.65 * dt;
        st.pos.z += Math.cos(elapsed * 0.8 + st.seed) * 0.65 * dt;
        const lifeT = st.age / st.maxAge;
        const sc = lifeT < 0.1 ? lifeT / 0.1 : lifeT > 0.85 ? (1 - lifeT) / 0.15 : 1.0;
        dummy.position.copy(st.pos);
        dummy.rotation.set(0, elapsed * 0.5 + st.seed, Math.sin(elapsed * 2 + st.seed) * 0.08);
        dummy.scale.setScalar(Math.max(0.01, sc));
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
    }
    if (dirty) inst.instanceMatrix.needsUpdate = true;
  }
}
