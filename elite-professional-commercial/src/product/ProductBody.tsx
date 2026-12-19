import { useMemo } from "react";
import { CylinderGeometry, DoubleSide, LatheGeometry } from "three";
import { PEARL_WHITE, SEAM_POLYMER } from "../materials/PearlWhiteMaterial";
import { BODY_BOTTOM, bodyProfile, OVAL } from "./geometry";

/** Sculpted pearl-white wand body (lathe silhouette, oval cross-section). */
export const useBodyGeometry = () =>
  useMemo(() => {
    const g = new LatheGeometry(bodyProfile(), 128);
    g.computeVertexNormals();
    return g;
  }, []);

export const ProductBody: React.FC = () => {
  const geometry = useBodyGeometry();
  const port = useMemo(() => new CylinderGeometry(1, 1, 1, 32), []);
  return (
    <group>
      <mesh geometry={geometry} scale={[1, 1, OVAL]}>
        <meshPhysicalMaterial {...PEARL_WHITE} side={DoubleSide} />
      </mesh>
      {/* USB Type-C charging interface on the base. */}
      <group position={[0, BODY_BOTTOM + 0.004, 0]}>
        <mesh geometry={port} scale={[0.05, 0.02, 0.016]} position={[0, 0, 0]}>
          <meshPhysicalMaterial {...SEAM_POLYMER} />
        </mesh>
        <mesh position={[0.034, 0, 0]} scale={[0.016, 0.02, 0.016]} geometry={port}>
          <meshPhysicalMaterial {...SEAM_POLYMER} />
        </mesh>
        <mesh position={[-0.034, 0, 0]} scale={[0.016, 0.02, 0.016]} geometry={port}>
          <meshPhysicalMaterial {...SEAM_POLYMER} />
        </mesh>
        <mesh position={[0, -0.006, 0]} scale={[0.03, 0.012, 0.004]} geometry={port}>
          <meshStandardMaterial color="#8a8a90" metalness={1} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
};
