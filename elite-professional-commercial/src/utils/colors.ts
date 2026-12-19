export const COLORS = {
  obsidian: "#08090C",
  graphite: "#14151A",
  alabaster: "#F5F5F7",
  pearl: "#F7F5F2",
  roseGold: "#E2B49A",
  champagne: "#F4D8C3",
  cyan: "#38BDF8",
  uv: "#A855F7",
  coral: "#F87171",
  white: "#FFFFFF",
  /** Derived tones (not part of brand palette, used for depth only). */
  roseGoldDeep: "#B9826A",
  ink: "#1B1C21",
  inkSoft: "#6E6F78",
} as const;

/** Linear blend between two hex colours, returns rgb() string. */
export const mixHex = (a: string, b: string, t: number): string => {
  const pa = hexToRgb(a);
  const pb = hexToRgb(b);
  const k = Math.min(1, Math.max(0, t));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * k));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
};

export const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
};

export const withAlpha = (hex: string, alpha: number): string => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
