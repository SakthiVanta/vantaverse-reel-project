// Shared 3D stage: canvas, camera moves, lighting moods and the cinematic post pass.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Environment, Lightformer} from '@react-three/drei';
import {EffectComposer, Bloom, DepthOfField, Noise, Vignette, HueSaturation, BrightnessContrast, ToneMapping} from '@react-three/postprocessing';
import {ToneMappingMode, BlendFunction} from 'postprocessing';
import {useCurrentFrame, useVideoConfig} from 'remotion';

export type V3 = [number, number, number];
export type CamKey = {f: number; pos: V3; target: V3; fov?: number};

// Smooth ease for camera moves.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const noise1 = (x: number) => Math.sin(x * 1.7) * 0.5 + Math.sin(x * 3.1 + 1.3) * 0.3 + Math.sin(x * 5.3 + 2.1) * 0.2;

export const camAt = (keys: CamKey[], f: number) => {
  if (f <= keys[0].f) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (f >= a.f && f <= b.f) {
      const t = ease((f - a.f) / Math.max(1, b.f - a.f));
      const l = (x: number, y: number) => x + (y - x) * t;
      return {
        f,
        pos: [l(a.pos[0], b.pos[0]), l(a.pos[1], b.pos[1]), l(a.pos[2], b.pos[2])] as V3,
        target: [l(a.target[0], b.target[0]), l(a.target[1], b.target[1]), l(a.target[2], b.target[2])] as V3,
        fov: l(a.fov ?? 35, b.fov ?? 35),
      };
    }
  }
  return keys[keys.length - 1];
};

const CameraRig: React.FC<{keys: CamKey[]; shake: number}> = ({keys, shake}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();
  const k = camAt(keys, frame);
  const s = shake;
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(k.pos[0] + noise1(frame / 9) * 0.02 * s, k.pos[1] + noise1(frame / 11 + 4) * 0.015 * s, k.pos[2]);
  cam.fov = k.fov ?? 35;
  cam.updateProjectionMatrix();
  cam.lookAt(k.target[0] + noise1(frame / 13 + 8) * 0.01 * s, k.target[1] + noise1(frame / 10 + 2) * 0.01 * s, k.target[2]);
  return null;
};

export type Mood = 'dawn' | 'day' | 'afternoon' | 'night' | 'golden' | 'dusk';

const MOODS: Record<Mood, {sky: string; ground: string; sun: string; sunI: number; sunPos: V3; hemiI: number; fog: string; exposure: number}> = {
  dawn: {sky: '#f6c49b', ground: '#5a4a5e', sun: '#ffb070', sunI: 3.2, sunPos: [-10, 2.6, 6], hemiI: 0.85, fog: '#d9b8a6', exposure: 1.0},
  day: {sky: '#cfe4ff', ground: '#8a6a4a', sun: '#fff1d6', sunI: 3.6, sunPos: [8, 6, 5], hemiI: 1.05, fog: '#e7e2d6', exposure: 1.0},
  afternoon: {sky: '#ffe2b8', ground: '#7a4a32', sun: '#ffc27a', sunI: 5.0, sunPos: [-7, 3.2, 7], hemiI: 0.7, fog: '#e9cfa8', exposure: 1.05},
  night: {sky: '#1d2b4a', ground: '#0d0f18', sun: '#7aa0ff', sunI: 0.6, sunPos: [4, 6, 3], hemiI: 0.25, fog: '#0f1626', exposure: 1.1},
  golden: {sky: '#ffcf8f', ground: '#6b3f28', sun: '#ffa94d', sunI: 4.5, sunPos: [-9, 2.4, 6], hemiI: 0.8, fog: '#f2c08a', exposure: 1.05},
  dusk: {sky: '#7f6aa8', ground: '#2a2030', sun: '#ff8a5c', sunI: 2.2, sunPos: [-8, 2.5, 4], hemiI: 0.55, fog: '#6d5a7e', exposure: 1.05},
};

const Lights: React.FC<{mood: Mood; shadowSize: number}> = ({mood, shadowSize}) => {
  const m = MOODS[mood];
  return (
    <>
      <color attach="background" args={[m.fog]} />
      <fog attach="fog" args={[m.fog, 14, 60]} />
      <hemisphereLight args={[m.sky, m.ground, m.hemiI]} />
      <directionalLight
        castShadow
        position={m.sunPos}
        intensity={m.sunI}
        color={m.sun}
        shadow-mapSize={[4096, 4096]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-shadowSize}
        shadow-camera-right={shadowSize}
        shadow-camera-top={shadowSize}
        shadow-camera-bottom={-shadowSize}
        shadow-camera-far={80}
        shadow-radius={6}
      />
      {/* Local light-formers give soft, bounced "global illumination" reflections with no downloads. */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={mood === 'night' ? 0.4 : 2} color={m.sky} position={[0, 5, -6]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={mood === 'night' ? 0.2 : 1.2} color={m.sun} position={[-6, 2, 4]} rotation={[0, Math.PI / 2, 0]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={0.6} color={m.ground} position={[0, -3, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 12, 1]} />
      </Environment>
    </>
  );
};

type StageProps = {
  cam: CamKey[];
  mood: Mood;
  shake?: number;
  focus?: V3; // world point in focus
  focal?: number; // strength of depth of field, 0 = off
  saturation?: number; // -1..1
  bloom?: number;
  shadowSize?: number; // half-width of the sun's shadow area in metres
  children: React.ReactNode;
};

export const POST_ENABLED = true; // set false if a GPU struggles

export const Stage: React.FC<StageProps> = ({cam, mood, shake = 0, focus = [0, 1.5, 0], focal = 0.02, saturation = 0, bloom = 0.6, shadowSize = 8, children}) => {
  const {width, height} = useVideoConfig();
  const m = MOODS[mood];
  const focusVec = useMemo(() => new THREE.Vector3(...focus), [focus.join(',')]);
  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows="soft"
      dpr={1}
      camera={{fov: 35, near: 0.05, far: 200, position: cam[0].pos}}
      gl={{antialias: true, preserveDrawingBuffer: true, toneMappingExposure: m.exposure, outputColorSpace: THREE.SRGBColorSpace}}
    >
      <CameraRig keys={cam} shake={shake} />
      <Lights mood={mood} shadowSize={shadowSize} />
      {children}
      {POST_ENABLED && (
        <EffectComposer multisampling={4}>
          <DepthOfField target={focusVec} focalLength={focal} bokehScale={focal > 0 ? 5 : 0} />
          <Bloom intensity={bloom} luminanceThreshold={0.75} luminanceSmoothing={0.3} mipmapBlur />
          <HueSaturation saturation={saturation} />
          <BrightnessContrast brightness={0} contrast={0.08} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <Vignette eskil={false} offset={0.25} darkness={0.55} />
          <Noise opacity={0.05} blendFunction={BlendFunction.OVERLAY} />
        </EffectComposer>
      )}
    </ThreeCanvas>
  );
};

// Text on signboards and screens, drawn into a canvas texture.
export const useTextTexture = (lines: {text: string; size: number; color: string; weight?: number}[], bg: string, w = 1024, h = 256) =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const total = lines.reduce((a, l) => a + l.size * 1.15, 0);
    let y = (h - total) / 2;
    for (const l of lines) {
      g.font = `${l.weight ?? 800} ${l.size}px Inter, "Noto Sans Tamil", Arial, sans-serif`;
      g.fillStyle = l.color;
      g.textAlign = 'center';
      g.textBaseline = 'top';
      g.fillText(l.text, w / 2, y);
      y += l.size * 1.15;
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [JSON.stringify(lines), bg, w, h]);
