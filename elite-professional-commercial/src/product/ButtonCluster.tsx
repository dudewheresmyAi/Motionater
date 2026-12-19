import { useMemo } from "react";
import { ExtrudeGeometry, TorusGeometry } from "three";
import { ROSE_GOLD } from "../materials/RoseGoldMaterial";
import { PEARL_WHITE } from "../materials/PearlWhiteMaterial";
import { crossShape, frontZ, HEAD_Y } from "./geometry";

/** Rose-gold cross-shaped control cluster with pearl power key. */
export const ButtonCluster: React.FC = () => {
  const cross = useMemo(() => {
    const g = new ExtrudeGeometry(crossShape(0.155, 0.052), {
      depth: 0.026,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.011,
      bevelSegments: 6,
      curveSegments: 32,
    });
    g.computeVertexNormals();
    return g;
  }, []);
  const powerArc = useMemo(() => new TorusGeometry(0.019, 0.0035, 12, 48, Math.PI * 1.62), []);
  const z = frontZ(HEAD_Y) - 0.036;
  return (
    <group position={[0, HEAD_Y, z]}>
      <mesh geometry={cross}>
        <meshPhysicalMaterial {...ROSE_GOLD} />
      </mesh>
      {/* Centre power key */}
      <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.042, 0.044, 0.016, 48]} />
        <meshPhysicalMaterial {...PEARL_WHITE} />
      </mesh>
      <mesh geometry={powerArc} position={[0, -0.002, 0.059]} rotation={[0, 0, Math.PI / 2 + Math.PI * 0.19]}>
        <meshPhysicalMaterial {...ROSE_GOLD} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.012, 0.059]}>
        <boxGeometry args={[0.0065, 0.022, 0.004]} />
        <meshPhysicalMaterial {...ROSE_GOLD} roughness={0.3} />
      </mesh>
    </group>
  );
};
