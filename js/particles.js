import * as THREE from 'three';

// ============================================================================
// HIGH-CRAFT GPU SHADER PARTICLE ENGINE
// Replaces coarse geometry/big-stamp particles with thousands of delicate,
// size-attenuated, twinkling micro-particles, fluid shader fire, wispy smoke,
// fine curved faith-ribbon sparks, and galactic new-model miracle cascades.
// ============================================================================

// Shared micro-particle vertex + fragment shader with soft bokeh core,
// delicate star glint, smooth alpha fade, and perspective size attenuation.
const FINE_PARTICLE_VERT = `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  uniform float uTime;
  varying float vAlpha;
  varying float vPhase;
  varying vec3 vColor;

  void main() {
    vColor = aColor;
    vPhase = aPhase;
    float twinkle = 0.72 + 0.28 * sin(uTime * 3.8 + aPhase * 12.0);
    vAlpha = aAlpha * twinkle;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (260.0 / dist), 1.0, 42.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FINE_PARTICLE_FRAG = `
  varying float vAlpha;
  varying float vPhase;
  varying vec3 vColor;

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float d = length(p);
    if (d > 0.5) discard;

    // Ultra-refined radial bokeh falloff + razor-fine luminous diamond core
    float softGlow = exp(-d * d * 18.0);
    float hotCore = exp(-d * d * 68.0);
    float crossGlint = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 7.0)
                     + exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 7.0);

    float lum = softGlow * 0.65 + hotCore * 1.1 + crossGlint * 0.28;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.94), clamp(hotCore * 0.85, 0.0, 1.0));
    float alpha = clamp(lum * vAlpha, 0.0, 1.0);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

// Volumetric Procedural Turbulence Flame Shader (replaces rigid ConeGeometry fire!)
export function createVolumetricFlameMaterial(hexColor) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uGold: { value: new THREE.Color('#ffd875') },
      uTime: { value: 0 },
      uSeed: { value: Math.random() * 100 },
      uPower: { value: 1.0 }
    },
    vertexShader: `
      uniform float uTime;
      uniform float uSeed;
      uniform float uPower;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 6.5 + pos.y * 5.0 + uSeed) * 0.07 * uv.y * uPower;
        float swayZ = cos(uTime * 5.2 + pos.y * 4.2 + uSeed * 1.7) * 0.06 * uv.y * uPower;
        pos.x += sway;
        pos.z += swayZ;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uGold;
      uniform float uTime;
      uniform float uSeed;
      uniform float uPower;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float cx = abs(uv.x - 0.5) * 2.0;
        // Tapered teardrop flame envelope
        float widthMask = smoothstep(1.0 - uv.y * 0.78, 0.0, cx);
        float n = fbm(vec2(uv.x * 3.8 + uSeed, uv.y * 4.5 - uTime * 3.8));
        float n2 = fbm(vec2(uv.x * 7.5 - uSeed, uv.y * 8.0 - uTime * 6.2));
        float shape = widthMask * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.2, uv.y + (n - 0.5) * 0.42);
        float intensity = shape * (0.68 + 0.55 * n2) * uPower;

        if (intensity < 0.02) discard;
        vec3 col = mix(uColor, uGold, smoothstep(0.05, 0.65, intensity) * (1.0 - uv.y * 0.55));
        col = mix(col, vec3(1.0, 0.99, 0.95), smoothstep(0.7, 1.25, intensity));
        gl_FragColor = vec4(col, clamp(intensity * 0.92, 0.0, 0.95));
      }
    `
  });
}

