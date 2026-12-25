import * as THREE from 'three';

// ============================================================================
// REFINED ARCHITECTURAL MONUMENTS · PHOTOREALISTIC CENTRAL B200 GPU ARK ·
// CYBER-CELESTIAL SKY (v6.0 — Refined Luxury Cathedral Craft, Zero Clunky Cones!)
// ============================================================================

export function buildVendorSignatureMonument(vendor, mats) {
  const { darkMat, goldMat } = mats;
  const grp = new THREE.Group();
  const animators = [];

  const glowMat = new THREE.MeshStandardMaterial({
    color: vendor.color,
    emissive: vendor.color,
    emissiveIntensity: 1.05,
    roughness: 0.22,
    metalness: 0.5
  });
  const secGlowMat = new THREE.MeshStandardMaterial({
    color: vendor.secondaryColor || '#fde68a',
    emissive: vendor.secondaryColor || '#fde68a',
    emissiveIntensity: 0.95,
    roughness: 0.22,
    metalness: 0.55
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: vendor.color,
    emissive: vendor.color,
    emissiveIntensity: 0.35,
    roughness: 0.12,
    metalness: 0.25,
    transparent: true,
    opacity: 0.72
  });

  const id = vendor.id;

  if (id === 'deepseek') {
    // DEEPSEEK: Sculpted Imperial-Blue Abyssal Fin Arch + Levitating Sapphire Core Orb
    const crownGrp = new THREE.Group();
    crownGrp.position.set(0, 12.6, -1.05);
    [-1, 1].forEach((s) => {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(2.55, 0.14, 10, 32, Math.PI * 0.55),
        glowMat
      );
      arc.position.set(s * 1.15, -0.2, 0);
      arc.rotation.z = s > 0 ? 0.25 : Math.PI - 0.25 - Math.PI * 0.55;
      crownGrp.add(arc);
    });
    const pearl = new THREE.Mesh(new THREE.OctahedronGeometry(0.82, 2), secGlowMat);
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.045, 8, 40), goldMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    crownGrp.add(pearl, orbitRing);
    grp.add(crownGrp);
    animators.push((el) => {
      pearl.position.y = Math.sin(el * 2.2) * 0.22;
      pearl.rotation.y = el * 0.85;
      orbitRing.rotation.z = el * 0.65;
    });
  } else if (id === 'anthropic') {
    // ANTHROPIC: Refined Sculpted Golden Geometric Sunburst Medallion (clean, zero boxy side pillars!)
    const sunGrp = new THREE.Group();
    sunGrp.position.set(0, 12.9, -1.05);
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.06, 10, 48), goldMat);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.045, 8, 36), secGlowMat);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), secGlowMat);
    sunGrp.add(outerRing, innerRing, core);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      const ray = new THREE.Mesh(new THREE.BoxGeometry(0.09, i % 2 === 0 ? 1.45 : 0.9, 0.06), goldMat);
      ray.position.set(Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0);
      ray.rotation.z = a - Math.PI / 2;
      sunGrp.add(ray);
    }
    grp.add(sunGrp);
    animators.push((el) => {
      sunGrp.rotation.z = el * 0.22;
      core.rotation.y = -el * 0.9;
    });
  } else if (id === 'openai') {
    // OPENAI: Sleek Stargate Hexagonal Ring + Delicate Golden Möbius Knot
    const gateGrp = new THREE.Group();
    gateGrp.position.set(0, 12.9, -1.05);
    const hex = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.1, 10, 6), glowMat);
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.14, 72, 10, 2, 3), goldMat);
    gateGrp.add(hex, knot);
    grp.add(gateGrp);
    animators.push((el) => {
      hex.rotation.z = -el * 0.28;
      knot.rotation.y = el * 0.65;
      knot.rotation.x = el * 0.35;
    });
  } else if (id === 'google') {
    // GOOGLE GEMINI: Refined Twin-Star Prismatic Diamond + Dual Orbital Rings
    const colA = new THREE.MeshStandardMaterial({ color: '#4285f4', emissive: '#4285f4', emissiveIntensity: 1.15 });
    const colB = new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#a855f7', emissiveIntensity: 1.15 });
    const starGrp = new THREE.Group();
    starGrp.position.set(0, 13.0, -1.05);
    const s1 = new THREE.Mesh(new THREE.OctahedronGeometry(1.35, 0), colA);
    s1.scale.set(0.28, 1.35, 0.28);
    const s2 = new THREE.Mesh(new THREE.OctahedronGeometry(1.35, 0), colB);
    s2.scale.set(1.35, 0.28, 0.28);
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.055, 8, 42), goldMat);
    r1.rotation.x = Math.PI / 3;
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.045, 8, 42), colA);
    r2.rotation.y = Math.PI / 3;
    starGrp.add(s1, s2, r1, r2);
    grp.add(starGrp);
    animators.push((el) => {
      starGrp.rotation.y = el * 0.55;
      r1.rotation.z = el * 0.7;
    });
  } else if (id === 'xai') {
    // xAI GROK: Tilted Singularity Black-Hole Accretion Disk & Diagonal Slash
    const bhGrp = new THREE.Group();
    bhGrp.position.set(0, 13.0, -1.05);
    const hole = new THREE.Mesh(new THREE.SphereGeometry(0.95, 22, 16), new THREE.MeshBasicMaterial({ color: '#030407' }));
    const disk = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.16, 10, 56), goldMat);
    disk.scale.set(1.0, 1.0, 0.22);
    disk.rotation.x = Math.PI * 0.38;
    const slash = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.8, 0.08), secGlowMat);
    slash.rotation.z = -0.58;
    bhGrp.add(hole, disk, slash);
    grp.add(bhGrp);
    animators.push((el) => {
      disk.rotation.z = el * 1.1;
    });
  } else if (id === 'qwen') {
    // ALIBABA QWEN: Graceful 3-Tier Golden-Eaved Oriental Cyber Pagoda Roof!
    [
      { y: 10.6, r: 4.1, h: 0.92 },
      { y: 11.95, r: 3.0, h: 0.85 },
      { y: 13.15, r: 1.95, h: 0.82 }
    ].forEach((tier) => {
      const eave = new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 8), darkMat);
      eave.position.set(0, tier.y, -1.05);
      eave.rotation.y = Math.PI / 8;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(tier.r * 0.92, 0.065, 8, 8), goldMat);
      trim.rotation.x = Math.PI / 2;
      trim.rotation.z = Math.PI / 8;
      trim.position.set(0, tier.y - tier.h * 0.44, -1.05);
      grp.add(eave, trim);
    });
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), glowMat);
    spire.position.set(0, 14.5, -1.05);
    grp.add(spire);
    animators.push((el) => {
      spire.rotation.y = el * 1.1;
    });
  } else if (id === 'bytedance') {
    // BYTEDANCE DOUBAO: Sleek Crown Equalizer Bars + Resonance Sphere
    const bars = [];
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.62;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 0.24), i % 2 === 0 ? glowMat : secGlowMat);
      bar.position.set(x, 12.2, -1.05);
      grp.add(bar);
      bars.push({ mesh: bar, phase: i * 0.8 });
    }
    animators.push((el) => {
      bars.forEach((b) => {
        const sc = 0.45 + 0.65 * Math.abs(Math.sin(el * 3.4 + b.phase));
        b.mesh.scale.y = sc;
      });
    });
  } else if (id === 'moonshot') {
    // MOONSHOT KIMI: Elegant Silver Crescent Moon + Textured Lunar Orb
    const crescent = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.22, 12, 42, Math.PI * 1.25), secGlowMat);
    crescent.position.set(0, 12.9, -1.05);
    crescent.rotation.z = Math.PI * 0.38;
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 24, 18),
      new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#475569', emissiveIntensity: 0.4, roughness: 0.72 })
    );
    moon.position.set(0.28, 13.0, -1.05);
    grp.add(crescent, moon);
    animators.push((el) => {
      moon.rotation.y = el * 0.4;
    });
  } else if (id === 'zhipu') {
    // ZHIPU GLM: Celestial Brass & Cyan Armillary Astrolabe
    const astro = new THREE.Group();
    astro.position.set(0, 12.9, -1.05);
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.075, 8, 42), goldMat);
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.065, 8, 42), glowMat);
    const r3 = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), secGlowMat);
    astro.add(r1, r2, r3);
    grp.add(astro);
    animators.push((el) => {
      r1.rotation.x = el * 0.5;
      r2.rotation.y = -el * 0.75;
      r3.rotation.y = el * 0.9;
    });
  } else if (id === 'meta') {
    // META LLAMA: Sculpted Luminous 3D Infinity ∞ Crown Arch
    const infGrp = new THREE.Group();
    infGrp.position.set(0, 12.8, -1.05);
    [-1.25, 1.25].forEach((x) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.16, 12, 36), glowMat);
      loop.position.x = x;
      infGrp.add(loop);
    });
    grp.add(infGrp);
    animators.push((el) => {
      infGrp.rotation.y = Math.sin(el * 0.7) * 0.28;
    });
  } else if (id === 'nvidia') {
    // NVIDIA: Precision Emerald Turbine Halo
    const hub = new THREE.Group();
    hub.position.set(0, 12.8, -1.05);
    const frame = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.15, 10, 36), glowMat);
    hub.add(frame);
    const rotor = new THREE.Group();
    for (let b = 0; b < 7; b++) {
      const a = (b * Math.PI * 2) / 7;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.22, 0.06), secGlowMat);
      blade.position.set(Math.cos(a) * 0.84, Math.sin(a) * 0.84, 0);
      blade.rotation.z = a + 0.32;
      rotor.add(blade);
    }
    hub.add(rotor);
    grp.add(hub);
    animators.push((el) => {
      rotor.rotation.z = -el * 3.8;
    });
  } else if (id === 'mistral') {
    // MISTRAL: Parisian Stepped Tri-Color Brass Crown
    ['#f97316', '#fbbf24', '#ef4444'].forEach((hex, idx) => {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(3.8 - idx * 1.0, 0.55, 0.85),
        new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.85, roughness: 0.25 })
      );
      step.position.set(0, 11.1 + idx * 0.68, -1.05);
      grp.add(step);
    });
  } else if (['tencent', 'baidu', 'xiaomi'].includes(id)) {
    // ORIENTAL PAVILION ROOF CROWN
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.35, 4), darkMat);
    roof.position.set(0, 11.7, -1.05);
    roof.rotation.y = Math.PI / 4;
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 0.2), goldMat);
    ridge.position.set(0, 12.4, -1.05);
    grp.add(roof, ridge);
  } else if (['microsoft', 'amazon'].includes(id)) {
    // FOUR-PANE CLOUD MATRIX CROWN
    const crown = new THREE.Group();
    crown.position.set(0, 12.7, -1.05);
    [[-0.65, 0.65], [0.65, 0.65], [-0.65, -0.65], [0.65, -0.65]].forEach(([px, py]) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.16), glowMat);
      pane.position.set(px, py, 0);
      crown.add(pane);
    });
    grp.add(crown);
    animators.push((el) => {
      crown.rotation.y = Math.sin(el * 0.6) * 0.35;
    });
  } else {
    // FRONTIER CRYSTAL PRISM FINIAL
    const prism = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), glassMat);
    prism.scale.set(0.75, 1.55, 0.75);
    prism.position.set(0, 12.8, -1.05);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.055, 8, 36), goldMat);
    ring.position.set(0, 12.8, -1.05);
    ring.rotation.x = Math.PI / 2.5;
    grp.add(prism, ring);
    animators.push((el) => {
      prism.rotation.y = el * 0.75;
      ring.rotation.z = -el * 0.55;
    });
  }

  return { group: grp, animators };
}

