import { Suspense, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Vector3 } from "three";
import { staticFile } from "remotion";
import { ProductBody, useBodyGeometry } from "./ProductBody";
import { RoseGoldTrim } from "./RoseGoldTrim";
import { ButtonCluster } from "./ButtonCluster";
import { ProductBranding } from "./ProductBranding";
import { WifiIndicator } from "./WifiIndicator";
import { OpticalHead } from "./OpticalHead";
import { createSpecularSweepMaterial } from "../shaders/SpecularSweepShader";
import { OVAL } from "./geometry";
import { ASSET_MANIFEST } from "../utils/assetLoader";
import type { AssetMode } from "../utils/constants";
import type { Vec3 } from "../utils/animation";

export type SweepState = {
  /** Position of the band along `dir` in product-local units (≈ −2..2). */
  pos: number;
  intensity: number;
  width?: number;
  dir?: Vec3;
};

export type AnalyzerProps = {
  position?: Vec3;
  rotation?: Vec3;
  scale?: number;
  separation?: number;
  white?: number[];
  uv?: number[];
  wifi?: number;
  sweep?: SweepState;
  assetMode?: AssetMode;
};

const OFF = [0, 0, 0, 0, 0, 0];

/** Travelling champagne highlight shell, conformed to the body. */
const SpecularSweep: React.FC<{ sweep: SweepState }> = ({ sweep }) => {
  const geometry = useBodyGeometry();
  const mat = useMemo(() => createSpecularSweepMaterial(), []);
  mat.uniforms.uPos.value = sweep.pos;
  mat.uniforms.uIntensity.value = sweep.intensity;
  mat.uniforms.uWidth.value = sweep.width ?? 0.06;
  if (sweep.dir) (mat.uniforms.uDir.value as Vector3).set(...sweep.dir).normalize();
  if (sweep.intensity <= 0.001) return null;
  return <mesh geometry={geometry} material={mat} scale={[1.004, 1.001, OVAL * 1.004]} renderOrder={5} />;
};

/** Mode A: manufacturer-supplied GLB replaces the procedural twin. */
const ProductionModel: React.FC = () => {
  const gltf = useLoader(GLTFLoader, staticFile(ASSET_MANIFEST.models.analyzer));
  const scene = useMemo(() => gltf.scene.clone(true), [gltf]);
  return <primitive object={scene} />;
};

/**
 * ELiTE professional — AI Smart Wireless Scalp Analyzer digital twin.
 * Local frame: handle along +Y, control face +Z, optical axis −Z.
 * Every animated property is a prop derived from the current frame.
 */
export const EliteAnalyzer: React.FC<AnalyzerProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  separation = 0,
  white = OFF,
  uv = OFF,
  wifi = 0,
  sweep,
  assetMode = "procedural",
}) => {
  if (assetMode === "production") {
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <Suspense fallback={null}>
          <ProductionModel />
        </Suspense>
      </group>
    );
  }
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ProductBody />
      <RoseGoldTrim />
      <ButtonCluster />
      <ProductBranding />
      <WifiIndicator level={wifi} />
      <OpticalHead separation={separation} white={white} uv={uv} />
      {sweep && <SpecularSweep sweep={sweep} />}
    </group>
  );
};
