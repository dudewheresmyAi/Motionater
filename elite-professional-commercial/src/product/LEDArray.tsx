import { useMemo } from "react";
import { AdditiveBlending, Color } from "three";
import { createGlowTexture } from "../utils/canvasTextures";
import { LENS } from "./geometry";

export const LED_COUNT = { white: 6, uv: 6 } as const;
const WHITE = new Color("#FFF6E8");
const UV = new Color("#A855F7");

/**
 * Twelve individually addressable LEDs on the optical face: six white (even
 * indices) interleaved with six UV (odd indices), on a 30° pitch.
 */
export const LEDArray: React.FC<{ white: number[]; uv: number[] }> = ({ white, uv }) => {
  const glow = useMemo(() => createGlowTexture(), []);
  return (
    <group>
      {Array.from({ length: 12 }, (_, i) => {
        const isUv = i % 2 === 1;
        const level = isUv ? uv[(i - 1) / 2] ?? 0 : white[i / 2] ?? 0;
        const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const x = Math.cos(a) * LENS.ledRadius;
        const y = Math.sin(a) * LENS.ledRadius;
        const col = isUv ? UV : WHITE;
        return (
          <group key={i} position={[x, y, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0145, 0.0155, 0.008, 24]} />
              <meshStandardMaterial
                color={isUv ? "#d9d1e2" : "#efe5cf"}
                emissive={col}
                emissiveIntensity={level * 5}
                roughness={0.2}
                metalness={0}
              />
            </mesh>
            {level > 0.01 && (
              <sprite position={[0, 0, -0.012]} scale={[0.11 * level + 0.03, 0.11 * level + 0.03, 1]}>
                <spriteMaterial
                  map={glow}
                  color={col}
                  opacity={Math.min(1, level) * (isUv ? 0.9 : 0.75)}
                  transparent
                  blending={AdditiveBlending}
                  depthWrite={false}
                />
              </sprite>
            )}
          </group>
        );
      })}
    </group>
  );
};
