import { ROSE_GOLD } from "../materials/RoseGoldMaterial";
import { PEARL_WHITE } from "../materials/PearlWhiteMaterial";
import { LensAssembly } from "./LensAssembly";
import { LEDArray } from "./LEDArray";
import { HEAD_Y, LENS } from "./geometry";

export type OpticalState = {
  /** Detach distance along the real attachment axis (−Z), scene units. */
  separation: number;
  white: number[];
  uv: number[];
};

/** Detachable 50X optical head: housing, rose-gold bezel, LED face, lens. */
export const OpticalHead: React.FC<OpticalState> = ({ separation, white, uv }) => {
  const depth = LENS.faceZ - LENS.mountZ; // negative
  const avgW = white.reduce((a, b) => a + b, 0) / Math.max(1, white.length);
  const avgU = uv.reduce((a, b) => a + b, 0) / Math.max(1, uv.length);
  return (
    <group>
      {/* Bayonet mount on the body side — only visible when detached. */}
      <mesh position={[0, HEAD_Y, LENS.mountZ + 0.012]}>
        <torusGeometry args={[LENS.housingRadius * 0.78, 0.012, 12, 96]} />
        <meshPhysicalMaterial {...ROSE_GOLD} roughness={0.28} />
      </mesh>
      <mesh position={[0, HEAD_Y, LENS.mountZ + 0.02]}>
        <circleGeometry args={[LENS.housingRadius * 0.74, 64]} />
        <meshStandardMaterial color="#17181d" roughness={0.5} metalness={0.3} side={2} />
      </mesh>

      <group position={[0, HEAD_Y, -separation]}>
        {/* Pearl housing */}
        <mesh position={[0, 0, LENS.mountZ + depth / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[LENS.housingRadius, LENS.housingRadius * 0.93, Math.abs(depth), 96]} />
          <meshPhysicalMaterial {...PEARL_WHITE} />
        </mesh>
        {/* Rose-gold bezel */}
        <mesh position={[0, 0, LENS.faceZ + 0.004]}>
          <torusGeometry args={[LENS.housingRadius - 0.006, 0.014, 20, 128]} />
          <meshPhysicalMaterial {...ROSE_GOLD} />
        </mesh>
        {/* Gloss black LED face plate */}
        <mesh position={[0, 0, LENS.faceZ - 0.001]} rotation={[0, Math.PI, 0]}>
          <ringGeometry args={[LENS.glassRadius, LENS.housingRadius - 0.014, 96]} />
          <meshPhysicalMaterial color="#0a0a0d" roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <group position={[0, 0, LENS.faceZ - 0.004]}>
          <LEDArray white={white} uv={uv} />
        </group>
        {/* Inner rose-gold lens retaining ring */}
        <mesh position={[0, 0, LENS.faceZ - 0.003]}>
          <torusGeometry args={[LENS.glassRadius + 0.004, 0.006, 12, 96]} />
          <meshPhysicalMaterial {...ROSE_GOLD} />
        </mesh>
        <group position={[0, 0, LENS.faceZ]}>
          <LensAssembly white={avgW} uv={avgU} />
        </group>
      </group>
    </group>
  );
};
