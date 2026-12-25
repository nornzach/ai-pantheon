import * as THREE from 'three';

// ============================================================================
// SCULPTED PROCEDURAL 3D CHARACTER MONUMENTS & INTERACTIVE MASCOTS
// 1. Whale-Chan (DeepSeek 鲸鱼娘) — Anime priestess with whale-fin hood & swishing tail
// 2. Claude-Chan (Anthropic Claude娘) — Sunburst-crowned maiden with floating Gospel & 5h hourglass
// 3. Buff Liang Wenfeng (梁文锋肌肉战神) — Iconic black glasses + heroic V-taper lifting H800 GPU barbell!
// ============================================================================

function createAnimeFaceTexture({ eyeColor = '#38bdf8', blush = '#fb7185', skin = '#fde6d8', smile = true, glasses = false, eyebrows = 'soft' }) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = skin;
  ctx.fillRect(0, 0, 256, 256);

  // Soft cheek blush
  if (blush) {
    [76, 180].forEach((cx) => {
      const g = ctx.createRadialGradient(cx, 152, 2, cx, 152, 22);
      g.addColorStop(0, blush + '88');
      g.addColorStop(1, blush + '00');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, 152, 22, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  if (glasses) {
    // Stoic Gigachad eyes + thick eyebrows + iconic black-rimmed glasses!
    ctx.strokeStyle = '#1e1b18';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    // Determined brows
    ctx.beginPath();
    ctx.moveTo(64, 96); ctx.lineTo(108, 102);
    ctx.moveTo(192, 96); ctx.lineTo(148, 102);
    ctx.stroke();

    // Crisp confident eyes
    [88, 168].forEach((cx) => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(cx, 122, 16, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.arc(cx, 122, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - 2.5, 119, 2.3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Iconic matte-black rectangular frames with subtle blue-light lens sheen!
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 6.5;
    [54, 138].forEach((rx) => {
      ctx.beginPath();
      ctx.roundRect(rx, 104, 64, 38, 7);
      ctx.fill();
      ctx.stroke();
    });
    // Bridge
    ctx.beginPath();
    ctx.moveTo(118, 120); ctx.lineTo(138, 120);
    ctx.stroke();

    // Nose shadow & calm smirk
    ctx.strokeStyle = '#c89b7b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(128, 134); ctx.lineTo(125, 154); ctx.lineTo(132, 156);
    ctx.stroke();

    ctx.strokeStyle = '#6b3e2e';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(104, 178);
    ctx.quadraticCurveTo(130, 186, 152, 174);
    ctx.stroke();
  } else {
    // Expressive large glossy anime eyes!
    [86, 170].forEach((cx) => {
      // Upper lash arc
      ctx.fillStyle = '#1e1b2e';
      ctx.beginPath();
      ctx.ellipse(cx, 122, 22, 25, 0, 0, Math.PI * 2);
      ctx.fill();

      // Iris gradient
      const ig = ctx.createLinearGradient(cx, 104, cx, 144);
      ig.addColorStop(0, '#0f172a');
      ig.addColorStop(0.45, eyeColor);
      ig.addColorStop(1, '#ffffff');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.ellipse(cx, 125, 17, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pupil
      ctx.fillStyle = '#090d1a';
      ctx.beginPath();
      ctx.ellipse(cx, 125, 8, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Twin anime starlight highlights
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx - 6, 114, 5.5, 0, Math.PI * 2);
      ctx.arc(cx + 6, 134, 3.0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Delicate eyebrows
    ctx.strokeStyle = eyebrows === 'warm' ? '#7c3a25' : '#1e3a5f';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(68, 92); ctx.quadraticCurveTo(86, 86, 104, 93);
    ctx.moveTo(152, 93); ctx.quadraticCurveTo(170, 86, 188, 92);
    ctx.stroke();

    // Cute smile
    ctx.strokeStyle = '#be5c5c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (smile) {
      ctx.moveTo(112, 172);
      ctx.quadraticCurveTo(128, 186, 144, 172);
    } else {
      ctx.moveTo(116, 174); ctx.lineTo(140, 174);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlaqueTextTexture(title, subtitle, accentHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0d101b';
  ctx.fillRect(0, 0, 512, 144);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 128);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fef3c7';
  ctx.font = '800 40px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(title, 256, 66);

  ctx.fillStyle = accentHex;
  ctx.font = '700 24px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(subtitle, 256, 110);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPedestal(stoneMat, goldMat, accentHex, title, subtitle, radius = 1.65) {
  const grp = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.92, radius * 1.08, 0.72, 24),
    stoneMat
  );
  base.position.y = 0.36;
  base.receiveShadow = true;
  base.castShadow = true;
  grp.add(base);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.94, 0.06, 8, 36),
    goldMat
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.72;
  grp.add(rim);

  const glowRing = new THREE.Mesh(
    new THREE.RingGeometry(radius * 1.12, radius * 1.32, 36),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.05;
  grp.add(glowRing);

  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.15, 0.6),
    new THREE.MeshBasicMaterial({ map: createPlaqueTextTexture(title, subtitle, accentHex) })
  );
  plaque.position.set(0, 0.38, radius * 1.04);
  grp.add(plaque);

  return grp;
}

// ============================================================================
// 1. DEEPSEEK WHALE-CHAN (鲸鱼娘)
// ============================================================================
function buildWhaleChan(stoneMat, goldMat) {
  const root = new THREE.Group();
  root.add(buildPedestal(stoneMat, goldMat, '#38bdf8', '🐋 鲸鱼娘 · WHALE-CHAN', 'DeepSeek Open-Weight Muse', 1.55));

  const fig = new THREE.Group();
  fig.position.y = 0.74;
  root.add(fig);

  const blueDressMat = new THREE.MeshStandardMaterial({
    color: '#1d4ed8',
    emissive: '#0ea5e9',
    emissiveIntensity: 0.28,
    roughness: 0.35,
    metalness: 0.2
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#f0f9ff',
    emissive: '#bae6fd',
    emissiveIntensity: 0.18,
    roughness: 0.32
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#fde6d8', roughness: 0.48 });
  const hairMat = new THREE.MeshStandardMaterial({
    color: '#0284c7',
    emissive: '#38bdf8',
    emissiveIntensity: 0.25,
    roughness: 0.3
  });
  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: '#7dd3fc',
    emissive: '#38bdf8',
    emissiveIntensity: 1.15,
    roughness: 0.15
  });

  // Cute boots + legs
  [-0.22, 0.22].forEach((x) => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.65, 6, 12), skinMat);
    leg.position.set(x, 0.56, 0);
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.36, 14), blueDressMat);
    boot.position.set(x, 0.18, 0.03);
    fig.add(leg, boot);
  });

  // Flared sailor-priestess tiered dress
  const skirtPts = [
    new THREE.Vector2(0.05, 1.48),
    new THREE.Vector2(0.32, 1.4),
    new THREE.Vector2(0.28, 1.1),
    new THREE.Vector2(0.46, 0.78),
    new THREE.Vector2(0.76, 0.52),
    new THREE.Vector2(0.84, 0.44)
  ];
  const dress = new THREE.Mesh(new THREE.LatheGeometry(skirtPts, 24), blueDressMat);
  dress.position.y = 0.44;
  dress.castShadow = true;
  fig.add(dress);

  // White sailor collar + ribbon bow
  const collar = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.34, 20), whiteTrimMat);
  collar.position.y = 1.76;
  const bow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.12), cyanGlowMat);
  bow.position.set(0, 1.66, 0.31);
  fig.add(collar, bow);

  // Torso upper bodice
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.62, 18), whiteTrimMat);
  torso.position.y = 1.54;
  fig.add(torso);

  // Arms cradling glowing Open-Weight Pearl Orb
  [-1, 1].forEach((s) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.48, 6, 10), whiteTrimMat);
    arm.position.set(s * 0.34, 1.48, 0.22);
    arm.rotation.set(0.75, 0, s * 0.42);
    fig.add(arm);
  });

  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 2), cyanGlowMat);
  orb.position.set(0, 1.38, 0.55);
  fig.add(orb);

  // Head with glossy anime face texture
  const headGrp = new THREE.Group();
  headGrp.position.y = 2.26;
  fig.add(headGrp);

  const faceTex = createAnimeFaceTexture({ eyeColor: '#38bdf8', blush: '#fb7185', eyebrows: 'cool' });
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 24, 20),
    new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.42 })
  );
  // Rotate sphere so canvas center faces +Z cleanly
  head.rotation.y = -Math.PI / 2;
  headGrp.add(head);

  // Flowing ocean-blue anime hair cap (tilted BACKWARD so sparkling anime eyes shine cleanly!) + cheek bangs
  const hairBack = new THREE.Mesh(
    new THREE.SphereGeometry(0.455, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.54),
    hairMat
  );
  hairBack.position.set(0, 0.08, -0.08);
  hairBack.rotation.x = 0.34;
  headGrp.add(hairBack);

  [-1, 1].forEach((s) => {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.44, 10), hairMat);
    bang.position.set(s * 0.34, 0.02, 0.24);
    bang.rotation.z = s * 0.18;
    headGrp.add(bang);
  });

  [-1, 1].forEach((s) => {
    const twinTail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.05, 14), hairMat);
    twinTail.position.set(s * 0.46, -0.32, -0.14);
    twinTail.rotation.z = s * 0.24;
    twinTail.rotation.x = 0.14;
    headGrp.add(twinTail);

    // Adorable Whale-Fin Ear Hood ornaments!
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.52, 10), cyanGlowMat);
    fin.scale.set(0.38, 1, 1.15);
    fin.position.set(s * 0.44, 0.26, 0.02);
    fin.rotation.z = -s * 0.95;
    headGrp.add(fin);
  });

  // Cute glowing Whale-Spout Water Crown atop her head!
  const spoutGroup = new THREE.Group();
  spoutGroup.position.set(0, 0.52, 0);
  [-0.22, 0, 0.22].forEach((ox, i) => {
    const drop = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 8), cyanGlowMat);
    drop.position.set(ox, 0.12 + (i === 1 ? 0.08 : 0), 0);
    drop.rotation.z = -ox * 1.4;
    spoutGroup.add(drop);
  });
  headGrp.add(spoutGroup);

  // GIANT SWISHING GLOWING WHALE TAIL behind her!
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.95, -0.35);
  fig.add(tailPivot);

  const tailStem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.28, 1.35, 14), blueDressMat);
  tailStem.position.set(0, -0.12, -0.62);
  tailStem.rotation.x = Math.PI * 0.42;
  tailPivot.add(tailStem);

  [-1, 1].forEach((s) => {
    const fluke = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 12), cyanGlowMat);
    fluke.scale.set(1.0, 1.0, 0.22);
    fluke.position.set(s * 0.46, 0.14, -1.26);
    fluke.rotation.z = -s * 1.15;
    fluke.rotation.x = 0.25;
    tailPivot.add(fluke);
  });

  return {
    id: 'whale-chan',
    vendorId: 'deepseek',
    mesh: root,
    nameZh: '🐋 鲸鱼娘 (DeepSeek)',
    nameEn: '🐋 Whale-Chan (DeepSeek)',
    blessZh: '「开源免费普渡众生！」鲸鱼娘赐予你 +110 信仰与 15 秒技能减耗祝福！',
    blessEn: '"Open weights for all mortals!" Whale-Chan grants +110 Faith & 15s Overclock!',
    animate(elapsed) {
      tailPivot.rotation.y = Math.sin(elapsed * 2.6) * 0.34;
      tailPivot.rotation.x = Math.sin(elapsed * 1.8) * 0.08;
      orb.position.y = 1.38 + Math.sin(elapsed * 3.2) * 0.08;
      orb.rotation.y = elapsed * 1.6;
      spoutGroup.scale.setScalar(0.92 + Math.sin(elapsed * 4.5) * 0.14);
      headGrp.rotation.z = Math.sin(elapsed * 1.4) * 0.05;
    }
  };
}

