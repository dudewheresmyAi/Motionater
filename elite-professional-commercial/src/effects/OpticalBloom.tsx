/** Restrained highlight bloom / halation at a screen-space point. */
export const OpticalBloom: React.FC<{ x: number; y: number; size: number; color: string; intensity: number }> = ({
  x,
  y,
  size,
  color,
  intensity,
}) =>
  intensity <= 0.001 ? null : (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 65%)`,
        opacity: intensity,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
