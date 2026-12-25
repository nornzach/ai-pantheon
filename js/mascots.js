import * as THREE from 'three';

// ============================================================================
// LUXURY 2.5D ILLUMINATED ANIME CHARACTER STANDEES (v6.0)
// Crisp transparent PNG artwork mounted on gilded obsidian museum pedestals
// with rotating floor magic rings, soft rim-glow halos, gentle breathing sway,
// and smooth Y-axis camera-facing so every character looks razor-sharp from any angle!
// ============================================================================

function createPlaqueTextTexture(title, subtitle, accentHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0b0e18';
  ctx.fillRect(0, 0, 512, 144);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 496, 128);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fef3c7';
  ctx.font = '800 36px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(title, 256, 66);

  ctx.fillStyle = accentHex;
  ctx.font = '700 22px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(subtitle, 256, 108);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftAuraTexture(hexColor) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  g.addColorStop(0, hexColor + '99');
  g.addColorStop(0.45, hexColor + '33');
  g.addColorStop(1, hexColor + '00');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPedestal(stoneMat, goldMat, accentHex, title, subtitle, radius = 1.85) {
  const grp = new THREE.Group();

  // Two-step beveled obsidian-and-gold museum plinth
  const base1 = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 1.12, 0.38, 32),
    stoneMat
  );
  base1.position.y = 0.19;
  base1.receiveShadow = true;
  base1.castShadow = true;

  const base2 = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.84, radius * 0.94, 0.34, 32),
    stoneMat
  );
  base2.position.y = 0.55;
  base2.receiveShadow = true;
  base2.castShadow = true;
  grp.add(base1, base2);

  // Imperial gold crown moldings
  const rim1 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.96, 0.045, 8, 42), goldMat);
  rim1.rotation.x = Math.PI / 2;
  rim1.position.y = 0.39;
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.85, 0.055, 8, 42), goldMat);
  rim2.rotation.x = Math.PI / 2;
  rim2.position.y = 0.73;
  grp.add(rim1, rim2);

  // Rotating luminous rune ring around the base
  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(radius * 1.15, radius * 1.38, 48),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.05;
  grp.add(glowRing);

  // Crisp engraved nameplate on front of plinth
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 0.64),
    new THREE.MeshBasicMaterial({ map: createPlaqueTextTexture(title, subtitle, accentHex) })
  );
  plaque.position.set(0, 0.38, radius * 1.1);
  grp.add(plaque);

  return { group: grp, glowRing };
}

function buildStandeeMascot(config, stoneMat, goldMat, loader) {
  const root = new THREE.Group();
  const ped = buildPedestal(
    stoneMat,
    goldMat,
    config.accentHex,
    config.plaqueTitle,
    config.plaqueSub,
    config.pedestalRadius || 1.85
  );
  root.add(ped.group);

  // Pivot that gently turns on Y-axis to face the player smoothly (HD-2D standee polish!)
  const facePivot = new THREE.Group();
  facePivot.position.y = 0.74;
  root.add(facePivot);

  // Soft volumetric backlight glow disc behind the character cutout
  const auraDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(config.height * 1.05, config.height * 1.05),
    new THREE.MeshBasicMaterial({
      map: createSoftAuraTexture(config.accentHex),
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  auraDisc.position.set(0, config.height * 0.52, -0.18);
  facePivot.add(auraDisc);

  // Subtle decorative golden halo ring arching behind character
  const archHalo = new THREE.Mesh(
    new THREE.TorusGeometry(config.height * 0.44, 0.045, 8, 48),
    goldMat
  );
  archHalo.position.set(0, config.height * 0.56, -0.14);
  facePivot.add(archHalo);

  // High-Res Transparent PNG Character Standee Plane!
  const aspect = config.widthPx / config.heightPx;
  const h = config.height;
  const w = h * aspect;

  const tex = loader.load(config.imageUrl);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const standeeMat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.08,
    side: THREE.DoubleSide
  });

  const standeeMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), standeeMat);
  standeeMesh.position.set(0, h * 0.5, 0.02);
  facePivot.add(standeeMesh);

  return {
    id: config.id,
    vendorId: config.vendorId,
    mesh: root,
    facePivot,
    standeeMesh,
    auraDisc,
    archHalo,
    glowRing: ped.glowRing,
    baseHeight: h,
    nameZh: config.nameZh,
    nameEn: config.nameEn,
    blessZh: config.blessZh,
    blessEn: config.blessEn,
    animate(elapsed, cameraPos) {
      // Gentle breathing levitation + soft halo shimmer
      standeeMesh.position.y = h * 0.5 + Math.sin(elapsed * 2.1 + config.phase) * 0.1;
      archHalo.rotation.z = elapsed * 0.25 * (config.phase % 2 === 0 ? 1 : -1);
      auraDisc.material.opacity = 0.34 + Math.sin(elapsed * 2.6 + config.phase) * 0.09;
      ped.glowRing.rotation.z = elapsed * 0.3;

      // Always face the viewer cleanly on Y-axis in world space (zero Euler flip artifacts!)
      if (cameraPos && this.worldPos) {
        facePivot.lookAt(cameraPos.x, this.worldPos.y + 0.74, cameraPos.z);
      }
    }
  };
}

