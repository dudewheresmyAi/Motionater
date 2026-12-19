/**
 * Master timeline — single source of truth for every frame range in the film.
 * All ranges are inclusive start / exclusive end.
 */
export const VIDEO_CONFIG = {
  id: "EliteProfessionalCommercial",
  width: 3840,
  height: 2160,
  fps: 60,
  durationInFrames: 1800,
  durationInSeconds: 30,
} as const;

export const SCENES = {
  reveal: { start: 0, duration: 240, end: 240 },
  optics: { start: 240, duration: 300, end: 540 },
  wirelessScan: { start: 540, duration: 360, end: 900 },
  diagnostics: { start: 900, duration: 420, end: 1320 },
  ergonomics: { start: 1320, duration: 300, end: 1620 },
  heroLockup: { start: 1620, duration: 180, end: 1800 },
} as const;

export type SceneKey = keyof typeof SCENES;

/**
 * Asset mode.
 *  - "procedural": Mode B — parametric digital twin, simulated UI, illustrative scans.
 *  - "production": Mode A — loads manufacturer GLB / approved scans from /public.
 * Switch to "production" only once every file in ASSET_MANIFEST is supplied.
 */
export type AssetMode = "procedural" | "production";
export const DEFAULT_ASSET_MODE: AssetMode = "procedural";

/** Approved copy. Edit here only after manufacturer/legal sign-off. */
export const COPY = {
  brand: "ELiTE",
  brandSub: "professional",
  product: "AI Smart Wireless Scalp Analyzer",
  open: ["Precision.", "Magnified."],
  close: "See Beyond the Surface.",
  optics: {
    magnification: { value: "50X", label: "HD Optical Magnification" },
    focus: { value: "0mm", label: "Auto-Focus" },
    sensor: { value: "720P", label: "CMOS Sensor" },
    illumination: "Dual-Spectrum Illumination",
    leds: "6 White LEDs · 6 UV LEDs",
  },
  connect: { title: "Connected. Instantly.", sub: "Wireless WiFi Connectivity" },
  app: "HotMac Intelligence",
  reveal: { title: "See what the eye cannot.", sub: "AI-Powered Scalp Analysis" },
  diagnostics: {
    title: ["Five dimensions.", "One clearer picture."],
    insights: "Personalized Insights.",
    care: "Tailored Care Recommendations.",
  },
  ergonomics: {
    weight: "Just 150g.",
    weightSub: "Designed for effortless handling.",
    battery: { value: "400mAh", label: "Rechargeable Battery" },
    port: { value: "USB Type-C", label: "Charging" },
    pills: ["150g Lightweight", "Wireless WiFi", "iOS & Android"],
  },
  disclaimer: {
    imagery: "Illustrative imagery · simulated analysis",
    data: "Demonstration data · not a medical diagnosis",
  },
} as const;
