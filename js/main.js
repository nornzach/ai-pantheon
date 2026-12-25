import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { PantheonWorld, ATMOSPHERES } from './world.js?v=6.0.1';
import { PilgrimManager, getPilgrimDisplayName } from './pilgrims.js?v=9.1.0';
import { FineParticleSystem } from './particles.js';
import { createCelestialEnvironmentMap } from './textures.js?v=6.0.1';
import { SanctumEventEngine, generateDynamicChant } from './events.js';
import { getLang, setLang, t, getVendorLocalized, UI_TEXT } from './i18n.js';
import { soundEngine } from './audio.js?v=9.0.0';
import { PlayerAvatarController } from './avatar.js?v=9.1.0';
import { CrusadeGameController } from './crusade.js?v=10.0.0';
import { ChaosEngine } from './chaos.js?v=9.1.0';
import { createArtisticStylePass, RENDER_STYLES } from './postfx.js?v=9.0.0';
import { CathedralRenaissanceEngine, WEATHER_MODES } from './renaissance.js?v=10.0.0';
import { PhilosophyEngine } from './philosophy.js?v=10.0.0';
import { CathedralWondersEngine } from './wonders.js?v=10.0.0';
import { MetaPlayEngine } from './metaplay.js?v=10.0.0';
import { SiliconCodexController } from './codex.js?v=10.0.0';

const STORAGE_KEY = 'ai_pantheon_world_json_v3_22vendors';

class AIPantheonGame {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.overlay = document.getElementById('world-overlay');

    this.data = null;
    this.defaultDataSnapshot = null;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.composer = null;
    this.bloomPass = null;
    this.stylePass = null;
    this.renderStyleIdx = 0;
    this.controls = null;
    this.clock = new THREE.Clock();

    this.world = null;
    this.particles = null;
    this.pilgrimMgr = null;
    this.eventEngine = null;
    this.avatar = null;
    this.crusade = null;
    this.chaos = null;
    this.renaissance = null;
    this.philosophy = null;
    this.wonders = null;
    this.metaplay = null;
    this.codex = null;
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.cinematicMode = false;

    this.raycaster = new THREE.Raycaster();
    this.pointerDownPos = new THREE.Vector2();

    this.camTween = null;
    this.focusedVendorId = null;
    this.selectedPilgrimId = null;

    this.summonVendorId = 'deepseek';
    this.summonCount = 50;
    this.miracleVendorId = 'anthropic';
    this.leaderboardSort = 'followers';
    this.atmosphereKeys = Object.keys(ATMOSPHERES);
    this.currentAtmoIdx = 0;

