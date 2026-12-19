import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";

export const FONT_UI = "'Inter', 'SF Pro Display', system-ui, sans-serif";
export const FONT_BRAND = "'Cormorant Garamond', 'Times New Roman', serif";

/**
 * Blocks rendering until every typeface is decoded. Required so text drawn into
 * WebGL canvas textures (product branding) is identical on every frame/thread.
 */
export const useFontsReady = (): boolean => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("Loading fonts"));
  useEffect(() => {
    const faces = [
      "300 16px Inter",
      "400 16px Inter",
      "500 16px Inter",
      "600 16px Inter",
      "700 16px Inter",
      "400 16px 'Cormorant Garamond'",
      "500 16px 'Cormorant Garamond'",
      "italic 400 16px 'Cormorant Garamond'",
    ];
    Promise.all(faces.map((f) => document.fonts.load(f)))
      .then(() => document.fonts.ready)
      .then(() => {
        setReady(true);
        continueRender(handle);
      })
      .catch(() => {
        setReady(true);
        continueRender(handle);
      });
  }, [handle]);
  return ready;
};

/** Mode A production asset manifest. All paths relative to /public. */
export const ASSET_MANIFEST = {
  models: {
    analyzer: "models/elite-analyzer.glb",
    opticalHead: "models/optical-head.glb",
    stand: "models/acrylic-stand.glb",
    tablet: "models/tablet.glb",
  },
  branding: {
    lockup: "branding/elite-professional.svg",
    wordmark: "branding/elite-wordmark.svg",
  },
  scans: {
    white: "scans/white-light-scan.webp",
    uv: "scans/uv-light-scan.webp",
  },
  audio: {
    score: "audio/cinematic-score.wav",
    signature: "audio/brand-signature.wav",
    voiceOver: "audio/voice-over.wav",
  },
} as const;

export const asset = (path: string) => staticFile(path);
