import { useMemo } from "react";
import { Color, SphereGeometry } from "three";
import { LENS_BARREL, OPTICAL_GLASS } from "../materials/OpticalGlassMaterial";
import { createOpticalCoatingMaterial } from "../shaders/OpticalCoatingShader";
import { LENS } from "./geometry";

/** Multi-element 50X optic: convex front element, coated, with a deep internal barrel. */
export const LensAssembly: React.FC<{ white: number; uv: number }> = ({ white, uv }) => {
  const R = 0.3;
  const capTheta = Math.asin(LENS.glassRadius / R);
  const cap = useMemo(() => new SphereGeometry(R, 64, 16, 0, Math.PI * 2, 0, capTheta), [capTheta]);
  const coating = useMemo(() => createOpticalCoatingMaterial(), []);
  coating.uniforms.uUv.value = uv;
  const capH = R * (1 - Math.cos(capTheta));
  const chamber = useMemo(() => new Color(), []);
  chamber.setRGB(0.95 * white + 0.55 * uv, 0.93 * white + 0.25 * uv, 0.9 * white + 0.97 * uv);
  return (
    <group>
      {/* Internal barrel & element rings, visible through the glass. */}
      <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[LENS.glassRadius, LENS.glassRadius * 0.8, 0.1, 48, 1, true]} />
        <meshStandardMaterial {...LENS_BARREL} side={2} />
      </mesh>
      {[0.02, 0.05, 0.08].map((d, i) => (
        <mesh key={d} position={[0, 0, d]}>
          <torusGeometry args={[LENS.glassRadius * (0.92 - i * 0.12), 0.006, 10, 64]} />
          <meshStandardMaterial color="#1a1b22" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {/* Sensor / iris disc: picks up illumination colour. */}
      <mesh position={[0, 0, 0.095]}>
        <circleGeometry args={[LENS.glassRadius * 0.62, 48]} />
        <meshStandardMaterial
          color="#0d1020"
          emissive={chamber}
          emissiveIntensity={0.35}
          metalness={0.4}
          roughness={0.3}
          side={2}
        />
      </mesh>
      {/* Front element (convex cap facing −Z). */}
      <mesh geometry={cap} position={[0, 0, R - capH]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial {...OPTICAL_GLASS} />
      </mesh>
      <mesh geometry={cap} position={[0, 0, R - capH]} rotation={[-Math.PI / 2, 0, 0]} scale={1.002} material={coating} />
    </group>
  );
};
