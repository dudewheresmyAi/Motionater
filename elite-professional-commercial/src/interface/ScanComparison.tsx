import { FONT_UI } from "../utils/assetLoader";
import { ScalpImage } from "./ScalpImage";

/**
 * 50X white-light vs 50X UV comparison. A thin divider wipes between spectra
 * over the same field of view. `divider` is 0..1 across the frame.
 */
export const ScanComparison: React.FC<{ divider: number; u: number; labels: number; zoom?: number; zoomOrigin?: string }> = ({
  divider,
  u,
  labels,
  zoom = 1,
  zoomOrigin = "50% 50%",
}) => {
  const pct = divider * 100;
  const label = (title: string, sub: string, side: "left" | "right") => (
    <div
      style={{
        position: "absolute",
        top: 92 * u,
        [side]: 32 * u,
        fontFamily: FONT_UI,
        color: "#fff",
        textAlign: side,
        opacity: labels,
        textShadow: "0 1px 12px rgba(0,0,0,0.45)",
        zIndex: 2,
      }}
    >
      <div style={{ fontSize: 22 * u, fontWeight: 600, letterSpacing: "-0.01em" }}>{title}</div>
      <div style={{ fontSize: 15 * u, fontWeight: 400, opacity: 0.75, marginTop: 4 * u }}>{sub}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, scale: `${zoom}`, transformOrigin: zoomOrigin }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <ScalpImage mode="white" />
        </div>
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${pct}%)` }}>
          <ScalpImage mode="uv" />
        </div>
      </div>
      {/* Divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${pct}%`,
          width: Math.max(1, 1.5 * u),
          background: "rgba(255,255,255,0.9)",
          boxShadow: `0 0 ${12 * u}px rgba(255,255,255,0.6)`,
          opacity: labels,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 34 * u,
            height: 34 * u,
            translate: "-50% -50%",
            borderRadius: "50%",
            border: `${1.5 * u}px solid rgba(255,255,255,0.9)`,
            background: "rgba(10,10,14,0.35)",
            backdropFilter: "blur(6px)",
          }}
        />
      </div>
      {label("50X White Light", "Surface Visualization", "left")}
      {label("50X UV Light", "UV Visualization", "right")}
    </div>
  );
};
