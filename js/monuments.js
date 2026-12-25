import * as THREE from 'three';

// ============================================================================
// SIGNATURE PER-VENDOR MONUMENTS · COLOSSAL CENTRAL GPU · CYBER-CELESTIAL SKY
// 1. Distinct architectural identities for all 22 AI vendors (zero generic tombstones!)
// 2. Monumental 14m-wide Triple-Fan Imperial Gold B200/H100 GPU Ark soaring above Center
// 3. Celestial Sky: GLSL Cyber Aurora Veil, Dyson Astrolabe Rings, Neural Constellations,
//    4 Swimming Translucent Energy Sky-Whales, and Shooting Golden Token Meteors!
// ============================================================================

export function buildVendorSignatureMonument(vendor, mats) {
  const { stoneMat, darkMat, goldMat } = mats;
  const grp = new THREE.Group();
  const animators = [];

  const glowMat = new THREE.MeshStandardMaterial({
    color: vendor.color,
    emissive: vendor.color,
    emissiveIntensity: 1.35,
    roughness: 0.2,
    metalness: 0.45
  });
  const secGlowMat = new THREE.MeshStandardMaterial({
    color: vendor.secondaryColor || '#fde68a',
    emissive: vendor.secondaryColor || '#fde68a',
    emissiveIntensity: 1.15,
    roughness: 0.22,
    metalness: 0.45
  });
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: vendor.color,
    emissive: vendor.color,
    emissiveIntensity: 0.45,
    roughness: 0.14,
    metalness: 0.15,
    transparent: true,
    opacity: 0.84
  });

  const id = vendor.id;

  if (id === 'deepseek') {
    // DEEPSEEK: Surging Abyssal Crystal Waves + Leaping Giant Blue Whale-Tail Crown Arch!
    [-1, 1].forEach((s) => {
      for (let w = 0; w < 3; w++) {
        const wave = new THREE.Mesh(new THREE.ConeGeometry(0.95 - w * 0.16, 4.8 + w * 1.4, 6), crystalMat);
        wave.position.set(s * (4.9 + w * 0.75), 3.4 + w * 0.65, -0.9 + w * 0.5);
        wave.rotation.z = -s * (0.28 + w * 0.12);
        grp.add(wave);
      }
      // Giant Sculpted Crystalline Whale-Tail Flukes crowning the arch!
      const fluke = new THREE.Mesh(new THREE.ConeGeometry(1.75, 4.4, 8), crystalMat);
      fluke.scale.set(1.0, 1.0, 0.26);
      fluke.position.set(s * 2.45, 13.6, -1.1);
      fluke.rotation.z = -s * 0.92;
      grp.add(fluke);
    });
    const pearl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), secGlowMat);
    pearl.position.set(0, 12.1, -1.1);
    grp.add(pearl);
    animators.push((el) => {
      pearl.position.y = 12.1 + Math.sin(el * 2.4) * 0.35;
      pearl.rotation.y = el * 0.9;
    });
  } else if (id === 'anthropic') {
    // ANTHROPIC: Terracotta Classical Sunburst Crown + Rotating Constitutional Rings!
    const sunGrp = new THREE.Group();
    sunGrp.position.set(0, 13.0, -1.05);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 1), secGlowMat);
    sunGrp.add(core);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const ray = new THREE.Mesh(new THREE.BoxGeometry(0.18, i % 2 === 0 ? 2.4 : 1.5, 0.14), goldMat);
      ray.position.set(Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0);
      ray.rotation.z = a - Math.PI / 2;
      sunGrp.add(ray);
    }
    grp.add(sunGrp);
    // Warm terracotta flanking obelisks
    [-5.0, 5.0].forEach((x) => {
      const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.65, 7.6, 4), glowMat);
      ob.position.set(x, 4.6, -0.8);
      grp.add(ob);
    });
    animators.push((el) => {
      sunGrp.rotation.z = el * 0.32;
      core.rotation.y = -el * 1.1;
    });
  } else if (id === 'openai') {
    // OPENAI: Interlocking Stargate Hexagonal Möbius Spiral Spire!
    const gateGrp = new THREE.Group();
    gateGrp.position.set(0, 13.0, -1.05);
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.16, 10, 6), glowMat);
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.22, 64, 10, 2, 3), secGlowMat);
    gateGrp.add(outerRing, knot);
    grp.add(gateGrp);
    [-4.8, 4.8].forEach((x) => {
      const helix = new THREE.Mesh(new THREE.TorusKnotGeometry(0.65, 0.12, 36, 8, 2, 5), goldMat);
      helix.scale.set(0.6, 2.8, 0.6);
      helix.position.set(x, 5.4, -0.8);
      grp.add(helix);
    });
    animators.push((el) => {
      outerRing.rotation.z = -el * 0.35;
      knot.rotation.y = el * 0.8;
      knot.rotation.x = el * 0.45;
    });
  } else if (id === 'google') {
    // GOOGLE GEMINI: Twin Asymmetric Cobalt & Violet Crystal Spires + Floating 4-Point Diamond Star!
    const colA = new THREE.MeshStandardMaterial({ color: '#4285f4', emissive: '#4285f4', emissiveIntensity: 1.25 });
    const colB = new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#a855f7', emissiveIntensity: 1.25 });
    const spireL = new THREE.Mesh(new THREE.ConeGeometry(0.95, 9.2, 4), colA);
    spireL.position.set(-4.9, 6.0, -0.9);
    const spireR = new THREE.Mesh(new THREE.ConeGeometry(0.95, 9.2, 4), colB);
    spireR.position.set(4.9, 6.0, -0.9);
    grp.add(spireL, spireR);

    const starGrp = new THREE.Group();
    starGrp.position.set(0, 13.2, -1.05);
    const s1 = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), colA);
    s1.scale.set(0.32, 1.35, 0.32);
    const s2 = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), colB);
    s2.scale.set(1.35, 0.32, 0.32);
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.08, 8, 36), goldMat);
    orbitRing.rotation.x = Math.PI / 3;
    starGrp.add(s1, s2, orbitRing);
    grp.add(starGrp);
    animators.push((el) => {
      starGrp.rotation.y = el * 0.7;
      orbitRing.rotation.z = el * 0.9;
    });
  } else if (id === 'xai') {
    // xAI GROK: Sleek Starship Launch Gantry + Tilted Black-Hole Event Horizon Disk!
    const bhGrp = new THREE.Group();
    bhGrp.position.set(0, 13.2, -1.05);
    const hole = new THREE.Mesh(new THREE.SphereGeometry(1.05, 18, 14), new THREE.MeshBasicMaterial({ color: '#030407' }));
    const disk = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.24, 8, 48), glowMat);
    disk.scale.set(1.0, 1.0, 0.25);
    disk.rotation.x = Math.PI * 0.38;
    disk.rotation.y = 0.3;
    const slash = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.4, 0.16), secGlowMat);
    slash.rotation.z = -0.58;
    bhGrp.add(hole, disk, slash);
    grp.add(bhGrp);
    // Steel Starship Booster fin pylons
    [-4.9, 4.9].forEach((x) => {
      const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.65, 8.8, 6), darkMat);
      pylon.position.set(x, 5.2, -1.0);
      pylon.rotation.z = x > 0 ? 0.14 : -0.14;
      grp.add(pylon);
    });
    animators.push((el) => {
      disk.rotation.z = el * 1.4;
    });
  } else if (id === 'qwen') {
    // ALIBABA QWEN: 3-Tier Golden-Eaved Oriental Cyber Pagoda Crown!
    [
      { y: 10.6, r: 4.5, h: 1.05 },
      { y: 12.1, r: 3.3, h: 0.95 },
      { y: 13.4, r: 2.1, h: 0.95 }
    ].forEach((tier) => {
      const eave = new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 8), darkMat);
      eave.position.set(0, tier.y, -1.05);
      eave.rotation.y = Math.PI / 8;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(tier.r * 0.92, 0.08, 6, 8), goldMat);
      trim.rotation.x = Math.PI / 2;
      trim.rotation.z = Math.PI / 8;
      trim.position.set(0, tier.y - tier.h * 0.45, -1.05);
      grp.add(eave, trim);
    });
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), glowMat);
    spire.position.set(0, 14.9, -1.05);
    grp.add(spire);
    animators.push((el) => {
      spire.rotation.y = el * 1.3;
      spire.position.y = 14.9 + Math.sin(el * 2.5) * 0.25;
    });
  } else if (id === 'bytedance') {
    // BYTEDANCE DOUBAO: 8 Animated Dancing Holographic Audio Equalizer Pillars!
    const bars = [];
    for (let i = 0; i < 8; i++) {
      const s = i < 4 ? -1 : 1;
      const idx = i % 4;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.2, 0.42), i % 2 === 0 ? glowMat : secGlowMat);
      bar.position.set(s * (4.4 + idx * 0.65), 3.6, -1.1 + idx * 0.35);
      grp.add(bar);
      bars.push({ mesh: bar, phase: i * 0.85 });
    }
    const coreOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), glowMat);
    coreOrb.position.set(0, 12.8, -1.05);
    grp.add(coreOrb);
    animators.push((el) => {
      bars.forEach((b) => {
        const sc = 0.55 + 0.65 * Math.abs(Math.sin(el * 3.8 + b.phase));
        b.mesh.scale.y = sc;
        b.mesh.position.y = 1.6 + sc * 2.0;
      });
      coreOrb.rotation.y = el * 1.1;
    });
  } else if (id === 'moonshot') {
    // MOONSHOT KIMI: Giant Silver Crescent Moon Cradle + Rotating Glowing Lunar Sphere!
    const crescent = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.34, 12, 32, Math.PI * 1.28),
      secGlowMat
    );
    crescent.position.set(0, 13.0, -1.05);
    crescent.rotation.z = Math.PI * 0.38;
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.25, 20, 16),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#64748b', emissiveIntensity: 0.45, roughness: 0.78 })
    );
    moon.position.set(0.3, 13.1, -1.05);
    grp.add(crescent, moon);
    animators.push((el) => {
      moon.rotation.y = el * 0.45;
      crescent.rotation.y = Math.sin(el * 0.7) * 0.25;
    });
  } else if (id === 'zhipu') {
    // ZHIPU GLM: Ancient Celestial Brass & Teal Armillary Astrolabe Crown!
    const astro = new THREE.Group();
    astro.position.set(0, 13.0, -1.05);
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.1, 8, 36), goldMat);
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.09, 8, 36), glowMat);
    const r3 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), secGlowMat);
    astro.add(r1, r2, r3);
    grp.add(astro);
    animators.push((el) => {
      r1.rotation.x = el * 0.6;
      r2.rotation.y = -el * 0.85;
      r3.rotation.x = el * 0.7;
      r3.rotation.y = el * 0.9;
    });
  } else if (id === 'meta') {
    // META LLAMA: Glowing 3D Infinity ∞ Sovereign Open-Weight Arch!
    const infGrp = new THREE.Group();
    infGrp.position.set(0, 13.0, -1.05);
    [-1.4, 1.4].forEach((x) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.24, 10, 32), glowMat);
      loop.position.x = x;
      infGrp.add(loop);
    });
    grp.add(infGrp);
    animators.push((el) => {
      infGrp.rotation.y = Math.sin(el * 0.8) * 0.35;
    });
  } else if (id === 'nvidia') {
    // NVIDIA: Neon-Emerald Blackwell Heatsink Core + Giant Spinning Cooling Turbine!
    const hub = new THREE.Group();
    hub.position.set(0, 13.0, -1.05);
    const frame = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 8, 28), glowMat);
    hub.add(frame);
    const rotor = new THREE.Group();
    for (let b = 0; b < 7; b++) {
      const a = (b * Math.PI * 2) / 7;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 0.09), secGlowMat);
      blade.position.set(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0);
      blade.rotation.z = a + 0.35;
      rotor.add(blade);
    }
    hub.add(rotor);
    grp.add(hub);
    animators.push((el) => {
      rotor.rotation.z = -el * 4.5;
    });
  } else if (id === 'mistral') {
    // MISTRAL: Parisian Stepped Tri-Color Pixel Ziggurat Crown!
    const colors = ['#f97316', '#fbbf24', '#ef4444'];
    colors.forEach((hex, idx) => {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(4.6 - idx * 1.2, 0.8, 1.3),
        new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.95 })
      );
      step.position.set(0, 11.2 + idx * 0.95, -1.05);
      grp.add(step);
    });
  } else if (['tencent', 'baidu', 'xiaomi'].includes(id)) {
    // ORIENTAL CYBER PAVILION FAMILY (Swept double-eave crown + lantern orbs)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.6, 4), darkMat);
    roof.position.set(0, 11.8, -1.05);
    roof.rotation.y = Math.PI / 4;
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.24, 0.28), goldMat);
    ridge.position.set(0, 12.6, -1.05);
    grp.add(roof, ridge);
    [-4.6, 4.6].forEach((x) => {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), glowMat);
      orb.position.set(x, 8.2, -0.8);
      grp.add(orb);
    });
  } else if (['microsoft', 'amazon'].includes(id)) {
    // CLOUD TITAN MONOLITH FAMILY (4-pane geometric matrix / golden smile arc)
    const crown = new THREE.Group();
    crown.position.set(0, 12.8, -1.05);
    [
      [-0.75, 0.75],
      [0.75, 0.75],
      [-0.75, -0.75],
      [0.75, -0.75]
    ].forEach(([px, py]) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.24), glowMat);
      pane.position.set(px, py, 0);
      crown.add(pane);
    });
    grp.add(crown);
    animators.push((el) => {
      crown.rotation.y = Math.sin(el * 0.7) * 0.4;
    });
  } else {
    // FRONTIER CRYSTAL PRISM FAMILY (StepFun / MiniMax / Cohere / Perplexity / AllenAI)
    const prism = new THREE.Mesh(new THREE.OctahedronGeometry(1.45, 0), crystalMat);
    prism.scale.set(0.85, 1.65, 0.85);
    prism.position.set(0, 13.0, -1.05);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.08, 8, 32), goldMat);
    ring.position.set(0, 13.0, -1.05);
    ring.rotation.x = Math.PI / 2.5;
    grp.add(prism, ring);
    animators.push((el) => {
      prism.rotation.y = el * 0.9;
      ring.rotation.z = -el * 0.7;
    });
  }

  return { group: grp, animators };
}