// Delicate GPU Pool Particle System for ALL dynamic world particles:
// - Ambient celestial stardust (2000 motes across the grand sanctum & sky)
// - Brazier rising micro-embers & wispy incense smoke
// - Fine curved faith-wisp streams flowing from pilgrims into carved steles
// - Subtle ground footsteps/stampede dust & conversion sparkle bursts
// - Galactic multi-layered New-Model Miracle vortex & falling golden stardust cascade!
export class FineParticleSystem {
  constructor(scene, pixelRatio = 1) {
    this.scene = scene;
    this.pixelRatio = Math.min(pixelRatio, 2);

    // 1. STATIC / DRIFTING GRAND CELESTIAL STARDUST FIELD (2,200 delicate motes!)
    this.buildAtmosphericStardust();

    // 2. DYNAMIC POOLED MICRO-PARTICLES (3,200 slots for embers, smoke, faith streams, miracle vortex & cascades!)
    this.maxDynamic = 3600;
    this.cursor = 0;

    this.positions = new Float32Array(this.maxDynamic * 3);
    this.colors = new Float32Array(this.maxDynamic * 3);
    this.sizes = new Float32Array(this.maxDynamic);
    this.alphas = new Float32Array(this.maxDynamic);
    this.phases = new Float32Array(this.maxDynamic);

    // Simulation state per slot
    this.life = new Float32Array(this.maxDynamic);
    this.maxLife = new Float32Array(this.maxDynamic);
    this.vx = new Float32Array(this.maxDynamic);
    this.vy = new Float32Array(this.maxDynamic);
    this.vz = new Float32Array(this.maxDynamic);
    this.drag = new Float32Array(this.maxDynamic);
    this.gravity = new Float32Array(this.maxDynamic);
    this.swirl = new Float32Array(this.maxDynamic); // swirl angular velocity around center
    this.cx = new Float32Array(this.maxDynamic);    // swirl center X
    this.cz = new Float32Array(this.maxDynamic);    // swirl center Z
    this.baseAlpha = new Float32Array(this.maxDynamic);
    this.baseSize = new Float32Array(this.maxDynamic);

    // Bezier guided faith-stream particles
    this.mode = new Uint8Array(this.maxDynamic); // 0 = dead, 1 = ballistic/swirl, 2 = bezier faith wisp
    this.sx = new Float32Array(this.maxDynamic);
    this.sy = new Float32Array(this.maxDynamic);
    this.sz = new Float32Array(this.maxDynamic);
    this.mx = new Float32Array(this.maxDynamic);
    this.my = new Float32Array(this.maxDynamic);
    this.mz = new Float32Array(this.maxDynamic);
    this.ex = new Float32Array(this.maxDynamic);
    this.ey = new Float32Array(this.maxDynamic);
    this.ez = new Float32Array(this.maxDynamic);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(this.phases, 1));

