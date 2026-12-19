import { useCurrentFrame } from "remotion";
import { FONT_BRAND, FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { useLayout } from "../utils/layout";
import { COPY } from "../utils/constants";

const ROSE_GOLD_TEXT: React.CSSProperties = {
  backgroundImage: "linear-gradient(100deg, #B9826A 0%, #E2B49A 28%, #F4D8C3 46%, #E2B49A 62%, #C48D72 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

/**
 * ELiTE wordmark (placeholder recreation; swap for branding/elite-wordmark.svg
 * in production mode). `sheen` 0..1 moves a specular highlight through the type.
 */
export const EliteWordmark: React.FC<{ size: number; sheen?: number; showSub?: boolean }> = ({
  size,
  sheen = -1,
  showSub = true,
}) => {
  const sheenPos = -30 + sheen * 160;
  return (
    <div style={{ position: "relative", display: "inline-block", lineHeight: 1 }}>
      <div
        style={{
          fontFamily: FONT_BRAND,
          fontWeight: 500,
          fontSize: size,
          letterSpacing: "0.06em",
          ...ROSE_GOLD_TEXT,
          backgroundImage:
            sheen >= 0
              ? `linear-gradient(100deg, rgba(255,255,255,0) ${sheenPos - 12}%, rgba(255,246,236,0.95) ${sheenPos}%, rgba(255,255,255,0) ${sheenPos + 12}%), ${ROSE_GOLD_TEXT.backgroundImage}`
              : ROSE_GOLD_TEXT.backgroundImage,
        }}
      >
        EL<span style={{ fontSize: "0.8em" }}>i</span>TE
      </div>
      {showSub && (
        <div
          style={{
            fontFamily: FONT_BRAND,
            fontStyle: "italic",
            fontSize: size * 0.34,
            letterSpacing: "0.02em",
            marginTop: -size * 0.04,
            textAlign: "right",
            paddingRight: size * 0.08,
            ...ROSE_GOLD_TEXT,
          }}
        >
          professional
        </div>
      )}
    </div>
  );
};

/** Final three-stage lockup: identity → designation → campaign statement. */
export const BrandLockup: React.FC<{ start: number; align?: "left" | "center" }> = ({ start, align = "left" }) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const a = progress(frame, start, start + 40, "premiumReveal");
  const b = progress(frame, start + 26, start + 60, "premiumReveal");
  const c = progress(frame, start + 52, start + 90, "premiumReveal");
  const sheen = progress(frame, start + 20, start + 100, "cinematicGlide");
  return (
    <div style={{ textAlign: align, display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start" }}>
      <div
        style={{
          opacity: a,
          translate: `0 ${(1 - a) * 18 * u}px`,
          filter: `blur(${(1 - a) * 8 * u}px)`,
        }}
      >
        <EliteWordmark size={132 * u} sheen={sheen} />
      </div>
      <div
        style={{
          marginTop: 30 * u,
          fontFamily: FONT_UI,
          fontWeight: 500,
          fontSize: 26 * u,
          letterSpacing: "0.03em",
          color: "rgba(245,245,247,0.78)",
          opacity: b,
          translate: `0 ${(1 - b) * 12 * u}px`,
          whiteSpace: "nowrap",
        }}
      >
        {COPY.product}
      </div>
      <div
        style={{
          marginTop: 22 * u,
          width: 64 * u * b,
          height: Math.max(1, 1.5 * u),
          background: "linear-gradient(90deg, #E2B49A, rgba(226,180,154,0))",
          opacity: b,
        }}
      />
      <div
        style={{
          marginTop: 26 * u,
          fontFamily: FONT_UI,
          fontWeight: 600,
          fontSize: 54 * u,
          letterSpacing: "-0.035em",
          color: "#FFFFFF",
          opacity: c,
          translate: `0 ${(1 - c) * 16 * u}px`,
          filter: `blur(${(1 - c) * 6 * u}px)`,
          whiteSpace: "nowrap",
        }}
      >
        {COPY.close}
      </div>
    </div>
  );
};