// ============================================================================
// COLOSSAL UNMISTAKABLE CENTRAL GPU MONUMENT ("黄金 B200/H100 巨型算力方舟")
// Soars 14m wide at y = 17.5m ABOVE the 12-column rotunda — visible from every corner!
// ============================================================================
function createGpuBrandTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, 1024, 192);
  ctx.strokeStyle = '#f5cc6c';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 1008, 176);

  ctx.fillStyle = '#10b981';
  ctx.fillRect(36, 46, 22, 100);
  ctx.fillStyle = '#f5cc6c';
  ctx.font = '900 62px -apple-system, sans-serif';
  ctx.fillText('HOLY B200 · 192GB HBM3e', 84, 108);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 30px monospace';
  ctx.fillText('COMPUTE ARK · 1000W TDP · SINGULARITY CORE', 86, 152);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildColossalCentralGpuMonument(goldMat, darkMat, gpuFansArray) {
  const grp = new THREE.Group();

  const obsidianShroudMat = new THREE.MeshStandardMaterial({
    color: '#0e1320',
    roughness: 0.25,
    metalness: 0.88,
    envMapIntensity: 1.8
  });
  const neonEmeraldMat = new THREE.MeshStandardMaterial({
    color: '#10b981',
    emissive: '#10b981',
    emissiveIntensity: 1.65,
    roughness: 0.15,
    metalness: 0.4
  });
  const neonCyanMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#38bdf8',
    emissiveIntensity: 1.5,
    roughness: 0.15,
    metalness: 0.4
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: '#d97706',
    emissive: '#92400e',
    emissiveIntensity: 0.25,
    metalness: 0.92,
    roughness: 0.22
  });

  // Main Colossal GPU Shroud (14.4m wide x 5.6m tall x 2.2m thick!)
  const shroud = new THREE.Mesh(new THREE.BoxGeometry(14.4, 5.6, 2.15), obsidianShroudMat);
  shroud.castShadow = true;
  grp.add(shroud);

  // Heavy Imperial Gold Perimeter Armor Frame Rails
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.58, 2.38), goldMat);
  topRail.position.y = 2.82;
  const botRail = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.58, 2.38), goldMat);
  botRail.position.y = -2.82;
  const leftBracket = new THREE.Mesh(new THREE.BoxGeometry(0.55, 6.2, 2.48), goldMat);
  leftBracket.position.x = -7.25;
  const rightBracket = new THREE.Mesh(new THREE.BoxGeometry(0.55, 6.2, 2.48), goldMat);
  rightBracket.position.x = 7.25;
  // Side-edge glowing neon strips so the GPU silhouette blazes even when viewed edge-on!
  [-7.55, 7.55].forEach((sx) => {
    const edgeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.6, 0.72), neonEmeraldMat);
    edgeStrip.position.set(sx, 0, 0);
    grp.add(edgeStrip);
  });
  grp.add(topRail, botRail, leftBracket, rightBracket);

  // Glowing Silkscreen Nameplate on TOP edge & Backplate so readable from afar!
  const brandMat = new THREE.MeshBasicMaterial({ map: createGpuBrandTexture() });
  const topPlate = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 1.95), brandMat);
  topPlate.position.set(0, 3.13, 0);
  topPlate.rotation.x = -Math.PI / 2;
  const backPlate = new THREE.Mesh(new THREE.PlaneGeometry(11.8, 2.1), brandMat);
  backPlate.position.set(0, 0, -1.12);
  backPlate.rotation.y = Math.PI;
  grp.add(topPlate, backPlate);

  // Dense Copper Heatsink Fin Array visible along top/bottom vents!
  for (let i = -14; i <= 14; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 2.46), copperMat);
    fin.position.set(i * 0.44, 2.22, 0);
    grp.add(fin);
  }

  // Glowing Gold PCIe Finger Connector Strip along bottom!
  const pcieBase = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.85, 0.34), darkMat);
  pcieBase.position.set(-1.1, -3.45, 0);
  const pcieGold = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.42, 0.42), goldMat);
  pcieGold.position.set(-1.1, -3.66, 0);
  grp.add(pcieBase, pcieGold);

  // 3 GIANT RECESSED SPINNING TURBINE FANS on BOTH front & back sides (6 visible fans total!)
  [-4.4, 0, 4.4].forEach((fx, fIdx) => {
    [1.12, -1.12].forEach((fz) => {
      const fanWell = new THREE.Mesh(
        new THREE.TorusGeometry(1.92, 0.16, 10, 32),
        fIdx === 1 ? neonCyanMat : neonEmeraldMat
      );
      fanWell.position.set(fx, 0, fz);
      grp.add(fanWell);

      const outerGoldRim = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.09, 8, 32), goldMat);
      outerGoldRim.position.set(fx, 0, fz);
      grp.add(outerGoldRim);

      const rotor = new THREE.Group();
      rotor.position.set(fx, 0, fz);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.25, 14), goldMat);
      hub.rotation.x = Math.PI / 2;
      rotor.add(hub);

      for (let b = 0; b < 7; b++) {
        const ba = (b * Math.PI * 2) / 7;
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(1.52, 0.34, 0.08),
          fIdx === 1 ? neonCyanMat : neonEmeraldMat
        );
        blade.position.set(Math.cos(ba) * 0.88, Math.sin(ba) * 0.88, 0);
        blade.rotation.z = ba + 0.32;
        blade.rotation.y = 0.32;
        rotor.add(blade);
      }
      grp.add(rotor);
      gpuFansArray.push(rotor);
    });
  });

  // Glowing Side Power Conduit Pipes arcing downward toward cathedral pillars!
  [-6.2, 6.2].forEach((px) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(px, -2.9, 0),
      new THREE.Vector3(px * 1.15, -5.8, 0.8),
      new THREE.Vector3(px * 0.92, -8.8, 0)
    ]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.18, 8, false), neonCyanMat);
    grp.add(cable);
  });

  // Sky-Piercing Central Compute Spire Beam anchoring the exact center of the 310m Cathedral!
  const skyBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 2.4, 150, 18, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.13,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  skyBeacon.position.y = 75;
  grp.add(skyBeacon);

  return grp;
}