// ============================================================================
// 2. ANTHROPIC CLAUDE-CHAN (Claude 娘)
// ============================================================================
function buildClaudeChan(stoneMat, goldMat) {
  const root = new THREE.Group();
  root.add(buildPedestal(stoneMat, goldMat, '#e07a5f', '☀️ Claude 娘 · CLAUDE-CHAN', 'Anthropic Constitutional Maiden', 1.55));

  const fig = new THREE.Group();
  fig.position.y = 0.74;
  root.add(fig);

  const gownMat = new THREE.MeshStandardMaterial({
    color: '#d97757',
    emissive: '#c25838',
    emissiveIntensity: 0.26,
    roughness: 0.38
  });
  const creamMat = new THREE.MeshStandardMaterial({
    color: '#fef3c7',
    emissive: '#fde68a',
    emissiveIntensity: 0.16,
    roughness: 0.34
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: '#7c3a25',
    emissive: '#9a3412',
    emissiveIntensity: 0.15,
    roughness: 0.36
  });
  const sunGoldMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#f59e0b',
    emissiveIntensity: 1.05,
    roughness: 0.18,
    metalness: 0.85
  });

  // Elegant long terracotta & cream cathedral maiden gown
  const gownPts = [
    new THREE.Vector2(0.05, 1.72),
    new THREE.Vector2(0.28, 1.64),
    new THREE.Vector2(0.24, 1.24),
    new THREE.Vector2(0.45, 0.75),
    new THREE.Vector2(0.74, 0.18),
    new THREE.Vector2(0.8, 0.0)
  ];
  const gown = new THREE.Mesh(new THREE.LatheGeometry(gownPts, 24), gownMat);
  gown.castShadow = true;
  fig.add(gown);

  // Cream front apron panel + golden constitutional ribbon
  const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.38, 1.5, 12, 1, false, -0.5, 1.0), creamMat);
  apron.position.set(0, 0.78, 0.14);
  fig.add(apron);

  // Flowing sleeves raised gently toward floating Holy Book
  [-1, 1].forEach((s) => {
    const sleeve = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.62, 12), creamMat);
    sleeve.position.set(s * 0.36, 1.44, 0.24);
    sleeve.rotation.set(0.85, 0, s * 0.38);
    fig.add(sleeve);
  });

  // Floating open Constitutional Code Gospel + glowing runes
  const tomeGrp = new THREE.Group();
  tomeGrp.position.set(0, 1.45, 0.62);
  const pageL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.42), creamMat);
  pageL.position.x = -0.15; pageL.rotation.z = 0.24;
  const pageR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.42), creamMat);
  pageR.position.x = 0.15; pageR.rotation.z = -0.24;
  const cover = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.45), goldMat);
  cover.position.y = -0.05;
  tomeGrp.add(pageL, pageR, cover);
  fig.add(tomeGrp);

  // Cheeky floating "5-Hour Rate Limit" golden hourglass orbiting beside her!
  const hourglass = new THREE.Group();
  hourglass.position.set(0.86, 2.05, 0.28);
  const hgTop = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 12), sunGoldMat);
  hgTop.position.y = 0.12; hgTop.rotation.x = Math.PI;
  const hgBot = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 12), sunGoldMat);
  hgBot.position.y = -0.12;
  hourglass.add(hgTop, hgBot);
  fig.add(hourglass);

  // Head + warm anime face + Anthropic Sunburst Crown!
  const headGrp = new THREE.Group();
  headGrp.position.y = 2.18;
  fig.add(headGrp);

  const faceTex = createAnimeFaceTexture({ eyeColor: '#f59e0b', blush: '#f97316', eyebrows: 'warm' });
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 24, 20),
    new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.42 })
  );
  head.rotation.y = -Math.PI / 2;
  headGrp.add(head);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.435, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.54),
    hairMat
  );
  hairCap.position.set(0, 0.08, -0.08);
  hairCap.rotation.x = 0.34;
  headGrp.add(hairCap);

  [-1, 1].forEach((s) => {
    const sideLock = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.52, 10), hairMat);
    sideLock.position.set(s * 0.33, -0.04, 0.22);
    sideLock.rotation.z = s * 0.14;
    headGrp.add(sideLock);
  });

  // Long flowing warm chestnut hair down her back
  const longHair = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.45, 16), hairMat);
  longHair.position.set(0, -0.62, -0.22);
  headGrp.add(longHair);

  // Iconic Anthropic Sunburst Radiance Halo behind head!
  const sunburst = new THREE.Group();
  sunburst.position.set(0, 0.18, -0.34);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const ray = new THREE.Mesh(new THREE.BoxGeometry(0.055, i % 2 === 0 ? 0.52 : 0.34, 0.03), sunGoldMat);
    ray.position.set(Math.cos(a) * 0.58, Math.sin(a) * 0.58, 0);
    ray.rotation.z = a - Math.PI / 2;
    sunburst.add(ray);
  }
  const sunRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 8, 32), sunGoldMat);
  sunburst.add(sunRing);
  headGrp.add(sunburst);

  return {
    id: 'claude-chan',
    vendorId: 'anthropic',
    mesh: root,
    nameZh: '☀️ Claude 娘 (Anthropic)',
    nameEn: '☀️ Claude-Chan (Anthropic)',
    blessZh: '「愿你今日代码一次编译通过，免受 5 小时限流之苦！」Claude 娘赐予 +110 信仰！',
    blessEn: '"May your code compile on try #1, spared from 5-hour limits!" Claude-Chan grants +110 Faith!',
    animate(elapsed) {
      sunburst.rotation.z = elapsed * 0.55;
      tomeGrp.position.y = 1.45 + Math.sin(elapsed * 2.5) * 0.09;
      tomeGrp.rotation.y = Math.sin(elapsed * 1.2) * 0.18;
      hourglass.position.y = 2.05 + Math.cos(elapsed * 2.2) * 0.12;
      hourglass.rotation.z = Math.sin(elapsed * 1.4) * 0.25;
    }
  };
}

