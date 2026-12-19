import { useMemo } from "react";
import { ExtrudeGeometry } from "three";
import { ACRYLIC } from "../materials/AcrylicMaterial";
import { roundedRect } from "./geometry";
import type { Vec3 } from "../utils/animation";

/** Lean angle of the back plate (and of the resting product). */
export const STAND_LEAN = 0.31;
/** Product pose relative to the stand group when docked. */
export const STAND_REST: { position: Vec3; rotation: Vec3 } = {
  position: [0, 1.585, -0.13],
  rotation: [-STAND_LEAN, 0, 0],
};

const slab = (w: number, h: number, r: number, t: number) => {
  const g = new ExtrudeGeometry(roundedRect(w, h, r), {
    depth: t,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 4,
    curveSegments: 16,
  });
  g.translate(0, 0, -t / 2);
  g.computeVertexNormals();
  return g;
};

/** Transparent cast-acrylic display stand: base, reclined back plate, front cradle. */
export const AcrylicStand: React.FC<{ position?: Vec3; rotation?: Vec3; opacity?: number }> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  opacity = 1,
}) => {
  const base = useMemo(() => slab(1.25, 1.05, 0.12, 0.06), []);
  const back = useMemo(() => slab(0.95, 1.85, 0.1, 0.06), []);
  const lip = useMemo(() => slab(0.52, 0.17, 0.06, 0.05), []);
  if (opacity <= 0.001) return null;
  const mat = <meshPhysicalMaterial {...ACRYLIC} opacity={ACRYLIC.opacity * opacity} side={2} />;
  return (
    <group position={position} rotation={rotation}>
      {/* Base plate: lies flat, top surface at y = 0.06 */}
      <mesh geometry={base} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0.15]}>
        {mat}
      </mesh>
      {/* Reclined back plate */}
      <group position={[0, 0.06, 0.1]} rotation={[-STAND_LEAN, 0, 0]}>
        <mesh geometry={back} position={[0, 0.925, 0]}>
          {mat}
        </mesh>
      </group>
      {/* Front cradle lip */}
      <mesh geometry={lip} position={[0, 0.145, 0.6]}>
        {mat}
      </mesh>
    </group>
  );
};
