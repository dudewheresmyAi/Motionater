import { useMemo } from "react";
import { AdditiveBlending, Color } from "three";
import { createGlowTexture } from "../utils/canvasTextures";
import { frontZ, WIFI_Y } from "./geometry";

/** Blue connectivity indicator. `level` 0..1 is frame-driven (breathing pulse). */
export const WifiIndicator: React.FC<{ level: number }> = ({ level }) => {
  const glow = useMemo(() => createGlowTexture(), []);
  const z = frontZ(WIFI_Y) + 0.001;
  const emissive = useMemo(() => new Color("#38BDF8"), []);
  return (
    <group position={[0, WIFI_Y, z]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.009, 0.034, 6, 16]} />
        <meshStandardMaterial
          color={level > 0.02 ? "#9fdcfb" : "#c9ccd2"}
          emissive={emissive}
          emissiveIntensity={level * 4}
          roughness={0.25}
        />
      </mesh>
      {level > 0.01 && (
        <sprite scale={[0.14 * (0.6 + level), 0.1 * (0.6 + level), 1]} position={[0, 0, 0.01]}>
          <spriteMaterial map={glow} color="#38BDF8" opacity={level * 0.85} transparent blending={AdditiveBlending} depthWrite={false} />
        </sprite>
      )}
    </group>
  );
};