    this.plaqueEls = new Map();
    this.activeBubbles = [];
    this.miracleBannerTimeout = null;
    this._fpsFrames = 0;
    this._fpsTimer = 0;
  }

  async init() {
    // Sync document lang attribute to auto-detected browser language without locking localStorage
    setLang(getLang(), false);
    await this.loadGameData();
    this.setupThree();
    this.buildWorldAndPilgrims();
    this.setupUI();
    this.setupCrusadeSystem();
    this.applyLanguageUI(false);
    this.setupInteraction();
    this.crusade.bootInitialExperience();
    this.animate();
  }

  async loadGameData() {
    let baseJson = null;
    try {
      const resp = await fetch('./data/pantheon.json', { cache: 'no-store' });
      baseJson = await resp.json();
    } catch (err) {
      console.warn('Fallback JSON if opened directly', err);
    }
    this.defaultDataSnapshot = JSON.stringify(baseJson);

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.vendors) && parsed.vendors.length >= 20) {
          this.data = parsed;
          return;
        }
      } catch (e) {}
    }
    this.data = JSON.parse(this.defaultDataSnapshot);
    // Localize initial genesis chronicle entry to match detected browser language
    if (this.data.visitorHistory?.[0]?.id === 'init-0') {
      this.data.visitorHistory[0].time = getLang() === 'en' ? 'Epoch 2026' : '2026纪元';
      this.data.visitorHistory[0].message = t('initGenesisMsg');
    }
  }

  saveDataToStorage() {
    if (this.pilgrimMgr) {
      const counts = this.pilgrimMgr.getFollowerCounts();
      this.data.vendors.forEach((v) => {
        v.initialPilgrims = counts[v.id] ?? 0;
      });
    }
    this.data.meta.lastUpdated = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {}
  }

  setupThree() {
    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.25,
      1900
    );
    this.camera.position.set(0, 88, 208);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.container.appendChild(this.renderer.domElement);

    this.scene.environment = createCelestialEnvironmentMap(this.renderer);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    // Hardware-safe NaN/Infinity firewall right before UnrealBloomPass so Apple Silicon / Metal
    // can NEVER propagate a single NaN texel into a giant black bloom rectangle!
    const sanitizeNaNPass = new ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        float cleanChannel(float v) {
          return (v >= 0.0 && v <= 12.0) ? v : (v > 12.0 ? 12.0 : 0.0);
        }
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          gl_FragColor = vec4(
            cleanChannel(c.r),
            cleanChannel(c.g),
            cleanChannel(c.b),
            clamp(c.a, 0.0, 1.0)
          );
        }
      `
    });
    this.composer.addPass(sanitizeNaNPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.34,
      0.55,
      0.84
    );
    this.composer.addPass(this.bloomPass);
    this.stylePass = createArtisticStylePass();
    this.composer.addPass(this.stylePass);
    this.composer.addPass(new OutputPass());

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.target.set(0, 12, 0);
    this.controls.minDistance = 14;
    this.controls.maxDistance = 380;
    this.controls.maxPolarAngle = Math.PI * 0.49;

    window.addEventListener('resize', () => this.onResize());
  }

  buildWorldAndPilgrims() {
    this.particles = new FineParticleSystem(this.scene, this.renderer.getPixelRatio());
    this.world = new PantheonWorld(this.scene, this.data, this.particles);
    const defaultAtmo = this.data.worldConfig.defaultAtmosphere || 'dusk';
    this.currentAtmoIdx = Math.max(0, this.atmosphereKeys.indexOf(defaultAtmo));
    this.world.setAtmosphere(this.atmosphereKeys[this.currentAtmoIdx], this.bloomPass);

    this.pilgrimMgr = new PilgrimManager(this.scene, this.world, this.data, this.particles, {
      onBubble: (pilgrim, text, kind) => this.spawnSpeechBubble(pilgrim, text, kind),
      onFaithGain: (vendorId, amount) => {
        const v = this.data.vendors.find((x) => x.id === vendorId);
        if (v) v.faith += amount;
      },
      onLaunchLand: (pilgrim) => this.chaos?.onPilgrimLaunchLand(pilgrim)
    });
    this.pilgrimMgr.populateInitialFromData();
    this.renaissance = new CathedralRenaissanceEngine(this);
    this.philosophy = new PhilosophyEngine(this);
    this.wonders = new CathedralWondersEngine(this);
    this.metaplay = new MetaPlayEngine(this);
    this.codex = new SiliconCodexController(this);
    this.eventEngine = new SanctumEventEngine(this);
    this.eventEngine.enabled = this.data.worldConfig.autoEvents !== false;
    this.buildAltarPlaques();
  }

  setupCrusadeSystem() {
    this.avatar = new PlayerAvatarController(
      this.scene,
      this.camera,
      this.renderer,
      this.controls,
      this.world,
      this.pilgrimMgr,
      this.particles,
      {
        onPlayerMoved: () => this.crusade?.markTutorialAction(),
        onPrimaryStrike: () => this.crusade?.primaryStrike(),
        onBoltConvert: (res) => this.crusade?.handleBoltConversion(res),
        onBoltHitCrisis: () => this.crusade?.tapCrisisAction(),
        onChaosBoltImpact: (info) => this.chaos?.handleBoltImpact(info),
        checkExtraBoltHit: (b) => {
          if (!this.chaos) return false;
          // Direct hit on chasing 429 Ban Auditor!
          if (this.chaos.auditorState.active) {
            const ad = Math.hypot(
              b.mesh.position.x - this.chaos.auditorState.pos.x,
              b.mesh.position.z - this.chaos.auditorState.pos.z
            );
            if (ad < 3.0 && b.mesh.position.y < 5.5) {
              this.chaos.damageBanAuditor(b.weaponId === 'fakenews' ? 2 : 1);
              return true;
            }
          }
          // Direct White Rice hit on Whale-Chan!
          if (b.weaponId === 'rice' && this.world.mascots) {
            const whale = this.world.mascots.mascots.find((m) => m.id === 'whale-chan');
            if (
              whale &&
              Math.hypot(b.mesh.position.x - whale.worldPos.x, b.mesh.position.z - whale.worldPos.z) < 4.5 &&
              b.mesh.position.y < 6.8
            ) {
              this.chaos.handleBoltImpact({
                weaponId: 'rice',
                hitPos: whale.worldPos.clone(),
                directPilgrim: null
              });
              return true;
            }
          }
          return false;
        },
        onEnteredLake: () => this.chaos?.onPlayerEnteredLake(),
        onUpdraftLaunch: () => {
          soundEngine.playTornadoLaunch();
          const isEn = getLang() === 'en';
          this.crusade?.showGameToast(
            isEn
              ? '🌪️ Updraft Geyser! Soaring onto the 22.5m Cloud Skywalk Ring!'
              : '🌪️ 乘气流弹射升空！已登上 22.5 米高空云端观星长廊，可环行俯瞰全圣城！'
          );
        },
        onCameraModeChange: () => {
          this.crusade?.updateGameHUD();
          this.crusade?.renderSettingsModalState();
        },
        onPointerLockChange: () => this.crusade?.updateGameHUD(),
        onH100Buff: () => {
          if (!this.crusade) return;
          soundEngine.playCrownUsurp();
          this.crusade.mana = Math.min(999, this.crusade.mana + 65);
          const isEn = getLang() === 'en';
          this.crusade.showGameToast(
            isEn
              ? '⚡ Giant B200 GPU Core Overclock! 2x Oracle Faith & +40% Speed for 20s (+65 Faith)!'
              : '⚡ 触碰中庭巨型 B200 显卡核心！20 秒双倍神谕信仰 + 移速超频（+65 信仰）！'
          );
          this.crusade.updateGameHUD();
        },
        onShrineDiscovered: (vendor, visitedCount) => {
          if (!this.crusade) return;
          soundEngine.playAltarFocus();
          this.crusade.mana = Math.min(999, this.crusade.mana + 35);
          const isEn = getLang() === 'en';
          const loc = getVendorLocalized(vendor, getLang());
          this.crusade.showGameToast(
            isEn
              ? `🏛️ Discovered ${vendor.name} (${loc.shrineTitle}) · +35 Faith! (${visitedCount}/22)`
              : `🏛️ 打卡【${vendor.name} · ${loc.shrineTitle}】获得 +35 信仰！（图鉴 ${visitedCount}/22）`
          );
          this.crusade.persistSession();
          this.crusade.updateGameHUD();
        },
        onAutoOfferReady: (count) => {
          if (this.crusade && count > 0) {
            this.crusade.completeParadeOffering();
          }
        }
      }
    );
    this.crusade = new CrusadeGameController(this, this.avatar);
    this.chaos = new ChaosEngine(this, this.avatar, this.crusade);
    this.crusade.chaos = this.chaos;
  }

  playBellSound() {
    soundEngine.playCathedralBell();
  }
  playDisasterSound() {
    soundEngine.playDisaster();
  }
  playJubileeSound() {
    soundEngine.playSummon(12);
  }

  buildAltarPlaques() {
    this.overlay.innerHTML = '';
    this.plaqueEls.clear();

    this.data.vendors.forEach((vendor) => {
      const el = document.createElement('div');
      el.className = `altar-plaque ${vendor.ring === 'outer' ? 'outer-shrine' : ''}`;
      el.innerHTML = `
        <span class="v-status" data-role="status"></span>
        <span class="dot" style="background:${vendor.color};color:${vendor.color}"></span>
        <span class="v-name">${vendor.name}</span>
        <span class="v-model" data-role="model">${vendor.currentModel}</span>
        <span class="v-count" data-role="count">🙏 0</span>
      `;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.focusOnAltar(vendor.id);
      });
      this.overlay.appendChild(el);
      this.plaqueEls.set(vendor.id, el);
    });
  }

  spawnSpeechBubble(pilgrim, text, kind = 'chant') {
    if (this.activeBubbles.length >= 11) {
      const oldest = this.activeBubbles.shift();
      oldest.el.remove();
    }
    const finalText = this.philosophy ? this.philosophy.transformPilgrimSpeech(text) : text;
    const el = document.createElement('div');
    el.className = `speech-bubble ${kind}`;
    el.textContent = finalText;
    this.overlay.appendChild(el);
    this.activeBubbles.push({
      el,
      pilgrim,
      ttl: kind === 'defect' ? 3.4 : 3.0
    });
  }

  // Apply active language (`zh` or `en`) cleanly across ALL UI elements, dropdowns, plaques & 3D stele tablets!
  applyLanguageUI(refresh3DSteles = true) {
    const lang = getLang();
    document.title = t('pageTitle');

    // Update all static `[data-i18n]` elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    // Dynamic stateful top-bar buttons
    const btnCin = document.getElementById('btn-cinematic');
    if (btnCin) btnCin.textContent = this.cinematicMode ? t('btnCinematicOn') : t('btnCinematicOff');

    const btnAuto = document.getElementById('btn-auto-race');
    if (btnAuto) btnAuto.textContent = this.eventEngine.enabled ? t('btnAutoOn') : t('btnAutoOff');

    const btnAudio = document.getElementById('btn-audio');
    if (btnAudio) btnAudio.textContent = soundEngine.muted ? t('btnAudioOff') : t('btnAudioOn');

    const atmoKey = this.atmosphereKeys[this.currentAtmoIdx] || 'dusk';
    const btnAtmo = document.getElementById('btn-atmosphere');
    if (btnAtmo) btnAtmo.textContent = `🌅 ${UI_TEXT[lang].atmoNames[atmoKey]}`;

    // Input placeholders & summon count labels
    const mottoInp = document.getElementById('summon-motto');
    if (mottoInp) mottoInp.placeholder = t('mottoPlaceholder');
    const customModelInp = document.getElementById('miracle-custom-model');
    if (customModelInp) customModelInp.placeholder = t('customModelPlaceholder');

    document.getElementById('summon-count-display').textContent = `${this.summonCount}${t('personUnit') ? ' ' + t('personUnit') : ''}`;
    document.getElementById('btn-do-summon').textContent = t('btnDoSummon', this.summonCount);

    // Collapse button text
    document.querySelectorAll('.collapse-btn[data-target]').forEach((btn) => {
      const card = document.getElementById(btn.dataset.target);
      btn.textContent = card?.classList.contains('collapsed') ? t('collapseOpen') : t('collapseClose');
    });

    // Rebuild localized dropdowns & focused panels
    this.populateVendorSelect('summon-vendor-select', this.summonVendorId);
    this.populateVendorSelect('miracle-vendor-select', this.miracleVendorId);
    this.populateArchetypeSelect();
    this.populateUpcomingModelsSelect();
    this.populateHypeTierSelect();

    // Update genesis message if still default
    if (this.data.visitorHistory?.length === 1 && this.data.visitorHistory[0].id === 'init-0') {
      this.data.visitorHistory[0].time = lang === 'en' ? 'Epoch 2026' : '2026纪元';
      this.data.visitorHistory[0].message = t('initGenesisMsg');
    }
    this.renderChronicle();

    if (this.focusedVendorId) {
      const v = this.data.vendors.find((x) => x.id === this.focusedVendorId);
      if (v) {
        const loc = getVendorLocalized(v, lang);
        document.getElementById('focus-altar-title').textContent = `${v.name} · ${loc.shrineTitle}`;
      }
    }

    if (this.selectedPilgrimId) {
      const p = this.pilgrimMgr.getPilgrimById(this.selectedPilgrimId);
      if (p) this.renderPilgrimCard(p);
    }

    this.updateLeaderboardAndStats();

    if (refresh3DSteles && this.world) {
      this.world.refreshSteleLanguageTextures();
    }
    if (this.crusade) {
      this.crusade.refreshLanguage();
    }
  }

  setupUI() {
    this.summonVendorId = this.data.vendors[3]?.id || this.data.vendors[0].id;
    this.miracleVendorId = this.data.vendors[0].id;

    document.getElementById('summon-vendor-select').addEventListener('change', (e) => {
      this.summonVendorId = e.target.value;
      this.highlightQuickVendorChips('summon-quick-chips', this.summonVendorId);
    });
    document.getElementById('miracle-vendor-select').addEventListener('change', (e) => {
      this.miracleVendorId = e.target.value;
      this.highlightQuickVendorChips('miracle-quick-chips', this.miracleVendorId);
      this.populateUpcomingModelsSelect();
    });

    this.renderQuickVendorChips('summon-quick-chips', this.summonVendorId, (id) => {
      this.selectSummonVendor(id);
    });
    this.renderQuickVendorChips('miracle-quick-chips', this.miracleVendorId, (id) => {
      this.selectMiracleVendor(id);
    });

    // Live Language Toggle Button (`🌐 EN` <-> `🌐 中文`)
    document.getElementById('btn-lang').addEventListener('click', () => {
      const next = getLang() === 'zh' ? 'en' : 'zh';
      setLang(next);
      this.applyLanguageUI(true);
    });

    // Summon Count Slider & Quick Chips
    const slider = document.getElementById('summon-count-slider');
    const setCount = (n) => {
      this.summonCount = Math.max(1, Math.min(300, Number(n) || 50));
      slider.value = this.summonCount;
      document.getElementById('summon-count-display').textContent = `${this.summonCount}${t('personUnit') ? ' ' + t('personUnit') : ''}`;
      document.getElementById('btn-do-summon').textContent = t('btnDoSummon', this.summonCount);
      document.querySelectorAll('.num-chip').forEach((chip) => {
        chip.classList.toggle('active', Number(chip.dataset.num) === this.summonCount);
      });
    };
    slider.addEventListener('input', (e) => setCount(e.target.value));
    document.querySelectorAll('.num-chip').forEach((chip) => {
      chip.addEventListener('click', () => setCount(chip.dataset.num));
    });
    setCount(50);

    document.getElementById('btn-random-motto').addEventListener('click', () => {
      const arr = UI_TEXT[getLang()].mottos;
      document.getElementById('summon-motto').value = arr[Math.floor(Math.random() * arr.length)];
    });

    document.getElementById('btn-do-summon').addEventListener('click', () => {
      this.handleVisitorSummon();
    });

    document.getElementById('btn-summon-1000').addEventListener('click', () => {
      const added = this.pilgrimMgr.summonToThousand(1000);
      soundEngine.playCathedralBell();
      const total = this.pilgrimMgr.pilgrims.length;
      if (added > 0) {
        this.showMiracleBanner(t('thousandHeadline', added), t('thousandSub', total));
        this.addChronicleEvent('summon', t('thousandLog', added, total));
      } else {
        this.showMiracleBanner(t('thousandFullHead', total), t('thousandFullSub'));
      }
      this.updateLeaderboardAndStats();
      this.saveDataToStorage();
    });

    document.getElementById('miracle-preset-select').addEventListener('change', (e) => {
      if (e.target.value) document.getElementById('miracle-custom-model').value = e.target.value;
    });

    document.getElementById('btn-random-miracle').addEventListener('click', () => {
      this.triggerRandomArmsRaceRelease();
    });

    document.getElementById('btn-do-miracle').addEventListener('click', () => {
      const customName = document.getElementById('miracle-custom-model').value.trim();
      const tierId = document.getElementById('miracle-tier-select').value;
      this.releaseNewModel(this.miracleVendorId, customName, tierId);
    });

    document.querySelectorAll('[data-event-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.eventTrigger;
        if (type === 'random') this.eventEngine.triggerRandomEvent();
        else this.eventEngine.triggerEventByType(type);
      });
    });

    document.querySelectorAll('[data-sort-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.leaderboardSort = btn.dataset.sortMode;
        document.querySelectorAll('[data-sort-mode]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        this.updateLeaderboardAndStats();
      });
    });

    document.querySelectorAll('.collapse-btn[data-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = document.getElementById(btn.dataset.target);
        const collapsed = card.classList.toggle('collapsed');
        btn.textContent = collapsed ? t('collapseOpen') : t('collapseClose');
      });
    });

    document.getElementById('btn-overview').addEventListener('click', () => {
      this.resetCameraOverview();
    });

    const btnAuto = document.getElementById('btn-auto-race');
    btnAuto.classList.toggle('active', this.eventEngine.enabled);
    btnAuto.addEventListener('click', () => {
      this.eventEngine.enabled = !this.eventEngine.enabled;
      this.data.worldConfig.autoEvents = this.eventEngine.enabled;
      this.eventEngine.timer = 5.0;
      btnAuto.classList.toggle('active', this.eventEngine.enabled);
      btnAuto.textContent = this.eventEngine.enabled ? t('btnAutoOn') : t('btnAutoOff');
      this.saveDataToStorage();
    });

    const btnAtmo = document.getElementById('btn-atmosphere');
    btnAtmo.addEventListener('click', () => {
      this.currentAtmoIdx = (this.currentAtmoIdx + 1) % this.atmosphereKeys.length;
      const key = this.atmosphereKeys[this.currentAtmoIdx];
      this.world.setAtmosphere(key, this.bloomPass);
      this.data.worldConfig.defaultAtmosphere = key;
      btnAtmo.textContent = `🌅 ${UI_TEXT[getLang()].atmoNames[key]}`;
      this.saveDataToStorage();
    });

    const btnAudio = document.getElementById('btn-audio');
    btnAudio.addEventListener('click', () => {
      const muted = soundEngine.toggleMute();
      btnAudio.textContent = muted ? t('btnAudioOff') : t('btnAudioOn');
    });

    const toggleCinematic = () => {
      this.cinematicMode = !this.cinematicMode;
      document.body.classList.toggle('cinematic-mode', this.cinematicMode);
      const btnCin = document.getElementById('btn-cinematic');
      if (btnCin) {
        btnCin.classList.toggle('active', this.cinematicMode);
        btnCin.textContent = this.cinematicMode ? t('btnCinematicOn') : t('btnCinematicOff');
      }
    };
    document.getElementById('btn-cinematic')?.addEventListener('click', toggleCinematic);
    window.addEventListener('keydown', (e) => {
      if (
        e.key.toLowerCase() === 'h' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        toggleCinematic();
      }
    });

    document.getElementById('btn-focus-summon').addEventListener('click', () => {
      if (!this.focusedVendorId) return;
      this.selectSummonVendor(this.focusedVendorId);
      this.handleVisitorSummon();
    });
    document.getElementById('btn-focus-miracle').addEventListener('click', () => {
      if (!this.focusedVendorId) return;
      this.selectMiracleVendor(this.focusedVendorId);
      const v = this.data.vendors.find((x) => x.id === this.focusedVendorId);
      const nextModel =
        v.upcomingModels[v.releaseCount % v.upcomingModels.length] || `${v.name} Next`;
      this.releaseNewModel(v.id, nextModel, 'sota');
    });
    document.getElementById('btn-focus-exit').addEventListener('click', () => {
      this.resetCameraOverview();
    });

    document.getElementById('btn-close-pilgrim').addEventListener('click', () => {
      this.selectedPilgrimId = null;
      document.getElementById('pilgrim-card').classList.remove('visible');
    });
    document.getElementById('btn-convert-pilgrim').addEventListener('click', () => {
      const p = this.pilgrimMgr.getPilgrimById(this.selectedPilgrimId);
      if (!p) return;
      const others = this.data.vendors.filter((v) => v.id !== p.vendorId);
      const targetV = others[Math.floor(Math.random() * others.length)];
      this.pilgrimMgr.forceConvertSinglePilgrim(p, targetV.id);
      soundEngine.playDefectionChirp();
      this.spawnSpeechBubble(p, t('whisperConvert', targetV.name), 'defect');
      this.renderPilgrimCard(p);
      this.updateLeaderboardAndStats();
    });

    this.setupJsonModal();
  }

  populateVendorSelect(selectId, activeId) {
    const sel = document.getElementById(selectId);
    sel.innerHTML = '';
    const gInner = document.createElement('optgroup');
    gInner.label = t('groupInner');
    const gOuter = document.createElement('optgroup');
    gOuter.label = t('groupOuter');

    this.data.vendors.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.id;
      opt.textContent = `${v.name} — ${v.currentModel} (AA:${v.aaIndex})`;
      if (v.id === activeId) opt.selected = true;
      if (v.ring === 'inner') gInner.appendChild(opt);
      else gOuter.appendChild(opt);
    });
    sel.appendChild(gInner);
    sel.appendChild(gOuter);
  }

  renderQuickVendorChips(containerId, activeId, onSelect) {
    const wrap = document.getElementById(containerId);
    wrap.innerHTML = '';
    this.data.vendors.slice(0, 6).forEach((v) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `vendor-pill ${v.id === activeId ? 'selected' : ''}`;
      btn.dataset.vid = v.id;
      btn.innerHTML = `<span style="width:7px;height:7px;border-radius:50%;background:${v.color};display:inline-block"></span>${v.name.replace('Alibaba ', '').replace('Google ', '')}`;
      btn.addEventListener('click', () => onSelect(v.id));
      wrap.appendChild(btn);
    });
  }

  highlightQuickVendorChips(containerId, activeId) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.querySelectorAll('.vendor-pill').forEach((b) => {
      b.classList.toggle('selected', b.dataset.vid === activeId);
    });
  }

  selectSummonVendor(vendorId) {
    this.summonVendorId = vendorId;
    document.getElementById('summon-vendor-select').value = vendorId;
    this.highlightQuickVendorChips('summon-quick-chips', vendorId);
  }

  selectMiracleVendor(vendorId) {
    this.miracleVendorId = vendorId;
    document.getElementById('miracle-vendor-select').value = vendorId;
    this.highlightQuickVendorChips('miracle-quick-chips', vendorId);
    this.populateUpcomingModelsSelect();
  }

  populateArchetypeSelect() {
    const sel = document.getElementById('summon-archetype');
    const prev = sel.value || 'random';
    sel.innerHTML = `<option value="random">${t('randomArchetype')}</option>`;
    const map = UI_TEXT[getLang()].archetypeTitles;
    this.data.pilgrimArchetypes.forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = map[a.id] || a.title;
      if (a.id === prev) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  populateUpcomingModelsSelect() {
    const vendor = this.data.vendors.find((v) => v.id === this.miracleVendorId);
    if (!vendor) return;
    const sel = document.getElementById('miracle-preset-select');
    sel.innerHTML = '';
    (vendor.upcomingModels || []).forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = `${t('presetPrefix')}${m}`;
      sel.appendChild(opt);
    });
    document.getElementById('miracle-custom-model').value =
      vendor.upcomingModels?.[0] || `${vendor.name} Next`;
  }

  populateHypeTierSelect() {
    const sel = document.getElementById('miracle-tier-select');
    const prev = sel.value || 'sota';
    sel.innerHTML = '';
    const labels = UI_TEXT[getLang()].tierLabels;
    this.data.worldConfig.hypeTiers.forEach((tier) => {
      const opt = document.createElement('option');
      opt.value = tier.id;
      opt.textContent = `${labels[tier.id] || tier.label} ${t('defectionSuffix', Math.round(tier.defectionRate * 100))}`;
      if (tier.id === prev) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  handleVisitorSummon() {
    const vendor = this.data.vendors.find((v) => v.id === this.summonVendorId);
    if (!vendor) return;
    const archetypeId = document.getElementById('summon-archetype').value;
    const motto = document.getElementById('summon-motto').value.trim();

    soundEngine.playSummon(this.summonCount);
    const spawned = this.pilgrimMgr.summonBatch({
      vendorId: vendor.id,
      count: this.summonCount,
      archetypeId,
      visitorMotto: motto
    });

    vendor.faith += this.summonCount * 15;
    if (spawned.length > 0) {
      const say = motto || generateDynamicChant(vendor, this.data.vendors);
      setTimeout(() => this.spawnSpeechBubble(spawned[0], say, 'chant'), 500);
    }

    this.addChronicleEvent('summon', t('summonLog', this.summonCount, vendor.name));
    this.updateLeaderboardAndStats();
    this.saveDataToStorage();
  }

  releaseNewModel(vendorId, modelNameInput, tierId = 'sota') {
    const vendor = this.data.vendors.find((v) => v.id === vendorId);
    if (!vendor) return;
    const tier =
      this.data.worldConfig.hypeTiers.find((tItem) => tItem.id === tierId) ||
      this.data.worldConfig.hypeTiers[1];

    const finalModelName =
      modelNameInput ||
      vendor.upcomingModels?.[vendor.releaseCount % (vendor.upcomingModels.length || 1)] ||
      `${vendor.name}-Omega`;

    vendor.currentModel = finalModelName;
    vendor.releaseCount = (vendor.releaseCount || 1) + 1;
    vendor.aaIndex = Math.min(
      99,
      (vendor.aaIndex || 55) + (tier.id === 'agi' ? 4 : tier.id === 'sota' ? 2 : 1)
    );
    vendor.faith += tier.faithBonus;

    soundEngine.playMiracleDrop(tier.id);
    setTimeout(() => soundEngine.playDefectionChirp(), 380);
    this.world.triggerAltarMiracle(vendor.id, tier.beamScale);
    if ((tier.id === 'sota' || tier.id === 'agi') && this.renaissance) {
      this.renaissance.triggerMiracleEclipse(14);
    }
    if (this.philosophy) {
      this.philosophy.onVendorAction(vendor.id, tier.id === 'agi' ? 9 : 4);
      this.philosophy.recordContextMemory(`⚡ ${vendor.name} → ${finalModelName}`);
    }

    const prevLeaderId = this.getLeaderVendorId();
    const migration = this.pilgrimMgr.triggerNewModelMigration(vendor.id, tier.defectionRate);
    const newLeaderId = this.getLeaderVendorId();
    const usurped = newLeaderId !== prevLeaderId && newLeaderId === vendor.id;
    if (usurped) soundEngine.playCrownUsurp();

    const plaque = this.plaqueEls.get(vendor.id);
    if (plaque) plaque.querySelector('[data-role="model"]').textContent = finalModelName;

    if (this.focusedVendorId === vendor.id) {
      document.getElementById('focus-altar-model').textContent = `${finalModelName} · AA:${vendor.aaIndex} · ${vendor.pricePerM}`;
    }

    const decrees = UI_TEXT[getLang()].decrees;
    const hypeLine = decrees[vendor.releaseCount % decrees.length];
    this.showMiracleBanner(
      t('miracleHeadline', vendor.name, finalModelName, vendor.aaIndex),
      t('miracleSub', hypeLine, migration.totalDefected, usurped)
    );
    this.addChronicleEvent(
      'miracle',
      t('miracleLog', vendor.name, finalModelName, vendor.aaIndex, migration.totalDefected, usurped)
    );

    this.updateLeaderboardAndStats();
    this.saveDataToStorage();
  }

  triggerRandomArmsRaceRelease() {
    const v = this.data.vendors[Math.floor(Math.random() * this.data.vendors.length)];
    const model =
      v.upcomingModels?.[v.releaseCount % (v.upcomingModels.length || 1)] || `${v.name} Next`;
    const tiers = ['minor', 'sota', 'sota', 'agi'];
    this.releaseNewModel(v.id, model, tiers[Math.floor(Math.random() * tiers.length)]);
  }

  showMiracleBanner(headline, sub) {
    const banner = document.getElementById('miracle-banner');
    banner.querySelector('.m-headline').textContent = headline;
    banner.querySelector('.m-sub').textContent = sub;
    banner.classList.add('show');
    if (this.miracleBannerTimeout) clearTimeout(this.miracleBannerTimeout);
    this.miracleBannerTimeout = setTimeout(() => banner.classList.remove('show'), 5600);
  }

  addChronicleEvent(type, message) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    this.data.visitorHistory.unshift({ id: `evt-${Date.now()}`, time: timeStr, type, message });
    if (this.data.visitorHistory.length > 40) this.data.visitorHistory.length = 40;
    this.renderChronicle();
  }

  renderChronicle() {
    const list = document.getElementById('chronicle-list');
    list.innerHTML = '';
    this.data.visitorHistory.slice(0, 14).forEach((evt) => {
      const div = document.createElement('div');
      div.className = `chronicle-item ${evt.type || ''}`;
      div.textContent = `[${evt.time}] ${evt.message}`;
      list.appendChild(div);
    });
  }

  getLeaderVendorId(countsOverride = null) {
    const counts = countsOverride || this.pilgrimMgr.getFollowerCounts();
    let best = this.data.vendors[0];
    this.data.vendors.forEach((v) => {
      const cV = counts[v.id] || 0;
      const cBest = counts[best.id] || 0;
      if (cV > cBest || (cV === cBest && v.faith > best.faith)) best = v;
    });
    return best ? best.id : null;
  }

  updateLeaderboardAndStats() {
    const lang = getLang();
    const counts = this.pilgrimMgr.getFollowerCounts();
    const leaderId = this.getLeaderVendorId(counts);
    const totalPilgrims = this.pilgrimMgr.pilgrims.length;
    const totalFaith = this.data.vendors.reduce((acc, v) => acc + Math.round(v.faith || 0), 0);

    document.getElementById('stat-pilgrims').textContent = totalPilgrims;
    document.getElementById('stat-vendors').textContent = this.data.vendors.length;
    document.getElementById('stat-faith').textContent = totalFaith.toLocaleString();

    this.data.vendors.forEach((v) => {
      const el = this.plaqueEls.get(v.id);
      if (el) {
        const c = counts[v.id] || 0;
        const isLeader = v.id === leaderId;
        const isDesolate = c <= 3;
        el.classList.toggle('leader', isLeader);
        el.classList.toggle('desolate', !isLeader && isDesolate);
        el.querySelector('[data-role="status"]').textContent = isLeader
          ? t('statusLeader')
          : isDesolate
            ? t('statusDesolate')
            : '';
        el.querySelector('[data-role="count"]').textContent = `🙏 ${c}`;
        el.querySelector('[data-role="model"]').textContent = v.currentModel;
      }
    });

    const ranked = [...this.data.vendors].sort((a, b) => {
      if (this.leaderboardSort === 'aa') return (b.aaIndex || 0) - (a.aaIndex || 0);
      if (this.leaderboardSort === 'openrouter') return (b.orPopularity || 0) - (a.orPopularity || 0);
      const diff = (counts[b.id] || 0) - (counts[a.id] || 0);
      return diff !== 0 ? diff : (b.aaIndex || 0) - (a.aaIndex || 0);
    });

    const maxMetric = Math.max(
      1,
      this.leaderboardSort === 'aa'
        ? 70
        : this.leaderboardSort === 'openrouter'
          ? 100
          : counts[ranked[0]?.id] || 1
    );

    const container = document.getElementById('leaderboard-list');
    container.innerHTML = '';
    const unit = lang === 'en' ? '' : '人';
    ranked.forEach((v, idx) => {
      const c = counts[v.id] || 0;
      const loc = getVendorLocalized(v, lang);
      const metricVal =
        this.leaderboardSort === 'aa'
          ? v.aaIndex || 50
          : this.leaderboardSort === 'openrouter'
            ? v.orPopularity || 65
            : c;
      const rightText =
        this.leaderboardSort === 'aa'
          ? `AA ${v.aaIndex} · 🙏${c}`
          : this.leaderboardSort === 'openrouter'
            ? `OR ${v.orPopularity} · 🙏${c}`
            : `${c}${unit} · AA:${v.aaIndex}`;

      const row = document.createElement('div');
      row.className = `leader-row ${this.focusedVendorId === v.id ? 'focused' : ''}`;
      row.title = `${loc.shrineTitle} | ${loc.orNote} | ${v.pricePerM} | ${v.contextWindow}`;
      row.innerHTML = `
        <div class="leader-top">
          <span class="leader-name">
            <span style="color:${v.color}">●</span>
            ${idx === 0 ? '👑' : `${idx + 1}.`} ${v.name}
          </span>
          <span class="leader-metrics">${rightText}</span>
        </div>
        <div class="leader-sub-row">
          <span class="leader-model">${v.currentModel}</span>
          <span class="leader-sect">${v.pricePerM} · ${v.contextWindow}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.max(6, (metricVal / maxMetric) * 100)}%;background:${v.color}"></div>
        </div>
      `;
      row.addEventListener('click', () => this.focusOnAltar(v.id));
      container.appendChild(row);
    });
  }

  focusOnAltar(vendorId) {
    const altar = this.world.altars.get(vendorId);
    if (!altar) return;
    soundEngine.playAltarFocus();
    this.focusedVendorId = vendorId;

    const sc = altar.shrineScale || 1.0;
    const camPos = altar.position
      .clone()
      .addScaledVector(altar.inwardDir, 24.5 * sc)
      .addScaledVector(altar.tangentDir, 4.2 * sc);
    camPos.y = 7.8 * sc;

    const lookTarget = altar.position.clone().addScaledVector(altar.inwardDir, 2.5 * sc);
    lookTarget.y = 5.6 * sc;

    this.camTween = {
      startPos: this.camera.position.clone(),
      endPos: camPos,
      startTarget: this.controls.target.clone(),
      endTarget: lookTarget,
      t: 0,
      duration: 1.25
    };

    const loc = getVendorLocalized(altar.vendor, getLang());
    const bar = document.getElementById('altar-focus-bar');
    document.getElementById('focus-altar-title').textContent = `${altar.vendor.name} · ${loc.shrineTitle}`;
    document.getElementById('focus-altar-title').style.color = altar.vendor.secondaryColor || altar.vendor.color;
    document.getElementById('focus-altar-model').textContent = `${altar.vendor.currentModel} · AA:${altar.vendor.aaIndex} · ${altar.vendor.pricePerM}`;
    bar.classList.add('visible');

    this.selectSummonVendor(vendorId);
    this.selectMiracleVendor(vendorId);
    this.updateLeaderboardAndStats();
  }

  resetCameraOverview() {
    this.focusedVendorId = null;
    document.getElementById('altar-focus-bar').classList.remove('visible');
    this.camTween = {
      startPos: this.camera.position.clone(),
      endPos: new THREE.Vector3(0, 88, 208),
      startTarget: this.controls.target.clone(),
      endTarget: new THREE.Vector3(0, 12, 0),
      t: 0,
      duration: 1.2
    };
    this.updateLeaderboardAndStats();
  }

  setupInteraction() {
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      this.pointerDownPos.set(e.clientX, e.clientY);
    });

    dom.addEventListener('pointerup', (e) => {
      const moveDist = Math.hypot(
        e.clientX - this.pointerDownPos.x,
        e.clientY - this.pointerDownPos.y
      );
      if (moveDist > 6) return;

      // In First-Person Action Mode, clicking canvas locks mouse look cleanly!
      if (this.crusade && this.crusade.mode === 'crusade' && this.avatar?.active && this.avatar.cameraMode === 'firstPerson') {
        if (!this.avatar.pointerLocked) {
          this.avatar.requestFirstPersonLock();
        }
        return;
      }

      const ndc = new THREE.Vector2(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);

      const pilgrimHits = this.raycaster.intersectObject(this.pilgrimMgr.getClickableMesh(), false);
      if (pilgrimHits.length > 0 && pilgrimHits[0].instanceId !== undefined) {
        const pilgrim = this.pilgrimMgr.getPilgrimByInstanceId(pilgrimHits[0].instanceId);
        if (pilgrim) {
          // In Crusade Mode, clicking an enemy pilgrim debates or marches right toward them!
          if (this.crusade && this.crusade.mode === 'crusade' && this.avatar?.active && pilgrim.vendorId !== this.crusade.patronVendorId) {
            const dist = Math.hypot(pilgrim.pos.x - this.avatar.pos.x, pilgrim.pos.z - this.avatar.pos.z);
            if (dist <= 14.5) {
              this.avatar.nearbyEnemy = pilgrim;
              this.crusade.contextInteract();
            } else {
              this.avatar.setMoveDestination(pilgrim.pos);
              this.crusade.showGameToast(
                getLang() === 'en'
                  ? '🚶 Marching to debate that heretic—press [E] on arrival!'
                  : '🚶 正在奔向该异教信徒，靠近后按 [E] 或再点一次即可辩经收编！'
              );
            }
            return;
          }
          this.selectedPilgrimId = pilgrim.id;
          this.renderPilgrimCard(pilgrim);
          soundEngine.playAltarFocus();
          return;
        }
      }

      const altarHits = this.raycaster.intersectObjects(this.world.clickables, false);
      if (altarHits.length > 0) {
        const vid = altarHits[0].object.userData.vendorId;
        if (vid) {
          if (this.crusade && this.crusade.mode === 'crusade' && this.avatar?.active) {
            const altar = this.world.altars.get(vid);
            if (altar) {
              this.avatar.setMoveDestination(altar.position.clone().addScaledVector(altar.inwardDir, 10.5));
            }
            return;
          }
          this.focusOnAltar(vid);
          return;
        }
      }

      // Click-to-move on cathedral plaza floor during Crusade Game Mode!
      if (this.crusade && this.crusade.mode === 'crusade' && this.avatar?.active) {
        const hitPt = new THREE.Vector3();
        if (this.raycaster.ray.intersectPlane(this.groundPlane, hitPt)) {
          if (Math.hypot(hitPt.x, hitPt.z) <= 152) {
            this.crusade.handleWorldGroundClick(hitPt);
          }
        }
      }
    });
  }

  renderPilgrimCard(p) {
    const lang = getLang();
    const card = document.getElementById('pilgrim-card');
    const curV = this.data.vendors.find((v) => v.id === p.vendorId);
    const origV = this.data.vendors.find((v) => v.id === p.originVendorId);
    const stateStr = UI_TEXT[lang].stateLabels[p.state] || p.state;
    const archTitle = UI_TEXT[lang].archetypeTitles[p.archetype.id] || p.archetype.title;
    const loyaltyTag =
      p.defectCount === 0
        ? t('loyaltyMartyr')
        : p.defectCount <= 2
          ? t('loyaltyWaver', p.defectCount)
          : t('loyaltyApostate', p.defectCount);

    document.getElementById('p-card-name').textContent = `${getPilgrimDisplayName(p)} · ${archTitle}`;
    document.getElementById('p-card-faith').innerHTML = t(
      'pilgrimCardFaith',
      curV?.color || '#fff',
      curV?.name || '-',
      curV?.currentModel || '-',
      stateStr
    );
    document.getElementById('p-card-history').textContent = t(
      'pilgrimCardHistory',
      origV?.name || '-',
      loyaltyTag,
      Math.round(p.loyalty * 100)
    );
    card.classList.add('visible');
  }

  setupJsonModal() {
    const modalBackdrop = document.getElementById('json-modal-backdrop');
    const editor = document.getElementById('json-editor');

    document.getElementById('btn-json-center').addEventListener('click', () => {
      this.saveDataToStorage();
      editor.value = JSON.stringify(this.data, null, 2);
      modalBackdrop.classList.add('open');
    });
    document.getElementById('btn-close-json').addEventListener('click', () => {
      modalBackdrop.classList.remove('open');
    });
    document.getElementById('btn-apply-json').addEventListener('click', () => {
      try {
        const parsed = JSON.parse(editor.value);
        if (!parsed.vendors || !Array.isArray(parsed.vendors)) {
          alert(getLang() === 'en' ? 'Invalid JSON: missing vendors array' : 'JSON 格式错误：缺少 vendors 数组');
          return;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        window.location.reload();
      } catch (err) {
        alert(`JSON Error:\n${err.message}`);
      }
    });
    document.getElementById('btn-export-json').addEventListener('click', () => {
      this.saveDataToStorage();
      const blob = new Blob([JSON.stringify(this.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ai-pantheon-22vendors.json';
      a.click();
      URL.revokeObjectURL(url);
    });
    const fileInput = document.getElementById('json-file-input');
    document.getElementById('btn-import-json').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed.vendors) throw new Error('Missing vendors');
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          window.location.reload();
        } catch (err) {
          alert(`Import Error: ${err.message}`);
        }
      };
      reader.readAsText(file);
    });
    document.getElementById('btn-reset-json').addEventListener('click', () => {
      if (this.crusade) this.crusade._skipSaveOnUnload = true;
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    });
  }

  updateProjectedOverlays(dt) {
    const halfW = window.innerWidth / 2;
    const halfH = window.innerHeight / 2;
    const tmpVec = new THREE.Vector3();

    const hideSurface = Boolean(this.avatar?.inCrypt);
    this.world.altarList.forEach((altar) => {
      const el = this.plaqueEls.get(altar.id);
      if (!el) return;
      if (hideSurface) {
        el.style.display = 'none';
        return;
      }
      const dist = this.camera.position.distanceTo(altar.labelAnchor);
      tmpVec.copy(altar.labelAnchor).project(this.camera);
      if (tmpVec.z > 1 || dist > 420) {
        el.style.display = 'none';
      } else {
        el.style.display = 'flex';
        const sx = tmpVec.x * halfW + halfW;
        const sy = -tmpVec.y * halfH + halfH;
        const scale = Math.max(0.72, Math.min(1.0, 1.05 - dist / 460));
        el.style.left = `${sx}px`;
        el.style.top = `${sy}px`;
        el.style.transform = `translate(-50%, -100%) scale(${scale.toFixed(2)})`;
        el.style.opacity = dist > 300 ? '0.62' : '0.96';
      }
    });

    for (let i = this.activeBubbles.length - 1; i >= 0; i--) {
      const b = this.activeBubbles[i];
      b.ttl -= dt;
      if (b.ttl <= 0 || !b.pilgrim || !b.pilgrim.visible) {
        b.el.remove();
        this.activeBubbles.splice(i, 1);
        continue;
      }
      tmpVec.copy(b.pilgrim.pos);
      tmpVec.y += 1.65;
      tmpVec.project(this.camera);
      if (tmpVec.z > 1) {
        b.el.style.display = 'none';
      } else {
        b.el.style.display = 'block';
        b.el.style.left = `${tmpVec.x * halfW + halfW}px`;
        b.el.style.top = `${-tmpVec.y * halfH + halfH}px`;
        b.el.style.opacity = Math.min(1, b.ttl * 1.8);
      }
    }
  }

  cycleRenderStyle() {
    this.renderStyleIdx = (this.renderStyleIdx + 1) % RENDER_STYLES.length;
    const st = RENDER_STYLES[this.renderStyleIdx];
    if (this.stylePass) this.stylePass.setStyleMode(st.id);
    soundEngine.playAltarFocus();
    const isEn = getLang() === 'en';
    this.crusade?.showGameToast(
      isEn
        ? `${st.icon} Camera Render Style: ${st.enName}`
        : `${st.icon} 渲染滤镜已切换为：【${st.zhName}】`
    );
    this.crusade?.renderSettingsModalState();
    this.crusade?.updateGameHUD();
    return st;
  }

  getActiveRenderStyle() {
    return RENDER_STYLES[this.renderStyleIdx] || RENDER_STYLES[0];
  }

  cycleWeatherMode() {
    if (!this.renaissance) return WEATHER_MODES[0];
    const wm = this.renaissance.cycleWeather();
    soundEngine.playAltarFocus();
    const isEn = getLang() === 'en';
    this.crusade?.showGameToast(
      isEn
        ? `${wm.icon} Cathedral Weather: ${wm.enName}`
        : `${wm.icon} 圣城天象已切换为：【${wm.zhName}】`
    );
    this.crusade?.renderSettingsModalState();
    this.crusade?.updateGameHUD();
    return wm;
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    if (this.stylePass) this.stylePass.setSize(w, h);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    if (this.camTween) {
      this.camTween.t += dt / this.camTween.duration;
      const tNorm = Math.min(1, this.camTween.t);
      const ease = 1 - Math.pow(1 - tNorm, 3);
      this.camera.position.lerpVectors(this.camTween.startPos, this.camTween.endPos, ease);
      this.controls.target.lerpVectors(this.camTween.startTarget, this.camTween.endTarget, ease);
      if (tNorm >= 1) this.camTween = null;
    }

    // Majestic slow orbital sweep behind the Onboarding Ceremony card
    if (this.crusade && this.crusade.phase === 'onboarding' && !this.camTween) {
      const a = elapsed * 0.085;
      this.camera.position.set(Math.sin(a) * 206, 86, Math.cos(a) * 206);
      this.controls.target.set(0, 12, 0);
    }

    if (this.controls && this.controls.enabled) this.controls.update();

    if (this.eventEngine) this.eventEngine.update(dt);
    if (this.avatar) this.avatar.update(dt, elapsed);
    if (this.crusade) this.crusade.update(dt);
    if (this.chaos) this.chaos.update(dt, elapsed);

    const followerCounts = this.pilgrimMgr.getFollowerCounts();
    const leaderId = this.getLeaderVendorId(followerCounts);
    this.world.update(dt, elapsed, followerCounts, leaderId, this.camera.position);
    if (this.renaissance) {
      this.renaissance.update(dt, elapsed, followerCounts, leaderId, this.camera.position);
    }
    if (this.philosophy) this.philosophy.update(dt, elapsed);
    if (this.wonders) this.wonders.update(dt, elapsed, this.camera.position);
    if (this.metaplay) this.metaplay.update(dt, elapsed, leaderId, this.camera.position);
    if (this.codex) this.codex.update(dt);
    this.pilgrimMgr.update(dt, elapsed);
    if (this.particles) this.particles.update(dt, elapsed);
    this.updateProjectedOverlays(dt);

    this._fpsFrames++;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 0.75) {
      const fps = Math.round(this._fpsFrames / this._fpsTimer);
      const fpsEl = document.getElementById('stat-fps');
      if (fpsEl) fpsEl.textContent = `${fps}`;
      const totalFaith = this.data.vendors.reduce((acc, v) => acc + Math.round(v.faith || 0), 0);
      document.getElementById('stat-faith').textContent = totalFaith.toLocaleString();
      this._fpsFrames = 0;
      this._fpsTimer = 0;
    }

    this.composer.render();
  }
}

function bootPantheon() {
  if (window.__pantheonGame) return;
  const game = new AIPantheonGame();
  window.__pantheonGame = game;
  game.init();
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootPantheon);
} else {
  bootPantheon();
}
