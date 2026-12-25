import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import {
  generateSacredSteleTextures,
  createMagicCircleTexture,
  createHonedBasaltPBRTextures,
  createContactShadowTexture,
  createSunburstHaloTexture,
  createTempleBannerTexture
} from './textures.js?v=6.0.1';
import {
  buildClassicalColumn,
  createPointedArchGeometry,
  createSculptedSteleOuterFrameGeometry,
  createSteleNicheFrameGeometry,
  createSculptedBrazierGeometry,
  buildCurvedSanctuaryArcade
} from './architecture.js';
import { createVolumetricFlameMaterial } from './particles.js';
import {
  buildVendorSignatureMonument,
  buildColossalCentralGpuMonument,
  buildCelestialSkyDesign
} from './monuments.js?v=6.0.1';
import { MascotManager } from './mascots.js?v=6.0.0';

export const ATMOSPHERES = {
  dusk: {
    name: '圣域暮金',
    bgTop: '#050712',
    bgMid: '#14122a',
    bgHorizon: '#563342',
    sunGlow: '#f6bc70',
    fogColor: '#191529',
    fogDensity: 0.0021,
    ambientColor: '#828bc2',
    ambientIntensity: 0.68,
    sunColor: '#ffcb88',
    sunIntensity: 2.35,
    sunPos: [140, 130, -145],
    rimColor: '#6aa4ff',
    rimIntensity: 1.05,
    bloomStrength: 0.34,
    cloudTint: '#2b2038',
    cloudHighlight: '#cf9668'
  },
  night: {
    name: '星穹子夜',
    bgTop: '#02040d',
    bgMid: '#091126',
    bgHorizon: '#18264a',
    sunGlow: '#7dd3fc',
    fogColor: '#090f20',
    fogDensity: 0.0023,
    ambientColor: '#5469a6',
    ambientIntensity: 0.56,
    sunColor: '#9ec5ff',
    sunIntensity: 1.85,
    sunPos: [-120, 140, -130],
    rimColor: '#8b5cf6',
    rimIntensity: 1.15,
    bloomStrength: 0.42,
    cloudTint: '#0f1933',
    cloudHighlight: '#5a82c8'
  },
  dawn: {
    name: '天国破晓',
    bgTop: '#16294f',
    bgMid: '#43537c',
    bgHorizon: '#d89d76',
    sunGlow: '#fff0c4',
    fogColor: '#3d3c58',
    fogDensity: 0.0017,
    ambientColor: '#ebd9c8',
    ambientIntensity: 0.85,
    sunColor: '#ffefc4',
    sunIntensity: 2.65,
    sunPos: [155, 115, -150],
    rimColor: '#93c5fd',
    rimIntensity: 0.92,
    bloomStrength: 0.28,
    cloudTint: '#484566',
    cloudHighlight: '#f2cb9d'
  }
};

