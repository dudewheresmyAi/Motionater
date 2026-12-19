import { useMemo } from "react";
import { TorusGeometry } from "three";
import { ROSE_GOLD_BRUSHED } from "../materials/RoseGoldMaterial";
import { NECK_Y, OVAL, radiusAt } from "./geometry";

/** Polished rose-gold collar where the handle flows into the optical head. */
export const RoseGoldTrim: React.FC = () => {
  const r = radiusAt(NECK_Y);
  const geo = useMemo(() => new TorusGeometry(r - 0.0015, 0.0055, 16, 160), [r]);
  return (
    <mesh geometry={geo} position={[0, NECK_Y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, OVAL, 1]}>
      <meshPhysicalMaterial {...ROSE_GOLD_BRUSHED} />
    </mesh>
  );
};
