import { FONT_UI } from "../utils/assetLoader";

/** Five-axis profile (one axis per analysis dimension). Values 0..1. */
export const RadarChart: React.FC<{ values: number[]; labels: string[]; p: number; size: number; u: number }> = ({
  values,
  labels,
  p,
  size,
  u,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2 - 46 * u;
  const pt = (i: number, k: number) => {
    const a = -Math.PI / 2 + (i / values.length) * Math.PI * 2;
    return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k];
  };
  const poly = values.map((v, i) => pt(i, v * p).join(",")).join(" ");
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {[0.33, 0.66, 1].map((k) => (
        <polygon key={k} points={values.map((_, i) => pt(i, k).join(",")).join(" ")} fill="none" stroke="rgba(27,28,33,0.1)" strokeWidth={1 * u} />
      ))}
      {values.map((_, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.22);
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(27,28,33,0.08)" strokeWidth={1 * u} />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontFamily={FONT_UI} fontSize={12 * u} fontWeight={500} fill="rgba(27,28,33,0.5)">
              {labels[i]}
            </text>
          </g>
        );
      })}
      <polygon points={poly} fill="rgba(226,180,154,0.22)" stroke="#D49A7E" strokeWidth={1.6 * u} strokeLinejoin="round" />
      {values.map((v, i) => {
        const [x, y] = pt(i, v * p);
        return <circle key={i} cx={x} cy={y} r={3.5 * u} fill="#C98F74" opacity={p} />;
      })}
    </svg>
  );
};
