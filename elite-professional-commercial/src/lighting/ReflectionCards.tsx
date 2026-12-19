import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import {
  BackSide,
  Color,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  WebGLRenderTarget,
} from "three";

export type EnvParams = {
  /** 0 = obsidian studio, 1 = warm alabaster studio. */
  mix: number;
  /** Travelling reflection card azimuth, −1..1 across the front arc. */
  cardPos: number;
  cardIntensity: number;
  /** Overall softbox gain. */
  key: number;
  /** Warm rose-gold grazing card gain. */
  warm: number;
};

const card = (w: number, h: number) => {
  const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(1, 1, 1) }));
  m.material.side = 2;
  return m;
};

/**
 * Virtual product studio rendered into a PMREM environment.
 * Reflection cards are real emissive geometry, so every highlight on the
 * rose gold and pearl polymer is physically motivated. Rebuilt only when
 * the (frame-derived) parameters change → deterministic per frame.
 */
const buildEnv = () => {
  const scene = new Scene();
  const dome = new Mesh(new SphereGeometry(50, 32, 16), new MeshBasicMaterial({ side: BackSide }));
  scene.add(dome);
  const top = card(16, 16);
  top.position.set(0, 11, 0);
  top.rotation.x = Math.PI / 2;
  const left = card(1.4, 16);
  left.position.set(-9, 1, 1);
  left.lookAt(0, 1, 0);
  const right = card(0.9, 16);
  right.position.set(9, 1, -2);
  right.lookAt(0, 1, 0);
  const warm = card(7, 2.2);
  warm.position.set(7, -1.5, 5);
  warm.lookAt(0, 0, 0);
  const front = card(18, 10);
  front.position.set(1.5, 4, 13);
  front.lookAt(0, 0, 0);
  const floor = card(60, 60);
  floor.position.set(0, -7, 0);
  floor.rotation.x = -Math.PI / 2;
  const sweep = card(0.7, 18);
  // Upper-left-front reflector: gives the control face its rose-gold glow.
  const reflector = card(5.5, 3.2);
  reflector.position.set(-5, 6.5, 7.5);
  reflector.lookAt(0, 0.8, 0);
  scene.add(top, left, right, warm, front, floor, sweep, reflector);
  return { scene, dome, top, left, right, warm, front, floor, sweep, reflector };
};

type EnvRig = ReturnType<typeof buildEnv>;

const setCol = (m: Mesh, r: number, g: number, b: number) => {
  (m.material as MeshBasicMaterial).color.setRGB(r, g, b);
};

const applyParams = (rig: EnvRig, p: EnvParams) => {
  const k = p.mix;
  const l = (a: number, b: number) => a + (b - a) * k;
  setCol(rig.dome, l(0.003, 0.5), l(0.003, 0.49), l(0.004, 0.47));
  setCol(rig.top, 1.7 * p.key * l(1, 1.6), 1.68 * p.key * l(1, 1.6), 1.64 * p.key * l(1, 1.6));
  setCol(rig.left, 2.4 * p.key, 2.35 * p.key, 2.3 * p.key);
  setCol(rig.right, 1.2 * p.key, 1.32 * p.key, 1.5 * p.key);
  setCol(rig.warm, 2.2 * p.warm, 1.55 * p.warm, 1.2 * p.warm);
  setCol(rig.front, l(0.5, 0.9) * p.key, l(0.4, 0.88) * p.key, l(0.33, 0.86) * p.key);
  setCol(rig.floor, l(0.002, 0.55), l(0.002, 0.54), l(0.002, 0.52));
  setCol(rig.reflector, 1.5 * p.key, 1.22 * p.key, 1.02 * p.key);
  const a = p.cardPos * Math.PI * 0.62;
  rig.sweep.position.set(Math.sin(a) * 8, 2, Math.cos(a) * 8);
  rig.sweep.lookAt(0, 0, 0);
  rig.sweep.rotateZ(0.32);
  const s = p.cardIntensity * 5;
  setCol(rig.sweep, s * 1.0, s * 0.92, s * 0.85);
};

export const StudioEnvironment: React.FC<{ params: EnvParams; intensity?: number }> = ({
  params,
  intensity = 1,
}) => {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const rig = useMemo(() => buildEnv(), []);
  const pmrem = useMemo(() => new PMREMGenerator(gl), [gl]);
  const current = useRef<WebGLRenderTarget | null>(null);
  const key = [params.mix, params.cardPos, params.cardIntensity, params.key, params.warm]
    .map((v) => v.toFixed(4))
    .join("|");

  useLayoutEffect(() => {
    applyParams(rig, params);
    const rt = pmrem.fromScene(rig.scene, 0, 0.1, 100, { size: 128 });
    const prev = current.current;
    current.current = rt;
    scene.environment = rt.texture;
    prev?.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, rig, pmrem, scene]);

  useLayoutEffect(() => {
    scene.environmentIntensity = intensity;
  }, [intensity, scene]);

  useEffect(
    () => () => {
      current.current?.dispose();
      pmrem.dispose();
    },
    [pmrem],
  );
  return null;
};
