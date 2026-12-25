import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// ============================================================================
// ARTISTIC CAMERA RENDER STYLES & POST-PROCESSING SHADER PASS (v8.0)
// 100% NaN-safe single-pass artistic post-processing placed right after
// UnrealBloomPass and before OutputPass:
//   - 'sacred'    : 🏛️ Sacred Realism (Default crisp PBR + gilded bloom)
//   - 'tiltshift' : 🔍 Tilt-Shift Miniature Diorama (Vertical DOF bokeh + vibrant toy-sandtable pop!)
//   - 'comic'     : 🎨 Cel-Comic Ink (Crisp Sobel ink outlines + cel tonal quantization matching 2.5D anime standees!)
// ============================================================================

export const RENDER_STYLES = [
  { id: 'sacred', icon: '🏛️', zhName: '神圣写实', enName: 'Sacred Realism' },
  { id: 'tiltshift', icon: '🔍', zhName: '移轴微缩', enName: 'Tilt-Shift Diorama' },
  { id: 'comic', icon: '🎨', zhName: '美漫描边', enName: 'Cel-Comic Ink' }
];

export function createArtisticStylePass() {
  const pass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMode: { value: 0 }, // 0 = sacred, 1 = tiltshift, 2 = comic
      uFocusY: { value: 0.50 },
      uBlurStrength: { value: 1.0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform int uMode;
      uniform float uFocusY;
      uniform float uBlurStrength;
      varying vec2 vUv;

      float luma(vec3 c) {
        return dot(c, vec3(0.299, 0.587, 0.114));
      }

      vec3 saturateColor(vec3 c, float amount) {
        float l = luma(c);
        return mix(vec3(l), c, amount);
      }

      void main() {
        vec4 base = texture2D(tDiffuse, vUv);
        vec3 col = clamp(base.rgb, 0.0, 12.0);

        if (uMode == 0) {
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        vec2 texel = 1.0 / max(uResolution, vec2(1.0));

        if (uMode == 1) {
          // 🔍 TILT-SHIFT MINIATURE DIORAMA:
          // Crisp focus band in the middle, silky miniature bokeh above & below,
          // plus subtle warm toy-tabletop saturation & vignette pop!
          float distFromFocus = abs(vUv.y - uFocusY);
          float blurAmt = smoothstep(0.11, 0.44, distFromFocus) * 4.4 * uBlurStrength;

          if (blurAmt > 0.02) {
            vec3 acc = col * 0.18;
            float wSum = 0.18;
            // 12-tap golden-angle circular bokeh disk
            vec2 dirs[12];
            dirs[0] = vec2(1.0, 0.0);
            dirs[1] = vec2(-1.0, 0.0);
            dirs[2] = vec2(0.0, 1.0);
            dirs[3] = vec2(0.0, -1.0);
            dirs[4] = vec2(0.707, 0.707);
            dirs[5] = vec2(-0.707, 0.707);
            dirs[6] = vec2(0.707, -0.707);
            dirs[7] = vec2(-0.707, -0.707);
            dirs[8] = vec2(0.5, 0.0);
            dirs[9] = vec2(-0.5, 0.0);
            dirs[10] = vec2(0.0, 0.5);
            dirs[11] = vec2(0.0, -0.5);
            for (int i = 0; i < 12; i++) {
              vec2 off = dirs[i] * texel * blurAmt * (i < 8 ? 1.85 : 0.9);
              vec3 s = clamp(texture2D(tDiffuse, clamp(vUv + off, 0.001, 0.999)).rgb, 0.0, 12.0);
              float w = i < 8 ? 0.065 : 0.075;
              acc += s * w;
              wSum += w;
            }
            col = acc / wSum;
          }

          // Miniature diorama color vibrancy & gentle sunny contrast
          col = saturateColor(col, 1.32);
          col = max(vec3(0.0), (col - 0.02) * 1.08);
          float vig = 1.0 - smoothstep(0.52, 1.05, length((vUv - 0.5) * vec2(1.3, 1.05)));
          col *= mix(0.84, 1.03, vig);
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        if (uMode == 2) {
          // 🎨 CEL-COMIC INK (Into the Spider-Verse / HD-2D Anime Cathedral!):
          // Clean Sobel ink edges + gentle cel tonal banding + vibrant comic palette
          vec2 px = texel * 1.35;
          vec3 tl = clamp(texture2D(tDiffuse, vUv + vec2(-px.x,  px.y)).rgb, 0.0, 4.0);
          vec3 tc = clamp(texture2D(tDiffuse, vUv + vec2(  0.0,  px.y)).rgb, 0.0, 4.0);
          vec3 tr = clamp(texture2D(tDiffuse, vUv + vec2( px.x,  px.y)).rgb, 0.0, 4.0);
          vec3 ml = clamp(texture2D(tDiffuse, vUv + vec2(-px.x,   0.0)).rgb, 0.0, 4.0);
          vec3 mr = clamp(texture2D(tDiffuse, vUv + vec2( px.x,   0.0)).rgb, 0.0, 4.0);
          vec3 bl = clamp(texture2D(tDiffuse, vUv + vec2(-px.x, -px.y)).rgb, 0.0, 4.0);
          vec3 bc = clamp(texture2D(tDiffuse, vUv + vec2(  0.0, -px.y)).rgb, 0.0, 4.0);
          vec3 br = clamp(texture2D(tDiffuse, vUv + vec2( px.x, -px.y)).rgb, 0.0, 4.0);

          vec3 gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
          vec3 gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
          float edge = length(gx) + length(gy);
          float ink = smoothstep(0.24, 0.58, edge);

          // Soft cel-shaded posterization preserving HDR highlights
          float lum = max(0.0001, luma(col));
          float bands = 7.0;
          float steppedLum = (floor(lum * bands + 0.35) + 0.28) / bands;
          vec3 celCol = col * mix(1.0, steppedLum / lum, 0.44);
          celCol = saturateColor(celCol, 1.26);

          // Subtle comic halftone screen dot accents in shadow areas
          vec2 dotGrid = fract(gl_FragCoord.xy * 0.22) - 0.5;
          float dotMask = smoothstep(0.22, 0.36, length(dotGrid));
          float shadowZone = 1.0 - smoothstep(0.08, 0.28, lum);
          celCol *= mix(1.0, 0.88 + 0.12 * dotMask, shadowZone * 0.55);

          // Deep indigo-obsidian comic ink lines
          vec3 inkColor = vec3(0.035, 0.028, 0.065);
          col = mix(celCol, inkColor, ink * 0.88);
          gl_FragColor = vec4(col, 1.0);
          return;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  pass.setStyleMode = (styleId) => {
    const idx = RENDER_STYLES.findIndex((s) => s.id === styleId);
    pass.uniforms.uMode.value = idx >= 0 ? idx : 0;
  };
  pass.setSize = (w, h) => {
    pass.uniforms.uResolution.value.set(Math.max(1, w), Math.max(1, h));
  };
  return pass;
}