    this.dynMat = new THREE.ShaderMaterial({
      vertexShader: FINE_PARTICLE_VERT,
      fragmentShader: FINE_PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: this.pixelRatio },
        uTime: { value: 0 }
      }
    });

    this.dynPoints = new THREE.Points(geo, this.dynMat);
    this.dynPoints.frustumCulled = false;
    this.scene.add(this.dynPoints);

    // Active continuous miracle vortex emitters (emit fine sparkling stardust for 6s during a miracle!)
    this.miracleEmitters = [];
    this._tmpColor = new THREE.Color();
  }

  buildAtmosphericStardust() {
    const count = 2800;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const alp = new Float32Array(count);
    const ph = new Float32Array(count);

    const palette = [
      new THREE.Color('#fde68a'),
      new THREE.Color('#fffbeb'),
      new THREE.Color('#93c5fd'),
      new THREE.Color('#c4b5fd')
    ];

    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      const r = layer < 0.65 ? 12 + Math.random() * 148 : 140 + Math.random() * 150;
      const a = Math.random() * Math.PI * 2;
      const y = layer < 0.65 ? 1.0 + Math.random() * 52 : -26 + Math.random() * 120;

      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      sz[i] = 0.24 + Math.pow(Math.random(), 2.2) * 0.62;
      alp[i] = 0.26 + Math.random() * 0.5;
      ph[i] = Math.random() * 6.2831;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alp, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));

    this.atmoMat = new THREE.ShaderMaterial({
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute float aPhase;
        attribute vec3 aColor;
        uniform float uPixelRatio;
        uniform float uTime;
        varying float vAlpha;
        varying float vPhase;
        varying vec3 vColor;
        void main() {
          vColor = aColor;
          vPhase = aPhase;
          vec3 p = position;
          // Gentle slow celestial upward drift & curl sway
          p.y = mod(p.y + uTime * (0.18 + fract(aPhase) * 0.22) + 16.0, 68.0) - 14.0;
          p.x += sin(uTime * 0.35 + aPhase * 3.0) * 0.65;
          p.z += cos(uTime * 0.28 + aPhase * 2.5) * 0.65;
          float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + fract(aPhase) * 2.4) + aPhase * 10.0);
          vAlpha = aAlpha * twinkle;
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          float dist = max(1.0, -mvPos.z);
          gl_PointSize = clamp(aSize * uPixelRatio * (260.0 / dist), 1.0, 22.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: FINE_PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: this.pixelRatio },
        uTime: { value: 0 }
      }
    });

    this.atmoPoints = new THREE.Points(geo, this.atmoMat);
    this.atmoPoints.frustumCulled = false;
    this.scene.add(this.atmoPoints);
  }

  allocSlot() {
    const idx = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxDynamic;
    return idx;
  }

  // Emit a single delicate ballistic/swirling micro-particle
  emit({
    x, y, z,
    vx = 0, vy = 0.8, vz = 0,
    color = '#fde68a',
    size = 0.24,
    alpha = 0.85,
    life = 1.8,
    drag = 0.6,
    gravity = 0,
    swirl = 0,
    cx = x,
    cz = z
  }) {
    const i = this.allocSlot();
    this.mode[i] = 1;
    this.life[i] = 0;
    this.maxLife[i] = life;
    this.positions[i * 3] = x;
    this.positions[i * 3 + 1] = y;
    this.positions[i * 3 + 2] = z;

    this.vx[i] = vx;
    this.vy[i] = vy;
    this.vz[i] = vz;
    this.drag[i] = drag;
    this.gravity[i] = gravity;
    this.swirl[i] = swirl;
    this.cx[i] = cx;
    this.cz[i] = cz;

    this._tmpColor.set(color);
    this.colors[i * 3] = this._tmpColor.r;
    this.colors[i * 3 + 1] = this._tmpColor.g;
    this.colors[i * 3 + 2] = this._tmpColor.b;

    this.baseSize[i] = size;
    this.baseAlpha[i] = alpha;
    this.sizes[i] = size;
    this.alphas[i] = alpha;
    this.phases[i] = Math.random() * 6.2831;
  }

  // Emit a silky multi-spark Faith Light-Wisp curving gracefully from Pilgrim into the Sacred Stele!
  emitFaithStream(startPos, endPos, colorHex) {
    const midX = (startPos.x + endPos.x) * 0.5 + (Math.random() - 0.5) * 1.6;
    const midY = Math.max(startPos.y, endPos.y) + 2.2 + Math.random() * 1.6;
    const midZ = (startPos.z + endPos.z) * 0.5 + (Math.random() - 0.5) * 1.6;

    // Emit 5 staggered micro-sparks forming a delicate luminous comet tail!
    for (let k = 0; k < 5; k++) {
      const i = this.allocSlot();
      this.mode[i] = 2;
      this.life[i] = -k * 0.045; // tiny staggered delay for silky trail!
      this.maxLife[i] = 1.25 + Math.random() * 0.35;

      this.sx[i] = startPos.x + (Math.random() - 0.5) * 0.16;
      this.sy[i] = startPos.y + (Math.random() - 0.5) * 0.12;
      this.sz[i] = startPos.z + (Math.random() - 0.5) * 0.16;
      this.mx[i] = midX + (Math.random() - 0.5) * 0.35;
      this.my[i] = midY + (Math.random() - 0.5) * 0.25;
      this.mz[i] = midZ + (Math.random() - 0.5) * 0.35;
      this.ex[i] = endPos.x + (Math.random() - 0.5) * 0.55;
      this.ey[i] = endPos.y + (Math.random() - 0.5) * 0.85;
      this.ez[i] = endPos.z + (Math.random() - 0.5) * 0.55;

      this.positions[i * 3] = this.sx[i];
      this.positions[i * 3 + 1] = this.sy[i];
      this.positions[i * 3 + 2] = this.sz[i];

      this._tmpColor.set(k === 0 ? '#fffbeb' : colorHex);
      this.colors[i * 3] = this._tmpColor.r;
      this.colors[i * 3 + 1] = this._tmpColor.g;
      this.colors[i * 3 + 2] = this._tmpColor.b;

      const tailShrink = 1 - k * 0.15;
      this.baseSize[i] = (0.28 + Math.random() * 0.1) * tailShrink;
      this.baseAlpha[i] = 0.85 * tailShrink;
      this.sizes[i] = 0;
      this.alphas[i] = 0;
      this.phases[i] = Math.random() * 6.2831;
    }
  }

  // Subtle micro-ember rising from a sacrificial fire brazier
  emitBrazierEmber(worldPos, colorHex) {
    this.emit({
      x: worldPos.x + (Math.random() - 0.5) * 0.4,
      y: worldPos.y + 0.25,
      z: worldPos.z + (Math.random() - 0.5) * 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 1.2 + Math.random() * 1.1,
      vz: (Math.random() - 0.5) * 0.35,
      color: Math.random() < 0.55 ? '#fcd34d' : colorHex,
      size: 0.14 + Math.random() * 0.14,
      alpha: 0.88,
      life: 1.1 + Math.random() * 0.9,
      drag: 0.4,
      gravity: -0.15,
      swirl: (Math.random() - 0.5) * 1.6,
      cx: worldPos.x,
      cz: worldPos.z
    });
  }

  // Ethereal curling smoke filament rising from cyber-incense sticks
  emitIncenseSmoke(worldPos) {
    this.emit({
      x: worldPos.x + (Math.random() - 0.5) * 0.14,
      y: worldPos.y,
      z: worldPos.z + (Math.random() - 0.5) * 0.14,
      vx: (Math.random() - 0.5) * 0.16,
      vy: 0.65 + Math.random() * 0.35,
      vz: (Math.random() - 0.5) * 0.16,
      color: '#cbd5e1',
      size: 0.38 + Math.random() * 0.25,
      alpha: 0.22,
      life: 2.2 + Math.random() * 1.2,
      drag: 0.35,
      gravity: -0.05,
      swirl: 0.9,
      cx: worldPos.x,
      cz: worldPos.z
    });
  }

  // Delicate stampede footstep dust & golden sprint sparks
  emitSprintDust(pos, colorHex) {
    for (let k = 0; k < 2; k++) {
      this.emit({
        x: pos.x + (Math.random() - 0.5) * 0.25,
        y: 0.12 + Math.random() * 0.12,
        z: pos.z + (Math.random() - 0.5) * 0.25,
        vx: (Math.random() - 0.5) * 0.65,
        vy: 0.35 + Math.random() * 0.45,
        vz: (Math.random() - 0.5) * 0.65,
        color: k === 0 ? '#e2e8f0' : colorHex,
        size: k === 0 ? 0.26 : 0.16,
        alpha: k === 0 ? 0.32 : 0.72,
        life: 0.65 + Math.random() * 0.35,
        drag: 1.8,
        gravity: 0.2
      });
    }
  }

  // Delicate golden sparkle pop when tapping cyber wooden fish (`功德+1`)
  emitMeritSpark(pos) {
    for (let k = 0; k < 7; k++) {
      const a = (k * Math.PI * 2) / 7 + Math.random() * 0.3;
      this.emit({
        x: pos.x + Math.cos(a) * 0.14,
        y: pos.y + 0.95,
        z: pos.z + Math.sin(a) * 0.14,
        vx: Math.cos(a) * 0.65,
        vy: 1.1 + Math.random() * 0.55,
        vz: Math.sin(a) * 0.65,
        color: k % 2 === 0 ? '#fef08a' : '#fbbf24',
        size: 0.18 + Math.random() * 0.1,
        alpha: 0.85,
        life: 0.85 + Math.random() * 0.3,
        drag: 1.2,
        gravity: 0.1
      });
    }
  }

  // Luminous Conversion Halo Burst when a defector arrives at their new AI god!
  emitConversionBurst(pos, colorHex) {
    for (let k = 0; k < 22; k++) {
      const a = (k * Math.PI * 2) / 22;
      const spd = 1.6 + Math.random() * 1.4;
      this.emit({
        x: pos.x,
        y: 0.35,
        z: pos.z,
        vx: Math.cos(a) * spd,
        vy: 1.4 + Math.random() * 1.8,
        vz: Math.sin(a) * spd,
        color: k % 3 === 0 ? '#fef08a' : colorHex,
        size: 0.18 + Math.random() * 0.14,
        alpha: 0.92,
        life: 0.9 + Math.random() * 0.5,
        drag: 1.6,
        gravity: 1.8
      });
    }
  }

  // Golden sparkle trail behind the Flying SOTA Crown!
  emitCrownTrail(pos) {
    for (let k = 0; k < 3; k++) {
      this.emit({
        x: pos.x + (Math.random() - 0.5) * 0.65,
        y: pos.y + (Math.random() - 0.5) * 0.35,
        z: pos.z + (Math.random() - 0.5) * 0.65,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.35 + Math.random() * 0.3,
        vz: (Math.random() - 0.5) * 0.4,
        color: k === 0 ? '#ffffff' : '#fde047',
        size: 0.2 + Math.random() * 0.18,
        alpha: 0.95,
        life: 1.1 + Math.random() * 0.5,
        drag: 0.9,
        gravity: 0.25
      });
    }
  }

  // GALACTIC ASCENSION NEW-MODEL MIRACLE PARTICLE SYMPHONY!
  // Fires an immediate multi-shell micro-stardust bloom + attaches a 6.5s continuous
  // swirling ascension vortex & falling celestial golden rain!
  triggerMiracleCascade(centerPos, colorHex, secondaryHex, beamScale = 1.4) {
    // 1. Immediate Delicate Radial Starburst Shell (420 razor-fine shimmering motes!)
    const shellCount = 420;
    for (let k = 0; k < shellCount; k++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = (2.8 + Math.pow(Math.random(), 0.7) * 11.5) * Math.min(1.45, beamScale);
      const col =
        k % 4 === 0 ? '#ffffff' : k % 2 === 0 ? '#fde68a' : secondaryHex || colorHex;

      this.emit({
        x: centerPos.x + (Math.random() - 0.5) * 0.8,
        y: centerPos.y + 4.8,
        z: centerPos.z + (Math.random() - 0.5) * 0.8,
        vx: Math.sin(phi) * Math.cos(theta) * speed,
        vy: Math.abs(Math.cos(phi)) * speed * 0.85 + 2.8,
        vz: Math.sin(phi) * Math.sin(theta) * speed,
        color: col,
        size: 0.14 + Math.pow(Math.random(), 2.0) * 0.34,
        alpha: 0.95,
        life: 2.6 + Math.random() * 2.6,
        drag: 1.15,
        gravity: 1.45,
        swirl: (Math.random() - 0.5) * 0.9,
        cx: centerPos.x,
        cz: centerPos.z
      });
    }

    // 2. Continuous 6.5s Ascending Spiral Vortex + Falling Celestial Rain Emitter!
    this.miracleEmitters.push({
      center: centerPos.clone(),
      color: colorHex,
      secondary: secondaryHex || '#fde68a',
      scale: beamScale,
      age: 0,
      maxAge: 6.5
    });
  }

  update(dt, elapsed) {
    this.atmoMat.uniforms.uTime.value = elapsed;
    this.dynMat.uniforms.uTime.value = elapsed;

    // Step active miracle continuous vortex & rain emitters
    for (let e = this.miracleEmitters.length - 1; e >= 0; e--) {
      const em = this.miracleEmitters[e];
      em.age += dt;
      if (em.age >= em.maxAge) {
        this.miracleEmitters.splice(e, 1);
        continue;
      }
      const env = Math.max(0, 1 - em.age / em.maxAge);
      // Emit 18 fine ascending helical stardust motes per frame!
      const perFrame = Math.ceil(16 * env);
      for (let k = 0; k < perFrame; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = (1.6 + Math.random() * 3.4) * Math.min(1.4, em.scale);
        this.emit({
          x: em.center.x + Math.cos(a) * r,
          y: 0.5 + Math.random() * 3.0,
          z: em.center.z + Math.sin(a) * r,
          vx: 0,
          vy: 4.5 + Math.random() * 5.5,
          vz: 0,
          color: k % 3 === 0 ? '#fef08a' : k % 2 === 0 ? em.secondary : em.color,
          size: 0.13 + Math.random() * 0.22,
          alpha: 0.9 * env,
          life: 1.9 + Math.random() * 1.4,
          drag: 0.25,
          gravity: -0.4,
          swirl: 2.8,
          cx: em.center.x,
          cz: em.center.z
        });
      }
      // Emit 6 high-altitude gently drifting celestial golden stardust rain motes
      for (let k = 0; k < Math.ceil(6 * env); k++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * 11.0 * Math.min(1.3, em.scale);
        this.emit({
          x: em.center.x + Math.cos(a) * r,
          y: 18.0 + Math.random() * 8.0,
          z: em.center.z + Math.sin(a) * r,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -1.8 - Math.random() * 1.6,
          vz: (Math.random() - 0.5) * 0.6,
          color: k % 2 === 0 ? '#fef3c7' : em.secondary,
          size: 0.15 + Math.random() * 0.22,
          alpha: 0.85 * env,
          life: 3.4 + Math.random() * 1.6,
          drag: 0.4,
          gravity: 0.15
        });
      }
    }

    // Update all dynamic GPU particle slots
    let dirty = false;
    for (let i = 0; i < this.maxDynamic; i++) {
      const m = this.mode[i];
      if (m === 0) continue;
      dirty = true;

      this.life[i] += dt;
      if (this.life[i] < 0) continue; // staggered trail delay

      const t = this.life[i] / this.maxLife[i];
      if (t >= 1.0) {
        this.mode[i] = 0;
        this.alphas[i] = 0;
        this.sizes[i] = 0;
        continue;
      }

      if (m === 1) {
        // Ballistic + optional vortex swirl
        const damp = Math.max(0, 1 - this.drag[i] * dt);
        this.vx[i] *= damp;
        this.vy[i] = this.vy[i] * damp - this.gravity[i] * dt;
        this.vz[i] *= damp;

        let px = this.positions[i * 3] + this.vx[i] * dt;
        let py = this.positions[i * 3 + 1] + this.vy[i] * dt;
        let pz = this.positions[i * 3 + 2] + this.vz[i] * dt;

        const sw = this.swirl[i];
        if (sw !== 0) {
          const dx = px - this.cx[i];
          const dz = pz - this.cz[i];
          const ang = sw * dt;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          px = this.cx[i] + dx * ca - dz * sa;
          pz = this.cz[i] + dx * sa + dz * ca;
        }

        if (py < 0.08) {
          py = 0.08;
          this.vy[i] *= -0.25;
        }

        this.positions[i * 3] = px;
        this.positions[i * 3 + 1] = py;
        this.positions[i * 3 + 2] = pz;

        // Smooth birth & gentle dissolve envelope
        const fade = t < 0.12 ? t / 0.12 : Math.pow(1 - (t - 0.12) / 0.88, 1.35);
        this.alphas[i] = this.baseAlpha[i] * fade;
        this.sizes[i] = this.baseSize[i] * (0.7 + 0.5 * Math.sin(t * Math.PI));
      } else if (m === 2) {
        // Silky Quadratic Bezier Faith-Stream Wisp curving into the Sacred Stele!
        const easeT = t * t * (3 - 2 * t);
        const u = 1 - easeT;
        this.positions[i * 3] =
          u * u * this.sx[i] + 2 * u * easeT * this.mx[i] + easeT * easeT * this.ex[i];
        this.positions[i * 3 + 1] =
          u * u * this.sy[i] + 2 * u * easeT * this.my[i] + easeT * easeT * this.ey[i];
        this.positions[i * 3 + 2] =
          u * u * this.sz[i] + 2 * u * easeT * this.mz[i] + easeT * easeT * this.ez[i];

        const bell = Math.sin(t * Math.PI);
        this.alphas[i] = this.baseAlpha[i] * bell;
        this.sizes[i] = this.baseSize[i] * (0.35 + 0.85 * bell);
      }
    }

    if (dirty) {
      this.dynPoints.geometry.attributes.position.needsUpdate = true;
      this.dynPoints.geometry.attributes.aColor.needsUpdate = true;
      this.dynPoints.geometry.attributes.aSize.needsUpdate = true;
      this.dynPoints.geometry.attributes.aAlpha.needsUpdate = true;
      this.dynPoints.geometry.attributes.aPhase.needsUpdate = true;
    }
  }
}
