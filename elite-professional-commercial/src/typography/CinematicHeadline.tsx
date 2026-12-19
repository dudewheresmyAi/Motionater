import { useCurrentFrame } from "remotion";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { useLayout } from "../utils/layout";

export type HeadlineProps = {
  lines: readonly string[];
  start: number;
  /** Frame at which the headline exits (optional). */
  exit?: number;
  stagger?: number;
  duration?: number;
  /** Font size at u = 1. */
  size?: number;
  weight?: number;
  color?: string;
  align?: "left" | "center" | "right";
  lineHeight?: number;
  style?: React.CSSProperties;
};

/**
 * Editorial headline. Each line resolves through a masked vertical reveal,
 * soft opacity, focus resolution (blur → sharp) and tracking convergence.
 * No bounce, no overshoot.
 */
export const CinematicHeadline: React.FC<HeadlineProps> = ({
  lines,
  start,
  exit,
  stagger = 5,
  duration = 34,
  size = 104,
  weight = 600,
  color = "#FFFFFF",
  align = "left",
  lineHeight = 1.04,
  style,
}) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const out = exit !== undefined ? progress(frame, exit, exit + 22, "precisionExit") : 0;
  return (
    <div
      style={{
        fontFamily: FONT_UI,
        fontWeight: weight,
        fontSize: size * u,
        lineHeight,
        color,
        textAlign: align,
        opacity: 1 - out,
        translate: `0 ${-out * 14 * u}px`,
        filter: out > 0 ? `blur(${out * 6 * u}px)` : undefined,
        ...style,
      }}
    >
      {lines.map((line, i) => {
        const p = progress(frame, start + i * stagger, start + i * stagger + duration, "premiumReveal");
        const focus = progress(frame, start + i * stagger, start + i * stagger + duration * 0.8, "opticalFocus");
        return (
          <div key={line + i} style={{ overflow: "hidden", paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
            <div
              style={{
                translate: `0 ${(1 - p) * 0.62}em`,
                opacity: p,
                filter: `blur(${(1 - focus) * 10 * u}px)`,
                letterSpacing: `${-0.012 - 0.03 * p}em`,
                whiteSpace: "nowrap",
              }}
            >
              {line}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Secondary line: lighter weight, gentle fade/rise. */
export const SupportLine: React.FC<{
  text: string;
  start: number;
  exit?: number;
  size?: number;
  color?: string;
  align?: "left" | "center" | "right";
  style?: React.CSSProperties;
}> = ({ text, start, exit, size = 34, color = "rgba(255,255,255,0.72)", align = "left", style }) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const p = progress(frame, start, start + 30, "premiumReveal");
  const out = exit !== undefined ? progress(frame, exit, exit + 20, "precisionExit") : 0;
  return (
    <div
      style={{
        fontFamily: FONT_UI,
        fontWeight: 400,
        fontSize: size * u,
        letterSpacing: "-0.01em",
        color,
        textAlign: align,
        opacity: p * (1 - out),
        translate: `0 ${(1 - p) * 16 * u}px`,
        filter: `blur(${(1 - p) * 4 * u}px)`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </div>
  );
};
