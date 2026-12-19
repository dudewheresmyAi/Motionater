import { CanvasTexture, SRGBColorSpace } from "three";
import { FONT_BRAND } from "./assetLoader";

const make = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  return { c, ctx };
};

/** Soft radial glow (used for LED bloom sprites). */
export const createGlowTexture = () => {
  const { c, ctx } = make(256, 256);
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.12, "rgba(255,255,255,0.75)");
  g.addColorStop(0.35, "rgba(255,255,255,0.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
};

/** Contact shadow falloff. */
export const createShadowTexture = () => {
  const { c, ctx } = make(256, 256);
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(0,0,0,0.55)");
  g.addColorStop(0.45, "rgba(0,0,0,0.22)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
};

/**
 * "ELiTE professional" handle mark, drawn as a metallic rose-gold print.
 * The texture is a placeholder for the approved vector wordmark (Mode A swaps it
 * for branding/elite-professional.svg rasterised at the same aspect).
 */
export const createBrandingTexture = (aspect: number) => {
  const W = 1024;
  const H = Math.round(W / aspect);
  const { c, ctx } = make(W, H);
  ctx.clearRect(0, 0, W, H);
  const grad = ctx.createLinearGradient(0, H * 0.2, W, H * 0.8);
  grad.addColorStop(0, "#C98F74");
  grad.addColorStop(0.45, "#F4D8C3");
  grad.addColorStop(0.6, "#E2B49A");
  grad.addColorStop(1, "#B9826A");
  ctx.fillStyle = grad;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  // Wordmark: "EL" + small-cap "i" + "TE".
  const big = H * 0.42;
  ctx.font = `500 ${big}px ${FONT_BRAND}`;
  const parts: Array<[string, number]> = [
    ["EL", big],
    ["i", big * 0.78],
    ["TE", big],
  ];
  const tracking = big * 0.06;
  let total = 0;
  for (const [s, size] of parts) {
    ctx.font = `500 ${size}px ${FONT_BRAND}`;
    total += ctx.measureText(s).width + tracking * s.length;
  }
  total -= tracking;
  let x = W / 2 - total / 2;
  const baseline = H * 0.56;
  ctx.textAlign = "left";
  for (const [s, size] of parts) {
    ctx.font = `500 ${size}px ${FONT_BRAND}`;
    for (const ch of s) {
      ctx.fillText(ch, x, baseline);
      x += ctx.measureText(ch).width + tracking;
    }
  }
  ctx.textAlign = "center";
  ctx.font = `italic 400 ${H * 0.19}px ${FONT_BRAND}`;
  ctx.fillText("professional", W / 2 + total * 0.12, H * 0.8);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
