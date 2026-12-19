import { useVideoConfig } from "remotion";

/**
 * Responsive layout primitives. Everything is designed on a 1080-tall landscape grid
 * and a 1080-wide portrait grid, then scaled by `u`.
 *  - 3840×2160 → u = 2
 *  - 1920×1080 → u = 1
 *  - 1080×1920 / 1080×1350 / 1080×1080 → u = 1 (compact layouts)
 */
export const useLayout = () => {
  const { width, height } = useVideoConfig();
  const aspect = width / height;
  const compact = aspect < 1.2;
  const portrait = aspect < 0.95;
  const u = compact ? width / 1080 : height / 1080;
  /** Safe-area padding. */
  const pad = (compact ? 80 : 120) * u;
  return { width, height, aspect, compact, portrait, u, pad };
};

export type Layout = ReturnType<typeof useLayout>;
