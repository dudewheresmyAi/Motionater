import { mixHex } from "../utils/colors";

export type LightRig = {
  /** 0 obsidian → 1 alabaster. */
  mix: number;
  keyLight: number;
  rim: number;
  warm: number;
  fill: number;
};

/**
 * Direct lights (diffuse modelling). Reflections come from StudioEnvironment;
 * these lights shape the pearl body: overhead softbox key, cool separation rim,
 * low rose-gold grazer and a negative-fill-friendly fill.
 */
export const StudioSoftbox: React.FC<LightRig> = ({ mix, keyLight, rim, warm, fill }) => (
  <>
    <ambientLight intensity={0.04 + mix * 0.12} color={mixHex("#20222a", "#fff8f2", mix)} />
    <directionalLight position={[2.5, 7, 4]} intensity={keyLight * (1.6 + mix * 0.6)} color="#fffaf4" />
    <directionalLight position={[-5, 2.5, -6]} intensity={rim * 1.4} color="#dce8ff" />
    <directionalLight position={[6, -0.8, 1.5]} intensity={warm * 1.3} color="#F4D8C3" />
    <directionalLight position={[-4, 0.5, 6]} intensity={fill * 0.25} color="#f5f1ec" />
  </>
);
