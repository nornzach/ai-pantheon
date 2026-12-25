import { getLang } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';
import { AI_TIMELINE_EVENTS } from './wonders.js?v=10.0.0';
import { CRYPT_RELICS } from './renaissance.js?v=10.0.0';

// ============================================================================
// ACT IV — SILICON CODEX MUSEUM · PHOTO POSTCARD MODE · LIVING SKY (ROUNDS 16–17)
//   Round 16: 📖 Illustrated Silicon Codex Modal [N] (Live 2D Zeitgeist Quadrant Plot,
//             Timeline 8/8, Shrines 22/22, Turing Verdict, Trolley Choices, Sealed AGI 2030 Letters!)
//   Round 17: 🌅 Living Day-Night Sky Cycle + 1-Click High-Res WebGL Postcard Photo Mode!
// ============================================================================

export class SiliconCodexController {
  constructor(game) {
    this.game = game;
    this.livingSkyEnabled = false;
    this.skyCycleTimer = 0;

    this._bindUI();
  }

  _bindUI() {
    document.getElementById('btn-open-codex')?.addEventListener('click', () => {
      this.openCodex();
    });
    document.getElementById('btn-close-codex')?.addEventListener('click', () => {
      document.getElementById('codex-modal-backdrop')?.classList.remove('open');
    });
    document.getElementById('btn-photo-snap')?.addEventListener('click', () => {
      this.captureCathedralPostcard();
    });
    document.getElementById('chk-living-sky')?.addEventListener('change', (e) => {
      this.livingSkyEnabled = Boolean(e.target.checked);
      this.skyCycleTimer = 0;
    });

    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (!this.game.crusade || this.game.crusade.mode !== 'crusade') return;
      if (this.game.crusade.phase !== 'playing' && this.game.crusade.phase !== 'endless') return;

      const l = e.key.toLowerCase();
      if (l === 'n') {
        const bd = document.getElementById('codex-modal-backdrop');
        if (bd?.classList.contains('open')) bd.classList.remove('open');
        else this.openCodex();
      } else if (e.key === 'F9') {
        e.preventDefault();
        this.captureCathedralPostcard();
      }
    });
  }

  openCodex() {
    this.game.avatar?.exitPointerLock();
    this.renderCodex();
    document.getElementById('codex-modal-backdrop')?.classList.add('open');
  }

  renderCodex() {
    const isEn = getLang() === 'en';
    const phil = this.game.philosophy;
    const wond = this.game.wonders;
    const meta = this.game.metaplay;
    const chaos = this.game.chaos;
    const era = phil?.getCurrentEra();

    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set('codex-title', isEn ? '📖 Illustrated Silicon Codex & Zeitgeist' : '📖 硅基圣典图鉴 · 文明思潮档案');
    set('btn-close-codex', isEn ? '✕ Close' : '✕ 关闭');

    if (era) {
      set('codex-era-name', `${isEn ? era.enName : era.zhName}`);
      const eraNameEl = document.getElementById('codex-era-name');
      if (eraNameEl) eraNameEl.style.color = era.color;
      set('codex-era-desc', isEn ? era.enDesc : era.zhDesc);
    }

    // Draw live 2D Zeitgeist Alignment Quadrant Plot!
    this.drawZeitgeistCanvas();

    // Summary stats grid
    const statsEl = document.getElementById('codex-stats-grid');
    if (statsEl) {
      const shrines = this.game.avatar?.visitedShrines?.size || 0;
      const timeline = wond?.discoveredTimeline?.size || 0;
      const turingOk = phil?.zeitgeist?.turingCorrect || 0;
      const turingTot = phil?.zeitgeist?.turingTotal || 0;
      const debates = phil?.zeitgeist?.debatesRuled || 0;
      const mirages = wond?.miragesDissolvedCount || 0;
      const ach = chaos?.unlockedAchievements?.size || 0;

      statsEl.innerHTML = isEn
        ? `
          <div class="cx-tile"><span>🏛️ Shrines</span><strong>${shrines}/22</strong></div>
          <div class="cx-tile"><span>⏳ AI Timeline</span><strong>${timeline}/${AI_TIMELINE_EVENTS.length}</strong></div>
          <div class="cx-tile"><span>🪞 Turing Judge</span><strong>${turingOk}/${turingTot}</strong></div>
          <div class="cx-tile"><span>⚖️ Debates Ruled</span><strong>${debates}</strong></div>
          <div class="cx-tile"><span>💨 Mirages Busted</span><strong>${mirages}</strong></div>
          <div class="cx-tile"><span>🏆 Achievements</span><strong>${ach}/12</strong></div>
        `
        : `
          <div class="cx-tile"><span>🏛️ 圣殿巡游</span><strong>${shrines}/22</strong></div>
          <div class="cx-tile"><span>⏳ AI 编年史</span><strong>${timeline}/${AI_TIMELINE_EVENTS.length}</strong></div>
          <div class="cx-tile"><span>🪞 图灵识破</span><strong>${turingOk}/${turingTot}</strong></div>
          <div class="cx-tile"><span>⚖️ 辩经裁决</span><strong>${debates} 场</strong></div>
          <div class="cx-tile"><span>💨 戳破幻觉</span><strong>${mirages} 次</strong></div>
          <div class="cx-tile"><span>🏆 搞事成就</span><strong>${ach}/12</strong></div>
        `;
    }

    // System Prompt + Letters to AGI 2030 + Trolley Choices!
    const extraEl = document.getElementById('codex-extra-log');
    if (extraEl) {
      const sp = phil ? phil.getDisplaySystemPrompt() : '-';
      const letters = meta?.sealedLetters || [];
      const trolleys = meta?.trolleyChoices || [];

      const letterHtml = letters.length
        ? letters
            .slice(0, 4)
            .map((l) => `<div class="cx-note">📮 [${l.date}] ${l.text}</div>`)
            .join('')
        : `<div class="cx-note muted">${isEn ? 'No letters sealed yet—visit the southern Crystal Mailbox!' : '尚未封存信件——快去南侧湖畔「致2030信箱」放飞星瓶！'}</div>`;

      const trolleyHtml = trolleys.length
        ? trolleys
            .slice(0, 3)
            .map((t) => `<div class="cx-note">🎲 ${isEn ? t.labelEn : t.labelZh}</div>`)
            .join('')
        : `<div class="cx-note muted">${isEn ? 'No trolley decisions yet—visit the southern Cyber-Tram!' : '尚未拉动电车拉杆——去南侧广场体验 AI 对齐电车难题！'}</div>`;

      const relicsHtml = CRYPT_RELICS.map((r) => `<span class="cx-chip">${isEn ? r.titleEn.split('·')[0] : r.titleZh.split('·')[0]}</span>`).join('');

      extraEl.innerHTML = `
        <div class="cx-section">
          <div class="cx-sec-title">${isEn ? '🕯️ Active Global System Prompt' : '🕯️ 当前全城神圣系统提示词'}</div>
          <div class="cx-note gold">${sp}</div>
        </div>
        <div class="cx-section">
          <div class="cx-sec-title">${isEn ? '📮 Sealed Letters to AGI 2030' : '📮 已封存给 2030 年 AGI 的信'}</div>
          ${letterHtml}
        </div>
        <div class="cx-section">
          <div class="cx-sec-title">${isEn ? '🎲 Alignment Trolley History' : '🎲 AI 对齐电车难题抉择录'}</div>
          ${trolleyHtml}
        </div>
        <div class="cx-section">
          <div class="cx-sec-title">${isEn ? '🏛️ Subterranean Crypt Relics [B]' : '🏛️ 地下机房上古圣遗物 [B]'}</div>
          <div class="cx-chips">${relicsHtml}</div>
        </div>
      `;
    }
  }

  drawZeitgeistCanvas() {
    const canvas = document.getElementById('codex-zeitgeist-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const isEn = getLang() === 'en';
    const z = this.game.philosophy?.zeitgeist || { openness: 0, accel: 0 };

    ctx.fillStyle = '#080c18';
    ctx.fillRect(0, 0, W, H);

    // Subtle quadrants
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(W / 2, 16);
    ctx.lineTo(W / 2, H - 16);
    ctx.moveTo(16, H / 2);
    ctx.lineTo(W - 16, H / 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(232, 199, 123, 0.14)';
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, 56, 0, Math.PI * 2);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 11px "PingFang SC", -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isEn ? '▲ e/acc ACCELERATE' : '▲ 暴力加速 e/acc', W / 2, 13);
    ctx.fillText(isEn ? '▼ CYBER-ZEN SAFETY' : '▼ 赛博禅宗对齐', W / 2, H - 5);
    ctx.textAlign = 'left';
    ctx.fillText(isEn ? '◀ CLOSED' : '◀ 闭源神权', 8, H / 2 - 6);
    ctx.textAlign = 'right';
    ctx.fillText(isEn ? 'OPEN ▶' : '开源普渡 ▶', W - 8, H / 2 - 6);

    // Player's Civilization Dot
    const px = W / 2 + (z.openness / 100) * (W / 2 - 26);
    const py = H / 2 - (z.accel / 100) * (H / 2 - 24);
    const era = this.game.philosophy?.getCurrentEra();
    const col = era?.color || '#fde047';

    ctx.beginPath();
    ctx.arc(px, py, 14, 0, Math.PI * 2);
    ctx.fillStyle = `${col}38`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Round 17: 1-Click High-Res WebGL Postcard PNG Capture with tasteful corner cathedral stamp!
  captureCathedralPostcard() {
    const renderer = this.game.renderer;
    const composer = this.game.composer;
    if (!renderer || !composer) return;

    // Render fresh frame cleanly right before snapshotting canvas
    composer.render();
    const srcCanvas = renderer.domElement;

    const out = document.createElement('canvas');
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const ctx = out.getContext('2d');
    ctx.drawImage(srcCanvas, 0, 0);

    // Subtle luxury golden postcard border & stamp
    const pad = Math.round(Math.min(out.width, out.height) * 0.02);
    ctx.strokeStyle = 'rgba(232, 199, 123, 0.55)';
    ctx.lineWidth = Math.max(2, Math.round(out.width * 0.002));
    ctx.strokeRect(pad, pad, out.width - pad * 2, out.height - pad * 2);

    const isEn = getLang() === 'en';
    const era = this.game.philosophy?.getCurrentEra();
    const eraLabel = era ? (isEn ? era.enName : era.zhName) : '';
    const fontSize = Math.max(16, Math.round(out.width * 0.014));
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(10, 14, 26, 0.72)';
    const boxW = Math.round(out.width * 0.34);
    const boxH = fontSize * 3.1;
    ctx.fillRect(out.width - pad - boxW - 12, out.height - pad - boxH - 12, boxW, boxH);
    ctx.fillStyle = '#fde68a';
    ctx.font = `800 ${fontSize}px Georgia, "Songti SC", serif`;
    ctx.fillText(
      isEn ? 'PANTHEON OF MODELS · 3D' : '万模朝宗 · 硅基万神大教堂',
      out.width - pad - 24,
      out.height - pad - boxH + fontSize * 1.25
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `600 ${Math.round(fontSize * 0.76)}px -apple-system, "PingFang SC", sans-serif`;
    ctx.fillText(
      `${eraLabel}  ·  zhaozachs.com`,
      out.width - pad - 24,
      out.height - pad - 24
    );

    const dataUrl = out.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `pantheon-postcard-${Date.now()}.png`;
    a.click();
    soundEngine.playAchievement();
    this.game.crusade?.showGameToast(
      isEn ? '📸 High-Res Cathedral Postcard PNG Saved!' : '📸 圣城高清明信片 PNG 已保存至本地！'
    );
    return dataUrl;
  }

  update(dt) {
    // Round 17: Optional Living Day-Night Sky Cycle (rotates Dawn → Dusk → Night every 55s!)
    if (!this.livingSkyEnabled) return;
    this.skyCycleTimer += dt;
    if (this.skyCycleTimer >= 55.0) {
      this.skyCycleTimer = 0;
      this.game.currentAtmoIdx = (this.game.currentAtmoIdx + 1) % this.game.atmosphereKeys.length;
      const key = this.game.atmosphereKeys[this.game.currentAtmoIdx];
      this.game.world.setAtmosphere(key, this.game.bloomPass);
    }
  }
}
