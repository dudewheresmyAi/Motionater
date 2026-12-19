import { useMemo } from "react";
import { CylinderGeometry } from "three";
import { createBrandingTexture } from "../utils/canvasTextures";
import { LOGO_Y, OVAL, radiusAt } from "./geometry";

/**
 * "ELiTE professional" mark, conformed to the handle surface (not a floating decal):
 * a cylindrical shell whose top/bottom radii follow the lathe silhouette.
 */
export const ProductBranding: React.FC = () => {
  const [y0, y1] = LOGO_Y;
  const theta = 1.55;
  const geo = useMemo(() => {
    const g = new CylinderGeometry(radiusAt(y1) + 0.0025, radiusAt(y0) + 0.0025, y1 - y0, 64, 1, true, -theta / 2, theta);
    return g;
  }, [y0, y1]);
  const map = useMemo(() => {
    const arc = ((radiusAt(y0) + radiusAt(y1)) / 2) * theta;
    return createBrandingTexture(arc / (y1 - y0));
  }, [y0, y1]);
  return (
    <mesh geometry={geo} position={[0, (y0 + y1) / 2, 0]} scale={[1, 1, OVAL]}>
      <meshPhysicalMaterial
        map={map}
        transparent
        alphaTest={0.02}
        metalness={0.55}
        roughness={0.3}
        clearcoat={0.4}
        envMapIntensity={1.3}
        polygonOffset
        polygonOffsetFactor={-4}
        polygonOffsetUnits={-4}
        depthWrite={false}
      />
    </mesh>
  );
};
