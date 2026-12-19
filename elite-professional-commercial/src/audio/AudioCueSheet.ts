/**
 * Frame-accurate sound-design cue sheet (60 fps, master timeline frames).
 * Shared by the Remotion mix (SoundDesign.tsx) and the procedural audio
 * generator (scripts/generate-audio.ts). Keep it import-free.
 */
export type Cue = { frame: number; file: string; volume: number; note: string };

export const FPS = 60;

const range = (n: number, f: (i: number) => Cue): Cue[] => Array.from({ length: n }, (_, i) => f(i));

export const CUES: Cue[] = [
  // Scene 01 — The Art of Precision
  { frame: 0, file: "sub-swell", volume: 0.85, note: "Sub-bass introduction from darkness" },
  { frame: 8, file: "shimmer", volume: 0.42, note: "Metallic shimmer on first bezel reflection" },
  { frame: 72, file: "glass-resonance", volume: 0.32, note: "Cut to button macro" },
  { frame: 126, file: "logo-tone", volume: 0.42, note: "Rack focus lands on ELiTE professional" },
  { frame: 176, file: "shimmer", volume: 0.22, note: "Headline resolves" },
  // Scene 02 — Engineered to See More
  { frame: 268, file: "mech-separate", volume: 0.55, note: "Optical head detaches" },
  ...range(3, (i) => ({ frame: 336 + i * 12, file: "ui-place", volume: 0.26, note: `Callout ${i + 1}` })),
  ...range(6, (i) => ({ frame: 436 + i * 4, file: `led-tick-${i + 1}`, volume: 0.3, note: `White LED ${i + 1}` })),
  { frame: 474, file: "spectral-sweep", volume: 0.4, note: "White → UV spectral transition" },
  { frame: 478, file: "led-uv", volume: 0.28, note: "UV array activation" },
  { frame: 500, file: "lens-rise", volume: 0.42, note: "Push toward glass" },
  { frame: 532, file: "lens-impact", volume: 0.55, note: "Lens fills frame" },
  // Scene 03 — The Invisible, Revealed
  { frame: 548, file: "connect-pulse", volume: 0.3, note: "WiFi indicator breath" },
  { frame: 558, file: "transmission", volume: 0.36, note: "Transmission arcs" },
  { frame: 610, file: "connect-confirm", volume: 0.4, note: "Connection established" },
  { frame: 640, file: "whoosh-push", volume: 0.38, note: "Push into tablet" },
  { frame: 762, file: "scan", volume: 0.34, note: "Scanning texture" },
  ...range(4, (i) => ({ frame: 784 + i * 12, file: "analysis-tone", volume: 0.24, note: `Area of interest ${i + 1}` })),
  { frame: 858, file: "data-morph", volume: 0.3, note: "Markers become data" },
  // Scene 04 — Intelligence, Beautifully Simplified
  ...range(5, (i) => ({ frame: 922 + i * 7, file: "ui-place", volume: 0.2, note: `Card ${i + 1} placed` })),
  ...range(5, (i) => ({ frame: 1018 + i * 18, file: `data-note-${i + 1}`, volume: 0.32, note: `Dimension ${i + 1} resolves` })),
  { frame: 1226, file: "summary-resolve", volume: 0.42, note: "Summary gauge resolves" },
  { frame: 1294, file: "whoosh-soft", volume: 0.3, note: "Gauge → optical head match cut" },
  // Scene 05 — Effortless by Design
  { frame: 1322, file: "air-move", volume: 0.32, note: "Weightless rotation" },
  { frame: 1410, file: "tactile-click", volume: 0.26, note: "Cut to USB-C detail" },
  { frame: 1512, file: "air-move", volume: 0.26, note: "Descent toward stand" },
  { frame: 1570, file: "acrylic-contact", volume: 0.55, note: "Docks into acrylic stand" },
  { frame: 1582, file: "transition-tone", volume: 0.32, note: "Studio falls to obsidian" },
  // Scene 06 — The Definitive Hero
  { frame: 1634, file: "shimmer", volume: 0.3, note: "Final reflection across handle" },
  { frame: 1664, file: "brand-signature", volume: 0.8, note: "Three-note sonic mnemonic" },
];

/** Score dynamics (volume automation keyframes, seconds → gain). */
export const SCORE_GAIN: Array<[number, number]> = [
  [0, 0.0],
  [0.6, 0.9],
  [26.8, 0.9],
  [27.4, 0.7],
  [30, 0.6],
];
