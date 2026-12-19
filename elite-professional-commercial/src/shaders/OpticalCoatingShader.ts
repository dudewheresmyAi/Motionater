import { AdditiveBlending, ShaderMaterial } from "three";

/**
 * Multilayer anti-reflection coating: a faint green→magenta interference tint
 * that only appears at grazing angles, layered additively over the glass.
 */
export const createOpticalCoatingMaterial = () =>
  new ShaderMaterial({
    uniforms: {
      uIntensity: { value: 0.55 },
      uUv: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uIntensity;
      uniform float uUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        float facing = clamp(dot(normalize(vNormalV), normalize(vViewDir)), 0.0, 1.0);
        float fres = pow(1.0 - facing, 2.5);
        float r = length(vUv - 0.5) * 2.0;
        vec3 green = vec3(0.35, 0.95, 0.65);
        vec3 magenta = vec3(0.85, 0.35, 0.95);
        vec3 tint = mix(green, magenta, smoothstep(0.2, 1.0, r));
        float ring = smoothstep(0.55, 0.95, r) * (1.0 - smoothstep(0.95, 1.0, r));
        vec3 uv = vec3(0.66, 0.33, 0.97) * uUv * (0.25 + 0.75 * (1.0 - r));
        vec3 col = tint * (fres * 0.6 + ring * 0.12) * uIntensity + uv * 0.5;
        float a = max(max(col.r, col.g), col.b);
        gl_FragColor = vec4(col, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