// ============================================================================
// PHOTOREALISTIC COLOSSAL CENTRAL B200 GPU ARK (v6.0)
// Maps our bespoke high-craft titanium & champagne-gold triple-fan GPU render
// onto a monumental 15.2m x 8.55m x 2.0m 3D monolith with subtle spinning fan
// optical shimmer rings, precision gold rails, PCIe fingers & sky-piercing spire!
// ============================================================================
export function buildColossalCentralGpuMonument(goldMat, darkMat, gpuFansArray) {
  const grp = new THREE.Group();
  const loader = new THREE.TextureLoader();
  const shroudTex = loader.load('./assets/gpu_shroud_front.jpg?v=6.0.0');
  shroudTex.colorSpace = THREE.SRGBColorSpace;
  shroudTex.anisotropy = 8;

  const W = 15.2;
  const H = 8.55; // exact 16:9 ratio matching gpu_shroud_front.jpg!
  const D = 1.9;

  const sideChassisMat = new THREE.MeshStandardMaterial({
    color: '#121621',
    roughness: 0.28,
    metalness: 0.88,
    envMapIntensity: 1.7
  });

  const faceMat = new THREE.MeshStandardMaterial({
    map: shroudTex,
    roughness: 0.32,
    metalness: 0.62,
    emissive: new THREE.Color('#182825'),
    emissiveMap: shroudTex,
    emissiveIntensity: 0.35,
    envMapIntensity: 1.4
  });

  // Main CNC Chassis Block with photorealistic GPU shroud texture on BOTH front & back!
  const chassisMats = [
    sideChassisMat, // +X
    sideChassisMat, // -X
    sideChassisMat, // +Y
    sideChassisMat, // -Y
    faceMat,        // +Z front
    faceMat         // -Z back
  ];
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), chassisMats);
  chassis.castShadow = true;
  grp.add(chassis);

  // Sleek Imperial-Gold Outer Bevel Armor Rails
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(W + 0.36, 0.34, D + 0.2), goldMat);
  topRail.position.y = H / 2 + 0.14;
  const botRail = new THREE.Mesh(new THREE.BoxGeometry(W + 0.36, 0.34, D + 0.2), goldMat);
  botRail.position.y = -H / 2 - 0.14;
  const sideRailL = new THREE.Mesh(new THREE.BoxGeometry(0.34, H + 0.56, D + 0.22), goldMat);
  sideRailL.position.x = -W / 2 - 0.14;
  const sideRailR = sideRailL.clone();
  sideRailR.position.x = W / 2 + 0.14;
  grp.add(topRail, botRail, sideRailL, sideRailR);

  // Sleek Teal Optical Edge Accent Bars along the left/right thickness
  const neonTealMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#14b8a6',
    emissiveIntensity: 1.4,
    roughness: 0.2
  });
  [-W / 2 - 0.34, W / 2 + 0.34].forEach((sx) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, H * 0.65, 0.38), neonTealMat);
    bar.position.set(sx, 0, 0);
    grp.add(bar);
  });

  // Gold PCIe Connector Tongue along bottom edge
  const pcieBase = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.72, 0.28), darkMat);
  pcieBase.position.set(-1.2, -H / 2 - 0.62, 0);
  const pcieGold = new THREE.Mesh(new THREE.BoxGeometry(8.3, 0.32, 0.34), goldMat);
  pcieGold.position.set(-1.2, -H / 2 - 0.84, 0);
  grp.add(pcieBase, pcieGold);

  // Subtle Translucent Optical Turbine Shimmer Arcs rotating cleanly over the 3 carbon-fiber fan rings!
  const shimmerArcMat = new THREE.MeshBasicMaterial({
    color: '#5eead4',
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  [-4.85, 0, 4.85].forEach((fx) => {
    [D / 2 + 0.04, -D / 2 - 0.04].forEach((fz) => {
      const rotor = new THREE.Group();
      rotor.position.set(fx, -0.05, fz);
      for (let k = 0; k < 3; k++) {
        const arc = new THREE.Mesh(
          new THREE.RingGeometry(2.12, 2.24, 24, 1, (k * Math.PI * 2) / 3, 0.55),
          shimmerArcMat
        );
        rotor.add(arc);
      }
      grp.add(rotor);
      gpuFansArray.push(rotor);
    });
  });

  // Glowing Cyan Energy Power Conduits arcing down into cathedral rotunda!
  [-6.0, 6.0].forEach((px) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(px, -H / 2 - 0.2, 0),
      new THREE.Vector3(px * 1.12, -H / 2 - 3.2, 0.6),
      new THREE.Vector3(px * 0.9, -H / 2 - 6.8, 0)
    ]);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.14, 8, false), neonTealMat);
    grp.add(cable);
  });

  // Vertical Sky-Piercing Sanctuary Beacon Beam
  const skyBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 2.1, 150, 18, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.11,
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
// Constellations + 4 Sleek Luminous Sky-Whales + Shooting Token Meteors!)
// ============================================================================
export function buildCelestialSkyDesign(scene, goldMat) {
  const skyGroup = new THREE.Group();
  scene.add(skyGroup);

  const auroraMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#f59e0b') },
      uColorB: { value: new THREE.Color('#a855f7') },
      uColorC: { value: new THREE.Color('#38bdf8') }
    },
    vertexShader: `
      varying vec2 vUv;
      uniform float uTime;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.y += sin(p.x * 0.015 + uTime * 0.45) * 14.0 + cos(p.z * 0.018 - uTime * 0.35) * 12.0;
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
        float curtain = pow(max(0.0001, wave1 * 0.65 + wave2 * 0.35), 1.85);
        float invY = clamp(1.0 - vUv.y, 0.0001, 1.0);
        float vert = smoothstep(0.0, 0.25, vUv.y) * pow(invY, 1.55);
        vec3 col = mix(uColorA, mix(uColorB, uColorC, wave2), wave1);
        gl_FragColor = vec4(col, clamp(curtain * vert * 0.26, 0.0, 0.45));
      }
    `
  });

  const aurora1 = new THREE.Mesh(new THREE.CylinderGeometry(280, 340, 115, 72, 8, true), auroraMat);
  aurora1.position.y = 135;
  const aurora2 = new THREE.Mesh(new THREE.CylinderGeometry(200, 245, 95, 64, 6, true), auroraMat);
  aurora2.position.y = 158;
  aurora2.rotation.y = 1.9;
  skyGroup.add(aurora1, aurora2);

  // 3 Giant Tilted Dyson Astrolabe Halo Rings
  const dysonRings = [];
  [
    { r: 105, tube: 0.55, y: 122, tiltX: 0.26, tiltZ: 0.14, speed: 0.045, color: '#f5cc6c' },
    { r: 148, tube: 0.46, y: 145, tiltX: -0.22, tiltZ: 0.28, speed: -0.032, color: '#38bdf8' },
    { r: 192, tube: 0.42, y: 168, tiltX: 0.18, tiltZ: -0.2, speed: 0.022, color: '#c084fc' }
  ].forEach((rc) => {
    const holder = new THREE.Group();
    holder.position.y = rc.y;
    holder.rotation.set(rc.tiltX, 0, rc.tiltZ);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rc.r, rc.tube, 8, 96),
      new THREE.MeshBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    ring.rotation.x = Math.PI / 2;
    holder.add(ring);
    for (let n = 0; n < 12; n++) {
      const a = (n * Math.PI * 2) / 12;
      const node = new THREE.Mesh(new THREE.OctahedronGeometry(1.8, 0), goldMat);
      node.position.set(Math.cos(a) * rc.r, 0, Math.sin(a) * rc.r);
      holder.add(node);
    }
    skyGroup.add(holder);
    dysonRings.push({ group: holder, speed: rc.speed });
  });

  // Golden Neural-Network Constellation Vault
  const starNodes = [];
  const starPositions = [];
  for (let i = 0; i < 42; i++) {
    const phi = Math.acos(0.45 + Math.random() * 0.52);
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
        lineVerts.push(starNodes[i].x, starNodes[i].y, starNodes[i].z, starNodes[j].x, starNodes[j].y, starNodes[j].z);
      }
    }
  }
  const constLineGeo = new THREE.BufferGeometry();
  constLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
  const constLines = new THREE.LineSegments(
    constLineGeo,
    new THREE.LineBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  const constPointsGeo = new THREE.BufferGeometry();
  constPointsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
  const constPoints = new THREE.Points(
    constPointsGeo,
    new THREE.PointsMaterial({ color: '#fef9c3', size: 4.5, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  const constellationGroup = new THREE.Group();
  constellationGroup.add(constLines, constPoints);
  skyGroup.add(constellationGroup);

  // 4 Sleek Translucent Energy Sky-Whales (smooth silk-like glow, no clunky wireframe!)
  const skyWhales = [];
  const whaleColors = ['#38bdf8', '#a78bfa', '#fbbf24', '#34d399'];
  for (let w = 0; w < 4; w++) {
    const wGrp = new THREE.Group();
    const wMat = new THREE.MeshBasicMaterial({
      color: whaleColors[w],
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const body = new THREE.Mesh(new THREE.SphereGeometry(2.2, 18, 12), wMat);
    body.scale.set(0.75, 0.58, 2.9);
    wGrp.add(body);

    [-1, 1].forEach((s) => {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(1.75, 5.8, 8), wMat);
      wing.scale.set(1.0, 1.0, 0.12);
      wing.position.set(s * 3.5, -0.2, 1.3);
      wing.rotation.z = -s * 1.45;
      wing.rotation.y = s * 0.35;
      wGrp.add(wing);
    });

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0, -5.6);
    const tailStem = new THREE.Mesh(new THREE.ConeGeometry(1.15, 5.0, 8), wMat);
    tailStem.rotation.x = -Math.PI / 2;
    tailStem.position.z = -2.2;
    const flukeL = new THREE.Mesh(new THREE.ConeGeometry(1.3, 4.2, 8), wMat);
    flukeL.scale.set(1, 1, 0.14);
    flukeL.position.set(-1.8, 0, -4.8);
    flukeL.rotation.z = 1.25;
    const flukeR = flukeL.clone();
    flukeR.position.x = 1.8;
    flukeR.rotation.z = -1.25;
    tailPivot.add(tailStem, flukeL, flukeR);
    wGrp.add(tailPivot);

    wGrp.scale.setScalar(1.1 + w * 0.22);
    skyGroup.add(wGrp);

    skyWhales.push({
      group: wGrp,
      tailPivot,
      orbitR: 96 + w * 34,
      baseY: 70 + w * 18,
      angle: (w * Math.PI) / 2,
      speed: (0.06 + w * 0.011) * (w % 2 === 0 ? 1 : -1)
    });
  }

  // Shooting Golden Token Meteors
  const meteors = [];
  for (let m = 0; m < 4; m++) {
    const trail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.4, 28, 6),
      new THREE.MeshBasicMaterial({ color: '#fef08a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    trail.rotation.z = Math.PI / 2;
    skyGroup.add(trail);
    meteors.push({ mesh: trail, cooldown: 1.5 + m * 2.7, age: 99, dur: 1.15, start: new THREE.Vector3(), vel: new THREE.Vector3() });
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
        const ny = sw.baseY + Math.sin(elapsed * 0.75 + i * 2.1) * 6.0;
        const tx = -Math.sin(sw.angle) * Math.sign(sw.speed);
        const tz = Math.cos(sw.angle) * Math.sign(sw.speed);
        sw.group.position.set(nx, ny, nz);
        sw.group.rotation.y = Math.atan2(tx, tz);
        sw.group.rotation.x = -Math.cos(elapsed * 0.75 + i * 2.1) * 0.08;
        sw.tailPivot.rotation.x = Math.sin(elapsed * 2.3 + i) * 0.25;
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