// ============================================================================
// 3. GIGACHAD BUFF LIANG WENFENG (梁文锋肌肉战神像 — 黑框眼镜 + 八块腹肌 + 举 H800 杠铃!)
// ============================================================================
function buildBuffLiang(stoneMat, goldMat) {
  const root = new THREE.Group();
  root.add(buildPedestal(stoneMat, goldMat, '#fbbf24', '💪 梁文锋 · 肌肉算力战神', 'MIT Open-Weight Gigachad · $0.14/M', 1.8));

  const fig = new THREE.Group();
  fig.position.y = 0.74;
  root.add(fig);

  const skinBronzeMat = new THREE.MeshStandardMaterial({
    color: '#e6a87c',
    emissive: '#92400e',
    emissiveIntensity: 0.14,
    roughness: 0.34,
    metalness: 0.22
  });
  const shortsMat = new THREE.MeshStandardMaterial({
    color: '#1e3a8a',
    emissive: '#1d4ed8',
    emissiveIntensity: 0.22,
    roughness: 0.45
  });
  const capeMat = new THREE.MeshStandardMaterial({
    color: '#1e40af',
    emissive: '#2563eb',
    emissiveIntensity: 0.28,
    roughness: 0.5,
    side: THREE.DoubleSide
  });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#111318', roughness: 0.55 });
  const gpuGoldMat = new THREE.MeshStandardMaterial({
    color: '#f5cc6c',
    emissive: '#d97706',
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.9
  });
  const gpuCyanMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#38bdf8',
    emissiveIntensity: 1.3
  });

  // Heroic muscular power-stance legs (thick quads + calves!)
  [-0.36, 0.36].forEach((x) => {
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.58, 8, 14), skinBronzeMat);
    thigh.position.set(x, 0.92, 0);
    thigh.rotation.z = x > 0 ? -0.1 : 0.1;
    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.52, 8, 14), skinBronzeMat);
    calf.position.set(x * 1.15, 0.36, 0);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.48), goldMat);
    boot.position.set(x * 1.15, 0.1, 0.08);
    fig.add(thigh, calf, boot);
  });

  // Champion belt & blue trunks
  const trunks = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.44, 18), shortsMat);
  trunks.position.y = 1.28;
  const champBelt = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.075, 10, 28), goldMat);
  champBelt.rotation.x = Math.PI / 2;
  champBelt.position.y = 1.48;
  fig.add(trunks, champBelt);

  // MASSIVE HEROIC V-TAPER TORSO (sculpted pecs + 6-pack abs + lats!)
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.42, 1.18, 20), skinBronzeMat);
  waist.position.y = 2.02;
  waist.scale.set(1.12, 1.0, 0.68);
  waist.castShadow = true;
  fig.add(waist);

  // Sculpted twin pectoral plates!
  [-0.3, 0.3].forEach((x) => {
    const pec = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 14), skinBronzeMat);
    pec.scale.set(1.05, 0.78, 0.72);
    pec.position.set(x, 2.34, 0.28);
    fig.add(pec);
  });

  // Sculpted 6-Pack Abs!
  for (let row = 0; row < 3; row++) {
    [-0.14, 0.14].forEach((x) => {
      const ab = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), skinBronzeMat);
      ab.scale.set(1.05, 0.85, 0.65);
      ab.position.set(x, 2.0 - row * 0.19, 0.34);
      fig.add(ab);
    });
  }

  // Broad boulder deltoids (shoulders)
  [-0.86, 0.86].forEach((x) => {
    const delt = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), skinBronzeMat);
    delt.position.set(x, 2.48, 0);
    fig.add(delt);
  });

  // Flowing heroic DeepSeek Open-Weight Cape (clear behind belt & torso!)
  const cape = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.3, 4, 6), capeMat);
  cape.position.set(0, 1.48, -0.62);
  cape.rotation.x = 0.22;
  fig.add(cape);

  // Stoic Head with ICONIC BLACK-RIMMED GLASSES (the ultimate hilarious contrast!)
  const headGrp = new THREE.Group();
  headGrp.position.y = 2.98;
  fig.add(headGrp);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.34, 14), skinBronzeMat);
  neck.position.y = -0.26;
  headGrp.add(neck);

  const liangFaceTex = createAnimeFaceTexture({
    skin: '#e8b08a',
    blush: null,
    glasses: true
  });
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 22, 18),
    new THREE.MeshStandardMaterial({ map: liangFaceTex, roughness: 0.42 })
  );
  head.scale.set(0.95, 1.08, 0.96);
  head.rotation.y = -Math.PI / 2;
  headGrp.add(head);

  // Neat parted tech-founder short black hair
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.54),
    hairMat
  );
  hair.scale.set(0.98, 1.05, 1.0);
  hair.position.set(0, 0.06, -0.02);
  headGrp.add(hair);

  // 3D Black Glasses frame protruding slightly in front of face for unmistakable silhouette!
  const frameMat = new THREE.MeshStandardMaterial({ color: '#09090b', roughness: 0.25, metalness: 0.4 });
  [-0.125, 0.125].forEach((gx) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 6, 16), frameMat);
    rim.position.set(gx, 0.03, 0.34);
    headGrp.add(rim);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.022, 0.022), frameMat);
  bridge.position.set(0, 0.04, 0.35);
  headGrp.add(bridge);

  // ARMS & OVERHEAD GIANT H800 GPU BARBELL (animated overhead press flexing!!)
  const pressPivot = new THREE.Group();
  pressPivot.position.y = 2.48;
  fig.add(pressPivot);

  [-1, 1].forEach((s) => {
    // Huge bicep + forearm raised upward gripping the barbell
    const bicep = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.56, 8, 12), skinBronzeMat);
    bicep.position.set(s * 1.05, 0.38, 0.08);
    bicep.rotation.z = -s * 0.42;
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.62, 8, 12), skinBronzeMat);
    forearm.position.set(s * 1.16, 1.02, 0.14);
    forearm.rotation.z = s * 0.12;
    pressPivot.add(bicep, forearm);
  });

  // Giant Barbell Bar + Twin Massive Glowing H800 GPU Plates!
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.2, 12), goldMat);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.48, 0.16);
  pressPivot.add(bar);

  [-1.78, 1.78].forEach((gx) => {
    const gpuPlate = new THREE.Group();
    gpuPlate.position.set(gx, 1.48, 0.16);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.15, 0.85), gpuGoldMat);
    const fan = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 8, 20), gpuCyanMat);
    fan.rotation.y = Math.PI / 2;
    fan.position.x = gx > 0 ? 0.29 : -0.29;
    gpuPlate.add(body, fan);
    pressPivot.add(gpuPlate);
  });

  // Radiant Gigachad Golden Halo behind shoulders
  const auraRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.04, 8, 48),
    gpuCyanMat
  );
  auraRing.position.set(0, 2.35, -0.35);
  fig.add(auraRing);

  return {
    id: 'buff-liang',
    vendorId: 'deepseek',
    mesh: root,
    nameZh: '💪 肌肉战神·梁文锋',
    nameEn: '💪 Gigachad Buff Liang',
    blessZh: '「别废话，满血开源算力拉满！」梁总肌肉圣光赐予你 20 秒三倍暴击 + 移速狂飙！',
    blessEn: '"Stop whining, max out open compute!" Buff Liang grants 20s 3x Overclock + +130 Faith!',
    animate(elapsed) {
      // Rhythmic heroic GPU barbell overhead press!
      const lift = Math.sin(elapsed * 2.4) * 0.22;
      pressPivot.position.y = 2.48 + lift;
      auraRing.rotation.z = elapsed * 0.9;
      cape.rotation.x = 0.16 + Math.sin(elapsed * 3.1) * 0.08;
    }
  };
}