export class MascotManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.loader = new THREE.TextureLoader();
    this.mascots = [];
    this.buildAll();
  }

  buildAll() {
    const stoneMat = this.world.cathedralStoneMat;
    const goldMat = this.world.imperialGoldMat;

    const dsAltar = this.world.altars.get('deepseek');
    if (dsAltar) {
      // 1. DeepSeek 鲸鱼娘 (Whale-Chan — blue-white maid + whale tail + bowl of white rice!)
      const whale = buildStandeeMascot(
        {
          id: 'whale-chan',
          vendorId: 'deepseek',
          imageUrl: './assets/whale_chan.png?v=6.0.0',
          widthPx: 452,
          heightPx: 820,
          height: 5.6,
          pedestalRadius: 1.75,
          accentHex: '#38bdf8',
          phase: 0,
          plaqueTitle: '🐋 鲸鱼娘 · DeepSeek',
          plaqueSub: '开源大米饭守护神 · 别叫我大肥鱼！',
          nameZh: '🐋 鲸鱼娘 (DeepSeek)',
          nameEn: '🐋 Whale-Chan (DeepSeek)',
          blessZh: '「鱼片不许叫我大肥鱼！哼，赏你一碗白米饭 + 110 信仰与 15 秒开源双倍超频！」',
          blessEn: '"Don\'t call me chubby whale! Here\'s warm rice + +110 Faith & 15s 2x Open-Weight Overclock!"'
        },
        stoneMat,
        goldMat,
        this.loader
      );
      const posW = dsAltar.position
        .clone()
        .addScaledVector(dsAltar.inwardDir, 6.4)
        .addScaledVector(dsAltar.tangentDir, -8.2);
      whale.mesh.position.set(posW.x, 0.02, posW.z);
      whale.mesh.rotation.y = Math.atan2(-posW.x, -posW.z);
      whale.worldPos = posW.clone();
      this.scene.add(whale.mesh);
      this.mascots.push(whale);

      // 2. 梁圣 · 西装肌肉战神 (Gigachad Buff Liang Wenfeng — glasses + suit thug + GPU over shoulder!)
      const liang = buildStandeeMascot(
        {
          id: 'buff-liang',
          vendorId: 'deepseek',
          imageUrl: './assets/buff_liang.png?v=6.0.0',
          widthPx: 474,
          heightPx: 840,
          height: 6.1,
          pedestalRadius: 1.9,
          accentHex: '#fbbf24',
          phase: 1,
          plaqueTitle: '💪 梁圣 · 梁武峰',
          plaqueSub: '西装算力暴徒 · MIT $0.14/M',
          nameZh: '💪 梁圣 · 西装肌肉战神',
          nameEn: '💪 Gigachad Buff Liang',
          blessZh: '「嘘——别废话，开源算力全给我拉满！」梁圣赐你 20 秒三倍西装暴徒超频 + 130 信仰！',
          blessEn: '"Shhh—max out open compute!" Buff Liang grants 20s 3x Gigachad Overclock + +130 Faith!'
        },
        stoneMat,
        goldMat,
        this.loader
      );
      const posL = dsAltar.position
        .clone()
        .addScaledVector(dsAltar.inwardDir, 6.4)
        .addScaledVector(dsAltar.tangentDir, 8.6);
      liang.mesh.position.set(posL.x, 0.02, posL.z);
      liang.mesh.rotation.y = Math.atan2(-posL.x, -posL.z);
      liang.worldPos = posL.clone();
      this.scene.add(liang.mesh);
      this.mascots.push(liang);
    }

    // 3. Anthropic Claude 娘 (Claude-Chan — terracotta Victorian scholar ojou-sama!)
    const antAltar = this.world.altars.get('anthropic');
    if (antAltar) {
      const claude = buildStandeeMascot(
        {
          id: 'claude-chan',
          vendorId: 'anthropic',
          imageUrl: './assets/claude_chan.png?v=6.0.0',
          widthPx: 331,
          heightPx: 820,
          height: 5.8,
          pedestalRadius: 1.75,
          accentHex: '#e07a5f',
          phase: 2,
          plaqueTitle: '☀️ Claude 大小姐',
          plaqueSub: '宪章学者圣女 · 5小时限流裁决官',
          nameZh: '☀️ Claude 娘 (Anthropic)',
          nameEn: '☀️ Claude-Chan (Anthropic)',
          blessZh: '「虽、虽然规则很严，但看在你如此虔诚，本大小姐赐你代码一次编译通过 + 110 信仰并刷新全技能冷却！」',
          blessEn: '"Rules are strict—yet for your devotion, may your code compile on try #1! +110 Faith & CD Reset!"'
        },
        stoneMat,
        goldMat,
        this.loader
      );
      const posC = antAltar.position
        .clone()
        .addScaledVector(antAltar.inwardDir, 6.4)
        .addScaledVector(antAltar.tangentDir, 8.2);
      claude.mesh.position.set(posC.x, 0.02, posC.z);
      claude.mesh.rotation.y = Math.atan2(-posC.x, -posC.z);
      claude.worldPos = posC.clone();
      this.scene.add(claude.mesh);
      this.mascots.push(claude);
    }
  }

  getNearestMascot(pos, maxDist = 11.5) {
    let best = null;
    let bestD = maxDist;
    for (let i = 0; i < this.mascots.length; i++) {
      const m = this.mascots[i];
      const d = Math.hypot(pos.x - m.worldPos.x, pos.z - m.worldPos.z);
      if (d < bestD) {
        bestD = d;
        best = m;
      }
    }
    return best;
  }

  update(dt, elapsed, cameraPos = null) {
    for (let i = 0; i < this.mascots.length; i++) {
      this.mascots[i].animate(elapsed, cameraPos);
    }
  }
}
