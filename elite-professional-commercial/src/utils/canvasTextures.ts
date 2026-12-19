import { CanvasTexture, SRGBColorSpace } from "three";
import { LOGO_MATRIX, LOGO_SUB_PATHS, LOGO_VIEWBOX, LOGO_WORD_BOTTOM, LOGO_WORD_PATHS } from "../branding/eliteLogo";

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
 * "ELiTE professional" handle mark: the supplied logo (vector-traced)
 * printed in metallic rose gold.
 */
export const createBrandingTexture = (aspect: number) => {
  const W = 1024;
  const H = Math.round(W / aspect);
  const { c, ctx } = make(W, H);
  ctx.clearRect(0, 0, W, H);
  // Supplied logo, traced to vectors. Fit ELiTE letters to ~40% of the band height.
  const [vx, vy, vw, vh] = LOGO_VIEWBOX;
  const s = (H * 0.4) / (LOGO_WORD_BOTTOM - vy);
  const ox = W / 2 - (vw * s) / 2;
  const oy = H * 0.5 - (vh * s) / 2;
  const grad = ctx.createLinearGradient(0, oy, 0, oy + vh * s);
  grad.addColorStop(0, "#F7DDC9");
  grad.addColorStop(0.38, "#E2B49A");
  grad.addColorStop(0.66, "#C38A6E");
  grad.addColorStop(1, "#E9C2A8");
  const [a, b, cc, d, e, f] = LOGO_MATRIX;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(s, s);
  ctx.translate(-vx, -vy);
  ctx.transform(a, b, cc, d, e, f);
  ctx.fillStyle = "#000";
  [...LOGO_WORD_PATHS, ...LOGO_SUB_PATHS].forEach((p) => ctx.fill(new Path2D(p)));
  ctx.restore();
  // Gradient applied in canvas space so it runs top→bottom across the lockup.
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "source-over";
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