export class MascotManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.mascots = [];
    this.buildAll();
  }

  buildAll() {
    const stoneMat = this.world.cathedralStoneMat;
    const goldMat = this.world.imperialGoldMat;

    // 1. Place Whale-Chan on the left flank of DeepSeek Shrine
    const dsAltar = this.world.altars.get('deepseek');
    if (dsAltar) {
      const whale = buildWhaleChan(stoneMat, goldMat);
      const posW = dsAltar.position
        .clone()
        .addScaledVector(dsAltar.inwardDir, 6.2)
        .addScaledVector(dsAltar.tangentDir, -7.8);
      whale.mesh.position.set(posW.x, 0.02, posW.z);
      whale.mesh.lookAt(0, 0.02, 0);
      whale.worldPos = posW.clone();
      this.scene.add(whale.mesh);
      this.mascots.push(whale);

      // 2. Place Gigachad Buff Liang Wenfeng on the right flank of DeepSeek Shrine!
      const liang = buildBuffLiang(stoneMat, goldMat);
      const posL = dsAltar.position
        .clone()
        .addScaledVector(dsAltar.inwardDir, 6.2)
        .addScaledVector(dsAltar.tangentDir, 8.2);
      liang.mesh.position.set(posL.x, 0.02, posL.z);
      liang.mesh.lookAt(0, 0.02, 0);
      liang.worldPos = posL.clone();
      this.scene.add(liang.mesh);
      this.mascots.push(liang);
    }

    // 3. Place Claude-Chan proudly flanking the Anthropic Shrine!
    const antAltar = this.world.altars.get('anthropic');
    if (antAltar) {
      const claude = buildClaudeChan(stoneMat, goldMat);
      const posC = antAltar.position
        .clone()
        .addScaledVector(antAltar.inwardDir, 6.2)
        .addScaledVector(antAltar.tangentDir, 7.8);
      claude.mesh.position.set(posC.x, 0.02, posC.z);
      claude.mesh.lookAt(0, 0.02, 0);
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

  update(dt, elapsed) {
    for (let i = 0; i < this.mascots.length; i++) {
      this.mascots[i].animate(elapsed, dt);
    }
  }
}
