import { AdditiveBlending, Color, ShaderMaterial, Vector3 } from "three";

/**
 * Razor-thin travelling specular band, rendered on a shell over the product.
 * Simulates a moving strip light / reflection card raking across the surface.
 * Fully uniform-driven: callers set `uPos` from the current frame.
 */
export const createSpecularSweepMaterial = () =>
  new ShaderMaterial({
    uniforms: {
      uPos: { value: 0 },
      uWidth: { value: 0.08 },
      uIntensity: { value: 0 },
      uDir: { value: new Vector3(0.35, 1, 0).normalize() },
      uColor: { value: new Color("#F4D8C3") },
    },
    vertexShader: /* glsl */ `
      varying vec3 vObj;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vObj = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uPos;
      uniform float uWidth;
      uniform float uIntensity;
      uniform vec3 uDir;
      uniform vec3 uColor;
      varying vec3 vObj;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        float d = dot(vObj, uDir) - uPos;
        float core = exp(-pow(d / uWidth, 2.0));
        float halo = exp(-pow(d / (uWidth * 4.0), 2.0)) * 0.18;
        float facing = clamp(dot(normalize(vNormalV), normalize(vViewDir)), 0.0, 1.0);
        float rim = mix(0.35, 1.0, pow(1.0 - facing, 0.8));
        float a = (core + halo) * rim * uIntensity;
        gl_FragColor = vec4(uColor * a, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