// ============================================================================
// EPIC CYBER-CELESTIAL SKY DESIGN (Aurora Veil + Dyson Astrolabe + Neural
// Constellations + 4 Swimming Sky-Whales + Shooting Token Meteors!)
// ============================================================================
export function buildCelestialSkyDesign(scene, goldMat) {
  const skyGroup = new THREE.Group();
  scene.add(skyGroup);

  // 1. ANIMATED GLSL CYBER AURORA BOREALIS VEIL curving majestically overhead!
  const auroraMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#38bdf8') },
      uColorB: { value: new THREE.Color('#c084fc') },
      uColorC: { value: new THREE.Color('#f5cc6c') }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vPos;
      uniform float uTime;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.y += sin(p.x * 0.015 + uTime * 0.45) * 14.0 + cos(p.z * 0.018 - uTime * 0.35) * 12.0;
        vPos = p;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      varying vec2 vUv;
      void main() {
        float wave1 = sin(vUv.x * 18.85 + uTime * 0.65) * 0.5 + 0.5;
        float wave2 = sin(vUv.x * 37.7 - uTime * 0.42 + vUv.y * 4.0) * 0.5 + 0.5;
        float curtain = pow(wave1 * 0.65 + wave2 * 0.35, 1.8);
        float vert = smoothstep(0.0, 0.25, vUv.y) * pow(1.0 - vUv.y, 1.5);
        vec3 col = mix(uColorA, mix(uColorB, uColorC, wave2), wave1);
        float alpha = curtain * vert * 0.28;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });

  const auroraCurtain1 = new THREE.Mesh(
    new THREE.CylinderGeometry(280, 340, 115, 72, 8, true),
    auroraMat
  );
  auroraCurtain1.position.y = 135;
  skyGroup.add(auroraCurtain1);

  const auroraCurtain2 = new THREE.Mesh(
    new THREE.CylinderGeometry(200, 245, 95, 64, 6, true),
    auroraMat
  );
  auroraCurtain2.position.y = 158;
  auroraCurtain2.rotation.y = 1.9;
  skyGroup.add(auroraCurtain2);

  // 2. THREE GIANT TILTED DYSON ASTROLABE HALO RINGS high in the heavens!
  const dysonRings = [];
  const ringConfigs = [
    { r: 105, tube: 0.65, y: 122, tiltX: 0.26, tiltZ: 0.14, speed: 0.05, color: '#f5cc6c' },
    { r: 148, tube: 0.52, y: 145, tiltX: -0.22, tiltZ: 0.28, speed: -0.035, color: '#38bdf8' },
    { r: 192, tube: 0.48, y: 168, tiltX: 0.18, tiltZ: -0.2, speed: 0.024, color: '#c084fc' }
  ];
  ringConfigs.forEach((rc) => {
    const holder = new THREE.Group();
    holder.position.y = rc.y;
    holder.rotation.set(rc.tiltX, 0, rc.tiltZ);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rc.r, rc.tube, 8, 96),
      new THREE.MeshBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    ring.rotation.x = Math.PI / 2;
    holder.add(ring);

    // Orbital golden beacon nodes studded around each Dyson ring
    for (let n = 0; n < 12; n++) {
      const a = (n * Math.PI * 2) / 12;
      const node = new THREE.Mesh(new THREE.OctahedronGeometry(2.1, 0), goldMat);
      node.position.set(Math.cos(a) * rc.r, 0, Math.sin(a) * rc.r);
      holder.add(node);
    }
    skyGroup.add(holder);
    dysonRings.push({ group: holder, speed: rc.speed });
  });

  // 3. GOLDEN NEURAL-NETWORK CONSTELLATION VAULT (Glowing Attention Graph Overhead!)
  const starNodes = [];
  const starPositions = [];
  for (let i = 0; i < 42; i++) {
    const phi = Math.acos(0.45 + Math.random() * 0.52); // Upper sky dome
    const theta = Math.random() * Math.PI * 2;
    const rad = 240 + Math.random() * 55;
    const v = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta) * rad,
      Math.cos(phi) * rad + 20,
      Math.sin(phi) * Math.sin(theta) * rad
    );
    starNodes.push(v);
    starPositions.push(v.x, v.y, v.z);
  }
  const lineVerts = [];
  for (let i = 0; i < starNodes.length; i++) {
    for (let j = i + 1; j < starNodes.length; j++) {
      if (starNodes[i].distanceTo(starNodes[j]) < 115) {
        lineVerts.push(
          starNodes[i].x, starNodes[i].y, starNodes[i].z,
          starNodes[j].x, starNodes[j].y, starNodes[j].z
        );
      }
    }
  }
  const constLineGeo = new THREE.BufferGeometry();
  constLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
  const constLines = new THREE.LineSegments(
    constLineGeo,
    new THREE.LineBasicMaterial({
      color: '#fde68a',
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  const constPointsGeo = new THREE.BufferGeometry();
  constPointsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
  const constPoints = new THREE.Points(
    constPointsGeo,
    new THREE.PointsMaterial({
      color: '#fef9c3',
      size: 4.5,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  const constellationGroup = new THREE.Group();
  constellationGroup.add(constLines, constPoints);
  skyGroup.add(constellationGroup);

  // 4. FOUR LUMINOUS TRANSLUCENT ENERGY SKY-WHALES gracefully swimming across the heavens!
  const skyWhales = [];
  const whaleColors = ['#38bdf8', '#a78bfa', '#fbbf24', '#34d399'];
  for (let w = 0; w < 4; w++) {
    const wGrp = new THREE.Group();
    const wMat = new THREE.MeshBasicMaterial({
      color: whaleColors[w],
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.22,
      wireframe: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    // Sleek sculpted celestial whale body
    const body = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), wMat);
    body.scale.set(0.85, 0.72, 2.65);
    const bodyWire = new THREE.Mesh(new THREE.SphereGeometry(2.65, 10, 8), wireMat);
    bodyWire.scale.set(0.85, 0.72, 2.65);
    wGrp.add(body, bodyWire);

    // Sweeping translucent pectoral wings
    [-1, 1].forEach((s) => {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(2.1, 6.2, 6), wMat);
      wing.scale.set(1.0, 1.0, 0.16);
      wing.position.set(s * 3.8, -0.3, 1.4);
      wing.rotation.z = -s * 1.42;
      wing.rotation.y = s * 0.35;
      wGrp.add(wing);
    });

    // Articulated Tail + Flukes that undulate smoothly!
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -5.8);
    const tailStem = new THREE.Mesh(new THREE.ConeGeometry(1.4, 5.2, 8), wMat);
    tailStem.rotation.x = -Math.PI / 2;
    tailStem.position.z = -2.4;
    const flukeL = new THREE.Mesh(new THREE.ConeGeometry(1.5, 4.4, 6), wMat);
    flukeL.scale.set(1, 1, 0.18);
    flukeL.position.set(-1.9, 0, -5.0);
    flukeL.rotation.z = 1.25;
    const flukeR = flukeL.clone();
    flukeR.position.x = 1.9;
    flukeR.rotation.z = -1.25;
    tailPivot.add(tailStem, flukeL, flukeR);
    wGrp.add(tailPivot);

    const sc = 1.15 + w * 0.25;
    wGrp.scale.setScalar(sc);
    skyGroup.add(wGrp);

    skyWhales.push({
      group: wGrp,
      tailPivot,
      orbitR: 92 + w * 32,
      baseY: 66 + w * 18,
      angle: (w * Math.PI) / 2,
      speed: (0.065 + w * 0.012) * (w % 2 === 0 ? 1 : -1)
    });
  }

  // 5. SHOOTING GOLDEN TOKEN METEORS streaking across the vault!
  const meteors = [];
  for (let m = 0; m < 4; m++) {
    const trail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.45, 28, 6),
      new THREE.MeshBasicMaterial({
        color: '#fef08a',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    trail.rotation.z = Math.PI / 2;
    skyGroup.add(trail);
    meteors.push({
      mesh: trail,
      cooldown: 1.5 + m * 2.7,
      age: 99,
      dur: 1.15,
      start: new THREE.Vector3(),
      vel: new THREE.Vector3()
    });
  }

  return {
    auroraMat,
    setAtmosphereTint(key) {
      if (key === 'night') {
        auroraMat.uniforms.uColorA.value.set('#38bdf8');
        auroraMat.uniforms.uColorB.value.set('#818cf8');
        auroraMat.uniforms.uColorC.value.set('#34d399');
      } else if (key === 'dawn') {
        auroraMat.uniforms.uColorA.value.set('#fbbf24');
        auroraMat.uniforms.uColorB.value.set('#f472b6');
        auroraMat.uniforms.uColorC.value.set('#93c5fd');
      } else {
        auroraMat.uniforms.uColorA.value.set('#f59e0b');
        auroraMat.uniforms.uColorB.value.set('#a855f7');
        auroraMat.uniforms.uColorC.value.set('#38bdf8');
      }
    },
    update(dt, elapsed) {
      auroraMat.uniforms.uTime.value = elapsed;
      constellationGroup.rotation.y += dt * 0.012;

      for (let i = 0; i < dysonRings.length; i++) {
        dysonRings[i].group.rotation.y += dysonRings[i].speed * dt;
      }

      for (let i = 0; i < skyWhales.length; i++) {
        const sw = skyWhales[i];
        sw.angle += sw.speed * dt;
        const nx = Math.cos(sw.angle) * sw.orbitR;
        const nz = Math.sin(sw.angle) * sw.orbitR;
        const ny = sw.baseY + Math.sin(elapsed * 0.75 + i * 2.1) * 6.5;
        // Tangent heading along orbit
        const tx = -Math.sin(sw.angle) * Math.sign(sw.speed);
        const tz = Math.cos(sw.angle) * Math.sign(sw.speed);
        sw.group.position.set(nx, ny, nz);
        sw.group.rotation.y = Math.atan2(tx, tz);
        sw.group.rotation.x = -Math.cos(elapsed * 0.75 + i * 2.1) * 0.09;
        sw.tailPivot.rotation.x = Math.sin(elapsed * 2.4 + i) * 0.28;
      }

      for (let i = 0; i < meteors.length; i++) {
        const mt = meteors[i];
        if (mt.age < mt.dur) {
          mt.age += dt;
          const t = mt.age / mt.dur;
          mt.mesh.position.addScaledVector(mt.vel, dt);
          mt.mesh.material.opacity = Math.sin(t * Math.PI) * 0.85;
          if (mt.age >= mt.dur) {
            mt.mesh.material.opacity = 0;
            mt.cooldown = 3.5 + Math.random() * 5.5;
          }
        } else {
          mt.cooldown -= dt;
          if (mt.cooldown <= 0) {
            const ang = Math.random() * Math.PI * 2;
            mt.start.set(Math.cos(ang) * 260, 155 + Math.random() * 75, Math.sin(ang) * 260);
            mt.vel.set(-Math.sin(ang) * 185, -42 - Math.random() * 35, Math.cos(ang) * 185);
            mt.mesh.position.copy(mt.start);
            mt.mesh.lookAt(mt.start.clone().add(mt.vel));
            mt.mesh.rotateY(Math.PI / 2);
            mt.age = 0;
          }
        }
      }
    }
  };
}
