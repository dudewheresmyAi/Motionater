import { FONT_UI } from "../utils/assetLoader";
import { COPY } from "../utils/constants";

/**
 * Minimal tablet with the HotMac Intelligence app chrome.
 * `wake` 0..1 drives the display power-on; `connected` 0..1 the status chip.
 */
export const HotMacTablet: React.FC<{
  width: number;
  u: number;
  wake: number;
  connected: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width, u, wake, connected, children, style }) => {
  const height = width * 0.7;
  const bezel = 18 * u;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 46 * u,
        padding: bezel,
        background: "linear-gradient(145deg, #2a2b31 0%, #0f1013 60%, #1d1e23 100%)",
        boxShadow: `0 ${40 * u}px ${120 * u}px rgba(0,0,0,0.55), inset 0 0 0 ${1.5 * u}px rgba(255,255,255,0.08)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 30 * u,
          overflow: "hidden",
          background: "#0B0C10",
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: wake }}>
          {/* App bar */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 64 * u,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${28 * u}px`,
              fontFamily: FONT_UI,
              color: "#F5F5F7",
              zIndex: 3,
              background: "linear-gradient(180deg, rgba(11,12,16,0.92), rgba(11,12,16,0.55))",
              borderBottom: `${1 * u}px solid rgba(255,255,255,0.06)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 * u }}>
              <span style={{ fontWeight: 600, fontSize: 22 * u, letterSpacing: "-0.02em" }}>{COPY.app.split(" ")[0]}</span>
              <span style={{ fontWeight: 400, fontSize: 22 * u, letterSpacing: "-0.01em", opacity: 0.6 }}>
                {COPY.app.split(" ").slice(1).join(" ")}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10 * u,
                fontSize: 16 * u,
                fontWeight: 500,
                opacity: 0.3 + 0.7 * connected,
              }}
            >
              <span
                style={{
                  width: 9 * u,
                  height: 9 * u,
                  borderRadius: "50%",
                  background: connected > 0.5 ? "#38BDF8" : "#6E6F78",
                  boxShadow: connected > 0.5 ? `0 0 ${10 * u}px #38BDF8` : "none",
                }}
              />
              {connected > 0.5 ? "ELiTE · Connected" : "Searching…"}
            </div>
          </div>
          <div style={{ position: "absolute", inset: 0 }}>{children}</div>
        </div>
        {/* Glass reflection */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 38%)",
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
      </div>
    </div>
  );
};
