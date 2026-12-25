import * as THREE from 'three';
import { getLang, getVendorLocalized } from './i18n.js';

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, octaves = 4) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * valueNoise(x * freq, y * freq);
    freq *= 2.05;
    amp *= 0.5;
  }
  return val;
}

// Draw each vendor's sacred carved emblem centered at (0, 0) with radius ~R
export function drawVendorSacredLogo(ctx, vendorId, R) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (vendorId === 'openai') {
    const loops = 6;
    ctx.lineWidth = R * 0.095;
    for (let i = 0; i < loops; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / loops);
      ctx.beginPath();
      const ox = R * 0.25;
      const oy = -R * 0.24;
      const lr = R * 0.37;
      for (let k = 0; k < 5; k++) {
        const ang = -Math.PI * 0.62 + k * (Math.PI / 3);
        const px = ox + Math.cos(ang) * lr;
        const py = oy + Math.sin(ang) * lr;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }
    ctx.lineWidth = R * 0.055;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 6;
      const px = Math.cos(a) * R * 0.24;
      const py = Math.sin(a) * R * 0.24;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (vendorId === 'anthropic') {
    ctx.lineWidth = R * 0.155;
    ctx.beginPath();
    ctx.moveTo(-R * 0.62, R * 0.56);
    ctx.lineTo(-R * 0.16, -R * 0.58);
    ctx.lineTo(R * 0.3, R * 0.56);
    ctx.stroke();

    ctx.lineWidth = R * 0.125;
    ctx.beginPath();
    ctx.moveTo(-R * 0.42, R * 0.18);
    ctx.lineTo(R * 0.1, R * 0.18);
    ctx.stroke();

    ctx.lineWidth = R * 0.15;
    ctx.beginPath();
    ctx.moveTo(R * 0.22, -R * 0.58);
    ctx.lineTo(R * 0.68, R * 0.56);
    ctx.stroke();

    // All-seeing sacred eye apex above monolith A
    ctx.lineWidth = R * 0.055;
    ctx.beginPath();
    ctx.arc(0.03 * R, -R * 0.78, R * 0.09, 0, Math.PI * 2);
    ctx.stroke();
  } else if (vendorId === 'gemini') {
    const drawFourStar = (rad) => {
      ctx.beginPath();
      ctx.moveTo(0, -rad);
      ctx.quadraticCurveTo(0, 0, rad, 0);
      ctx.quadraticCurveTo(0, 0, 0, rad);
      ctx.quadraticCurveTo(0, 0, -rad, 0);
      ctx.quadraticCurveTo(0, 0, 0, -rad);
      ctx.closePath();
    };
    ctx.lineWidth = R * 0.105;
    drawFourStar(R * 0.84);
    ctx.stroke();

    ctx.lineWidth = R * 0.055;
    drawFourStar(R * 0.42);
    ctx.stroke();

    ctx.save();
    ctx.translate(R * 0.56, -R * 0.56);
    ctx.lineWidth = R * 0.07;
    drawFourStar(R * 0.24);
    ctx.stroke();
    ctx.restore();

    ctx.lineWidth = R * 0.045;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.62, Math.PI * 0.16, Math.PI * 0.84);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.62, Math.PI * 1.16, Math.PI * 1.84);
    ctx.stroke();
  } else if (vendorId === 'deepseek') {
    ctx.lineWidth = R * 0.105;
    ctx.beginPath();
    ctx.moveTo(-R * 0.68, R * 0.12);
    ctx.bezierCurveTo(-R * 0.72, -R * 0.52, R * 0.08, -R * 0.68, R * 0.42, -R * 0.15);
    ctx.bezierCurveTo(R * 0.55, R * 0.06, R * 0.62, -R * 0.22, R * 0.76, -R * 0.46);
    ctx.quadraticCurveTo(R * 0.64, -R * 0.1, R * 0.84, R * 0.02);
    ctx.quadraticCurveTo(R * 0.56, R * 0.08, R * 0.44, R * 0.24);
    ctx.bezierCurveTo(R * 0.2, R * 0.56, -R * 0.48, R * 0.52, -R * 0.68, R * 0.12);
    ctx.closePath();
    ctx.stroke();

    ctx.lineWidth = R * 0.06;
    ctx.beginPath();
    ctx.moveTo(-R * 0.54, R * 0.17);
    ctx.quadraticCurveTo(-R * 0.12, R * 0.36, R * 0.28, R * 0.14);
    ctx.stroke();

    ctx.lineWidth = R * 0.045;
    ctx.beginPath();
    ctx.moveTo(-R * 0.42, R * 0.29);
    ctx.quadraticCurveTo(-R * 0.08, R * 0.44, R * 0.22, R * 0.25);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(-R * 0.36, -R * 0.07, R * 0.07, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = R * 0.065;
    ctx.beginPath();
    ctx.moveTo(-R * 0.18, -R * 0.54);
    ctx.quadraticCurveTo(-R * 0.24, -R * 0.78, -R * 0.42, -R * 0.82);
    ctx.moveTo(-R * 0.11, -R * 0.54);
    ctx.quadraticCurveTo(-R * 0.04, -R * 0.78, R * 0.15, -R * 0.82);
    ctx.stroke();
  } else if (vendorId === 'meta') {
    ctx.lineWidth = R * 0.145;
    ctx.beginPath();
    ctx.moveTo(0, -R * 0.04);
    ctx.bezierCurveTo(R * 0.26, -R * 0.48, R * 0.78, -R * 0.42, R * 0.76, R * 0.08);
    ctx.bezierCurveTo(R * 0.74, R * 0.52, R * 0.28, R * 0.48, 0, -R * 0.04);
    ctx.bezierCurveTo(-R * 0.28, -R * 0.48, -R * 0.78, -R * 0.42, -R * 0.76, R * 0.08);
    ctx.bezierCurveTo(-R * 0.74, R * 0.52, -R * 0.26, R * 0.48, 0, -R * 0.04);
    ctx.closePath();
    ctx.stroke();

    ctx.lineWidth = R * 0.065;
    ctx.beginPath();
    ctx.moveTo(-R * 0.24, -R * 0.48);
    ctx.lineTo(0, -R * 0.78);
    ctx.lineTo(R * 0.24, -R * 0.48);
    ctx.stroke();
  } else if (vendorId === 'qwen') {
    ctx.lineWidth = R * 0.115;
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.76);
      ctx.lineTo(R * 0.36, -R * 0.36);
      ctx.lineTo(R * 0.16, -R * 0.16);
      ctx.lineTo(-R * 0.18, -R * 0.5);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    ctx.lineWidth = R * 0.075;
    ctx.beginPath();
    ctx.moveTo(0, -R * 0.24);
    ctx.lineTo(R * 0.24, 0);
    ctx.lineTo(0, R * 0.24);
    ctx.lineTo(-R * 0.24, 0);
    ctx.closePath();
    ctx.stroke();
  } else if (vendorId === 'xai') {
    ctx.lineWidth = R * 0.16;
    ctx.beginPath();
    ctx.moveTo(-R * 0.58, -R * 0.62);
    ctx.lineTo(R * 0.58, R * 0.62);
    ctx.stroke();

    ctx.lineWidth = R * 0.115;
    ctx.beginPath();
    ctx.moveTo(R * 0.62, -R * 0.64);
    ctx.lineTo(-R * 0.62, R * 0.64);
    ctx.stroke();

    ctx.lineWidth = R * 0.055;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.78, -Math.PI * 0.78, -Math.PI * 0.22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.78, Math.PI * 0.22, Math.PI * 0.78);
    ctx.stroke();
  } else if (vendorId === 'bytedance') {
    // ByteDance Seed: 4 ascending dynamic wave-bars + sacred seed sprout
    ctx.lineWidth = R * 0.13;
    const bars = [
      [-0.54, 0.38, -0.18],
      [-0.18, 0.56, -0.42],
      [0.18, 0.44, -0.62],
      [0.54, 0.58, -0.24]
    ];
    bars.forEach(([bx, y1, y2]) => {
      ctx.beginPath();
      ctx.moveTo(R * bx, R * y1);
      ctx.lineTo(R * bx, R * y2);
      ctx.stroke();
    });
    ctx.lineWidth = R * 0.06;
    ctx.beginPath();
    ctx.arc(0, -R * 0.74, R * 0.1, 0, Math.PI * 2);
    ctx.stroke();
  } else if (vendorId === 'moonshot') {
    // Moonshot Kimi: Sacred Crescent Moon embracing a shining Polar Star!
    ctx.lineWidth = R * 0.12;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.72, Math.PI * 0.22, Math.PI * 1.78);
    ctx.stroke();
    ctx.lineWidth = R * 0.09;
    ctx.beginPath();
    ctx.arc(R * 0.22, 0, R * 0.54, Math.PI * 0.35, Math.PI * 1.65);
    ctx.stroke();
    // Shining star at moon crest
    const sx = R * 0.36;
    const sr = R * 0.24;
    ctx.lineWidth = R * 0.075;
    ctx.beginPath();
    ctx.moveTo(sx, -sr);
    ctx.lineTo(sx, sr);
    ctx.moveTo(sx - sr, 0);
    ctx.lineTo(sx + sr, 0);
    ctx.stroke();
  } else if (vendorId === 'zhipu') {
    // Zhipu GLM: Sacred Hexagonal Z-Matrix Seal
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = Math.cos(a) * R * 0.78;
      const py = Math.sin(a) * R * 0.78;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = R * 0.13;
    ctx.beginPath();
    ctx.moveTo(-R * 0.38, -R * 0.36);
    ctx.lineTo(R * 0.38, -R * 0.36);
    ctx.lineTo(-R * 0.38, R * 0.36);
    ctx.lineTo(R * 0.38, R * 0.36);
    ctx.stroke();
  } else if (vendorId === 'tencent') {
    // Tencent Hunyuan: Swirling Taiji Cosmic Spiral Vortex
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.74, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = R * 0.1;
    ctx.beginPath();
    ctx.arc(0, -R * 0.37, R * 0.37, -Math.PI / 2, Math.PI / 2);
    ctx.arc(0, R * 0.37, R * 0.37, -Math.PI / 2, Math.PI / 2, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -R * 0.37, R * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, R * 0.37, R * 0.1, 0, Math.PI * 2);
    ctx.stroke();
  } else if (vendorId === 'minimax') {
    // MiniMax: Concentric Acoustic Wave Spiral + Twin Crown M
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    ctx.moveTo(-R * 0.66, R * 0.44);
    ctx.lineTo(-R * 0.42, -R * 0.46);
    ctx.lineTo(0, R * 0.16);
    ctx.lineTo(R * 0.42, -R * 0.46);
    ctx.lineTo(R * 0.66, R * 0.44);
    ctx.stroke();
    ctx.lineWidth = R * 0.065;
    ctx.beginPath();
    ctx.arc(0, R * 0.14, R * 0.56, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (vendorId === 'stepfun') {
    // StepFun: Ascending Celestial Staircase to the North Star
    ctx.lineWidth = R * 0.12;
    ctx.beginPath();
    ctx.moveTo(-R * 0.62, R * 0.56);
    ctx.lineTo(-R * 0.24, R * 0.56);
    ctx.lineTo(-R * 0.24, R * 0.16);
    ctx.lineTo(R * 0.16, R * 0.16);
    ctx.lineTo(R * 0.16, -R * 0.24);
    ctx.lineTo(R * 0.58, -R * 0.24);
    ctx.stroke();
    // Guiding star above the steps
    ctx.lineWidth = R * 0.075;
    ctx.beginPath();
    ctx.moveTo(-R * 0.34, -R * 0.66);
    ctx.lineTo(-R * 0.34, -R * 0.26);
    ctx.moveTo(-R * 0.54, -R * 0.46);
    ctx.lineTo(-R * 0.14, -R * 0.46);
    ctx.stroke();
  } else if (vendorId === 'mistral') {
    // Mistral: Iconic Geometric Pixel-Stepped M Monolith
    ctx.lineWidth = R * 0.12;
    ctx.beginPath();
    ctx.moveTo(-R * 0.64, R * 0.52);
    ctx.lineTo(-R * 0.64, -R * 0.52);
    ctx.lineTo(-R * 0.26, -R * 0.52);
    ctx.lineTo(0, -R * 0.08);
    ctx.lineTo(R * 0.26, -R * 0.52);
    ctx.lineTo(R * 0.64, -R * 0.52);
    ctx.lineTo(R * 0.64, R * 0.52);
    ctx.stroke();
    ctx.lineWidth = R * 0.09;
    ctx.beginPath();
    ctx.moveTo(-R * 0.32, R * 0.52);
    ctx.lineTo(-R * 0.32, R * 0.05);
    ctx.moveTo(R * 0.32, R * 0.52);
    ctx.lineTo(R * 0.32, R * 0.05);
    ctx.stroke();
  } else if (vendorId === 'baidu') {
    // Baidu ERNIE: Sacred Paw-Constellation Seal (4 orbital stars + central arch pad)
    ctx.lineWidth = R * 0.095;
    const toes = [
      [-0.5, -0.22],
      [-0.2, -0.58],
      [0.2, -0.58],
      [0.5, -0.22]
    ];
    toes.forEach(([tx, ty]) => {
      ctx.beginPath();
      ctx.ellipse(R * tx, R * ty, R * 0.12, R * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(0, R * 0.28, R * 0.38, Math.PI, 0);
    ctx.lineTo(R * 0.38, R * 0.54);
    ctx.lineTo(-R * 0.38, R * 0.54);
    ctx.closePath();
    ctx.stroke();
  } else if (vendorId === 'xiaomi') {
    // Xiaomi MiMo: Sacred Squircle Seal + Geometric 'MI' Pillars
    ctx.lineWidth = R * 0.095;
    const s = R * 0.68;
    ctx.beginPath();
    ctx.roundRect(-s, -s, s * 2, s * 2, R * 0.36);
    ctx.stroke();
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    ctx.moveTo(-R * 0.42, R * 0.34);
    ctx.lineTo(-R * 0.42, -R * 0.3);
    ctx.lineTo(R * 0.1, -R * 0.3);
    ctx.lineTo(R * 0.1, R * 0.34);
    ctx.moveTo(-R * 0.16, R * 0.34);
    ctx.lineTo(-R * 0.16, -R * 0.04);
    ctx.moveTo(R * 0.4, R * 0.34);
    ctx.lineTo(R * 0.4, -R * 0.3);
    ctx.stroke();
  } else if (vendorId === 'nvidia') {
    // NVIDIA: All-Seeing Sacred GPU Spiral Eye
    ctx.lineWidth = R * 0.1;
    ctx.beginPath();
    ctx.moveTo(-R * 0.74, 0);
    ctx.quadraticCurveTo(0, -R * 0.64, R * 0.74, 0);
    ctx.quadraticCurveTo(0, R * 0.64, -R * 0.74, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.lineWidth = R * 0.085;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.32, 0, Math.PI * 1.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (vendorId === 'amazon') {
    // Amazon Nova: Sweeping Orbital Smile-Arc + Radiant Starburst
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    ctx.arc(0, -R * 0.15, R * 0.72, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    // Arrowhead tip
    ctx.beginPath();
    ctx.moveTo(R * 0.46, R * 0.2);
    ctx.lineTo(R * 0.68, R * 0.22);
    ctx.lineTo(R * 0.56, R * 0.46);
    ctx.stroke();
    // Radiant Nova star above arc
    ctx.lineWidth = R * 0.09;
    ctx.beginPath();
    ctx.moveTo(0, -R * 0.76);
    ctx.lineTo(0, -R * 0.06);
    ctx.moveTo(-R * 0.35, -R * 0.41);
    ctx.lineTo(R * 0.35, -R * 0.41);
    ctx.stroke();
  } else if (vendorId === 'cohere') {
    // Cohere: Interlocking Twin Knowledge Capsules + Orb
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    ctx.roundRect(-R * 0.68, -R * 0.48, R * 0.92, R * 0.44, R * 0.22);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-R * 0.24, R * 0.08, R * 0.92, R * 0.44, R * 0.22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-R * 0.48, R * 0.3, R * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (vendorId === 'microsoft') {
    // Microsoft MAI: Sacred 4-Pane Cathedral Rose Window
    ctx.lineWidth = R * 0.1;
    const g = R * 0.1;
    const b = R * 0.52;
    [
      [-b - g, -b - g],
      [g, -b - g],
      [-b - g, g],
      [g, g]
    ].forEach(([rx, ry]) => {
      ctx.strokeRect(rx, ry, b, b);
    });
  } else if (vendorId === 'perplexity') {
    // Perplexity: Sacred 8-Pointed Geometric Oracle Prism
    ctx.lineWidth = R * 0.09;
    ctx.beginPath();
    ctx.moveTo(0, -R * 0.78);
    ctx.lineTo(0, R * 0.78);
    ctx.moveTo(-R * 0.62, -R * 0.46);
    ctx.lineTo(R * 0.62, R * 0.46);
    ctx.moveTo(R * 0.62, -R * 0.46);
    ctx.lineTo(-R * 0.62, R * 0.46);
    ctx.stroke();
    ctx.strokeRect(-R * 0.42, -R * 0.42, R * 0.84, R * 0.84);
  } else if (vendorId === 'allenai') {
    // AllenAI (Ai2): Sacred Open-Book & Owl Wisdom Crest
    ctx.lineWidth = R * 0.1;
    ctx.beginPath();
    ctx.moveTo(0, R * 0.46);
    ctx.quadraticCurveTo(-R * 0.35, R * 0.24, -R * 0.72, R * 0.38);
    ctx.lineTo(-R * 0.72, -R * 0.32);
    ctx.quadraticCurveTo(-R * 0.35, -R * 0.46, 0, -R * 0.22);
    ctx.quadraticCurveTo(R * 0.35, -R * 0.46, R * 0.72, -R * 0.32);
    ctx.lineTo(R * 0.72, R * 0.38);
    ctx.quadraticCurveTo(R * 0.35, R * 0.24, 0, R * 0.46);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -R * 0.22);
    ctx.lineTo(0, R * 0.46);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -R * 0.58, R * 0.12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Fallback geometric star seal for any user-added custom JSON vendor!
    ctx.lineWidth = R * 0.11;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? R * 0.76 : R * 0.34;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }

  ctx.restore();
}

function createNormalMapFromHeightCanvas(heightCanvas, strength = 3.6) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const hCtx = heightCanvas.getContext('2d');
  const src = hCtx.getImageData(0, 0, w, h).data;

  const normCanvas = document.createElement('canvas');
  normCanvas.width = w;
  normCanvas.height = h;
  const nCtx = normCanvas.getContext('2d');
  const dstImg = nCtx.createImageData(w, h);
  const dst = dstImg.data;

  const sample = (x, y) => {
    const cx = Math.max(0, Math.min(w - 1, x));
    const cy = Math.max(0, Math.min(h - 1, y));
    return src[(cy * w + cx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dX = tr + 2 * r + br - (tl + 2 * l + bl);
      const dY = bl + 2 * b + br - (tl + 2 * t + tr);

      let nx = -dX * strength;
      let ny = -dY * strength;
      let nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;

      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }

  nCtx.putImageData(dstImg, 0, 0);
  const tex = new THREE.CanvasTexture(normCanvas);
  tex.anisotropy = 8;
  return tex;
}

export function generateSacredSteleTextures(vendor) {
  // 384x576 crisp PBR stone maps (keeps 22 unique vendor steles loading smoothly in ~250ms!)
  const W = 384;
  const H = 576;
  const sc = W / 512;

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = W;
  heightCanvas.height = H;
  const hCtx = heightCanvas.getContext('2d');

  const hImg = hCtx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const n1 = fbm(x * 0.032, y * 0.032, 3);
      const n2 = fbm(x * 0.14 + 31.4, y * 0.14 + 12.7, 2);
      const crackRaw = Math.abs(fbm(x * 0.019 + 9.2, y * 0.019 + 4.8, 3) - 0.5);
      const crack = crackRaw < 0.019 ? (0.019 - crackRaw) * 20 : 0;

      let v = 168 + (n1 - 0.5) * 52 + (n2 - 0.5) * 24 - crack * 105;
      v = Math.max(18, Math.min(248, v));
      const idx = (y * W + x) * 4;
      hImg.data[idx] = v;
      hImg.data[idx + 1] = v;
      hImg.data[idx + 2] = v;
      hImg.data[idx + 3] = 255;
    }
  }
  hCtx.putImageData(hImg, 0, 0);

  hCtx.save();
  hCtx.scale(sc, sc);
  hCtx.strokeStyle = '#303030';
  hCtx.lineWidth = 14;
  hCtx.strokeRect(32, 38, 512 - 64, 768 - 76);
  hCtx.strokeStyle = '#e2e2e2';
  hCtx.lineWidth = 5;
  hCtx.strokeRect(46, 52, 512 - 92, 768 - 104);

  const cx = 256;
  const cy = 768 * 0.39;
  const ringR = 160;

  const recessGrad = hCtx.createRadialGradient(cx, cy, ringR * 0.1, cx, cy, ringR * 1.08);
  recessGrad.addColorStop(0, 'rgba(62,62,62,0.58)');
  recessGrad.addColorStop(0.85, 'rgba(48,48,48,0.68)');
  recessGrad.addColorStop(1, 'rgba(220,220,220,0.32)');
  hCtx.fillStyle = recessGrad;
  hCtx.beginPath();
  hCtx.arc(cx, cy, ringR, 0, Math.PI * 2);
  hCtx.fill();

  hCtx.strokeStyle = '#202020';
  hCtx.lineWidth = 9;
  hCtx.beginPath();
  hCtx.arc(cx, cy, ringR, 0, Math.PI * 2);
  hCtx.stroke();

  hCtx.lineWidth = 4;
  hCtx.beginPath();
  hCtx.arc(cx, cy, ringR + 24, 0, Math.PI * 2);
  hCtx.stroke();

  hCtx.save();
  hCtx.translate(cx, cy);
  hCtx.shadowColor = '#000000';
  hCtx.shadowBlur = 11;
  hCtx.strokeStyle = '#0a0a0a';
  hCtx.fillStyle = '#0a0a0a';
  drawVendorSacredLogo(hCtx, vendor.id, 120);
  hCtx.restore();

  hCtx.strokeStyle = '#262626';
  hCtx.lineWidth = 6;
  hCtx.strokeRect(68, 512, 512 - 136, 166);
  hCtx.restore();

  // 2. DIFFUSE MAP
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = W;
  diffCanvas.height = H;
  const dCtx = diffCanvas.getContext('2d');

  const baseColor = new THREE.Color(vendor.stoneTint || '#262b30');
  const accentColor = new THREE.Color(vendor.color);

  const hData = hCtx.getImageData(0, 0, W, H).data;
  const dImg = dCtx.createImageData(W, H);

  for (let y = 0; y < H; y++) {
    const mossFactor = Math.pow(Math.max(0, (y / H - 0.72) / 0.28), 1.5);
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4;
      const hVal = hData[idx] / 255;
      const speckle = (hash2(x * 1.7, y * 1.7) - 0.5) * 0.08;

      let r = baseColor.r * (0.58 + hVal * 0.9) + speckle;
      let g = baseColor.g * (0.58 + hVal * 0.9) + speckle;
      let b = baseColor.b * (0.58 + hVal * 0.9) + speckle;

      const mossNoise = fbm(x * 0.05, y * 0.05, 2);
      if (mossFactor * mossNoise > 0.27) {
        const mf = Math.min(0.55, (mossFactor * mossNoise - 0.27) * 1.45);
        r = r * (1 - mf) + 0.17 * mf;
        g = g * (1 - mf) + 0.34 * mf;
        b = b * (1 - mf) + 0.19 * mf;
      }

      dImg.data[idx] = Math.max(0, Math.min(255, Math.round(r * 255)));
      dImg.data[idx + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
      dImg.data[idx + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
      dImg.data[idx + 3] = 255;
    }
  }
  dCtx.putImageData(dImg, 0, 0);

  dCtx.save();
  dCtx.scale(sc, sc);
  dCtx.strokeStyle = 'rgba(228, 190, 106, 0.62)';
  dCtx.lineWidth = 3.5;
  dCtx.strokeRect(46, 52, 512 - 92, 768 - 104);

  dCtx.fillStyle = 'rgba(230, 198, 128, 0.68)';
  dCtx.font = 'bold 13px Georgia, serif';
  dCtx.textAlign = 'center';
  dCtx.fillText(`✦ AA v5.1 INDEX: ${vendor.aaIndex || 55} · IN GPU WE TRUST ✦`, cx, 84);

  dCtx.beginPath();
  dCtx.arc(cx, cy, ringR + 24, 0, Math.PI * 2);
  dCtx.stroke();

  const hybridRunes = ['ᚠ', '0', 'ᚦ', '1', 'ᚱ', '∑', 'ᚷ', '∇', 'ᚺ', 'λ', 'ᛁ', 'Ω', 'ᛇ', '1', 'ᛉ', '0', 'ᛏ', '∂', 'ᛖ', '∞', 'ᛚ', '⊗', 'ᛞ', 'ᛟ'];
  dCtx.save();
  dCtx.translate(cx, cy);
  dCtx.fillStyle = 'rgba(235, 202, 132, 0.76)';
  dCtx.font = 'bold 16px serif';
  dCtx.textAlign = 'center';
  dCtx.textBaseline = 'middle';
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI * 2) / 24;
    const rx = Math.cos(a) * (ringR + 12);
    const ry = Math.sin(a) * (ringR + 12);
    dCtx.save();
    dCtx.translate(rx, ry);
    dCtx.rotate(a + Math.PI / 2);
    dCtx.fillText(hybridRunes[i % hybridRunes.length], 0, 0);
    dCtx.restore();
  }
  dCtx.restore();

  dCtx.save();
  dCtx.translate(cx, cy);
  dCtx.strokeStyle = vendor.color;
  dCtx.fillStyle = vendor.color;
  dCtx.shadowColor = vendor.color;
  dCtx.shadowBlur = 14;
  drawVendorSacredLogo(dCtx, vendor.id, 120);
  dCtx.restore();

  dCtx.fillStyle = 'rgba(10, 12, 18, 0.62)';
  dCtx.fillRect(70, 514, 512 - 140, 162);
  dCtx.strokeStyle = 'rgba(224, 186, 108, 0.65)';
  dCtx.lineWidth = 3;
  dCtx.strokeRect(70, 514, 512 - 140, 162);

  const loc = getVendorLocalized(vendor, getLang());
  dCtx.fillStyle = '#fef3c7';
  dCtx.font = '700 30px Georgia, "Noto Serif SC", serif';
  dCtx.textAlign = 'center';
  dCtx.fillText(vendor.name.toUpperCase(), cx, 556);

  dCtx.fillStyle = vendor.secondaryColor || vendor.color;
  dCtx.font = getLang() === 'en' ? '700 19px Georgia, serif' : '700 21px "PingFang SC", "Noto Serif SC", serif';
  dCtx.fillText(loc.shrineTitle, cx, 592);

  dCtx.fillStyle = 'rgba(241, 226, 196, 0.85)';
  dCtx.font = getLang() === 'en' ? '13px Georgia, serif' : '14.5px "PingFang SC", serif';
  dCtx.fillText(`✦ ${loc.epithet} ✦`, cx, 623);

  dCtx.fillStyle = 'rgba(250, 204, 21, 0.82)';
  dCtx.font = getLang() === 'en' ? '12.5px sans-serif' : '13.5px "PingFang SC", sans-serif';
  dCtx.fillText(loc.orNote || '', cx, 653);
  dCtx.restore();

  // 3. EMISSIVE MAP
  const emCanvas = document.createElement('canvas');
  emCanvas.width = W;
  emCanvas.height = H;
  const eCtx = emCanvas.getContext('2d');
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, W, H);

  eCtx.save();
  eCtx.scale(sc, sc);
  const aura = eCtx.createRadialGradient(cx, cy, 10, cx, cy, ringR * 1.04);
  aura.addColorStop(
    0,
    `rgba(${Math.round(accentColor.r * 255)}, ${Math.round(accentColor.g * 255)}, ${Math.round(accentColor.b * 255)}, 0.24)`
  );
  aura.addColorStop(
    0.8,
    `rgba(${Math.round(accentColor.r * 255)}, ${Math.round(accentColor.g * 255)}, ${Math.round(accentColor.b * 255)}, 0.08)`
  );
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  eCtx.fillStyle = aura;
  eCtx.beginPath();
  eCtx.arc(cx, cy, ringR * 1.04, 0, Math.PI * 2);
  eCtx.fill();

  eCtx.strokeStyle = vendor.color;
  eCtx.lineWidth = 2.5;
  eCtx.shadowColor = vendor.color;
  eCtx.shadowBlur = 10;
  eCtx.beginPath();
  eCtx.arc(cx, cy, ringR, 0, Math.PI * 2);
  eCtx.stroke();

  [cx - 88, cx, cx + 88].forEach((tx) => {
    eCtx.beginPath();
    eCtx.moveTo(tx, cy + ringR + 2);
    eCtx.lineTo(tx, 514);
    eCtx.stroke();
  });

  eCtx.save();
  eCtx.translate(cx, cy);
  eCtx.shadowColor = vendor.color;
  eCtx.shadowBlur = 11;
  eCtx.strokeStyle = vendor.color;
  eCtx.fillStyle = vendor.color;
  drawVendorSacredLogo(eCtx, vendor.id, 120);
  eCtx.shadowBlur = 3;
  eCtx.strokeStyle = vendor.secondaryColor || '#ffffff';
  eCtx.fillStyle = vendor.secondaryColor || '#ffffff';
  drawVendorSacredLogo(eCtx, vendor.id, 120);
  eCtx.restore();

  eCtx.shadowColor = vendor.color;
  eCtx.shadowBlur = 7;
  eCtx.fillStyle = vendor.secondaryColor || vendor.color;
  eCtx.font = getLang() === 'en' ? '700 19px Georgia, serif' : '700 21px "PingFang SC", "Noto Serif SC", serif';
  eCtx.textAlign = 'center';
  eCtx.fillText(loc.shrineTitle, cx, 592);
  eCtx.restore();

  const diffuseTex = new THREE.CanvasTexture(diffCanvas);
  diffuseTex.colorSpace = THREE.SRGBColorSpace;
  diffuseTex.anisotropy = 4;

  const emissiveTex = new THREE.CanvasTexture(emCanvas);
  emissiveTex.colorSpace = THREE.SRGBColorSpace;
  emissiveTex.anisotropy = 4;

  const normalTex = createNormalMapFromHeightCanvas(heightCanvas, 3.6);
  return { map: diffuseTex, normalMap: normalTex, emissiveMap: emissiveTex };
}

// Radiant Sunburst God-Ray Wheel texture behind Stele during New Model Miracle!
export function createSunburstHaloTexture(hexColor = '#fde047') {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  const mid = S / 2;

  // Radial core glow
  const g = ctx.createRadialGradient(mid, mid, 16, mid, mid, mid);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.22, hexColor);
  g.addColorStop(0.62, 'rgba(250, 204, 21, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // 24 sharp golden god-ray spokes
  ctx.save();
  ctx.translate(mid, mid);
  for (let i = 0; i < 24; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 24);
    const len = i % 2 === 0 ? mid * 0.98 : mid * 0.72;
    const w = i % 2 === 0 ? 15 : 8;
    const rg = ctx.createLinearGradient(0, 0, 0, -len);
    rg.addColorStop(0, 'rgba(255,255,255,0.9)');
    rg.addColorStop(0.45, hexColor);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-w, 0);
    ctx.lineTo(0, -len);
    ctx.lineTo(w, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Concentric sacred halo rings
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 148, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 196, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Hanging Temple Tapestry Banner texture flanking each altar
export function createTempleBannerTexture(vendor) {
  const W = 128;
  const H = 320;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // Rich dark woven fabric gradient
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1a1e2e');
  g.addColorStop(0.7, '#121521');
  g.addColorStop(1, vendor.stoneTint || '#1e2430');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Gold brocade borders
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, W - 16, H - 28);

  // Glowing faction emblem on banner
  ctx.save();
  ctx.translate(W / 2, 105);
  ctx.strokeStyle = vendor.secondaryColor || vendor.color;
  ctx.fillStyle = vendor.secondaryColor || vendor.color;
  ctx.shadowColor = vendor.color;
  ctx.shadowBlur = 10;
  drawVendorSacredLogo(ctx, vendor.id, 38);
  ctx.restore();

  // Vertical satirical sacred slogan
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 20px "PingFang SC", serif';
  ctx.textAlign = 'center';
  const chars = ['S', 'O', 'T', 'A'];
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, W / 2, 188 + idx * 26);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMagicCircleTexture(hexColor = '#f5d076') {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  const mid = S / 2;

  ctx.clearRect(0, 0, S, S);
  ctx.strokeStyle = hexColor;
  ctx.fillStyle = hexColor;
  ctx.shadowColor = hexColor;
  ctx.shadowBlur = 10;

  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(mid, mid, 236, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(mid, mid, 212, 0, Math.PI * 2);
  ctx.stroke();

  for (let s = 0; s < 2; s++) {
    ctx.save();
    ctx.translate(mid, mid);
    ctx.rotate((s * Math.PI) / 4);
    ctx.strokeRect(-146, -146, 292, 292);
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(mid, mid, 128, 0, Math.PI * 2);
  ctx.stroke();

  const runes = 'ᚠ0ᚦ1ᚱ∑ᚷ∇ᚺλᛁΩᛇ1ᛉ0';
  ctx.font = 'bold 18px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    ctx.save();
    ctx.translate(mid + Math.cos(a) * 224, mid + Math.sin(a) * 224);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(runes[i], 0, 0);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPlazaGroundTextures() {
  const S = 1024;
  const hCanvas = document.createElement('canvas');
  hCanvas.width = S;
  hCanvas.height = S;
  const hCtx = hCanvas.getContext('2d');

  const dCanvas = document.createElement('canvas');
  dCanvas.width = S;
  dCanvas.height = S;
  const dCtx = dCanvas.getContext('2d');

  const hImg = hCtx.createImageData(S, S);
  const dImg = dCtx.createImageData(S, S);

  const mid = S / 2;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const dx = x - mid;
      const dy = y - mid;
      const dist = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);

      const ringSize = 34;
      const ringIdx = Math.floor(dist / ringSize);
      const ringSeam = Math.abs((dist % ringSize) - ringSize * 0.5) > ringSize * 0.45;
      const numBlocks = Math.max(8, Math.round((2 * Math.PI * (ringIdx * ringSize + 16)) / 42));
      const angStep = (Math.PI * 2) / numBlocks;
      const shiftedAng = ang + Math.PI + (ringIdx % 2) * angStep * 0.5;
      const blockSeam = (shiftedAng % angStep) < 0.045 * (12 / Math.max(4, ringIdx));

      const grain = fbm(x * 0.04, y * 0.04, 3);
      const seam = ringSeam || (dist > 45 && blockSeam);

      const hVal = seam
        ? 55
        : Math.round(
            158 +
              (grain - 0.5) * 65 +
              (hash2(ringIdx, Math.floor(shiftedAng / angStep)) - 0.5) * 26
          );

      const idx = (y * S + x) * 4;
      hImg.data[idx] = hVal;
      hImg.data[idx + 1] = hVal;
      hImg.data[idx + 2] = hVal;
      hImg.data[idx + 3] = 255;

      const shade = hVal / 255;
      let r = 0.23 * shade + 0.055;
      let g = 0.25 * shade + (seam ? 0.08 : 0.06);
      let b = 0.3 * shade + 0.07;

      if (
        Math.abs(dist - 140) < 3.5 ||
        Math.abs(dist - 335) < 3.8 ||
        Math.abs(dist - 475) < 4.2
      ) {
        r = 0.78;
        g = 0.62;
        b = 0.32;
      }

      dImg.data[idx] = Math.min(255, Math.round(r * 255));
      dImg.data[idx + 1] = Math.min(255, Math.round(g * 255));
      dImg.data[idx + 2] = Math.min(255, Math.round(b * 255));
      dImg.data[idx + 3] = 255;
    }
  }

  hCtx.putImageData(hImg, 0, 0);
  dCtx.putImageData(dImg, 0, 0);

  const map = new THREE.CanvasTexture(dCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const normalMap = createNormalMapFromHeightCanvas(hCanvas, 2.6);
  return { map, normalMap };
}

// High-Frequency Seamless Honed Dark Basalt Ashlar Stone PBR (razor-sharp when tiled, quiet luxury matte finish!)
export function createHonedBasaltPBRTextures(tileRepeat = 1) {
  const S = 512;
  const dCan = document.createElement('canvas');
  dCan.width = S;
  dCan.height = S;
  const dCtx = dCan.getContext('2d');

  const rCan = document.createElement('canvas');
  rCan.width = S;
  rCan.height = S;
  const rCtx = rCan.getContext('2d');

  const hCan = document.createElement('canvas');
  hCan.width = S;
  hCan.height = S;
  const hCtx = hCan.getContext('2d');

  const dImg = dCtx.createImageData(S, S);
  const rImg = rCtx.createImageData(S, S);
  const hImg = hCtx.createImageData(S, S);

  // Seamless periodic noise helper
  const pFbm = (u, v) => {
    const a = u * Math.PI * 2;
    const b = v * Math.PI * 2;
    return (
      0.5 * valueNoise(Math.cos(a) * 3.5 + 10, Math.sin(a) * 3.5 + Math.cos(b) * 3.5 + 10) +
      0.3 * valueNoise(Math.sin(b) * 7.2 + 20, Math.cos(a) * 7.2 + Math.sin(b) * 7.2 + 20) +
      0.2 * valueNoise(Math.cos(a + b) * 14.0 + 30, Math.sin(a - b) * 14.0 + 30)
    );
  };

  const rows = 4;
  const cols = 4;
  const rowH = S / rows;
  const colW = S / cols;

  for (let y = 0; y < S; y++) {
    const rIdx = Math.floor(y / rowH);
    const ly = y - rIdx * rowH;
    const stagger = (rIdx % 2) * (colW * 0.5);

    for (let x = 0; x < S; x++) {
      const sx = (x + stagger) % S;
      const cIdx = Math.floor(sx / colW);
      const lx = sx - cIdx * colW;

      // Subtle beveled ashlar block seams (3px crisp architectural joint)
      const edgeDist = Math.min(lx, colW - lx, ly, rowH - ly);
      const seamFactor = edgeDist < 2.2 ? 0.0 : edgeDist < 5.5 ? (edgeDist - 2.2) / 3.3 : 1.0;

      const blockTint = (hash2(rIdx * 13.7, cIdx * 29.3) - 0.5) * 0.045;
      const grain = pFbm(x / S, y / S);
      const microPore = (hash2(x * 1.9, y * 1.9) - 0.5) * 0.032;

      // Quiet, dignified dark warm-charcoal basalt (inspired by honed Nero Basaltina / volcanic cathedral stone)
      const shade = (0.165 + grain * 0.085 + blockTint + microPore) * (0.42 + 0.58 * seamFactor);
      const idx = (y * S + x) * 4;

      dImg.data[idx] = Math.max(0, Math.min(255, Math.round(shade * 0.96 * 255)));
      dImg.data[idx + 1] = Math.max(0, Math.min(255, Math.round(shade * 1.0 * 255)));
      dImg.data[idx + 2] = Math.max(0, Math.min(255, Math.round(shade * 1.12 * 255)));
      dImg.data[idx + 3] = 255;

      // Honed stone roughness: sleek polished blocks (~0.45..0.62), matte recessed joints (~0.92)
      const rough = Math.round(
        Math.max(0.28, Math.min(0.95, (0.56 - grain * 0.14 + microPore) * seamFactor + 0.92 * (1 - seamFactor))) * 255
      );
      rImg.data[idx] = rough;
      rImg.data[idx + 1] = rough;
      rImg.data[idx + 2] = rough;
      rImg.data[idx + 3] = 255;

      const hVal = Math.round(
        Math.max(10, Math.min(245, (150 + (grain - 0.5) * 42 + microPore * 120) * (0.28 + 0.72 * seamFactor)))
      );
      hImg.data[idx] = hVal;
      hImg.data[idx + 1] = hVal;
      hImg.data[idx + 2] = hVal;
      hImg.data[idx + 3] = 255;
    }
  }

  dCtx.putImageData(dImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  hCtx.putImageData(hImg, 0, 0);

  const map = new THREE.CanvasTexture(dCan);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(tileRepeat, tileRepeat);
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rCan);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(tileRepeat, tileRepeat);

  const normalMap = createNormalMapFromHeightCanvas(hCan, 2.2);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(tileRepeat, tileRepeat);

  return { map, roughnessMap, normalMap };
}

// Soft radial ground Contact AO shadow decal (grounds pilgrims, columns & altars firmly onto stone!)
export function createContactShadowTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(2, 3, 8, 0.72)');
  g.addColorStop(0.52, 'rgba(2, 3, 8, 0.36)');
  g.addColorStop(0.82, 'rgba(2, 3, 8, 0.08)');
  g.addColorStop(1, 'rgba(2, 3, 8, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return new THREE.CanvasTexture(c);
}

// High-End Imperial Obsidian & Gold Kintsugi Veined Marble PBR Textures (for columns, arches, bridges & sanctuary terraces!)
export function createObsidianGoldMarbleTextures() {
  const S = 512;
  const dCan = document.createElement('canvas');
  dCan.width = S;
  dCan.height = S;
  const dCtx = dCan.getContext('2d');

  const rCan = document.createElement('canvas');
  rCan.width = S;
  rCan.height = S;
  const rCtx = rCan.getContext('2d');

  const hCan = document.createElement('canvas');
  hCan.width = S;
  hCan.height = S;
  const hCtx = hCan.getContext('2d');

  const dImg = dCtx.createImageData(S, S);
  const rImg = rCtx.createImageData(S, S);
  const hImg = hCtx.createImageData(S, S);

  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const nx = x / S;
      const ny = y / S;
      // Domain-warped marble veins!
      const warp = fbm(nx * 5.0, ny * 5.0, 4);
      const ridge = Math.abs(Math.sin((nx * 6.5 + ny * 3.2 + warp * 3.6) * Math.PI));
      const fineVein = Math.pow(1.0 - ridge, 9.0);
      const secondaryCloud = fbm(nx * 9.0 + 7.1, ny * 9.0 + 3.4, 3);

      // Base deep charcoal-obsidian slate marble
      let r = 0.14 + secondaryCloud * 0.09;
      let g = 0.155 + secondaryCloud * 0.095;
      let b = 0.195 + secondaryCloud * 0.11;

      // Subtle champagne-gold kintsugi marble veining!
      const goldFactor = Math.min(1.0, fineVein * 1.45);
      r = r * (1 - goldFactor) + 0.85 * goldFactor;
      g = g * (1 - goldFactor) + 0.7 * goldFactor;
      b = b * (1 - goldFactor) + 0.38 * goldFactor;

      const idx = (y * S + x) * 4;
      dImg.data[idx] = Math.round(r * 255);
      dImg.data[idx + 1] = Math.round(g * 255);
      dImg.data[idx + 2] = Math.round(b * 255);
      dImg.data[idx + 3] = 255;

      // Polished dark marble (roughness ~0.42), sleek gleaming gold veins (roughness ~0.18)
      const rough = Math.round((0.46 - goldFactor * 0.28 + (secondaryCloud - 0.5) * 0.12) * 255);
      rImg.data[idx] = rough;
      rImg.data[idx + 1] = rough;
      rImg.data[idx + 2] = rough;
      rImg.data[idx + 3] = 255;

      const hVal = Math.round((0.55 + secondaryCloud * 0.18 - fineVein * 0.22) * 255);
      hImg.data[idx] = hVal;
      hImg.data[idx + 1] = hVal;
      hImg.data[idx + 2] = hVal;
      hImg.data[idx + 3] = 255;
    }
  }

  dCtx.putImageData(dImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  hCtx.putImageData(hImg, 0, 0);

  const map = new THREE.CanvasTexture(dCan);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rCan);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  const normalMap = createNormalMapFromHeightCanvas(hCan, 1.8);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap, normalMap };
}

// Procedural Celestial Studio PMREM Environment Map so brushed gold, bronze, obsidian marble & mirror water genuinely gleam!
export function createCelestialEnvironmentMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  // Luminous golden-twilight gradient dome for specular reflection bands
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(40, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vPos;
        void main() {
          vPos = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vPos;
        void main() {
          float y = vPos.y;
          vec3 zenith = vec3(0.08, 0.11, 0.26);
          vec3 horizon = vec3(0.65, 0.42, 0.28);
          vec3 ground = vec3(0.06, 0.07, 0.14);
          vec3 col = y >= 0.0
            ? mix(horizon, zenith, pow(max(0.0001, y), 0.55))
            : mix(horizon * 0.55, ground, pow(max(0.0001, -y), 0.6));
          // Bright golden studio reflection sun patch + cool azure counter-key
          float sun = pow(max(0.0001, dot(vPos, normalize(vec3(0.7, 0.45, 0.55)))), 28.0);
          float rim = pow(max(0.0001, dot(vPos, normalize(vec3(-0.75, 0.35, -0.55)))), 18.0);
          col += vec3(2.8, 2.1, 1.2) * sun;
          col += vec3(0.6, 1.0, 2.2) * rim;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    })
  );
  envScene.add(dome);

  // Soft glowing reflection light panels for sharp metallic specular edges on gold crowns & marble bevels
  const panelGeo = new THREE.PlaneGeometry(16, 4);
  const goldPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.85, 1.0), side: THREE.DoubleSide })
  );
  goldPanel.position.set(18, 12, 14);
  goldPanel.lookAt(0, 0, 0);

  const coolPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.75, 1.2, 2.2), side: THREE.DoubleSide })
  );
  coolPanel.position.set(-18, 14, -14);
  coolPanel.lookAt(0, 0, 0);

  envScene.add(goldPanel, coolPanel);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

export function createGlowSpriteTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');

  // Four-point star sparkle + soft radial halo!
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,248,215,0.85)');
  g.addColorStop(0.6, 'rgba(255,215,130,0.22)');
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // Crisp cross-star flare spikes
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.ellipse(S / 2, S / 2, S * 0.44, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(S / 2, S / 2, 3.5, S * 0.44, 0, 0, Math.PI * 2);
  ctx.fill();

  return new THREE.CanvasTexture(c);
}
