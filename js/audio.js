// Procedural Web Audio Synthesizer for Sacred Temple Chimes, Summons & Miracle Horns

class SacredAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.masterGain = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.32;
    this.masterGain.connect(this.ctx.destination);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.32, this.ctx.currentTime, 0.05);
    }
  }

  toggleMute() {
    this.init();
    this.setMuted(!this.muted);
    return this.muted;
  }

  playTone(freq, duration = 0.5, type = 'sine', volume = 0.25, delay = 0, slideTo = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, volume), now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  // Portal summoning ritual chime arpeggio
  playSummon(count = 5) {
    if (this.muted) return;
    this.init();
    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    const notes = Math.min(8, Math.max(3, Math.ceil(count / 3) + 2));
    for (let i = 0; i < notes; i++) {
      const f = pentatonic[i % pentatonic.length] * (i >= 6 ? 1.5 : 1);
      this.playTone(f, 0.65, 'triangle', 0.22, i * 0.07);
      this.playTone(f * 2, 0.45, 'sine', 0.08, i * 0.07 + 0.02);
    }
  }

  // Divine miracle horn + celestial chord when a new AI model is released
  playMiracleDrop(tier = 'sota') {
    if (this.muted) return;
    this.init();
    const power = tier === 'agi' ? 1.25 : tier === 'sota' ? 1.0 : 0.8;

    // Deep sacred drum / sub-drop
    this.playTone(110, 1.4, 'sine', 0.45 * power, 0, 42);
    this.playTone(82.41, 1.8, 'triangle', 0.3 * power, 0.02, 55);

    // Majestic brass-like fifth chord (D - A - D - F# - A)
    const chord = [146.83, 220.0, 293.66, 369.99, 440.0, 587.33];
    chord.forEach((f, idx) => {
      this.playTone(f, 2.0, idx < 2 ? 'sawtooth' : 'triangle', 0.12 * power, 0.06 + idx * 0.05);
    });

    // Shimmering high bells
    [880, 1174.66, 1318.5, 1760].forEach((f, idx) => {
      this.playTone(f, 1.1, 'sine', 0.09 * power, 0.35 + idx * 0.09);
    });
  }

  // Comedic startled '!' chirp when pilgrims defect
  playDefectionChirp() {
    if (this.muted) return;
    this.init();
    this.playTone(420, 0.14, 'sine', 0.14, 0.25, 780);
    this.playTone(540, 0.16, 'triangle', 0.12, 0.36, 960);
  }

  // Gentle click chime when focusing an altar
  playAltarFocus() {
    if (this.muted) return;
    this.init();
    this.playTone(392.0, 0.45, 'sine', 0.15, 0);
    this.playTone(587.33, 0.6, 'triangle', 0.1, 0.06);
  }

  // Royal trumpet fanfare when the Golden SOTA Crown flies to a new #1 vendor!
  playCrownUsurp() {
    if (this.muted) return;
    this.init();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playTone(f, 0.55, 'triangle', 0.14, 0.45 + idx * 0.1);
    });
  }

  // Deep solemn bronze Cathedral Bell toll echoing across the 155m sanctum!
  playCathedralBell() {
    if (this.muted) return;
    this.init();
    const partials = [
      [130.81, 3.2, 0.32],
      [261.63, 2.6, 0.2],
      [311.13, 2.1, 0.14],
      [392.0, 1.9, 0.12],
      [523.25, 1.6, 0.08],
      [783.99, 1.1, 0.05]
    ];
    partials.forEach(([f, dur, vol]) => {
      this.playTone(f, dur, 'sine', vol, 0);
    });
  }

  // Ominous thunder/glitch rumble for 503 Outage Wrath or Lobotomy Plague
  playDisaster() {
    if (this.muted) return;
    this.init();
    this.playTone(95, 1.2, 'sawtooth', 0.24, 0, 38);
    this.playTone(138.59, 0.9, 'sawtooth', 0.16, 0.08, 65);
    this.playTone(73.42, 1.5, 'triangle', 0.28, 0.12, 40);
  }

  // Crisp hollow cyber wooden-fish "tok!" rising subtly with combo heat
  playWoodfish(combo = 1, isCrit = false) {
    if (this.muted) return;
    this.init();
    const semitone = Math.min(12, Math.floor((combo - 1) / 3));
    const baseFreq = 520 * Math.pow(2, semitone / 18);
    this.playTone(baseFreq, 0.11, 'triangle', isCrit ? 0.34 : 0.26, 0, baseFreq * 0.68);
    this.playTone(baseFreq * 2.15, 0.07, 'sine', isCrit ? 0.16 : 0.1, 0.005, baseFreq * 1.45);
    if (isCrit) {
      this.playTone(baseFreq * 3.0, 0.22, 'sine', 0.12, 0.02);
    }
  }

  // Active Pontiff skill cast shimmer
  playSkillCast(slot = 1) {
    if (this.muted) return;
    this.init();
    const roots = [329.63, 440, 392, 523.25];
    const r = roots[(slot - 1) % roots.length];
    this.playTone(r, 0.35, 'triangle', 0.22, 0);
    this.playTone(r * 1.5, 0.45, 'sine', 0.16, 0.06);
    this.playTone(r * 2.0, 0.55, 'sine', 0.1, 0.12);
  }

  // Urgent crisis radar ping
  playCrisisAlarm() {
    if (this.muted) return;
    this.init();
    this.playTone(620, 0.16, 'sawtooth', 0.16, 0, 440);
    this.playTone(620, 0.16, 'sawtooth', 0.16, 0.22, 440);
  }

  // Rapid QTE repair / exorcise tick
  playRepairTick(progress = 0.5) {
    if (this.muted) return;
    this.init();
    const f = 380 + progress * 460;
    this.playTone(f, 0.09, 'triangle', 0.2, 0, f * 1.15);
  }

  // Satisfying conversion chime when winning a street debate or offering parade
  playDebateWin(count = 1) {
    if (this.muted) return;
    this.init();
    const notes = [440, 554.37, 659.25, 880];
    const n = Math.min(notes.length, Math.max(2, count + 1));
    for (let i = 0; i < n; i++) {
      this.playTone(notes[i], 0.32, 'triangle', 0.18, i * 0.055);
    }
  }

  // Grand cathedral coronation fanfare at match completion
  playVictoryFanfare() {
    if (this.muted) return;
    this.init();
    const melody = [
      [261.63, 0.0, 0.35],
      [329.63, 0.12, 0.35],
      [392.0, 0.24, 0.45],
      [523.25, 0.42, 0.9],
      [659.25, 0.42, 0.9],
      [783.99, 0.56, 1.1]
    ];
    melody.forEach(([f, d, dur]) => {
      this.playTone(f, dur, 'triangle', 0.18, d);
      this.playTone(f * 2, dur * 0.7, 'sine', 0.06, d + 0.02);
    });
  }

  // Comedic 4-bit Lobotomy Ray glitch zap!
  playLobotomyZap() {
    if (this.muted) return;
    this.init();
    this.playTone(740, 0.08, 'square', 0.14, 0, 220);
    this.playTone(260, 0.12, 'sawtooth', 0.13, 0.06, 890);
    this.playTone(340, 0.14, 'triangle', 0.12, 0.13, 150);
  }

  // Soft plump "poof + nom" for White Rice Cannon!
  playRiceLaunch() {
    if (this.muted) return;
    this.init();
    this.playTone(240, 0.14, 'sine', 0.24, 0, 460);
    this.playTone(580, 0.09, 'triangle', 0.14, 0.08, 360);
  }

  // Fake News breaking-alert horn + chaotic boom
  playFakeNewsBoom() {
    if (this.muted) return;
    this.init();
    this.playTone(150, 0.6, 'sawtooth', 0.26, 0, 52);
    [660, 880, 660, 880].forEach((f, i) => {
      this.playTone(f, 0.1, 'square', 0.11, i * 0.09);
    });
  }

  // Vacuum tornado whoosh + yeet launch squeak!
  playTornadoLaunch() {
    if (this.muted) return;
    this.init();
    this.playTone(180, 0.35, 'sawtooth', 0.22, 0, 920);
    this.playTone(520, 0.28, 'sine', 0.16, 0.06, 1380);
  }

  // Water splash for jumping into the Mirror Lake liquid-cooling pool!
  playSplash() {
    if (this.muted) return;
    this.init();
    this.playTone(320, 0.25, 'sine', 0.22, 0, 110);
    this.playTone(640, 0.18, 'triangle', 0.14, 0.05, 240);
  }

  // Steam-style Achievement Unlock "ding-dong!" chime
  playAchievement() {
    if (this.muted) return;
    this.init();
    this.playTone(659.25, 0.18, 'triangle', 0.22, 0);
    this.playTone(987.77, 0.38, 'triangle', 0.24, 0.11);
    this.playTone(1318.5, 0.45, 'sine', 0.12, 0.18);
  }

  // 8-bit Cyber Woodfish Disco Beat step (called on 16th-note pulse during Fever Time!)
  playDiscoStep(step) {
    if (this.muted) return;
    this.init();
    const bassNotes = [130.81, 130.81, 155.56, 174.61, 196.0, 174.61, 155.56, 146.83];
    const leadNotes = [523.25, 0, 622.25, 698.46, 783.99, 0, 1046.5, 783.99];
    // Kick on every 2nd beat
    if (step % 2 === 0) {
      this.playTone(125, 0.11, 'sine', 0.24, 0, 42);
    }
    // Cyber Woodfish off-beat tok!
    if (step % 2 === 1) {
      this.playTone(640, 0.06, 'triangle', 0.14, 0, 430);
    }
    // Funky synth bass
    const b = bassNotes[step % bassNotes.length];
    this.playTone(b, 0.13, 'sawtooth', 0.08, 0);
    // Arcade lead arpeggio
    const l = leadNotes[step % leadNotes.length];
    if (l > 0) {
      this.playTone(l, 0.12, 'square', 0.065, 0);
    }
  }

  // Round 7: Ascending pentatonic crystal chime when walking past 1950->2026 AI Timeline tablets
  playTimelineChime(idx = 0) {
    if (this.muted) return;
    this.init();
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const f = scale[idx % scale.length];
    this.playTone(f, 0.9, 'sine', 0.14, 0);
    this.playTone(f * 2.0, 0.55, 'triangle', 0.055, 0.05);
  }

  // Round 9: Ultra-gentle adaptive spatial biome harmonic notes (zero harshness, only after user gesture!)
  playAmbientBiomeNote(biome, step = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
    if (biome === 'vatican') {
      // Serene Gregorian organ fifths
      const notes = [196.0, 220.0, 261.63, 293.66];
      const f = notes[step % notes.length];
      this.playTone(f, 2.4, 'sine', 0.032, 0);
      this.playTone(f * 1.5, 2.2, 'triangle', 0.018, 0.08);
    } else if (biome === 'bamboo') {
      // Eastern pentatonic guzheng pluck
      const notes = [329.63, 392.0, 440.0, 523.25, 587.33];
      const f = notes[step % notes.length];
      this.playTone(f, 0.95, 'triangle', 0.042, 0, f * 0.996);
    } else if (biome === 'crypt') {
      // Deep tranquil liquid-cooling server room sub-chord
      const notes = [110.0, 130.81, 98.0];
      const f = notes[step % notes.length];
      this.playTone(f, 2.8, 'sine', 0.038, 0);
      this.playTone(f * 3.0, 0.35, 'sine', 0.015, 0.3);
    } else if (biome === 'skywalk') {
      // Ethereal high-altitude glass wind chimes
      const notes = [783.99, 880.0, 1046.5, 1174.66];
      const f = notes[step % notes.length];
      this.playTone(f, 1.35, 'sine', 0.032, 0);
      this.playTone(f * 1.5, 0.85, 'sine', 0.015, 0.14);
    }
  }
}

export const soundEngine = new SacredAudioEngine();