function createRadiantBeamShaderMaterial(hexColor) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uGold: { value: new THREE.Color('#fde68a') },
      uTime: { value: 0 },
      uIntensity: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uGold;
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float edgeSoft = pow(max(0.0001, abs(dot(vNormalView, vViewDir))), 1.85);
        float invY = clamp(1.0 - vUv.y, 0.0001, 1.0);
        float vertFade = pow(invY, 1.35) * smoothstep(0.0, 0.05, vUv.y);
        float fineRays = 0.5 + 0.5 * sin(vUv.x * 94.247 + uTime * 2.4);
        float slowRays = 0.5 + 0.5 * sin(vUv.x * 37.699 - uTime * 1.4 + vUv.y * 6.0);
        float shimmer = 0.72 + 0.28 * sin(vUv.y * 28.0 - uTime * 8.0);
        float pattern = mix(0.32, 1.15, fineRays * slowRays) * shimmer;
        vec3 col = mix(uColor, uGold, clamp(pow(invY, 2.2) * 0.65 + fineRays * 0.25, 0.0, 1.0));
        float alpha = edgeSoft * vertFade * pattern * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.68));
      }
    `
  });
}

function createWaterGlazeMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uTint: { value: new THREE.Color('#090e1d') },
      uRimGold: { value: new THREE.Color('#f5cc6c') }
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uTint;
      uniform vec3 uRimGold;
      varying vec3 vWorldPos;
      void main() {
        float r = length(vWorldPos.xz);
        float ang = atan(vWorldPos.z, vWorldPos.x);
        float ripple = sin(r * 4.5 - uTime * 1.5) * sin(ang * 20.0 + uTime * 0.6);
        float glint = smoothstep(0.75, 1.0, ripple) * 0.14;
        float edgeAO = smoothstep(2.4, 0.0, abs(r - 14.5)) + smoothstep(2.4, 0.0, abs(r - 39.2));
        vec3 col = uTint + uRimGold * glint;
        float alpha = clamp(0.24 + edgeAO * 0.34 + glint * 0.45, 0.0, 0.68);
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
}

function createCloudSeaMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color('#2b2038') },
      uHighlight: { value: new THREE.Color('#cf9668') }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uHighlight;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
          p *= 2.02;
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec2 p = vWorldPos.xz * 0.0065;
        float n1 = fbm(p + vec2(uTime * 0.012, uTime * 0.008));
        float n2 = fbm(p * 1.9 - vec2(uTime * 0.009, -uTime * 0.011));
        float cloud = smoothstep(0.28, 0.78, n1 * 0.65 + n2 * 0.35);
        float radialDist = length(vUv - 0.5) * 2.0;
        float outerFade = smoothstep(1.0, 0.35, radialDist);
        vec3 col = mix(uBaseColor, uHighlight, smoothstep(0.45, 0.92, n1 * 0.5 + n2 * 0.5) * 0.42);
        float alpha = cloud * outerFade * 0.52;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
}

export class PantheonWorld {
  constructor(scene, data, particles) {
    this.scene = scene;
    this.data = data;
    this.particles = particles;

    this.altars = new Map();
    this.altarList = [];
    this.clickables = [];
    this.distantCitadels = [];
    this.celestialRings = [];
    this.braziers = [];
    this.flameMaterials = [];
    this.banners = [];
    this.gpuFans = [];
    this.shockwaves = [];
    this.crusadeBeams = [];
    this.pathwayRunes = new Map();
    this.portalRings = [];
    this.armillaryRings = [];
    this.tokenCoins = [];
    this.monumentAnimators = [];
    this.celestialSky = null;
    this.mascots = null;

    // Dynamic highlight PointLight pool (keeps GPU fragment shader fast across 22 altars!)
    this.eventLight = new THREE.PointLight('#fde68a', 0, 58);
    this.scene.add(this.eventLight);

    // Crisp High-Frequency Seamless Honed Basalt Stone PBR (50x50 tiled across 310m citadel!)
    const floorBasalt = createHonedBasaltPBRTextures(44);
    this.plazaStoneMat = new THREE.MeshStandardMaterial({
      map: floorBasalt.map,
      roughnessMap: floorBasalt.roughnessMap,
      normalMap: floorBasalt.normalMap,
      normalScale: new THREE.Vector2(1.05, 1.05),
      roughness: 0.72,
      metalness: 0.16,
      envMapIntensity: 1.25
    });

    const archStoneTex = createHonedBasaltPBRTextures(2);
    this.cathedralStoneMat = new THREE.MeshStandardMaterial({
      map: archStoneTex.map,
      roughnessMap: archStoneTex.roughnessMap,
      normalMap: archStoneTex.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      color: '#cfd5e6',
      roughness: 0.66,
      metalness: 0.14,
      envMapIntensity: 1.25
    });

    this.darkBasaltMat = new THREE.MeshStandardMaterial({
      map: archStoneTex.map,
      roughnessMap: archStoneTex.roughnessMap,
      normalMap: archStoneTex.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      color: '#7a8298',
      roughness: 0.74,
      metalness: 0.18,
      envMapIntensity: 1.1
    });

    this.imperialGoldMat = new THREE.MeshStandardMaterial({
      color: '#f0ca75',
      emissive: '#6e4912',
      emissiveIntensity: 0.22,
      metalness: 0.94,
      roughness: 0.19,
      envMapIntensity: 1.9
    });

    this.antiquedBronzeMat = new THREE.MeshStandardMaterial({
      color: '#a8834b',
      metalness: 0.85,
      roughness: 0.3,
      envMapIntensity: 1.5
    });

    this.contactShadowMat = new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.68
    });

    this.waterGlazeMat = createWaterGlazeMaterial();
    this.cloudSeaMat1 = createCloudSeaMaterial();
    this.cloudSeaMat2 = createCloudSeaMaterial();

    this.sotaCrown = null;
    this.crownOwnerId = null;
    this.crownFlight = null;

    this.buildSkyAndLights();
    this.celestialSky = buildCelestialSkyDesign(this.scene, this.imperialGoldMat);
    this.buildGrandHorizonMegastructures();
    this.buildColossalDualRingSanctuary();
    this.buildCentralPantheonCathedral();
    this.buildAll22DualRingAltars();
    this.mascots = new MascotManager(this.scene, this);
    this.buildSotaCrown();
    this.buildOuterSanctuaryArcadeRing();
  }

  buildSkyAndLights() {
    const skyGeo = new THREE.SphereGeometry(850, 48, 32);
    this.skyDomeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color('#050712') },
        uMid: { value: new THREE.Color('#14122a') },
        uHorizon: { value: new THREE.Color('#563342') },
        uSunGlow: { value: new THREE.Color('#f6bc70') },
        uSunDir: { value: new THREE.Vector3(0.45, 0.22, -0.87).normalize() },
        uTime: { value: 0 }
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        uniform float uTime;
        varying vec3 vDir;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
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
            p *= 2.05;
            a *= 0.5;
          }
          return v;
        }
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = h > 0.0
            ? mix(uHorizon, mix(uMid, uTop, smoothstep(0.18, 0.72, h)), smoothstep(0.0, 0.34, h))
            : mix(uHorizon * 0.72, uTop * 0.8, smoothstep(0.0, -0.45, h));

          if (h > -0.05) {
            float bandArg = d.x * 0.55 + d.y * 0.7 - 0.25;
            float band = exp(-(bandArg * bandArg) * 9.5);
            vec2 nebUv = vec2(atan(d.z, d.x) * 2.2, d.y * 5.0);
            float neb = fbm(nebUv + vec2(uTime * 0.004, 0.0));
            vec3 nebCol = mix(vec3(0.26, 0.22, 0.55), vec3(0.72, 0.5, 0.4), neb);
            col += nebCol * band * neb * smoothstep(-0.02, 0.22, h) * 0.42;
          }

          float sunDot = max(0.0001, dot(d, uSunDir));
          col += uSunGlow * pow(sunDot, 10.0) * 0.42;
          col += vec3(1.0, 0.94, 0.82) * pow(sunDot, 110.0) * 0.85;
          float corona = smoothstep(0.9965, 0.9983, sunDot) * (1.0 - smoothstep(0.9985, 0.9993, sunDot));
          col += vec3(1.0, 0.92, 0.68) * corona * 1.35;

          if (h > 0.04) {
            vec2 grid = vec2(atan(d.z, d.x) * 165.0, asin(clamp(h, -1.0, 1.0)) * 195.0);
            vec2 cell = floor(grid);
            vec2 local = fract(grid) - 0.5;
            float s1 = hash(cell);
            if (s1 > 0.985) {
              vec2 jitter = vec2(hash(cell + 17.3) - 0.5, hash(cell + 41.7) - 0.5) * 0.48;
              float distStar = length(local - jitter);
              float starDot = exp(-distStar * distStar * 90.0);
              float tw = 0.55 + 0.45 * sin(uTime * 2.4 + s1 * 120.0);
              col += vec3(0.98, 0.95, 1.0) * starDot * tw * smoothstep(0.04, 0.32, h) * 1.15;
            }
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.scene.add(new THREE.Mesh(skyGeo, this.skyDomeMat));

    this.ambientLight = new THREE.AmbientLight('#828bc2', 0.68);
    this.scene.add(this.ambientLight);

    this.hemiLight = new THREE.HemisphereLight('#dde2ff', '#282233', 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#ffcb88', 2.35);
    this.sunLight.position.set(140, 130, -145);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 20;
    this.sunLight.shadow.camera.far = 480;
    const d = 165;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight('#6aa4ff', 1.05);
    this.rimLight.position.set(-130, 80, 125);
    this.scene.add(this.rimLight);
  }

  setAtmosphere(key, bloomPass) {
    const preset = ATMOSPHERES[key] || ATMOSPHERES.dusk;
    this.skyDomeMat.uniforms.uTop.value.set(preset.bgTop);
    this.skyDomeMat.uniforms.uMid.value.set(preset.bgMid);
    this.skyDomeMat.uniforms.uHorizon.value.set(preset.bgHorizon);
    this.skyDomeMat.uniforms.uSunGlow.value.set(preset.sunGlow);
    this.scene.fog = new THREE.FogExp2(preset.fogColor, preset.fogDensity);
    this.ambientLight.color.set(preset.ambientColor);
    this.ambientLight.intensity = preset.ambientIntensity;
    this.sunLight.color.set(preset.sunColor);
    this.sunLight.intensity = preset.sunIntensity;
    this.sunLight.position.set(...preset.sunPos);
    this.rimLight.color.set(preset.rimColor);
    this.rimLight.intensity = preset.rimIntensity;
    this.cloudSeaMat1.uniforms.uBaseColor.value.set(preset.cloudTint);
    this.cloudSeaMat1.uniforms.uHighlight.value.set(preset.cloudHighlight);
    this.cloudSeaMat2.uniforms.uBaseColor.value.set(preset.cloudTint);
    this.cloudSeaMat2.uniforms.uHighlight.value.set(preset.cloudHighlight);
    if (this.celestialSky) this.celestialSky.setAtmosphereTint(key);
    if (bloomPass) {
      bloomPass.strength = preset.bloomStrength;
    }
  }

  buildGrandHorizonMegastructures() {
    // 1. Enormous Gilded Celestial Astrolabe Rings (`R = 250` & `R = 345`)!
    [
      { r: 250, tube: 0.72, tiltX: 0.32, tiltZ: 0.2, speed: 0.009, nodes: 16 },
      { r: 345, tube: 0.88, tiltX: -0.38, tiltZ: 0.14, speed: -0.006, nodes: 20 }
    ].forEach((spec) => {
      const rg = new THREE.Group();
      const mainRing = new THREE.Mesh(
        new THREE.TorusGeometry(spec.r, spec.tube, 10, 160),
        this.imperialGoldMat
      );
      mainRing.rotation.x = Math.PI / 2;
      const thinRing = new THREE.Mesh(
        new THREE.TorusGeometry(spec.r - 7.0, spec.tube * 0.32, 6, 160),
        this.antiquedBronzeMat
      );
      thinRing.rotation.x = Math.PI / 2;
      rg.add(mainRing, thinRing);

      for (let i = 0; i < spec.nodes; i++) {
        const a = (i * Math.PI * 2) / spec.nodes;
        const pylon = new THREE.Mesh(
          new THREE.OctahedronGeometry(2.6, 0),
          i % 2 === 0 ? this.imperialGoldMat : this.darkBasaltMat
        );
        pylon.scale.set(0.75, 2.2, 0.75);
        pylon.position.set(Math.cos(a) * spec.r, 0, Math.sin(a) * spec.r);
        rg.add(pylon);
      }

      rg.rotation.x = spec.tiltX;
      rg.rotation.z = spec.tiltZ;
      rg.position.y = 32;
      this.scene.add(rg);
      this.celestialRings.push({ group: rg, speed: spec.speed });
    });

    // 2. Distant Mist-Veiled Floating Cathedral Citadels (`R = 245..320`)
    const distantStoneMat = new THREE.MeshStandardMaterial({
      color: '#2b2942',
      roughness: 0.86,
      metalness: 0.14
    });
    const distantWindowMat = new THREE.MeshBasicMaterial({ color: '#f6cf7c' });

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8 + 0.35;
      const dist = 250 + (i % 2) * 55;
      const baseY = -28 + (i % 3) * 14;
      const cg = new THREE.Group();

      const cliff = new THREE.Mesh(new THREE.ConeGeometry(24, 48, 9), distantStoneMat);
      cliff.rotation.x = Math.PI;
      cliff.position.y = -24;
      const tier1 = new THREE.Mesh(new THREE.BoxGeometry(30, 12, 20), distantStoneMat);
      tier1.position.y = 6;
      const tier2 = new THREE.Mesh(new THREE.BoxGeometry(20, 18, 14), distantStoneMat);
      tier2.position.y = 21;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 6.8, 44, 8), distantStoneMat);
      spire.position.y = 48;
      const slit = new THREE.Mesh(new THREE.BoxGeometry(0.9, 16, 14.5), distantWindowMat);
      slit.position.y = 22;
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(13.0, 0.28, 8, 42),
        this.imperialGoldMat
      );
      halo.rotation.x = Math.PI / 2.25;
      halo.position.y = 52;

      cg.add(cliff, tier1, tier2, spire, slit, halo);
      cg.position.set(Math.cos(a) * dist, baseY, Math.sin(a) * dist);
      cg.lookAt(0, baseY, 0);
      this.scene.add(cg);
      this.distantCitadels.push({ group: cg, baseY, phase: i * 1.2 });
    }

    // 3. Endless Drifting Cloud Sea below the 310m Citadel
    const cloudPlane1 = new THREE.Mesh(new THREE.PlaneGeometry(1150, 1150), this.cloudSeaMat1);
    cloudPlane1.rotation.x = -Math.PI / 2;
    cloudPlane1.position.y = -28.0;
    this.scene.add(cloudPlane1);

    const cloudPlane2 = new THREE.Mesh(new THREE.PlaneGeometry(1350, 1350), this.cloudSeaMat2);
    cloudPlane2.rotation.x = -Math.PI / 2;
    cloudPlane2.position.y = -52.0;
    this.scene.add(cloudPlane2);
  }

  // COLOSSAL 155m-RADIUS FLOATING DUAL-RING SANCTUARY + 78m REAL-TIME MIRROR LAKE!
  buildColossalDualRingSanctuary() {
    const islandGroup = new THREE.Group();
    const R = this.data.worldConfig.islandRadius || 155;

    // 1. Vast Honed Basalt Sanctuary Deck (`R = 39` to `155`) with uniform world-space UVs!
    const outerDeckGeo = new THREE.RingGeometry(39.0, R, 128, 2);
    const oPos = outerDeckGeo.attributes.position;
    const oUv = outerDeckGeo.attributes.uv;
    for (let i = 0; i < oPos.count; i++) {
      oUv.setXY(i, oPos.getX(i) / (R * 2) + 0.5, oPos.getY(i) / (R * 2) + 0.5);
    }
    const outerDeck = new THREE.Mesh(outerDeckGeo, this.plazaStoneMat);
    outerDeck.rotation.x = -Math.PI / 2;
    outerDeck.position.y = 0.0;
    outerDeck.receiveShadow = true;
    islandGroup.add(outerDeck);

    // Massive structural stone skirt & floating inverted cliff underside
    const deckRim = new THREE.Mesh(
      new THREE.CylinderGeometry(R, R - 3.0, 5.5, 112),
      this.darkBasaltMat
    );
    deckRim.position.y = -2.85;
    islandGroup.add(deckRim);

    [
      { rTop: R - 3.0, rBot: R * 0.72, h: 18, y: -14, color: '#212636' },
      { rTop: R * 0.73, rBot: R * 0.42, h: 24, y: -34, color: '#181d2b' },
      { rTop: R * 0.43, rBot: 8.0, h: 32, y: -60, color: '#11141f' }
    ].forEach((layer, lIdx) => {
      const geo = new THREE.CylinderGeometry(layer.rTop, layer.rBot, layer.h, 32, 3);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        if (lIdx === 0 && vy > layer.h * 0.42) continue;
        const ang = Math.atan2(vz, vx);
        const jag = Math.sin(ang * 7 + lIdx * 2) * 4.5 + Math.cos(ang * 13 + vy * 0.3) * 2.8;
        const rad = Math.hypot(vx, vz);
        if (rad > 1) {
          const s = (rad + jag) / rad;
          pos.setX(i, vx * s);
          pos.setZ(i, vz * s);
        }
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: layer.color,
          roughness: 0.88,
          metalness: 0.14,
          flatShading: true
        })
      );
      mesh.position.y = layer.y;
      islandGroup.add(mesh);
    });

    // 2. VAST 78-METER REAL-TIME PLANAR MIRROR STARLIGHT SEA (`R = 14.2` to `39.3`)!
    const mirrorReflector = new Reflector(new THREE.RingGeometry(14.2, 39.3, 112), {
      clipBias: 0.003,
      textureWidth: 1024,
      textureHeight: 1024,
      color: 0x566480
    });
    mirrorReflector.rotation.x = -Math.PI / 2;
    mirrorReflector.position.y = -0.04;
    islandGroup.add(mirrorReflector);

    const waterGlaze = new THREE.Mesh(
      new THREE.RingGeometry(14.2, 39.3, 112),
      this.waterGlazeMat
    );
    waterGlaze.rotation.x = -Math.PI / 2;
    waterGlaze.position.y = 0.02;
    islandGroup.add(waterGlaze);

    // Sculpted Marble Curbs & Brushed Gold Trims bordering the Mirror Lake
    [14.4, 39.2].forEach((cr) => {
      const curb = new THREE.Mesh(
        new THREE.TorusGeometry(cr, 0.45, 10, 112),
        this.cathedralStoneMat
      );
      curb.rotation.x = Math.PI / 2;
      curb.position.y = 0.15;
      const gRim = new THREE.Mesh(
        new THREE.TorusGeometry(cr, 0.11, 8, 112),
        this.imperialGoldMat
      );
      gRim.rotation.x = Math.PI / 2;
      gRim.position.y = 0.52;
      islandGroup.add(curb, gRim);
    });

    // 3. GRAND CONCENTRIC PROCESSIONAL BOULEVARD GOLD INLAY RINGS across the 310m Plaza!
    // Framing the Inner Arch-Deity Ring (`R=68`) and Outer Sovereign Ring (`R=122`)
    [48, 68, 95, 122, 144].forEach((gr, idx) => {
      const halfW = idx === 1 || idx === 3 ? 0.28 : 0.18;
      const goldInlay = new THREE.Mesh(
        new THREE.RingGeometry(gr - halfW, gr + halfW, 144),
        this.imperialGoldMat
      );
      goldInlay.rotation.x = -Math.PI / 2;
      goldInlay.position.y = 0.03;
      islandGroup.add(goldInlay);
    });

    // Outer Sanctuary Monumental Curb
    const outerCurb = new THREE.Mesh(
      new THREE.TorusGeometry(R - 0.8, 1.15, 12, 128),
      this.cathedralStoneMat
    );
    outerCurb.rotation.x = Math.PI / 2;
    outerCurb.position.y = 0.2;
    const outerGold = new THREE.Mesh(
      new THREE.TorusGeometry(R - 1.5, 0.18, 8, 128),
      this.imperialGoldMat
    );
    outerGold.rotation.x = Math.PI / 2;
    outerGold.position.y = 0.8;
    islandGroup.add(outerCurb, outerGold);

    this.scene.add(islandGroup);
  }

  // SOARING 12-COLUMN CENTRAL PANTHEON CATHEDRAL (`R = 14`, height `14.5m`!)
  buildCentralPantheonCathedral() {
    const group = new THREE.Group();

    [
      { r1: 13.8, r2: 14.5, h: 0.45, y: 0.22 },
      { r1: 12.2, r2: 12.8, h: 0.45, y: 0.67 },
      { r1: 10.6, r2: 11.2, h: 0.45, y: 1.12 }
    ].forEach((s) => {
      const step = new THREE.Mesh(
        new THREE.CylinderGeometry(s.r1, s.r2, s.h, 64),
        this.cathedralStoneMat
      );
      step.position.y = s.y;
      step.receiveShadow = true;
      step.castShadow = true;
      group.add(step);
    });

    const goldRim = new THREE.Mesh(
      new THREE.TorusGeometry(10.65, 0.14, 10, 72),
      this.imperialGoldMat
    );
    goldRim.rotation.x = Math.PI / 2;
    goldRim.position.y = 1.38;
    group.add(goldRim);

    const ring1 = new THREE.Mesh(
      new THREE.PlaneGeometry(19.6, 19.6),
      new THREE.MeshBasicMaterial({
        map: createMagicCircleTexture('#f0ca75'),
        transparent: true,
        opacity: 0.76,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    ring1.rotation.x = -Math.PI / 2;
    ring1.position.y = 1.39;

    const ring2 = new THREE.Mesh(
      new THREE.PlaneGeometry(13.2, 13.2),
      new THREE.MeshBasicMaterial({
        map: createMagicCircleTexture('#60a5fa'),
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.y = 1.42;
    group.add(ring1, ring2);
    this.portalRings.push({ mesh: ring1, speed: 0.18 }, { mesh: ring2, speed: -0.32 });

    // 12 Monumental 10m-Tall Fluted Classical Columns encircling the Central Sanctuary!
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12 + Math.PI / 12;
      const col = buildClassicalColumn({
        radius: 0.46,
        height: 9.8,
        stoneMat: this.cathedralStoneMat,
        goldMat: this.imperialGoldMat,
        flutes: 16
      });
      col.position.set(Math.cos(a) * 10.6, 1.35, Math.sin(a) * 10.6);
      group.add(col);
    }

    // Grand Circular Cathedral Entablature Cornice Ring (`y = 11.6`)
    const architrave = new THREE.Mesh(
      new THREE.TorusGeometry(10.6, 0.58, 12, 84),
      this.cathedralStoneMat
    );
    architrave.rotation.x = Math.PI / 2;
    architrave.position.y = 11.65;
    const upperCornice = new THREE.Mesh(
      new THREE.TorusGeometry(10.95, 0.26, 10, 84),
      this.darkBasaltMat
    );
    upperCornice.rotation.x = Math.PI / 2;
    upperCornice.position.y = 12.25;
    const goldFrieze = new THREE.Mesh(
      new THREE.TorusGeometry(10.6, 0.11, 8, 84),
      this.imperialGoldMat
    );
    goldFrieze.rotation.x = Math.PI / 2;
    goldFrieze.position.y = 12.3;
    group.add(architrave, upperCornice, goldFrieze);

    // COLOSSAL UNMISTAKABLE IMPERIAL-GOLD TRIPLE-FAN B200/H100 GPU ARK SOARING ABOVE THE ROTUNDA (`y = 18.2m`)!
    this.centralRelicGroup = new THREE.Group();
    this.centralRelicGroup.position.y = 18.2;

    const gpuRelic = buildColossalCentralGpuMonument(
      this.imperialGoldMat,
      this.darkBasaltMat,
      this.gpuFans
    );
    gpuRelic.rotation.x = 0.14;
    this.centralRelicGroup.add(gpuRelic);

    [9.4, 11.2, 13.0].forEach((rad, idx) => {
      const armRing = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.16, 10, 84),
        idx === 1
          ? new THREE.MeshStandardMaterial({
              color: '#38bdf8',
              emissive: '#0284c7',
              emissiveIntensity: 1.15,
              metalness: 0.85,
              roughness: 0.18
            })
          : this.imperialGoldMat
      );
      this.centralRelicGroup.add(armRing);
      this.armillaryRings.push({ mesh: armRing, axis: idx });
    });

    const coinGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.08, 18);
    coinGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 12; i++) {
      const coin = new THREE.Mesh(coinGeo, this.imperialGoldMat);
      group.add(coin);
      this.tokenCoins.push({ mesh: coin, phase: (i * Math.PI * 2) / 12 });
    }

    group.add(this.centralRelicGroup);

    this.portalLight = new THREE.PointLight('#fcd34d', 4.5, 65);
    this.portalLight.position.set(0, 9.5, 0);
    group.add(this.portalLight);

    this.scene.add(group);
  }

  createDetailedGPUMesh(scale = 1.0, accentHex = '#10b981') {
    const g = new THREE.Group();
    const pcbMat = new THREE.MeshStandardMaterial({
      color: '#0c111d',
      roughness: 0.26,
      metalness: 0.85,
      envMapIntensity: 1.5
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 1.3,
      roughness: 0.18,
      metalness: 0.5
    });

    const shroud = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.58, 0.18), pcbMat);
    g.add(shroud);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.075, 0.21), this.imperialGoldMat);
    topBar.position.y = 0.27;
    const botBar = topBar.clone();
    botBar.position.y = -0.27;
    const pcie = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.08, 0.05), this.imperialGoldMat);
    pcie.position.set(-0.1, -0.33, -0.04);
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.04, 0.225), glowMat);
    ledStrip.position.set(0, 0.27, 0);
    g.add(topBar, botBar, pcie, ledStrip);

    [-0.34, 0.34].forEach((fx) => {
      const fanWell = new THREE.Mesh(
        new THREE.TorusGeometry(0.205, 0.024, 8, 20),
        this.imperialGoldMat
      );
      fanWell.position.set(fx, 0, 0.095);
      g.add(fanWell);

      const rotor = new THREE.Group();
      rotor.position.set(fx, 0, 0.095);
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.04, 10),
        this.imperialGoldMat
      );
      hub.rotation.x = Math.PI / 2;
      rotor.add(hub);
      for (let b = 0; b < 6; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.015), glowMat);
        const ba = (b * Math.PI * 2) / 6;
        blade.position.set(Math.cos(ba) * 0.09, Math.sin(ba) * 0.09, 0);
        blade.rotation.z = ba + 0.35;
        blade.rotation.y = 0.3;
        rotor.add(blade);
      }
      g.add(rotor);
      this.gpuFans.push(rotor);
    });

    g.scale.setScalar(scale);
    return g;
  }

  buildSotaCrown() {
    const crown = new THREE.Group();
    const rubyMat = new THREE.MeshStandardMaterial({
      color: '#fb7185',
      emissive: '#be123c',
      emissiveIntensity: 1.2,
      metalness: 0.4,
      roughness: 0.12
    });
    const diamondMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#7dd3fc',
      emissiveIntensity: 1.6,
      roughness: 0.08,
      metalness: 0.6
    });

    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.15, 0.58, 24, 1, true),
      this.imperialGoldMat
    );
    const lowerRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.16, 0.095, 10, 32),
      this.imperialGoldMat
    );
    lowerRim.rotation.x = Math.PI / 2;
    lowerRim.position.y = -0.28;
    const upperRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.34, 0.075, 10, 32),
      this.imperialGoldMat
    );
    upperRim.rotation.x = Math.PI / 2;
    upperRim.position.y = 0.27;
    const velvet = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      rubyMat
    );
    velvet.position.y = -0.06;
    crown.add(band, lowerRim, upperRim, velvet);

    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.96, 4), this.imperialGoldMat);
      spike.position.set(Math.cos(a) * 1.28, 0.68, Math.sin(a) * 1.28);
      spike.rotation.y = -a;
      spike.rotation.z = -Math.cos(a) * 0.18;
      spike.rotation.x = Math.sin(a) * 0.18;
      const pearl = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), diamondMat);
      pearl.position.set(Math.cos(a) * 1.38, 1.22, Math.sin(a) * 1.38);
      crown.add(spike, pearl);
    }

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.05, 8, 40), this.imperialGoldMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -0.5;
    crown.add(halo);

    crown.position.set(0, 18, 0);
    this.sotaCrown = crown;
    this.scene.add(crown);
  }

  createHelixRibbonMesh(hexColor, phaseOffset = 0) {
    const pts = [];
    const turns = 3.5;
    const height = 28.0;
    const segs = 64;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const ang = t * Math.PI * 2 * turns + phaseOffset;
      const r = 4.8 * (1 - t * 0.42);
      pts.push(new THREE.Vector3(Math.cos(ang) * r, 0.8 + t * height, Math.sin(ang) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.075, 6, false);
    const mat = new THREE.MeshBasicMaterial({
      color: hexColor,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    return new THREE.Mesh(tubeGeo, mat);
  }

  // PLACE ALL 22+ VENDORS IN A MONUMENTAL DUAL-RING LAYOUT WITH ~54m BREATHING ROOM BETWEEN EVERY SHRINE!
  buildAll22DualRingAltars() {
    const vendors = this.data.vendors;
    const innerVendors = vendors.filter((v) => v.ring === 'inner');
    const outerVendors = vendors.filter((v) => v.ring !== 'inner');

    const innerR = this.data.worldConfig.innerRingRadius || 68;
    const outerR = this.data.worldConfig.outerRingRadius || 122;

    // Build 8 Sweeping Grand Marble Causeway Bridges spanning the 78m Mirror Starlight Lake!
    for (let i = 0; i < Math.max(8, innerVendors.length); i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / Math.max(8, innerVendors.length);
      const vid = innerVendors[i]?.id || `bridge-${i}`;
      const col = innerVendors[i]?.color || '#f0ca75';
      this.buildGrandCausewayBridge(a, 14.0, 39.8, vid, col);
    }

    // Shared High-Craft Sculpted Geometries across all 22 Cathedral Shrines!
    const steleOuterGeo = createSculptedSteleOuterFrameGeometry();
    const nicheFrameGeo = createSteleNicheFrameGeometry(4.06, 5.82, 0.25, 0.3);
    const cathedralArchGeo = createPointedArchGeometry(7.6, 5.2, 0.48, 0.65);
    const brazierUrnGeo = createSculptedBrazierGeometry();

    const placeVendorShrine = (vendor, ringIdx, totalInRing, radius, shrineScale) => {
      const angle =
        -Math.PI / 2 +
        (ringIdx * Math.PI * 2) / totalInRing +
        (vendor.ring === 'outer' ? Math.PI / totalInRing : 0);

      const ax = Math.cos(angle) * radius;
      const az = Math.sin(angle) * radius;

      const altarGroup = new THREE.Group();
      altarGroup.position.set(ax, 0, az);
      altarGroup.lookAt(0, 0, 0);
      altarGroup.scale.setScalar(shrineScale);

      // Soft Contact AO Shadow grounding bastion
      const altarAO = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 13.5), this.contactShadowMat);
      altarAO.rotation.x = -Math.PI / 2;
      altarAO.position.y = 0.02;
      altarGroup.add(altarAO);

      const factionGlowMat = new THREE.MeshStandardMaterial({
        color: vendor.color,
        emissive: vendor.color,
        emissiveIntensity: 1.25,
        roughness: 0.24,
        metalness: 0.45
      });

      // 3-Tier Octagonal Honed Basalt Bastion
      [
        { r: 5.5, h: 0.46, y: 0.23 },
        { r: 4.55, h: 0.46, y: 0.69 },
        { r: 3.7, h: 0.48, y: 1.16 }
      ].forEach((t, tIdx) => {
        const mesh = new THREE.Mesh(
          new THREE.CylinderGeometry(t.r * 0.97, t.r, t.h, 8),
          tIdx === 1 ? this.darkBasaltMat : this.cathedralStoneMat
        );
        mesh.position.y = t.y;
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        mesh.userData.vendorId = vendor.id;
        altarGroup.add(mesh);
        this.clickables.push(mesh);
      });

      // 6 Ceremonial Steps + Balustrades
      for (let s = 0; s < 6; s++) {
        const stepMesh = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.25, 0.56),
          this.cathedralStoneMat
        );
        stepMesh.position.set(0, 1.26 - s * 0.23, 2.9 + s * 0.44);
        stepMesh.receiveShadow = true;
        altarGroup.add(stepMesh);
      }
      [-1.45, 1.45].forEach((bx) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 2.85), this.darkBasaltMat);
        rail.position.set(bx, 0.92, 3.85);
        rail.rotation.x = 0.42;
        const post = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.94, 0.42),
          this.cathedralStoneMat
        );
        post.position.set(bx, 0.47, 5.15);
        const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), this.imperialGoldMat);
        cap.position.set(bx, 1.1, 5.15);
        altarGroup.add(rail, post, cap);
      });

      const topTrim = new THREE.Mesh(
        new THREE.TorusGeometry(3.65, 0.05, 8, 8),
        factionGlowMat
      );
      topTrim.rotation.x = Math.PI / 2;
      topTrim.rotation.z = Math.PI / 8;
      topTrim.position.y = 1.42;
      altarGroup.add(topTrim);

      // EXPANSIVE WORSHIP PIAZZA MAGIC CIRCLE (`radius = 12m` clear space holding 120+ kneeling devotees!)
      const worshipRuneDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(13.5, 13.5),
        new THREE.MeshBasicMaterial({
          map: createMagicCircleTexture(vendor.color),
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      worshipRuneDisc.rotation.x = -Math.PI / 2;
      worshipRuneDisc.position.set(0, 0.04, 10.2);
      altarGroup.add(worshipRuneDisc);

      // Stele Plinth & Sculpted Recessed Sacred Monolith Stele
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.9, 2.0), this.cathedralStoneMat);
      plinth.position.set(0, 1.84, -0.75);
      plinth.castShadow = true;
      plinth.userData.vendorId = vendor.id;
      altarGroup.add(plinth);
      this.clickables.push(plinth);

      const steleMonolith = new THREE.Mesh(
        steleOuterGeo,
        new THREE.MeshStandardMaterial({
          map: this.cathedralStoneMat.map,
          normalMap: this.cathedralStoneMat.normalMap,
          roughnessMap: this.cathedralStoneMat.roughnessMap,
          normalScale: new THREE.Vector2(1.05, 1.05),
          color: vendor.stoneTint || '#2a303d',
          roughness: 0.68,
          metalness: 0.22,
          envMapIntensity: 1.25
        })
      );
      steleMonolith.position.set(0, 2.25, -0.75);
      steleMonolith.castShadow = true;
      steleMonolith.userData.vendorId = vendor.id;
      altarGroup.add(steleMonolith);
      this.clickables.push(steleMonolith);

      const nicheFront = new THREE.Mesh(nicheFrameGeo, this.antiquedBronzeMat);
      nicheFront.position.set(0, 5.42, -0.75 + 0.64);
      const nicheBack = nicheFront.clone();
      nicheBack.position.set(0, 5.42, -0.75 - 0.64);
      altarGroup.add(nicheFront, nicheBack);

      const crestFinial = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        this.imperialGoldMat
      );
      crestFinial.scale.set(0.65, 1.9, 0.65);
      crestFinial.position.set(0, 10.35, -0.75);
      altarGroup.add(crestFinial);

      const pbr = generateSacredSteleTextures(vendor);
      const steleFaceMat = new THREE.MeshStandardMaterial({
        map: pbr.map,
        normalMap: pbr.normalMap,
        normalScale: new THREE.Vector2(1.75, 1.75),
        emissiveMap: pbr.emissiveMap,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.94,
        roughness: 0.56,
        metalness: 0.24,
        envMapIntensity: 1.25
      });

      const slabGeo = new THREE.PlaneGeometry(3.64, 5.4);
      const frontSlab = new THREE.Mesh(slabGeo, steleFaceMat);
      frontSlab.position.set(0, 5.42, -0.75 + 0.61);
      frontSlab.userData.vendorId = vendor.id;
      const backSlab = new THREE.Mesh(slabGeo, steleFaceMat);
      backSlab.rotation.y = Math.PI;
      backSlab.position.set(0, 5.42, -0.75 - 0.61);
      backSlab.userData.vendorId = vendor.id;
      altarGroup.add(frontSlab, backSlab);
      this.clickables.push(frontSlab, backSlab);

      // Cathedral Fluted Columns + Pointed Gothic Arch + Tapestry Banners
      const bannerTex = createTempleBannerTexture(vendor);
      const bannerMat = new THREE.MeshStandardMaterial({
        map: bannerTex,
        roughness: 0.72,
        side: THREE.DoubleSide
      });

      [-3.95, 3.95].forEach((cx, sideIdx) => {
        const col = buildClassicalColumn({
          radius: 0.31,
          height: 6.4,
          stoneMat: this.cathedralStoneMat,
          goldMat: this.imperialGoldMat,
          flutes: 14
        });
        col.position.set(cx, 1.4, -1.05);
        altarGroup.add(col);

        const bannerPivot = new THREE.Group();
        bannerPivot.position.set(cx + (sideIdx === 0 ? -0.58 : 0.58), 7.5, -0.7);
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 1.08, 6),
          this.imperialGoldMat
        );
        rod.rotation.z = Math.PI / 2;
        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 2.45, 1, 4), bannerMat);
        cloth.position.y = -1.25;
        bannerPivot.add(rod, cloth);
        this.banners.push({ pivot: bannerPivot, cloth, phase: ringIdx * 1.3 + sideIdx });
        altarGroup.add(bannerPivot);
      });

      const cathedralArch = new THREE.Mesh(cathedralArchGeo, this.cathedralStoneMat);
      cathedralArch.position.set(0, 7.25, -1.05);
      cathedralArch.castShadow = true;
      altarGroup.add(cathedralArch);

      // SIGNATURE PER-VENDOR ARCHITECTURAL MONUMENT (Distinct 3D landmark per AI vendor!)
      const sigMonument = buildVendorSignatureMonument(vendor, {
        stoneMat: this.cathedralStoneMat,
        darkMat: this.darkBasaltMat,
        goldMat: this.imperialGoldMat
      });
      altarGroup.add(sigMonument.group);
      sigMonument.animators.forEach((fn) => this.monumentAnimators.push(fn));

      // Dual Counter-Rotating Astrolabe Halo Behind Stele
      const haloGroup = new THREE.Group();
      haloGroup.position.set(0, 6.1, -1.35);
      for (let s = 0; s < 3; s++) {
        const seg = new THREE.Mesh(
          new THREE.TorusGeometry(3.45, 0.13, 6, 18, Math.PI * 0.48),
          this.darkBasaltMat
        );
        seg.rotation.z = (s * Math.PI * 2) / 3;
        haloGroup.add(seg);
      }
      const innerBrassHalo = new THREE.Mesh(
        new THREE.TorusGeometry(2.85, 0.05, 6, 36),
        this.imperialGoldMat
      );
      haloGroup.add(innerBrassHalo);
      altarGroup.add(haloGroup);

      const crownSigil = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({
          color: '#ffffff',
          emissive: vendor.color,
          emissiveIntensity: 1.85,
          roughness: 0.12,
          flatShading: true
        })
      );
      crownSigil.position.set(0, 11.4, -0.85);
      altarGroup.add(crownSigil);

      // Satirical-Sacred Altar Offering Table (GPU + 3-Stick Cyber-Censer + Gold Ingots + Merit Box)
      const tableGroup = new THREE.Group();
      tableGroup.position.set(0, 1.4, 1.38);
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.22, 1.12), this.cathedralStoneMat);
      tableTop.position.y = 0.68;
      const tableTrim = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.055, 1.18), this.imperialGoldMat);
      tableTrim.position.y = 0.78;
      [-0.98, 0.98].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.66, 0.88), this.darkBasaltMat);
        leg.position.set(lx, 0.33, 0);
        tableGroup.add(leg);
      });
      const miniGpu = this.createDetailedGPUMesh(0.68, vendor.color);
      miniGpu.position.set(-0.82, 1.02, 0.04);
      miniGpu.rotation.x = -0.32;
      const censer = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 0.26, 10), this.antiquedBronzeMat);
      censer.position.set(0, 0.92, 0.08);
      const ingot = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, 0.28), this.imperialGoldMat);
      ingot.position.set(0.84, 0.86, 0.08);
      tableGroup.add(tableTop, tableTrim, miniGpu, censer, ingot);
      altarGroup.add(tableGroup);

      // Twin Ornate Sculpted Bronze Temple Braziers with Volumetric FBM Shader Fire (no per-brazier PointLight for 60fps across 22 shrines!)
      const altarBraziers = [];
      [-3.65, 3.65].forEach((bx, bIdx) => {
        const bz = this.createOrnateBrazier(brazierUrnGeo, vendor.color, bIdx + ringIdx * 2);
        bz.group.position.set(bx, 0.92, 2.35);
        altarGroup.add(bz.group);
        this.braziers.push(bz);
        altarBraziers.push(bz);
      });

      // Radiant New-Model Miracle VFX Suite + 503/Lobotomy Storm Aura
      const miracleGroup = new THREE.Group();
      miracleGroup.visible = false;

      const outerBeamMat = createRadiantBeamShaderMaterial(vendor.color);
      const outerBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6, 4.4, 95, 28, 1, true),
        outerBeamMat
      );
      outerBeam.position.set(0, 47.5, -0.75);

      const coreBeamMat = createRadiantBeamShaderMaterial('#fde68a');
      const coreBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 1.4, 95, 20, 1, true),
        coreBeamMat
      );
      coreBeam.position.set(0, 47.5, -0.75);
      miracleGroup.add(outerBeam, coreBeam);

      const sunburstWheel = new THREE.Mesh(
        new THREE.PlaneGeometry(15.5, 15.5),
        new THREE.MeshBasicMaterial({
          map: createSunburstHaloTexture(vendor.color),
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      sunburstWheel.position.set(0, 5.9, -1.65);
      miracleGroup.add(sunburstWheel);

      const skyGateGroup = new THREE.Group();
      skyGateGroup.position.set(0, 34, -0.75);
      const skyRing1 = new THREE.Mesh(
        new THREE.PlaneGeometry(19.0, 19.0),
        new THREE.MeshBasicMaterial({
          map: createMagicCircleTexture('#fde68a'),
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      skyRing1.rotation.x = Math.PI / 2;
      skyGateGroup.add(skyRing1);
      miracleGroup.add(skyGateGroup);

      const helixGroup = new THREE.Group();
      helixGroup.position.set(0, 1.2, -0.75);
      const helixA = this.createHelixRibbonMesh('#fde68a', 0);
      const helixB = this.createHelixRibbonMesh(vendor.color, Math.PI);
      helixGroup.add(helixA, helixB);
      miracleGroup.add(helixGroup);

      altarGroup.add(miracleGroup);
      this.scene.add(altarGroup);

      const inwardDir = new THREE.Vector3(-Math.cos(angle), 0, -Math.sin(angle));
      const tangentDir = new THREE.Vector3(-inwardDir.z, 0, inwardDir.x);
      const steleWorldPos = new THREE.Vector3(
        ax - inwardDir.x * 0.75 * shrineScale,
        5.6 * shrineScale,
        az - inwardDir.z * 0.75 * shrineScale
      );
      const censerWorldPos = new THREE.Vector3(
        ax + inwardDir.x * 1.46 * shrineScale,
        2.9 * shrineScale,
        az + inwardDir.z * 1.46 * shrineScale
      );
      const brazierWorldPositions = [-3.65, 3.65].map(
        (bx) =>
          new THREE.Vector3(
            ax + (inwardDir.x * 2.35 + tangentDir.x * bx) * shrineScale,
            2.45 * shrineScale,
            az + (inwardDir.z * 2.35 + tangentDir.z * bx) * shrineScale
          )
      );

      const altarObj = {
        id: vendor.id,
        vendor,
        index: this.altarList.length,
        angle,
        ringRadius: radius,
        shrineScale,
        position: new THREE.Vector3(ax, 0, az),
        steleWorldPos,
        censerWorldPos,
        brazierWorldPositions,
        inwardDir,
        tangentDir,
        group: altarGroup,
        steleFaceMat,
        haloGroup,
        innerBrassHalo,
        crownSigil,
        worshipRuneDisc,
        altarBraziers,
        incenseTimer: Math.random() * 0.8,
        emberTimer: Math.random() * 0.5,
        miracleGroup,
        outerBeamMat,
        coreBeamMat,
        sunburstWheel,
        skyGateGroup,
        skyRing1,
        helixGroup,
        helixA,
        helixB,
        miracleTimer: 0,
        miracleMaxTime: 7.4,
        miracleScale: 1,
        curseTimer: 0,
        curseKind: null,
        labelAnchor: new THREE.Vector3(ax, 14.8 * shrineScale, az),
        crownAnchor: new THREE.Vector3(
          ax - inwardDir.x * 0.85 * shrineScale,
          13.6 * shrineScale,
          az - inwardDir.z * 0.85 * shrineScale
        )
      };

      this.altars.set(vendor.id, altarObj);
      this.altarList.push(altarObj);
    };

    // Place 8 Inner Arch-Deity Frontier Cathedrals (`scale 1.18` at `R = 68`)
    innerVendors.forEach((v, idx) =>
      placeVendorShrine(v, idx, innerVendors.length, innerR, 1.18)
    );
    // Place 14 Outer Sovereign Shrines (`scale 1.02` at `R = 122`)
    outerVendors.forEach((v, idx) =>
      placeVendorShrine(v, idx, outerVendors.length, outerR, 1.02)
    );
  }

  buildGrandCausewayBridge(angle, rStart, rEnd, vendorId, hexColor) {
    const length = rEnd - rStart;
    const midR = (rStart + rEnd) * 0.5;
    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(Math.cos(angle) * midR, 0, Math.sin(angle) * midR);
    bridgeGroup.rotation.y = -angle + Math.PI / 2;

    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.36, length), this.cathedralStoneMat);
    deck.position.y = 0.22;
    deck.receiveShadow = true;
    bridgeGroup.add(deck);

    const glowMat = new THREE.MeshStandardMaterial({
      color: hexColor,
      emissive: hexColor,
      emissiveIntensity: 0.9,
      roughness: 0.25
    });
    const conduit = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.38, length - 0.8), glowMat);
    conduit.position.y = 0.23;
    bridgeGroup.add(conduit);

    [-2.18, 2.18].forEach((sideX) => {
      const topRail = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.1, length * 0.88),
        this.imperialGoldMat
      );
      topRail.position.set(sideX, 0.92, 0);
      bridgeGroup.add(topRail);

      for (let p = 0; p < 6; p++) {
        const zOff = -length * 0.42 + p * (length * 0.168);
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.11, 0.72, 10),
          this.cathedralStoneMat
        );
        post.position.set(sideX, 0.56, zOff);
        bridgeGroup.add(post);

        if (p % 2 === 1) {
          const lamp = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.14, 0),
            new THREE.MeshBasicMaterial({ color: '#fde68a' })
          );
          lamp.position.set(sideX, 1.15, zOff);
          bridgeGroup.add(lamp);
        }
      }
    });

    this.scene.add(bridgeGroup);
    this.pathwayRunes.set(vendorId, { mat: glowMat, boostTimer: 0 });
  }

  createOrnateBrazier(urnGeo, hexColor, seed = 0) {
    const group = new THREE.Group();
    const urn = new THREE.Mesh(urnGeo, this.antiquedBronzeMat);
    const rimGold = new THREE.Mesh(
      new THREE.TorusGeometry(0.67, 0.04, 6, 20),
      this.imperialGoldMat
    );
    rimGold.rotation.x = Math.PI / 2;
    rimGold.position.y = 1.4;
    group.add(urn, rimGold);

    const flameMat = createVolumetricFlameMaterial(hexColor);
    flameMat.uniforms.uSeed.value = seed * 17.3;
    this.flameMaterials.push(flameMat);

    const flameGroup = new THREE.Group();
    flameGroup.position.y = 2.02;
    const fPlaneGeo = new THREE.PlaneGeometry(1.12, 1.52, 2, 6);
    for (let k = 0; k < 2; k++) {
      const fp = new THREE.Mesh(fPlaneGeo, flameMat);
      fp.rotation.y = (k * Math.PI) / 2;
      flameGroup.add(fp);
    }
    group.add(flameGroup);

    return { group, flameGroup, flameMat, seed, flameScale: 1.0 };
  }

  // SWEEPING OUTER PERIMETER CATHEDRAL COLONNADE ENCIRCLING THE ENTIRE 155m CITADEL!
  buildOuterSanctuaryArcadeRing() {
    const R = (this.data.worldConfig.islandRadius || 155) - 5.5;
    const segments = 14;
    const step = (Math.PI * 2) / segments;
    for (let i = 0; i < segments; i++) {
      const midA = -Math.PI / 2 + (i + 0.5) * step;
      const halfSpan = step * 0.34;
      const arcade = buildCurvedSanctuaryArcade({
        radius: R,
        startAngle: midA - halfSpan,
        endAngle: midA + halfSpan,
        bays: 3,
        stoneMat: this.cathedralStoneMat,
        darkStoneMat: this.darkBasaltMat,
        goldMat: this.imperialGoldMat
      });
      this.scene.add(arcade);
    }
  }

  // Live-refresh carved stone stele inscriptions across all 22 cathedrals when user switches ZH <-> EN!
  refreshSteleLanguageTextures() {
    this.altarList.forEach((altar) => {
      const pbr = generateSacredSteleTextures(altar.vendor);
      if (altar.steleFaceMat.map) altar.steleFaceMat.map.dispose();
      if (altar.steleFaceMat.normalMap) altar.steleFaceMat.normalMap.dispose();
      if (altar.steleFaceMat.emissiveMap) altar.steleFaceMat.emissiveMap.dispose();
      altar.steleFaceMat.map = pbr.map;
      altar.steleFaceMat.normalMap = pbr.normalMap;
      altar.steleFaceMat.emissiveMap = pbr.emissiveMap;
      altar.steleFaceMat.needsUpdate = true;
    });
  }

  // === SPECIAL WORLD EVENT VISUAL TRIGGERS ===
  triggerAltarMiracle(vendorId, beamScale = 1.5) {
    const altar = this.altars.get(vendorId);
    if (!altar) return;

    altar.miracleTimer = 7.4;
    altar.miracleMaxTime = 7.4;
    altar.miracleScale = beamScale;
    altar.curseTimer = 0;
    altar.miracleGroup.visible = true;
    altar.miracleGroup.children[0].scale.set(beamScale, 1, beamScale);
    altar.miracleGroup.children[1].scale.set(beamScale, 1, beamScale);

    // Move dynamic event highlight light to this cathedral
    this.eventLight.color.set(altar.vendor.color);
    this.eventLight.position.set(altar.position.x, 14, altar.position.z);
    this.eventLight.intensity = 6.5;

    const pathInfo = this.pathwayRunes.get(vendorId);
    if (pathInfo) pathInfo.boostTimer = 6.5;

    if (this.particles) {
      this.particles.triggerMiracleCascade(
        altar.position,
        altar.vendor.color,
        altar.vendor.secondaryColor,
        beamScale * 1.4
      );
    }

    [0, 0.3, 0.6].forEach((delay, wIdx) => {
      setTimeout(() => {
        const wave = new THREE.Mesh(
          new THREE.RingGeometry(2.0, 2.9, 64),
          new THREE.MeshBasicMaterial({
            color: wIdx === 1 ? '#fde68a' : altar.vendor.color,
            transparent: true,
            opacity: 0.55,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        wave.rotation.x = -Math.PI / 2;
        wave.position.copy(altar.position);
        wave.position.y = 0.22 + wIdx * 0.04;
        this.scene.add(wave);
        this.shockwaves.push({
          mesh: wave,
          age: 0,
          maxAge: 2.8,
          maxScale: (22 + wIdx * 5) * beamScale
        });
      }, delay * 1000);
    });
  }

  // 503 Outage Wrath (crimson lightning) or Secret Quantization Lobotomy (sickly green strobe)
  triggerAltarCurse(vendorId, kind = 'outage') {
    const altar = this.altars.get(vendorId);
    if (!altar) return;
    altar.curseTimer = 6.0;
    altar.curseKind = kind;
    const hex = kind === 'outage' ? '#ef4444' : '#84cc16';

    this.eventLight.color.set(hex);
    this.eventLight.position.set(altar.position.x, 12, altar.position.z);
    this.eventLight.intensity = 7.0;

    if (this.particles) {
      this.particles.triggerMiracleCascade(altar.position, hex, '#1e293b', 1.1);
    }

    const wave = new THREE.Mesh(
      new THREE.RingGeometry(2.0, 3.2, 48),
      new THREE.MeshBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    wave.rotation.x = -Math.PI / 2;
    wave.position.copy(altar.position);
    wave.position.y = 0.25;
    this.scene.add(wave);
    this.shockwaves.push({ mesh: wave, age: 0, maxAge: 2.2, maxScale: 18 });
  }

  // Grand Cathedral Bell Golden Soundwave expanding across ALL 155 meters of the Citadel!
  triggerSanctumBellWave() {
    [0, 0.45].forEach((delay, idx) => {
      setTimeout(() => {
        const wave = new THREE.Mesh(
          new THREE.RingGeometry(4.0, 5.8, 96),
          new THREE.MeshBasicMaterial({
            color: idx === 0 ? '#fde68a' : '#f59e0b',
            transparent: true,
            opacity: 0.72,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        wave.rotation.x = -Math.PI / 2;
        wave.position.set(0, 0.35 + idx * 0.08, 0);
        this.scene.add(wave);
        this.shockwaves.push({ mesh: wave, age: 0, maxAge: 4.5, maxScale: 34 });
      }, delay * 1000);
    });
  }

  // Twin Rival Theological Crusade Energy Arcs locking high above the citadel!
  triggerCrusadeBeam(vendorAId, vendorBId) {
    const a = this.altars.get(vendorAId);
    const b = this.altars.get(vendorBId);
    if (!a || !b) return;
    const mid = a.steleWorldPos.clone().lerp(b.steleWorldPos, 0.5);
    mid.y = 32;

    [
      [a.steleWorldPos, mid, a.vendor.color],
      [b.steleWorldPos, mid, b.vendor.color]
    ].forEach(([start, end, col]) => {
      const ctrl = start.clone().lerp(end, 0.5);
      ctrl.y += 14;
      const curve = new THREE.QuadraticBezierCurve3(start, ctrl, end);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.26, 6, false),
        new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      this.scene.add(tube);
      this.crusadeBeams.push({ mesh: tube, age: 0, maxAge: 6.5 });
    });
  }

  updateSotaCrownLeader(leaderVendorId, dt, elapsed) {
    if (!leaderVendorId || !this.sotaCrown) return;
    const targetAltar = this.altars.get(leaderVendorId);
    if (!targetAltar) return;

    if (!this.crownOwnerId) {
      this.crownOwnerId = leaderVendorId;
      this.sotaCrown.position.copy(targetAltar.crownAnchor);
    } else if (this.crownOwnerId !== leaderVendorId) {
      this.crownOwnerId = leaderVendorId;
      this.crownFlight = {
        start: this.sotaCrown.position.clone(),
        end: targetAltar.crownAnchor.clone(),
        t: 0,
        duration: 2.1
      };
    }

    if (this.crownFlight) {
      this.crownFlight.t += dt / this.crownFlight.duration;
      const t = Math.min(1, this.crownFlight.t);
      const ease = 1 - Math.pow(1 - t, 3);
      this.sotaCrown.position.lerpVectors(this.crownFlight.start, this.crownFlight.end, ease);
      this.sotaCrown.position.y += Math.sin(t * Math.PI) * 28.0;
      this.sotaCrown.rotation.y += dt * 7.2;
      this.sotaCrown.rotation.z = Math.sin(t * Math.PI) * 0.22;
      if (this.particles) this.particles.emitCrownTrail(this.sotaCrown.position);
      if (t >= 1) {
        this.crownFlight = null;
        this.sotaCrown.rotation.z = 0;
      }
    } else {
      this.sotaCrown.position.x = targetAltar.crownAnchor.x;
      this.sotaCrown.position.z = targetAltar.crownAnchor.z;
      this.sotaCrown.position.y = targetAltar.crownAnchor.y + Math.sin(elapsed * 2.2) * 0.3;
      this.sotaCrown.rotation.y += dt * 1.05;
    }
  }

  // EXPANSIVE CATHEDRAL PIAZZA SLOT LAYOUT: Easily holds 200+ kneeling pilgrims per altar in grand sweeping curved rows!
  getWorshipSlot(vendorId, slotIndex) {
    const altar = this.altars.get(vendorId);
    if (!altar) return new THREE.Vector3(0, 0, 0);

    let remaining = slotIndex;
    let row = 0;
    let rowCap = 9;
    while (remaining >= rowCap) {
      remaining -= rowCap;
      row++;
      rowCap = 9 + row * 4;
    }

    const arcSpread = Math.min(Math.PI * 0.92, 0.98 + row * 0.1);
    const frac = rowCap <= 1 ? 0 : remaining / (rowCap - 1) - 0.5;
    const localTheta = frac * arcSpread;

    // Wide sweeping concentric prayer rows stretching gracefully across the cathedral piazza!
    const distFromAltar = 7.4 * altar.shrineScale + row * 1.48;
    const dirX =
      altar.inwardDir.x * Math.cos(localTheta) - altar.inwardDir.z * Math.sin(localTheta);
    const dirZ =
      altar.inwardDir.x * Math.sin(localTheta) + altar.inwardDir.z * Math.cos(localTheta);

    const jitter = (((slotIndex * 37) % 11) - 5) * 0.04;
    return new THREE.Vector3(
      altar.position.x + dirX * (distFromAltar + jitter),
      0,
      altar.position.z + dirZ * (distFromAltar + jitter)
    );
  }

  update(dt, elapsed, followerCounts, leaderVendorId, cameraPos = null) {
    if (this.skyDomeMat) this.skyDomeMat.uniforms.uTime.value = elapsed;
    this.waterGlazeMat.uniforms.uTime.value = elapsed;
    this.cloudSeaMat1.uniforms.uTime.value = elapsed;
    this.cloudSeaMat2.uniforms.uTime.value = elapsed * 0.72 + 12.0;

    if (this.eventLight.intensity > 0.02) {
      this.eventLight.intensity = Math.max(0, this.eventLight.intensity - dt * 0.85);
    }

    this.celestialRings.forEach((cr) => {
      cr.group.rotation.y += cr.speed * dt;
    });
    this.distantCitadels.forEach((sp) => {
      sp.group.position.y = sp.baseY + Math.sin(elapsed * 0.35 + sp.phase) * 1.2;
    });
    this.portalRings.forEach((r) => {
      r.mesh.rotation.z += r.speed * dt;
    });

    if (this.centralRelicGroup) {
      this.centralRelicGroup.position.y = 18.2 + Math.sin(elapsed * 1.4) * 0.55;
      this.centralRelicGroup.rotation.y += dt * 0.36;
    }
    if (this.celestialSky) this.celestialSky.update(dt, elapsed);
    if (this.mascots) this.mascots.update(dt, elapsed, cameraPos);
    for (let i = 0; i < this.monumentAnimators.length; i++) {
      this.monumentAnimators[i](elapsed);
    }
    this.armillaryRings.forEach((ar, idx) => {
      if (idx === 0) ar.mesh.rotation.x += dt * 0.75;
      if (idx === 1) ar.mesh.rotation.y -= dt * 0.95;
      if (idx === 2) {
        ar.mesh.rotation.z += dt * 0.65;
        ar.mesh.rotation.x -= dt * 0.35;
      }
    });
    this.tokenCoins.forEach((c) => {
      const a = elapsed * 0.72 + c.phase;
      c.mesh.position.set(Math.cos(a) * 7.8, 5.2 + Math.sin(a * 2) * 0.45, Math.sin(a) * 7.8);
      c.mesh.rotation.y += dt * 2.5;
    });

    this.gpuFans.forEach((rotor) => {
      rotor.rotation.z -= dt * 13.0;
    });
    this.banners.forEach((b) => {
      b.cloth.rotation.x = Math.sin(elapsed * 1.8 + b.phase) * 0.08;
    });
    this.flameMaterials.forEach((fm) => {
      fm.uniforms.uTime.value = elapsed;
    });
    this.braziers.forEach((b) => {
      const flicker = 0.9 + 0.16 * Math.sin(elapsed * 10 + b.seed * 3.1);
      const s = b.flameScale;
      b.flameGroup.scale.set(s, s * flicker, s);
      b.flameMat.uniforms.uPower.value = Math.max(0.35, s);
    });

    this.pathwayRunes.forEach((pInfo) => {
      if (pInfo.boostTimer > 0) {
        pInfo.boostTimer = Math.max(0, pInfo.boostTimer - dt);
        pInfo.mat.emissiveIntensity = 0.9 + Math.sin(elapsed * 9) * 0.35 + 1.4 * (pInfo.boostTimer / 6.5);
      } else {
        pInfo.mat.emissiveIntensity = 0.9;
      }
    });

    this.updateSotaCrownLeader(leaderVendorId, dt, elapsed);

    this.altarList.forEach((altar) => {
      const count = (followerCounts && followerCounts[altar.id]) || 0;
      const isDesolate = count <= 3;
      const isLeader = altar.id === leaderVendorId;
      const faithBoost = Math.min(1.25, count * 0.015);

      altar.worshipRuneDisc.rotation.z += dt * (isDesolate ? 0.08 : 0.22 + faithBoost * 0.18);
      altar.haloGroup.rotation.z -= dt * (0.22 + (altar.miracleTimer > 0 ? 1.5 : 0));
      altar.innerBrassHalo.rotation.z += dt * (0.52 + (altar.miracleTimer > 0 ? 2.1 : 0));

      altar.crownSigil.visible = !(isLeader && !this.crownFlight);
      altar.crownSigil.rotation.y += dt * 1.2;
      altar.crownSigil.position.y = 11.4 + Math.sin(elapsed * 2.2 + altar.index) * 0.22;

      // Throttle micro-particles gracefully across 22 shrines so GPU pool stays abundant
      if (this.particles) {
        altar.incenseTimer -= dt;
        if (altar.incenseTimer <= 0) {
          altar.incenseTimer = 0.65 + Math.random() * 0.55;
          this.particles.emitIncenseSmoke(altar.censerWorldPos);
        }
        altar.emberTimer -= dt;
        if (altar.emberTimer <= 0) {
          altar.emberTimer = 0.48 + Math.random() * 0.4;
          const bPos = altar.brazierWorldPositions[Math.random() < 0.5 ? 0 : 1];
          this.particles.emitBrazierEmber(bPos, altar.vendor.color);
        }
      }

      if (altar.curseTimer > 0) {
        altar.curseTimer = Math.max(0, altar.curseTimer - dt);
        const strobe = Math.sin(elapsed * 28) > 0 ? 1.5 : 0.2;
        altar.steleFaceMat.emissive.set(altar.curseKind === 'outage' ? '#ef4444' : '#84cc16');
        altar.steleFaceMat.emissiveIntensity = strobe;
        if (altar.curseTimer <= 0) {
          altar.steleFaceMat.emissive.set('#ffffff');
        }
      } else if (altar.miracleTimer > 0) {
        altar.miracleTimer = Math.max(0, altar.miracleTimer - dt);
        const progress = 1 - altar.miracleTimer / altar.miracleMaxTime;
        const envelope =
          progress < 0.08
            ? progress / 0.08
            : Math.pow(Math.max(0, 1 - (progress - 0.08) / 0.92), 0.8);

        altar.outerBeamMat.uniforms.uTime.value = elapsed;
        altar.outerBeamMat.uniforms.uIntensity.value = envelope * 0.56;
        altar.coreBeamMat.uniforms.uTime.value = elapsed * 1.25;
        altar.coreBeamMat.uniforms.uIntensity.value = envelope * 0.62;

        altar.sunburstWheel.material.opacity = envelope * 0.66;
        altar.sunburstWheel.rotation.z += dt * 0.75;
        altar.sunburstWheel.scale.setScalar(0.65 + envelope * 0.45 * Math.min(1.3, altar.miracleScale));

        altar.skyRing1.material.opacity = envelope * 0.82;
        altar.skyRing1.rotation.z += dt * 0.85;
        altar.skyGateGroup.scale.setScalar(0.4 + Math.min(1.0, progress * 4.5) * Math.min(1.35, altar.miracleScale));

        altar.helixGroup.rotation.y -= dt * 3.4;
        altar.helixA.material.opacity = envelope * 0.78;
        altar.helixB.material.opacity = envelope * 0.72;
        altar.steleFaceMat.emissiveIntensity = 0.95 + envelope * 1.1;

        if (altar.miracleTimer <= 0) altar.miracleGroup.visible = false;
      } else {
        const breath = 0.08 * Math.sin(elapsed * 2.0 + altar.index);
        altar.steleFaceMat.emissiveIntensity = (isDesolate ? 0.55 : 0.9) + faithBoost * 0.2 + breath;
      }

      const fireScale = isDesolate ? 0.42 : 0.88 + Math.min(0.6, count * 0.012);
      altar.altarBraziers.forEach((bz) => {
        bz.flameScale += (fireScale - bz.flameScale) * Math.min(1, dt * 3.0);
      });
    });

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.age += dt;
      const t = sw.age / sw.maxAge;
      if (t >= 1) {
        this.scene.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        sw.mesh.material.dispose();
        this.shockwaves.splice(i, 1);
      } else {
        const ease = 1 - Math.pow(1 - t, 2.5);
        const s = 1 + ease * sw.maxScale;
        sw.mesh.scale.set(s, s, 1);
        sw.mesh.material.opacity = (1 - t) * 0.55;
      }
    }

    for (let i = this.crusadeBeams.length - 1; i >= 0; i--) {
      const cb = this.crusadeBeams[i];
      cb.age += dt;
      const t = cb.age / cb.maxAge;
      if (t >= 1) {
        this.scene.remove(cb.mesh);
        cb.mesh.geometry.dispose();
        cb.mesh.material.dispose();
        this.crusadeBeams.splice(i, 1);
      } else {
        cb.mesh.material.opacity = Math.sin(t * Math.PI) * 0.82;
      }
    }
  }
}
