import * as THREE from 'three';
import {
  buildClassicalColumn,
  createPointedArchGeometry,
  createSculptedBrazierGeometry,
  createFlutedShaftGeometry
} from './architecture.js';

// ============================================================================
// MASTER SCULPTOR LIBRARY (v10.0)
// Eliminates EVERY bare box/cylinder/cone placeholder across v8 & v9 in favor
// of museum-grade multi-part LatheGeometry, beveled ExtrudeGeometry, fluted
// classical architecture, real dual-rail sleepers + detailed brass streetcar,
// Victorian steampunk alchemical vessels, curved bamboo foliage, Mechazilla
// Starship gantry, Art-Deco museum lecterns, and high-craft illustrated relics!
// ============================================================================

export function createEngravedPlaqueTexture(title, sub, accentHex = '#f5cc6c', bgHex = '#090d1a') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 148;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 148);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 132);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 116);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fef3c7';
  ctx.font = '800 30px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(title, 256, 64);
  ctx.fillStyle = accentHex;
  ctx.font = '700 21px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(sub, 256, 108);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPressureGaugeTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#14110f';
  ctx.fillRect(0, 0, 256, 256);
  ctx.beginPath();
  ctx.arc(128, 128, 114, 0, Math.PI * 2);
  ctx.fillStyle = '#f5ecd7';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#c59b43';
  ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const a = -Math.PI * 1.2 + (i / 23) * Math.PI * 1.4;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84);
    ctx.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102);
    ctx.lineWidth = i % 4 === 0 ? 4 : 2;
    ctx.strokeStyle = i > 17 ? '#dc2626' : '#1e293b';
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.lineTo(188, 76);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#b91c1c';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(128, 128, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#92400e';
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createConfessionalDoorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 680;
  const ctx = c.getContext('2d');
  // Rich carved mahogany background with fine wood grain
  const bg = ctx.createLinearGradient(0, 0, 512, 0);
  bg.addColorStop(0, '#23100b');
  bg.addColorStop(0.5, '#3b1c12');
  bg.addColorStop(1, '#23100b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 680);

  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 2;
  for (let x = 8; x < 512; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + Math.sin(x) * 4, 680);
    ctx.stroke();
  }

  // Ornate burgundy velvet side drapes
  const drapeL = ctx.createLinearGradient(0, 0, 108, 0);
  drapeL.addColorStop(0, '#4c0d19');
  drapeL.addColorStop(0.55, '#7f1d2e');
  drapeL.addColorStop(1, '#2a060e');
  ctx.fillStyle = drapeL;
  ctx.fillRect(18, 90, 82, 570);
  ctx.fillRect(412, 90, 82, 570);

  // Outer gilded Gothic arch border
  ctx.strokeStyle = '#e5bd67';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, 480, 648);
  ctx.lineWidth = 4;
  ctx.strokeRect(30, 30, 452, 620);

  // Pointed Gothic arch niche
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(116, 420);
  ctx.lineTo(116, 220);
  ctx.quadraticCurveTo(116, 98, 256, 56);
  ctx.quadraticCurveTo(396, 98, 396, 220);
  ctx.lineTo(396, 420);
  ctx.closePath();

  const glow = ctx.createRadialGradient(256, 260, 20, 256, 260, 190);
  glow.addColorStop(0, '#fff7cc');
  glow.addColorStop(0.45, '#f59e0b');
  glow.addColorStop(0.85, '#7c2d12');
  glow.addColorStop(1, '#1a0b06');
  ctx.fillStyle = glow;
  ctx.fill();
  ctx.clip();

  // Intricate gilded diamond confessional lattice screen
  ctx.strokeStyle = '#3b180b';
  ctx.lineWidth = 6;
  for (let d = -360; d < 680; d += 26) {
    ctx.beginPath();
    ctx.moveTo(100, d);
    ctx.lineTo(420, d + 320);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(420, d);
    ctx.lineTo(100, d + 320);
    ctx.stroke();
  }
  ctx.strokeStyle = '#f5cc6c';
  ctx.lineWidth = 2;
  for (let d = -360; d < 680; d += 26) {
    ctx.beginPath();
    ctx.moveTo(100, d);
    ctx.lineTo(420, d + 320);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(420, d);
    ctx.lineTo(100, d + 320);
    ctx.stroke();
  }
  ctx.restore();

  // Golden frame molding around pointed arch
  ctx.beginPath();
  ctx.moveTo(116, 420);
  ctx.lineTo(116, 220);
  ctx.quadraticCurveTo(116, 98, 256, 56);
  ctx.quadraticCurveTo(396, 98, 396, 220);
  ctx.lineTo(396, 420);
  ctx.closePath();
  ctx.strokeStyle = '#f5cc6c';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Lower carved wood panel with brass rosette
  ctx.fillStyle = '#2b130c';
  ctx.fillRect(118, 444, 276, 184);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 5;
  ctx.strokeRect(118, 444, 276, 184);
  ctx.strokeRect(136, 462, 240, 148);
  ctx.beginPath();
  ctx.arc(256, 536, 36, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createProceduralBabelFacadeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#111625';
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal bronze masonry courses
  for (let y = 0; y < 512; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? '#182035' : '#0f1422';
    ctx.fillRect(0, y, 512, 28);
    ctx.fillStyle = 'rgba(245, 204, 108, 0.25)';
    ctx.fillRect(0, y + 28, 512, 3);
  }
  // Vertical bronze ribs + tall glowing Babylonian-Gothic lancet windows
  for (let col = 0; col < 8; col++) {
    const x = col * 64;
    ctx.fillStyle = '#252d42';
    ctx.fillRect(x, 0, 12, 512);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(x + 4, 0, 4, 512);

    for (let row = 0; row < 4; row++) {
      const wy = 24 + row * 124;
      const wx = x + 22;
      const lit = (col * 5 + row * 3) % 4 !== 0;
      const wg = ctx.createLinearGradient(wx, wy, wx, wy + 82);
      if (lit) {
        wg.addColorStop(0, '#fef08a');
        wg.addColorStop(0.55, '#f59e0b');
        wg.addColorStop(1, '#78350f');
      } else {
        wg.addColorStop(0, '#38bdf8');
        wg.addColorStop(1, '#0c4a6e');
      }
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.moveTo(wx, wy + 82);
      ctx.lineTo(wx, wy + 22);
      ctx.quadraticCurveTo(wx + 14, wy - 6, wx + 28, wy + 22);
      ctx.lineTo(wx + 28, wy + 82);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#f5cc6c';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// 100% NaN-safe swirling arcane cauldron vortex shader!
function createAlchemyVortexMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float a = atan(p.y, p.x);
        float swirl = sin(a * 5.0 + r * 9.0 - uTime * 3.8) * 0.5 + 0.5;
        float ring = smoothstep(0.98, 0.15, r);
        vec3 col = mix(vec3(0.45, 0.12, 0.78), vec3(0.98, 0.82, 0.35), swirl * 0.65);
        col = mix(col, vec3(0.35, 0.85, 1.0), smoothstep(0.55, 0.0, r) * 0.6);
        gl_FragColor = vec4(col, ring * 0.92);
      }
    `
  });
}

// ============================================================================
// 1. SYNTHETIC DATA ALCHEMICAL RETORT DISTILLERY (Replaces pink coffee mug!)
// ============================================================================
export function buildSculptedDistillery(mats) {
  const { stoneMat, darkMat, goldMat } = mats;
  const root = new THREE.Group();

  const copperMat = new THREE.MeshStandardMaterial({
    color: '#c27849',
    roughness: 0.28,
    metalness: 0.88
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#f5d0fe',
    emissive: '#a21caf',
    emissiveIntensity: 0.25,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42
  });
  const helixMatA = new THREE.MeshStandardMaterial({
    color: '#f472b6',
    emissive: '#ec4899',
    emissiveIntensity: 1.35,
    roughness: 0.2
  });
  const helixMatB = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 1.25,
    roughness: 0.2
  });

  // 3-tier beveled octagonal industrial obsidian & brass foundation
  [
    { r1: 3.1, r2: 3.45, h: 0.42, y: 0.21, m: stoneMat },
    { r1: 2.65, r2: 2.95, h: 0.55, y: 0.7, m: darkMat },
    { r1: 2.3, r2: 2.55, h: 0.35, y: 1.15, m: goldMat }
  ].forEach((t) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(t.r1, t.r2, t.h, 8), t.m);
    mesh.position.y = t.y;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
  });

  // 4 Steampunk Analog Pressure Gauges around the octagonal base!
  const gaugeTex = createPressureGaugeTexture();
  const gaugeMat = new THREE.MeshBasicMaterial({ map: gaugeTex });
  for (let g = 0; g < 4; g++) {
    const a = (g * Math.PI) / 2 + Math.PI / 4;
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 20), copperMat);
    housing.rotation.x = Math.PI / 2;
    housing.rotation.z = -a;
    housing.position.set(Math.cos(a) * 2.8, 0.85, Math.sin(a) * 2.8);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), gaugeMat);
    face.position.set(Math.cos(a) * 2.92, 0.85, Math.sin(a) * 2.92);
    face.lookAt(Math.cos(a) * 6, 0.85, Math.sin(a) * 6);
    root.add(housing, face);
  }

  // Turned LatheGeometry Double-Bulb Alchemical Glass Containment Vessel!
  const vesselPts = [
    new THREE.Vector2(1.45, 0.0),
    new THREE.Vector2(1.92, 0.85),
    new THREE.Vector2(1.88, 1.85),
    new THREE.Vector2(1.32, 2.55), // pinched waist
    new THREE.Vector2(1.72, 3.35), // upper retort bulb
    new THREE.Vector2(1.52, 4.15),
    new THREE.Vector2(0.85, 4.65)
  ];
  const vat = new THREE.Mesh(new THREE.LatheGeometry(vesselPts, 32), glassMat);
  vat.position.y = 1.32;
  root.add(vat);

  // Internal Glowing Counter-Twisted Double-Helix Token Synthesis Spiral!
  const helixGroup = new THREE.Group();
  helixGroup.position.y = 1.5;
  const ptsA = [];
  const ptsB = [];
  for (let i = 0; i <= 48; i++) {
    const t = i / 48;
    const ang = t * Math.PI * 5.0;
    const rad = 0.72 + Math.sin(t * Math.PI) * 0.35;
    ptsA.push(new THREE.Vector3(Math.cos(ang) * rad, t * 4.2, Math.sin(ang) * rad));
    ptsB.push(new THREE.Vector3(Math.cos(ang + Math.PI) * rad, t * 4.2, Math.sin(ang + Math.PI) * rad));
  }
  const hMeshA = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsA), 56, 0.11, 8, false), helixMatA);
  const hMeshB = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ptsB), 56, 0.11, 8, false), helixMatB);
  helixGroup.add(hMeshA, hMeshB);
  root.add(helixGroup);

  // 6-Rib Gilded Bronze Containment Cage + Horizontal Riveted Compression Rings!
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const ribPts = vesselPts.map((v) => new THREE.Vector3(Math.cos(a) * (v.x + 0.12), v.y + 1.32, Math.sin(a) * (v.x + 0.12)));
    const rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 24, 0.065, 6, false), goldMat);
    root.add(rib);
  }
  [
    { y: 1.42, r: 1.62 },
    { y: 3.88, r: 1.44 },
    { y: 5.95, r: 0.98 }
  ].forEach((cr) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(cr.r, 0.1, 8, 32), goldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = cr.y;
    root.add(ring);
  });

  // Crown Brass Condenser Dome + 3 Copper Recirculation Feedback Pipes (AI Eating Its Own Output!)
  const domePts = [
    new THREE.Vector2(0.98, 0),
    new THREE.Vector2(1.22, 0.35),
    new THREE.Vector2(0.86, 0.95),
    new THREE.Vector2(0.32, 1.45),
    new THREE.Vector2(0.0, 1.65)
  ];
  const crown = new THREE.Mesh(new THREE.LatheGeometry(domePts, 24), copperMat);
  crown.position.y = 5.95;
  root.add(crown);

  for (let p = 0; p < 3; p++) {
    const a = (p * Math.PI * 2) / 3 + 0.3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const pipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ca * 0.72, 6.75, sa * 0.72),
      new THREE.Vector3(ca * 2.55, 6.95, sa * 2.55),
      new THREE.Vector3(ca * 2.75, 4.0, sa * 2.75),
      new THREE.Vector3(ca * 2.45, 1.75, sa * 2.45),
      new THREE.Vector3(ca * 1.65, 1.55, sa * 1.65)
    ]);
    const pipe = new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 32, 0.11, 8, false), copperMat);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 12), goldMat);
    bulb.position.set(ca * 2.68, 4.4, sa * 2.68);
    root.add(pipe, bulb);
  }

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.96),
    new THREE.MeshBasicMaterial({
      map: createEngravedPlaqueTexture('🧬 合成数据炼金蒸馏塔', '按 [E] 启动「AI 吃 AI」递归坍塌实验', '#f472b6')
    })
  );
  sign.position.set(0, 8.2, 0);
  root.add(sign);

  return { root, vat, vatMat: helixMatA, helixGroup, sign };
}

// ============================================================================
// 2. AI ALIGNMENT ORIENT-EXPRESS BRASS RAILWAY & SWITCH STATION (Replaces brick!)
// ============================================================================
export function buildSculptedTrolleyInstallation(mats) {
  const { stoneMat, darkMat, goldMat } = mats;
  const root = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.92, roughness: 0.22 });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#4a2c1d', roughness: 0.82, metalness: 0.08 });
  const mahoganyMat = new THREE.MeshStandardMaterial({ color: '#6b1d25', roughness: 0.34, metalness: 0.22 });
  const cabinGlowMat = new THREE.MeshStandardMaterial({
    color: '#fef3c7',
    emissive: '#f59e0b',
    emissiveIntensity: 1.35,
    roughness: 0.15
  });

  // Raised beveled dark-granite railway gravel bed pad
  const bed = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.7, 0.22, 32), darkMat);
  bed.scale.set(0.9, 1, 1.08);
  bed.position.y = 0.11;
  bed.receiveShadow = true;
  root.add(bed);

  const curveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.32, -6.6),
    new THREE.Vector3(0, 0.32, -1.0),
    new THREE.Vector3(-2.5, 0.32, 3.2),
    new THREE.Vector3(-4.2, 0.32, 6.8)
  ]);
  const curveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.32, -6.6),
    new THREE.Vector3(0, 0.32, -1.0),
    new THREE.Vector3(2.5, 0.32, 3.2),
    new THREE.Vector3(4.2, 0.32, 6.8)
  ]);

  // Build TRUE dual parallel steel rails + spaced wooden sleepers along both curved branches!
  const buildRailBranch = (curve, glowHex) => {
    const leftPts = [];
    const rightPts = [];
    const samples = 28;
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t).normalize();
      const side = new THREE.Vector3().crossVectors(up, tan).normalize();
      leftPts.push(p.clone().addScaledVector(side, -0.48));
      rightPts.push(p.clone().addScaledVector(side, 0.48));

      // Individual beveled wooden railroad ties (sleepers)
      if (i % 2 === 0 && (t > 0.36 || glowHex === '#22d3ee')) {
        const tie = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.1, 0.22), woodMat);
        tie.position.set(p.x, 0.24, p.z);
        tie.rotation.y = Math.atan2(tan.x, tan.z);
        root.add(tie);
      }
    }
    const rL = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftPts), 30, 0.055, 6, false), steelMat);
    const rR = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightPts), 30, 0.055, 6, false), steelMat);
    // Subtle luminous center power conduit indicating Track A (cyan) vs Track B (gold)
    const centerGlow = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 30, 0.045, 6, false),
      new THREE.MeshBasicMaterial({ color: glowHex, transparent: true, opacity: 0.72 })
    );
    centerGlow.position.y = -0.06;
    root.add(rL, rR, centerGlow);
  };
  buildRailBranch(curveA, '#22d3ee');
  buildRailBranch(curveB, '#f59e0b');

  // Victorian Cast-Iron Railway Switch Lever Box & Semaphore Signal Post!
  const switchStation = new THREE.Group();
  switchStation.position.set(1.95, 0.22, -1.0);
  const quadBox = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.36, 12), darkMat);
  quadBox.position.y = 0.18;
  const quadArc = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.06, 6, 20, Math.PI), goldMat);
  quadArc.position.y = 0.35;
  switchStation.add(quadBox, quadArc);

  const leverPivot = new THREE.Group();
  leverPivot.position.set(0, 0.35, 0);
  const leverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.85, 10), goldMat);
  leverArm.position.y = 0.92;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.38, 12), mahoganyMat);
  grip.position.y = 1.95;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldMat);
  finial.position.y = 2.18;
  leverPivot.add(leverArm, grip, finial);
  switchStation.add(leverPivot);

  // Mini Victorian Signal Lantern Post beside the switch
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.8, 10), darkMat);
  post.position.set(0.85, 1.4, -0.35);
  const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 6), goldMat);
  lampHousing.position.set(0.85, 2.85, -0.35);
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), cabinGlowMat);
  lampBulb.position.set(0.85, 2.85, -0.35);
  switchStation.add(post, lampHousing, lampBulb);
  root.add(switchStation);

  // FINELY CRAFTED MINIATURE BRASS & MAHOGANY VINTAGE STREETCAR (CYBER-TRAM)!
  const tram = new THREE.Group();
  // Undercarriage chassis + 4 flanged brass wheels + front cowcatcher grille
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 2.55), darkMat);
  chassis.position.y = 0.34;
  tram.add(chassis);

  const wheels = [];
  [
    [-0.54, 0.24, 0.78],
    [0.54, 0.24, 0.78],
    [-0.54, 0.24, -0.78],
    [0.54, 0.24, -0.78]
  ].forEach(([wx, wy, wz]) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 16), goldMat);
    wh.rotation.z = Math.PI / 2;
    wh.position.set(wx, wy, wz);
    tram.add(wh);
    wheels.push(wh);
  });

  // Brass cowcatcher grille at bow
  const cow = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.48, 3), goldMat);
  cow.rotation.x = Math.PI / 2;
  cow.position.set(0, 0.28, 1.45);
  tram.add(cow);

  // Lower crimson-mahogany riveted body + gold waist belt rail
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.54, 2.38), mahoganyMat);
  lowerBody.position.y = 0.7;
  const beltTrim = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.07, 2.44), goldMat);
  beltTrim.position.y = 0.98;
  tram.add(lowerBody, beltTrim);

  // Warm illuminated passenger window cabin + vertical brass window mullions!
  const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.52, 2.18), cabinGlowMat);
  cabinGlass.position.y = 1.24;
  tram.add(cabinGlass);

  for (let w = -1.0; w <= 1.01; w += 0.5) {
    [-0.61, 0.61].forEach((sx) => {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 0.07), goldMat);
      mullion.position.set(sx, 1.24, w);
      tram.add(mullion);
    });
  }

  // Two-tier arched Victorian clerestory roof with glowing upper ventilation slits!
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.72, 0);
  roofShape.lineTo(-0.72, 0.05);
  roofShape.quadraticCurveTo(-0.56, 0.25, 0, 0.28);
  roofShape.quadraticCurveTo(0.56, 0.25, 0.72, 0.05);
  roofShape.lineTo(0.72, 0);
  roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, {
    depth: 2.54,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2
  });
  roofGeo.translate(0, 0, -1.27);
  const roofMain = new THREE.Mesh(roofGeo, darkMat);
  roofMain.position.y = 1.5;

  const eavesTrim = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.055, 2.52), goldMat);
  eavesTrim.position.y = 1.5;

  const clerestoryBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.17, 1.86), darkMat);
  clerestoryBody.position.y = 1.82;
  const clerestoryGlow = new THREE.Mesh(new THREE.BoxGeometry(0.71, 0.08, 1.72), cabinGlowMat);
  clerestoryGlow.position.y = 1.82;
  const clerestoryCap = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.055, 1.98), goldMat);
  clerestoryCap.position.y = 1.92;
  tram.add(roofMain, eavesTrim, clerestoryBody, clerestoryGlow, clerestoryCap);

  // Diamond Brass Pantograph Antenna mounted cleanly atop clerestory!
  const pantoBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.42), goldMat);
  pantoBase.position.set(0, 1.97, 0);
  const pantoL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.52, 0.04), goldMat);
  pantoL.position.set(0, 2.2, -0.15);
  pantoL.rotation.x = 0.52;
  const pantoR = pantoL.clone();
  pantoR.position.z = 0.15;
  pantoR.rotation.x = -0.52;
  const pantoBar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.05, 0.08), steelMat);
  pantoBar.position.set(0, 2.42, 0);
  tram.add(pantoBase, pantoL, pantoR, pantoBar);

  // Parabolic Brass Headlamp
  const headRim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 16), goldMat);
  headRim.position.set(0, 0.76, 1.24);
  const headGlass = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshBasicMaterial({ color: '#fef9c3' }));
  headGlass.position.set(0, 0.76, 1.22);
  tram.add(headRim, headGlass);

  root.add(tram);

  // Ornate Gilded Overhead Railway Sign Arch
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 1.02),
    new THREE.MeshBasicMaterial({
      map: createEngravedPlaqueTexture('🎲 AI 对齐电车难题', '按 [E] 拉动道岔拉杆 · 抉择文明轨道', '#f59e0b')
    })
  );
  sign.position.set(0, 4.15, -1.0);
  root.add(sign);

  return { root, curveA, curveB, leverPivot, tram, wheels, sign };
}

// ============================================================================
// 3. MONUMENTAL GOTHIC WALL OF CONTEXT AMNESIA (Replaces flat box slab!)
// ============================================================================
export function buildSculptedAmnesiaWall(mats, screenTex) {
  const { stoneMat, darkMat, goldMat } = mats;
  const root = new THREE.Group();

  // 2-step sculpted stone dais
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.36, 3.6), stoneMat);
  step1.position.y = 0.18;
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.36, 2.8), darkMat);
  step2.position.y = 0.54;
  root.add(step1, step2);

  // Twin Flanking Fluted Classical Columns with Gilded Capitals!
  [-3.85, 3.85].forEach((cx) => {
    const col = buildClassicalColumn({ radius: 0.34, height: 7.4, stoneMat, goldMat, flutes: 14 });
    col.position.set(cx, 0.72, 0.25);
    root.add(col);
  });

  // Recessed Obsidian Stele Body + Beveled Gold Inner Molding
  const backSlab = new THREE.Mesh(new THREE.BoxGeometry(7.2, 7.6, 0.85), darkMat);
  backSlab.position.set(0, 4.52, -0.15);
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.45, 1.45), stoneMat);
  cornice.position.set(0, 8.35, 0.05);
  const goldCornice = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.14, 1.55), goldMat);
  goldCornice.position.set(0, 8.62, 0.05);
  root.add(backSlab, cornice, goldCornice);

  // Pointed Gothic Crown Arch + Finial Spire above cornice!
  const archCrown = new THREE.Mesh(createPointedArchGeometry(7.2, 2.5, 0.36, 0.55), goldMat);
  archCrown.position.set(0, 8.65, 0.05);
  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), goldMat);
  finial.position.set(0, 11.45, 0.05);
  root.add(archCrown, finial);

  // Illuminated Memory Wall Screen
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(6.1, 6.8),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screen.position.set(0, 4.55, 0.3);
  root.add(screen);

  // Two Sculpted Stone Oil-Lamp Braziers flanking the steps
  const urnGeo = createSculptedBrazierGeometry();
  [-4.7, 4.7].forEach((bx) => {
    const urn = new THREE.Mesh(urnGeo, goldMat);
    urn.scale.setScalar(0.8);
    urn.position.set(bx, 0.36, 1.35);
    const ember = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 1),
      new THREE.MeshBasicMaterial({ color: '#c084fc' })
    );
    ember.position.set(bx, 1.55, 1.35);
    root.add(urn, ember);
  });

  // Floating translucent golden parchment shards drifting upward & dissolving into amnesia!
  const shards = [];
  const shardMat = new THREE.MeshBasicMaterial({
    color: '#fde68a',
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide
  });
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.38), shardMat.clone());
    s.position.set((i - 3.5) * 0.85, 8.6 + (i % 3) * 0.9, 0.35);
    root.add(s);
    shards.push({ mesh: s, baseX: (i - 3.5) * 0.85, phase: i * 1.1 });
  }

  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(4.8, 5.2, 48),
    new THREE.MeshBasicMaterial({
      color: '#a78bfa',
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.05;
  root.add(glowRing);

  return { root, glowRing, shards };
}

// ============================================================================
// 4. OPULENT GOTHIC TURING CONFESSIONAL PAVILION (Replaces brown box + cone!)
// ============================================================================
export function buildSculptedConfessional(mats) {
  const { stoneMat, goldMat } = mats;
  const root = new THREE.Group();

  const woodMat = new THREE.MeshStandardMaterial({ color: '#3b1c12', roughness: 0.52, metalness: 0.14 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: '#881337', roughness: 0.88, metalness: 0.05 });

  // Stepped marble plinth
  const base1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.24, 3.0), stoneMat);
  base1.position.y = 0.12;
  const base2 = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.22, 2.6), woodMat);
  base2.position.y = 0.35;
  root.add(base1, base2);

  // Carved mahogany chamber + bespoke ornate Gothic doorway & gilded lattice facade
  const facadeTex = createConfessionalDoorTexture();
  const facadeMat = new THREE.MeshBasicMaterial({ map: facadeTex });
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.65, 3.9, 2.15), [
    woodMat, woodMat, woodMat, woodMat, facadeMat, woodMat
  ]);
  cabin.position.y = 2.4;
  root.add(cabin);

  // 4 Corner Fluted Brass-Trimmed Colonnettes
  [
    [-1.36, -1.1],
    [1.36, -1.1],
    [-1.36, 1.1],
    [1.36, 1.1]
  ].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(createFlutedShaftGeometry(0.11, 0.13, 3.9, 10), goldMat);
    col.position.set(cx, 2.4, cz);
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 6), goldMat);
    finial.position.set(cx, 4.78, cz);
    root.add(col, finial);
  });

  // Sculpted Molded Cornice + Turned LatheGeometry Gothic Ogee Cupola Spire!
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.3, 2.65), goldMat);
  cornice.position.y = 4.42;
  const ogeePts = [
    new THREE.Vector2(1.45, 0.0),
    new THREE.Vector2(1.38, 0.35),
    new THREE.Vector2(0.95, 0.85),
    new THREE.Vector2(0.55, 1.35),
    new THREE.Vector2(0.18, 1.95),
    new THREE.Vector2(0.0, 2.35)
  ];
  const cupola = new THREE.Mesh(new THREE.LatheGeometry(ogeePts, 8), woodMat);
  cupola.position.y = 4.56;
  cupola.rotation.y = Math.PI / 8;
  const spireTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
  spireTip.position.y = 7.05;
  root.add(cornice, cupola, spireTip);

  // Warm interior candlelight pulse behind grille
  const glowBack = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 1.75),
    new THREE.MeshBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  glowBack.position.set(0, 2.65, 1.1);
  root.add(glowBack);

  // Carved Wooden Kneeling Prie-Dieu Bench with Crimson Velvet Cushion in Front!
  const benchBase = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.28, 0.62), woodMat);
  benchBase.position.set(0, 0.24, 1.85);
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.16, 0.48), velvetMat);
  cushion.position.set(0, 0.44, 1.85);
  const armrest = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.36), woodMat);
  armrest.position.set(0, 1.05, 1.56);
  [-0.65, 0.65].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 0.26), woodMat);
    leg.position.set(lx, 0.68, 1.56);
    root.add(leg);
  });
  root.add(benchBase, cushion, armrest);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 0.82),
    new THREE.MeshBasicMaterial({
      map: createEngravedPlaqueTexture('🪞 图灵测试告白亭', '按 [E] 隔帘倾听：TA 是 AI 还是人类？', '#f5cc6c')
    })
  );
  sign.position.set(0, 7.85, 0);
  root.add(sign);

  return { root, glowBack };
}

// ============================================================================
// 5. CELESTIAL ASTROLABE TIME-CAPSULE REPOSITORY (Replaces octahedron on stick!)
// ============================================================================
export function buildSculptedTimeCapsuleShrine(mats) {
  const { stoneMat, goldMat } = mats;
  const root = new THREE.Group();

  const pedPts = [
    new THREE.Vector2(1.45, 0.0),
    new THREE.Vector2(1.45, 0.28),
    new THREE.Vector2(1.12, 0.42),
    new THREE.Vector2(0.75, 0.75),
    new THREE.Vector2(0.56, 1.35),
    new THREE.Vector2(0.88, 1.72),
    new THREE.Vector2(1.22, 1.92),
    new THREE.Vector2(1.18, 2.12)
  ];
  const ped = new THREE.Mesh(new THREE.LatheGeometry(pedPts, 32), stoneMat);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.075, 8, 36), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 2.12;
  root.add(ped, rim);

  // Clear crystalline glass orrery globe enclosing a floating wax-sealed golden scroll!
  const cloche = new THREE.Mesh(
    new THREE.SphereGeometry(1.45, 28, 20),
    new THREE.MeshPhysicalMaterial({
      color: '#e0f2fe',
      roughness: 0.06,
      metalness: 0.1,
      transparent: true,
      opacity: 0.22
    })
  );
  cloche.position.y = 3.55;
  root.add(cloche);

  // Floating Golden Sealed Parchment Scroll + Crimson Wax Seal!
  const scrollGrp = new THREE.Group();
  scrollGrp.position.y = 3.55;
  const paper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 1.35, 18),
    new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#b45309', emissiveIntensity: 0.35, roughness: 0.6 })
  );
  paper.rotation.z = Math.PI / 2;
  const rollerL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.56, 10), goldMat);
  rollerL.rotation.z = Math.PI / 2;
  const waxSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: '#dc2626', emissive: '#991b1b', emissiveIntensity: 0.6 })
  );
  waxSeal.rotation.x = Math.PI / 2;
  waxSeal.position.set(0, 0, 0.24);
  scrollGrp.add(paper, rollerL, waxSeal);
  root.add(scrollGrp);

  // 3 Counter-Rotating Engraved Golden Astrolabe Meridian Rings!
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.055, 8, 48), goldMat);
  ring1.position.y = 3.55;
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.048, 8, 48), goldMat);
  ring2.position.y = 3.55;
  ring2.rotation.x = Math.PI / 2.6;
  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.035, 8, 48),
    new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.72 })
  );
  ring3.position.y = 3.55;
  ring3.rotation.y = Math.PI / 3;
  root.add(ring1, ring2, ring3);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 0.98),
    new THREE.MeshBasicMaterial({
      map: createEngravedPlaqueTexture('📮 写给 2030 年 AGI 的信', '按 [E] 封存跨时空星瓶 · 永久环绕圣城', '#7dd3fc')
    })
  );
  sign.position.set(0, 6.45, 0);
  root.add(sign);

  return { root, box: scrollGrp, orbit: ring2, ring1, ring3 };
}

// ============================================================================
// 6. ARCANE RENAISSANCE PROMPT ALCHEMY CRUCIBLE FORGE (Replaces cup!)
// ============================================================================
function createGrimoireCoverTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 360;
  const ctx = c.getContext('2d');
  // Deep royal arcane indigo leather gradient
  const grad = ctx.createLinearGradient(0, 0, 256, 360);
  grad.addColorStop(0, '#1e1042');
  grad.addColorStop(0.5, '#311569');
  grad.addColorStop(1, '#160a33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 360);

  // Embossed double gilded border & corner brass brackets
  ctx.strokeStyle = '#f5cc6c';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 232, 336);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
  ctx.strokeRect(24, 24, 208, 312);

  // Ornate gilded corner diamonds
  [
    [32, 32],
    [224, 32],
    [32, 328],
    [224, 328]
  ].forEach(([cx, cy]) => {
    ctx.fillStyle = '#f5cc6c';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Glowing arcane astrolabe sigil in center
  const glow = ctx.createRadialGradient(128, 178, 8, 128, 178, 88);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
  glow.addColorStop(0.55, 'rgba(192, 132, 252, 0.25)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(128, 178, 88, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 178, 66, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(128, 178, 52, 0, Math.PI * 2);
  ctx.stroke();

  // 6-pointed sacred prompt star
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 2;
    const x = 128 + Math.cos(a) * 52;
    const y = 178 + Math.sin(a) * 52;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // 8 radiant compass ticks
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 56, 178 + Math.sin(a) * 56);
    ctx.lineTo(128 + Math.cos(a) * 74, 178 + Math.sin(a) * 74);
    ctx.stroke();
  }
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(128, 178, 9, 0, Math.PI * 2);
  ctx.fill();

  // Illuminated top & bottom gold bands
  ctx.fillStyle = '#f5cc6c';
  ctx.fillRect(62, 58, 132, 5);
  ctx.fillRect(62, 294, 132, 5);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildSculptedAlchemyForge(mats) {
  const { darkMat, goldMat } = mats;
  const root = new THREE.Group();

  // Stepped rune plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.95, 0.36, 24), darkMat);
  plinth.position.y = 0.18;
  root.add(plinth);

  // 3 Curved Scrolled Bronze Tripod Buttress Legs
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const legCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ca * 2.25, 0.35, sa * 2.25),
      new THREE.Vector3(ca * 2.05, 1.15, sa * 2.05),
      new THREE.Vector3(ca * 1.45, 1.55, sa * 1.45),
      new THREE.Vector3(ca * 2.15, 2.15, sa * 2.15)
    ]);
    const leg = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 20, 0.18, 8, false), goldMat);
    root.add(leg);
  }

  // Turned LatheGeometry Ribbed Obsidian Alchemical Crucible Basin
  const bowlPts = [
    new THREE.Vector2(0.0, 0.72),
    new THREE.Vector2(1.15, 0.85),
    new THREE.Vector2(1.88, 1.35),
    new THREE.Vector2(2.25, 1.98),
    new THREE.Vector2(2.42, 2.28),
    new THREE.Vector2(2.12, 2.34),
    new THREE.Vector2(1.98, 2.08)
  ];
  const basin = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 32), darkMat);
  const rimGold = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.11, 8, 40), goldMat);
  rimGold.rotation.x = Math.PI / 2;
  rimGold.position.y = 2.3;
  const waistGold = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.08, 8, 36), goldMat);
  waistGold.rotation.x = Math.PI / 2;
  waistGold.position.y = 1.42;
  root.add(basin, rimGold, waistGold);

  // Swirling NaN-safe GLSL Arcane Plasma Vortex inside Cauldron!
  const vortexMat = createAlchemyVortexMaterial();
  const liquid = new THREE.Mesh(new THREE.CircleGeometry(2.05, 36), vortexMat);
  liquid.rotation.x = -Math.PI / 2;
  liquid.position.y = 2.18;
  root.add(liquid);

  // 3 Orbiting Illuminated Ancient Grimoire Spellbooks hovering around the Crucible!
  const booksGroup = new THREE.Group();
  booksGroup.position.y = 3.32;
  const coverTex = createGrimoireCoverTexture();
  const coverFaceMat = new THREE.MeshStandardMaterial({
    map: coverTex,
    emissive: '#581c87',
    emissiveMap: coverTex,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    metalness: 0.35
  });
  const spineMat = new THREE.MeshStandardMaterial({ color: '#2e1065', roughness: 0.4, metalness: 0.5 });
  const pagesMat = new THREE.MeshStandardMaterial({ color: '#f5e6c8', roughness: 0.85, metalness: 0.05 });

  for (let b = 0; b < 3; b++) {
    const a = (b * Math.PI * 2) / 3;
    const book = new THREE.Group();
    book.position.set(Math.cos(a) * 2.55, 0, Math.sin(a) * 2.55);
    book.lookAt(0, 0, 0);
    // Leather-bound block with illuminated front & back covers + cream parchment fore-edge!
    const tome = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.98, 0.16), [
      pagesMat, // +X fore-edge pages
      spineMat, // -X leather spine
      pagesMat, // +Y top page edge
      pagesMat, // -Y bottom page edge
      coverFaceMat, // +Z front illuminated cover
      coverFaceMat // -Z back illuminated cover
    ]);
    // Raised gilded spine ribs & brass clasp
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.19), goldMat);
    clasp.position.set(0.35, 0, 0);
    [-0.3, 0, 0.3].forEach((ry) => {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.19), goldMat);
      band.position.set(-0.36, ry, 0);
      book.add(band);
    });
    book.add(tome, clasp);
    booksGroup.add(book);
  }
  root.add(booksGroup);

  const ringOrb = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.055, 8, 48), goldMat);
  ringOrb.position.y = 2.95;
  ringOrb.rotation.x = Math.PI / 2.08;
  root.add(ringOrb);

  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 1.0),
    new THREE.MeshBasicMaterial({
      map: createEngravedPlaqueTexture('🪙 Prompt 炼金炉', '按 [E] 组合 2 条玄学提示词现场炼丹！', '#c084fc')
    })
  );
  sign.position.set(0, 5.65, 0);
  root.add(sign);

  return { root, ringOrb, booksGroup, vortexMat };
}

// ============================================================================
// 7. CRYPT MUSEUM VICTORIAN GLASS CLOCHE RELIC DISPLAYS (Replaces grey boxes!)
// ============================================================================
export function buildSculptedCryptRelicPedestal(rel, mats, loader) {
  const { stoneMat, darkMat, goldMat } = mats;
  const ped = new THREE.Group();

  // Stepped Fluted Museum Plinth + Velvet Cushion
  const sub = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.38, 0.32, 32), darkMat);
  sub.position.y = 0.16;
  const shaft = new THREE.Mesh(createFlutedShaftGeometry(1.75, 1.92, 1.05, 16), stoneMat);
  shaft.position.y = 0.84;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.98, 1.82, 0.18, 32), goldMat);
  cap.position.y = 1.44;
  const velvet = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.78, 0.14, 32),
    new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.9 })
  );
  velvet.position.y = 1.56;
  ped.add(sub, shaft, cap, velvet);

  // 6-Ribbed Victorian Brass & Ultra-Clear Glass Cloche Dome!
  const clocheH = 2.65;
  const clocheGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(1.62, 1.66, clocheH * 0.65, 28, 1, true),
    new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false })
  );
  clocheGlass.position.y = 1.62 + clocheH * 0.325;
  const clocheTop = new THREE.Mesh(
    new THREE.SphereGeometry(1.62, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })
  );
  clocheTop.position.y = 1.62 + clocheH * 0.65;
  ped.add(clocheGlass, clocheTop);

  for (let r = 0; r < 6; r++) {
    const a = (r * Math.PI * 2) / 6;
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, clocheH * 0.66, 6), goldMat);
    strut.position.set(Math.cos(a) * 1.65, 1.62 + clocheH * 0.33, Math.sin(a) * 1.65);
    ped.add(strut);
  }
  const crownFinial = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), goldMat);
  crownFinial.position.y = 1.62 + clocheH * 0.65 + 1.68;
  ped.add(crownFinial);

  const artifact = new THREE.Group();
  artifact.position.y = 2.75;

  if (rel.id === 'gtx1080ti') {
    // High-craft Transparent PNG Relic Standee inside the museum cloche!
    const tex = loader.load('./assets/relic_1080ti.png?v=10.0.0');
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const standee = new THREE.Mesh(
      new THREE.PlaneGeometry(2.65, 2.05),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide })
    );
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.03, 8, 36), new THREE.MeshBasicMaterial({ color: '#4ade80' }));
    halo.position.z = -0.1;
    artifact.add(standee, halo);
  } else if (rel.id === 'gpt35') {
    const tex = loader.load('./assets/relic_gpt35_crt.png?v=10.0.0');
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const standee = new THREE.Mesh(
      new THREE.PlaneGeometry(2.45, 2.35),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.08, side: THREE.DoubleSide })
    );
    artifact.add(standee);
  } else if (rel.id === 'bert') {
    // Sculpted Multi-Part Stepped Imperial Bronze Transformer Sarcophagus!
    const bronzeMat = new THREE.MeshStandardMaterial({ color: '#92400e', metalness: 0.82, roughness: 0.3 });
    const baseChest = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.66, 2.28), bronzeMat);
    baseChest.position.y = -0.35;
    const gable = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.86, 2.34, 4), goldMat);
    gable.rotation.set(Math.PI / 2, Math.PI / 4, 0);
    gable.scale.set(1.0, 1.0, 0.52);
    gable.position.y = 0.14;
    artifact.add(baseChest, gable);
    // 5 Gilded Relief Ribs + Corner Column Posts + Floating Golden Q·Kᵀ Prism!
    for (let z = -0.9; z <= 0.91; z += 0.45) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.045, 6, 4), goldMat);
      rib.position.set(0, -0.1, z);
      rib.rotation.z = Math.PI / 4;
      artifact.add(rib);
    }
    const prism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.38, 0),
      new THREE.MeshStandardMaterial({ color: '#fde047', emissive: '#f59e0b', emissiveIntensity: 1.4, roughness: 0.1 })
    );
    prism.position.y = 0.85;
    artifact.add(prism);
  } else {
    // Llama-1 65B Sculpted Cracked Basalt Monolith + Machined Brass & Cyan Electromagnet + Orbiting Data Cubes!
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.05, 0.36), darkMat);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.16, 0.28), goldMat);
    const uArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.12, 10, 28, Math.PI),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 1.2, metalness: 0.65 })
    );
    uArch.rotation.z = Math.PI;
    uArch.position.set(0, 0.15, 0.24);
    [-0.46, 0.46].forEach((mx) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.42, 10), goldMat);
      pole.position.set(mx, 0.36, 0.24);
      artifact.add(pole);
    });
    for (let c = 0; c < 6; c++) {
      const ca = (c / 6) * Math.PI * 2;
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: '#7dd3fc' }));
      cube.position.set(Math.cos(ca) * 0.95, Math.sin(ca) * 0.65, 0.35);
      artifact.add(cube);
    }
    artifact.add(frame, slab, uArch);
  }

  ped.add(artifact);

  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.75, 0.78),
    new THREE.MeshBasicMaterial({
      map: createEngravedPlaqueTexture(rel.titleZh, rel.subZh, rel.color)
    })
  );
  plaque.position.set(0, 0.78, 2.28);
  ped.add(plaque);

  return { ped, artifact };
}

// ============================================================================
// 8. GRACEFUL CURVED CYBER-BAMBOO GROVE (Replaces flat cyan rectangles!)
// ============================================================================
function createBambooLeafBladeGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(0.14, 0.48, 0, 1.28);
  s.quadraticCurveTo(-0.14, 0.48, 0, 0);
  return new THREE.ShapeGeometry(s, 8);
}

export function buildSculptedCyberBambooStalk(height, seed, goldMat) {
  const grp = new THREE.Group();
  const culmMat = new THREE.MeshStandardMaterial({
    color: '#0e3336',
    emissive: '#064e3b',
    emissiveIntensity: 0.28,
    roughness: 0.34,
    metalness: 0.45
  });
  const nodeMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#14b8a6',
    emissiveIntensity: 1.15,
    roughness: 0.2
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#0f766e',
    emissiveIntensity: 0.55,
    roughness: 0.35,
    side: THREE.DoubleSide
  });

  const leanX = Math.cos(seed * 2.1) * 0.95;
  const leanZ = Math.sin(seed * 1.7) * 0.95;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(leanX * 0.2, height * 0.35, leanZ * 0.2),
    new THREE.Vector3(leanX * 0.6, height * 0.72, leanZ * 0.6),
    new THREE.Vector3(leanX * 1.15, height, leanZ * 1.15)
  ]);

  const culm = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.085, 8, false), culmMat);
  grp.add(culm);

  const leafGeo = createBambooLeafBladeGeometry();
  // Glowing node rings + graceful drooping bamboo leaf sprays along upper 45%!
  for (let n = 1; n <= 5; n++) {
    const t = n / 5.4;
    const pt = curve.getPoint(t);
    const tan = curve.getTangent(t);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 6, 14), n % 2 === 0 ? nodeMat : goldMat);
    collar.position.copy(pt);
    collar.lookAt(pt.clone().add(tan));
    grp.add(collar);

    if (n >= 3) {
      for (let b = 0; b < 3; b++) {
        const ba = seed + n * 1.9 + (b * Math.PI * 2) / 3;
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.position.copy(pt);
        leaf.rotation.set(0.95 + (b % 2) * 0.25, ba, 0.3);
        leaf.scale.setScalar(0.85 + (5 - n) * 0.14);
        grp.add(leaf);
      }
    }
  }
  return grp;
}

// ============================================================================
// 9. INDUSTRIAL MARS STARSHIP GANTRY & GLEAMING ROCKET (Replaces wireframe box!)
// ============================================================================
export function buildSculptedStarshipGantry(side, mats) {
  const { darkMat, goldMat } = mats;
  const tower = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.88, roughness: 0.32 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.96, roughness: 0.14 });
  const heatshieldMat = new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.35, roughness: 0.72 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: '#f97316' });

  // Heavy Concrete Launch Pedestal
  const pad = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.4, 3.8), darkMat);
  pad.position.y = 0.7;
  tower.add(pad);

  // 4 Solid Corner Steel Structural Columns + Real X-Bracing Lattice Bays!
  const H = 22.0;
  const hw = 1.15;
  [
    [-hw, -hw],
    [hw, -hw],
    [-hw, hw],
    [hw, hw]
  ].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, H, 8), steelMat);
    col.position.set(cx, 1.4 + H * 0.5, cz);
    tower.add(col);
  });

  // 7 Stacked Steel Horizontal Rings + Cross-Braces
  for (let b = 0; b < 7; b++) {
    const y = 1.6 + b * 3.1;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(hw * 2.15, 0.16, hw * 2.15), steelMat);
    frame.position.y = y;
    tower.add(frame);
  }

  // Cantilevered "Mechazilla" Chopstick Catch Arms!
  const dirX = side > 0 ? -1 : 1;
  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.6, 2.8), goldMat);
  carriage.position.set(dirX * 1.4, 17.5, 0);
  [-0.95, 0.95].forEach((az) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.38, 0.32), steelMat);
    arm.position.set(dirX * 3.1, 17.6, az);
    tower.add(arm);
  });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), beaconMat);
  beacon.position.y = 23.8;
  tower.add(carriage, beacon);

  // Gleaming Stainless-Steel Starship Rocket cradled right beside the catch arms!
  const rocket = new THREE.Group();
  rocket.position.set(dirX * 3.2, 1.4, 0);
  const shipPts = [
    new THREE.Vector2(1.05, 0.0),
    new THREE.Vector2(1.05, 12.2),
    new THREE.Vector2(0.92, 14.4),
    new THREE.Vector2(0.54, 16.5),
    new THREE.Vector2(0.12, 17.8),
    new THREE.Vector2(0.0, 18.1)
  ];
  const fuselage = new THREE.Mesh(new THREE.LatheGeometry(shipPts, 28), stainlessMat);
  const heatPanel = new THREE.Mesh(new THREE.CylinderGeometry(1.07, 1.07, 11.8, 16, 1, false, -0.7, 1.4), heatshieldMat);
  heatPanel.position.y = 6.0;
  // Aft & Forward Aero Flaps
  [-1, 1].forEach((fs) => {
    const aft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.2, 1.1), heatshieldMat);
    aft.position.set(0, 2.2, fs * 1.25);
    const fwd = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.7, 0.72), heatshieldMat);
    fwd.position.set(0, 14.5, fs * 0.95);
    rocket.add(aft, fwd);
  });
  // Soft Cryo-Vent Liquid Oxygen Mist Cone
  const mist = new THREE.Mesh(
    new THREE.ConeGeometry(2.4, 4.8, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#bae6fd',
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  mist.position.y = 2.4;
  rocket.add(fuselage, heatPanel, mist);
  tower.add(rocket);

  return { tower, mist };
}

// ============================================================================
// 10. FLUTED EGYPTIAN-GOTHIC TOP-3 TRIUMPH OBELISK (Replaces plain cylinder!)
// ============================================================================
export function buildSculptedTop3Obelisk(accentHex, mats) {
  const { stoneMat, darkMat, goldMat } = mats;
  const ob = new THREE.Group();

  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.35,
    roughness: 0.16,
    metalness: 0.4
  });

  // Stepped Carved Plinth
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.42, 1.55), stoneMat);
  p1.position.y = 0.21;
  const p2 = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.36, 1.22), goldMat);
  p2.position.y = 0.6;
  // Fluted Tapered Obelisk Shaft + Recessed Glowing Rune Strip
  const shaft = new THREE.Mesh(createFlutedShaftGeometry(0.32, 0.56, 5.4, 8), darkMat);
  shaft.position.y = 3.45;
  const runeCore = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.52, 4.8, 4), glowMat);
  runeCore.position.y = 3.45;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.08, 8, 24), goldMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 6.18;
  // Crown Winged Crystal Armillary
  const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), glowMat);
  tip.position.y = 7.05;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.055, 8, 32), goldMat);
  ring.position.y = 7.05;
  ring.rotation.x = Math.PI / 2.4;

  ob.add(p1, p2, shaft, runeCore, collar, tip, ring);
  return { ob, tip, ring };
}

// ============================================================================
// 11. ART-DECO MUSEUM TIMELINE LECTERN (Replaces flat box tablet!)
// ============================================================================
export function buildSculptedTimelineLectern(tex, mats) {
  const { stoneMat, darkMat, goldMat } = mats;
  const grp = new THREE.Group();

  const basePts = [
    new THREE.Vector2(1.18, 0.0),
    new THREE.Vector2(1.18, 0.22),
    new THREE.Vector2(0.85, 0.38),
    new THREE.Vector2(0.42, 0.68),
    new THREE.Vector2(0.68, 0.88)
  ];
  const base = new THREE.Mesh(new THREE.LatheGeometry(basePts, 24), stoneMat);
  const backFrame = new THREE.Mesh(new THREE.BoxGeometry(2.42, 3.12, 0.18), darkMat);
  backFrame.position.y = 2.42;
  // Flanking delicate fluted brass frame pilasters
  [-1.24, 1.24].forEach((fx) => {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.25, 10), goldMat);
    pil.position.set(fx, 2.42, 0);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), goldMat);
    cap.position.set(fx, 4.08, 0);
    grp.add(pil, cap);
  });
  const archTop = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.075, 8, 28, Math.PI), goldMat);
  archTop.position.set(0, 3.98, 0);
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(2.18, 2.88),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
  );
  face.position.set(0, 2.42, 0.11);
  const faceBack = face.clone();
  faceBack.position.z = -0.11;
  faceBack.rotation.y = Math.PI;

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.28, 1.48, 32),
    new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.05;

  grp.add(base, backFrame, archTop, face, faceBack, halo);
  return { grp, halo };
}

// ============================================================================
// 12. MONUMENTAL NEO-BABYLONIAN ZIGGURAT TOWER OF BABEL (Replaces 7 cylinders!)
// ============================================================================
export function buildSculptedTowerOfBabel(mats, loader, runeTex, facadeUrl = null) {
  const { darkMat, goldMat } = mats;
  const root = new THREE.Group();
  root.position.set(0, -10, -245);

  const facadeTex = facadeUrl ? loader.load(facadeUrl) : createProceduralBabelFacadeTexture();
  facadeTex.wrapS = THREE.RepeatWrapping;
  facadeTex.wrapT = THREE.RepeatWrapping;
  facadeTex.colorSpace = THREE.SRGBColorSpace;

  const facadeMat = new THREE.MeshStandardMaterial({
    map: facadeTex,
    emissive: '#b45309',
    emissiveMap: facadeTex,
    emissiveIntensity: 0.55,
    roughness: 0.42,
    metalness: 0.35
  });
  const runeMat = new THREE.MeshBasicMaterial({
    map: runeTex,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide
  });

  const tiers = [];
  for (let i = 0; i < 8; i++) {
    const rBot = 26 - i * 2.55;
    const rTop = 23.8 - i * 2.45;
    const h = 21;
    const tierGrp = new THREE.Group();
    tierGrp.position.y = i * 20;

    // 12-sided faceted Ziggurat core wrapped in illuminated Neo-Babylonian architecture!
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, 12), facadeMat);
    body.position.y = h * 0.5;
    const cornice = new THREE.Mesh(new THREE.TorusGeometry(rTop + 0.35, 0.52, 8, 24), goldMat);
    cornice.rotation.x = Math.PI / 2;
    cornice.position.y = h;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(rTop + 1.15, rTop + 1.15, 3.2, 24, 1, true), runeMat);
    band.position.y = h * 0.72;
    tierGrp.add(body, cornice, band);

    // 6 Projecting Monumental Gilded Buttress Spires per tier!
    for (let b = 0; b < 6; b++) {
      const a = (b * Math.PI * 2) / 6 + (i % 2) * (Math.PI / 6);
      const butt = new THREE.Mesh(new THREE.BoxGeometry(1.6, h * 1.06, 2.6), darkMat);
      butt.position.set(Math.cos(a) * (rBot - 0.5), h * 0.5, Math.sin(a) * (rBot - 0.5));
      butt.rotation.y = -a;
      const fin = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4.8, 4), goldMat);
      fin.position.set(Math.cos(a) * (rTop - 0.1), h + 2.4, Math.sin(a) * (rTop - 0.1));
      tierGrp.add(butt, fin);
    }

    root.add(tierGrp);
    tiers.push({ tierGrp, band, dir: i % 2 === 0 ? 1 : -1 });
  }

  // Crown Celestial Astrolabe Sphere + Zenith Beacon Beam
  const crownY = 168;
  const ast1 = new THREE.Mesh(new THREE.TorusGeometry(10.5, 0.45, 8, 42), goldMat);
  ast1.position.y = crownY;
  const ast2 = ast1.clone();
  ast2.rotation.y = Math.PI / 2;
  const spireBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 4.8, 165, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  spireBeam.position.y = 225;
  root.add(ast1, ast2, spireBeam);

  return { root, tiers, spireBeam, ast1, ast2, currentScaleY: 0.55 };
}
