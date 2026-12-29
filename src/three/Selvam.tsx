// Selvam anna: the reusable character, built from code primitives.
// Every pose, mood, colour and mouth shape is a prop, so any new scene can reuse him.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBox} from '@react-three/drei';
import {mouthAt, isSpeaking} from '../lipsync/lipsync';
import {checkTex, veshtiTex, skinRough, hairTex} from './textures';

export type Mood = 'neutral' | 'stressed' | 'sad' | 'happy';
type V3 = [number, number, number];

export type Pose = {
  lsh: V3; // left shoulder rotation
  lel: number; // left elbow bend (negative = forward)
  rsh: V3;
  rel: number;
  head: V3;
  torso: V3;
};

export const POSES: Record<string, Pose> = {
  idle: {lsh: [0, 0, 0.12], lel: -0.15, rsh: [0, 0, -0.12], rel: -0.15, head: [0, 0, 0], torso: [0, 0, 0]},
  phone: {lsh: [0, 0, 0.12], lel: -0.2, rsh: [-0.55, 0.15, -0.05], rel: -1.55, head: [0.32, -0.08, 0], torso: [0.05, 0, 0]},
  phoneBoth: {lsh: [-0.5, -0.2, 0.05], lel: -1.45, rsh: [-0.55, 0.2, -0.05], rel: -1.5, head: [0.3, 0, 0], torso: [0.06, 0, 0]},
  shrug: {lsh: [-0.25, 0, 0.55], lel: -1.3, rsh: [-0.55, 0.15, -0.05], rel: -1.55, head: [-0.05, 0.1, 0.06], torso: [0, 0, 0]},
  headInHands: {lsh: [-1.15, -0.35, 0.2], lel: -1.95, rsh: [-1.15, 0.35, -0.2], rel: -1.95, head: [0.35, 0, 0], torso: [0.18, 0, 0]},
  tea: {lsh: [-0.45, -0.1, 0.1], lel: -1.6, rsh: [-0.2, 0, -0.35], rel: -0.9, head: [0, 0.25, 0], torso: [0, 0.15, 0]},
  explain: {lsh: [0, 0, 0.12], lel: -0.3, rsh: [-0.5, 0.3, -0.3], rel: -1.2, head: [0, 0.2, 0.03], torso: [0, 0.12, 0]},
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const blendPose = (a: Pose, b: Pose, t: number): Pose => ({
  lsh: lerp3(a.lsh, b.lsh, t),
  lel: lerp(a.lel, b.lel, t),
  rsh: lerp3(a.rsh, b.rsh, t),
  rel: lerp(a.rel, b.rel, t),
  head: lerp3(a.head, b.head, t),
  torso: lerp3(a.torso, b.torso, t),
});

const C = {
  skin: '#8a5636',
  shirt: '#dcc08f',
  shirtLine: '#9b7744',
  shirtShade: '#c7a873',
  veshti: '',
  hair: '#15100c',
  grey: '#8b8580',
  lip: '#5a2e22',
  mouth: '#2a0f0c',
  white: '#f7f3ee',
  iris: '#2b1a10',
  sandal: '#5b3a22',
  checked: 1, // 1 = check shirt, 0 = plain
};
type Palette = typeof C;

const Skin: React.FC<{c?: string; dark?: boolean}> = ({c = C.skin, dark}) => (
  <meshPhysicalMaterial color={dark ? new THREE.Color(c).multiplyScalar(0.8) : c} roughness={0.55} roughnessMap={skinRough()} sheen={0.6} sheenColor={'#ffb38a'} sheenRoughness={0.6} clearcoat={0.04} />
);

const ShirtMat: React.FC<{P: Palette}> = ({P}) => {
  const map = P.checked ? checkTex(P.shirt, P.shirtLine) : null;
  return <meshStandardMaterial color={map ? '#ffffff' : P.shirt} map={map} roughness={0.88} />;
};

type Props = {
  frame: number; // absolute frame, for blinks, breath and lip sync
  pose?: Pose;
  mood?: Mood;
  look?: [number, number]; // eye direction x, y in -1..1
  phone?: boolean;
  phoneGlow?: number;
  tumbler?: boolean;
  talkOverride?: boolean; // force mouth movement off/on
  palette?: Partial<Palette>; // recolour for other characters
  moustache?: boolean;
  glasses?: boolean;
};

const Hand: React.FC<{side: 1 | -1; P: Palette; grip?: boolean}> = ({side, P, grip}) => (
  <group>
    <RoundedBox args={[0.085, 0.085, 0.042]} radius={0.018} smoothness={4} castShadow>
      <Skin c={P.skin} />
    </RoundedBox>
    {[-0.03, -0.01, 0.01, 0.03].map((x, i) => (
      <group key={i} position={[x, -0.045, 0]} rotation={[grip ? -1.1 : -0.25 - i * 0.05, 0, 0]}>
        <mesh position={[0, -0.022, 0]} castShadow>
          <capsuleGeometry args={[0.0095, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 4, 8]} />
          <Skin c={P.skin} />
        </mesh>
      </group>
    ))}
    <mesh position={[0.045 * side, 0.0, 0.018]} rotation={[0.5, 0, 0.7 * side]}>
      <capsuleGeometry args={[0.012, 0.035, 4, 8]} />
      <Skin c={P.skin} />
    </mesh>
  </group>
);

const Arm: React.FC<{side: 1 | -1; sh: V3; el: number; P: Palette; grip?: boolean; children?: React.ReactNode}> = ({side, sh, el, P, grip, children}) => (
  <group position={[0.27 * side, 1.33, 0]} rotation={sh}>
    <mesh castShadow>
      <sphereGeometry args={[0.085, 20, 20]} />
      <ShirtMat P={P} />
    </mesh>
    <mesh position={[0, -0.09, 0]} castShadow>
      <capsuleGeometry args={[0.078, 0.1, 6, 16]} />
      <ShirtMat P={P} />
    </mesh>
    <mesh position={[0, -0.155, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.073, 0.009, 8, 24]} />
      <meshStandardMaterial color={P.shirtShade} roughness={0.85} />
    </mesh>
    <mesh position={[0, -0.21, 0]} castShadow>
      <capsuleGeometry args={[0.054, 0.12, 6, 16]} />
      <Skin c={P.skin} />
    </mesh>
    <group position={[0, -0.3, 0]} rotation={[el, 0, 0]}>
      <mesh>
        <sphereGeometry args={[0.053, 16, 16]} />
        <Skin c={P.skin} />
      </mesh>
      <mesh position={[0, -0.12, 0]} castShadow>
        <capsuleGeometry args={[0.048, 0.17, 6, 16]} />
        <Skin c={P.skin} />
      </mesh>
      {side === 1 && (
        <group position={[0, -0.205, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.05, 0.011, 8, 24]} />
            <meshStandardMaterial color="#111" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.012, 24]} />
            <meshStandardMaterial color="#d9d4c7" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      )}
      <group position={[0, -0.29, 0.004]}>
        <Hand side={side} P={P} grip={grip} />
        {children}
      </group>
    </group>
  </group>
);

export const Selvam: React.FC<Props> = ({frame, pose = POSES.idle, mood = 'neutral', look = [0, 0], phone, phoneGlow = 0, tumbler, talkOverride, palette, moustache = true, glasses = true}) => {
  const P: Palette = {...C, ...palette};
  const talking = talkOverride ?? isSpeaking(frame);
  const m = talking ? mouthAt(frame) : {open: 0, wide: 0.5, round: 0};

  // Blink every ~3.3 s, 5 frames long, plus a double blink now and then.
  const bt = frame % 100;
  const blink = bt < 5 ? Math.sin((bt / 5) * Math.PI) : bt > 40 && bt < 45 && frame % 300 > 200 ? Math.sin(((bt - 40) / 5) * Math.PI) : 0;
  const lidTheta = lerp(mood === 'sad' ? 1.15 : mood === 'happy' ? 0.95 : 0.85, 1.95, blink);

  const breath = Math.sin(frame / 22) * 0.012;
  const nod = talking ? Math.sin(frame / 5) * 0.03 * m.open : 0;
  const sway = Math.sin(frame / 37) * 0.012;

  const brow = {neutral: [0, 0.0], stressed: [0.32, 0.012], sad: [0.38, -0.004], happy: [-0.12, 0.012]}[mood];
  const smile = mood === 'happy' ? 1 : mood === 'sad' ? -1 : mood === 'stressed' ? -0.4 : 0.2;
  const cheekLift = mood === 'happy' ? 0.012 : 0;

  const arcLen = Math.PI * (0.5 + Math.abs(smile) * 0.25);
  const lidGeo = useMemo(() => new THREE.SphereGeometry(0.05, 24, 12, 0, Math.PI * 2, 0, lidTheta), [Math.round(lidTheta * 50)]);
  const veshti = useMemo(() => veshtiTex(), []);
  const hair = useMemo(() => hairTex(), []);
  const plainLower = P.veshti !== '';

  return (
    <group rotation={[0, 0, sway]}>
      {/* feet in leather sandals */}
      {[1, -1].map((s) => (
        <group key={s} position={[0.1 * s, 0, 0.05]}>
          <RoundedBox args={[0.11, 0.025, 0.24]} radius={0.01} position={[0, 0.0125, 0]} castShadow>
            <meshStandardMaterial color={P.sandal} roughness={0.7} />
          </RoundedBox>
          <RoundedBox args={[0.09, 0.05, 0.2]} radius={0.024} position={[0, 0.045, 0.005]} castShadow>
            <Skin c={P.skin} />
          </RoundedBox>
          <mesh position={[0, 0.06, 0.03]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.045, 0.008, 6, 16, Math.PI]} />
            <meshStandardMaterial color={P.sandal} roughness={0.6} />
          </mesh>
        </group>
      ))}
      <group rotation={pose.torso}>
        {/* veshti with folds and zari border, or plain trousers for other characters */}
        <mesh position={[0, 0.47, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.215, 0.27, 0.86, 48, 1, true]} />
          <meshStandardMaterial color={plainLower ? P.veshti : '#ffffff'} map={plainLower ? null : veshti} roughness={0.92} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.07, 0.47, 0.232]} rotation={[0.065, 0, 0]}>
          <boxGeometry args={[0.03, 0.82, 0.012]} />
          <meshStandardMaterial color={plainLower ? P.veshti : '#ece6d8'} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.215, 0.022, 10, 40]} />
          <meshStandardMaterial color={plainLower ? P.veshti : '#efe9dc'} roughness={0.9} />
        </mesh>
        {/* shirt torso */}
        <group position={[0, 1.08, 0]} scale={[1.08, 1 + breath, 1.12]}>
          <mesh castShadow receiveShadow>
            <capsuleGeometry args={[0.22, 0.34, 10, 40]} />
            <ShirtMat P={P} />
          </mesh>
          <mesh position={[0, 0.02, 0.216]}>
            <boxGeometry args={[0.035, 0.52, 0.012]} />
            <meshStandardMaterial color={P.shirtShade} roughness={0.85} />
          </mesh>
          {[0.2, 0.08, -0.04, -0.16].map((y) => (
            <mesh key={y} position={[0, y, 0.226]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.004, 12]} />
              <meshStandardMaterial color="#f5f0e6" roughness={0.3} />
            </mesh>
          ))}
          {/* pocket with pen and clip */}
          <mesh position={[-0.11, 0.12, 0.2]} rotation={[0, -0.35, 0]}>
            <boxGeometry args={[0.1, 0.11, 0.01]} />
            <ShirtMat P={P} />
          </mesh>
          <mesh position={[-0.11, 0.175, 0.206]} rotation={[0, -0.35, 0]}>
            <boxGeometry args={[0.1, 0.012, 0.012]} />
            <meshStandardMaterial color={P.shirtShade} roughness={0.85} />
          </mesh>
          <mesh position={[-0.085, 0.19, 0.208]}>
            <cylinderGeometry args={[0.006, 0.006, 0.085, 8]} />
            <meshStandardMaterial color="#1d3d8f" roughness={0.35} />
          </mesh>
          <mesh position={[-0.085, 0.22, 0.216]}>
            <boxGeometry args={[0.005, 0.04, 0.004]} />
            <meshStandardMaterial color="#c0c4c8" metalness={1} roughness={0.2} />
          </mesh>
          {/* collar */}
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.06 * s, 0.3, 0.12]} rotation={[0.5, 0, 0.5 * s]}>
              <boxGeometry args={[0.12, 0.065, 0.014]} />
              <ShirtMat P={P} />
            </mesh>
          ))}
          <mesh position={[0, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.085, 0.018, 8, 28]} />
            <ShirtMat P={P} />
          </mesh>
          {/* reading glasses hanging on a cord */}
          {glasses && (
            <group position={[0, 0.06, 0.225]}>
              <mesh position={[0, 0.13, -0.02]} rotation={[0.15, 0, 0]}>
                <torusGeometry args={[0.12, 0.0025, 6, 32, Math.PI]} />
                <meshStandardMaterial color="#222" roughness={0.6} />
              </mesh>
              {[1, -1].map((s) => (
                <mesh key={s} position={[0.032 * s, 0, 0.005]}>
                  <torusGeometry args={[0.027, 0.004, 8, 24]} />
                  <meshStandardMaterial color="#3b2a1e" roughness={0.3} />
                </mesh>
              ))}
              <mesh position={[0, 0.006, 0.005]}>
                <boxGeometry args={[0.012, 0.004, 0.004]} />
                <meshStandardMaterial color="#3b2a1e" />
              </mesh>
            </group>
          )}
        </group>
        {/* neck */}
        <mesh position={[0, 1.43, 0]}>
          <cylinderGeometry args={[0.068, 0.078, 0.14, 24]} />
          <Skin c={P.skin} />
        </mesh>

        {/* arms */}
        <Arm side={1} sh={pose.lsh} el={pose.lel} P={P} grip={tumbler}>
          {tumbler && (
            <group position={[0, -0.03, 0.05]}>
              <mesh>
                <cylinderGeometry args={[0.035, 0.029, 0.1, 28]} />
                <meshStandardMaterial color="#cfd3d6" metalness={1} roughness={0.16} />
              </mesh>
              <mesh position={[0, 0.048, 0]}>
                <cylinderGeometry args={[0.032, 0.032, 0.004, 28]} />
                <meshStandardMaterial color="#a46a3a" roughness={0.3} />
              </mesh>
            </group>
          )}
        </Arm>
        <Arm side={-1} sh={pose.rsh} el={pose.rel} P={P} grip={phone}>
          {phone && (
            <group position={[0, -0.03, 0.03]} rotation={[-1.2, 0, 0]}>
              <RoundedBox args={[0.08, 0.16, 0.014]} radius={0.007}>
                <meshStandardMaterial color="#2a4a3a" roughness={0.6} />
              </RoundedBox>
              <mesh position={[0, 0, 0.0075]}>
                <planeGeometry args={[0.068, 0.142]} />
                <meshStandardMaterial color="#0d1b2a" emissive="#bff5ff" emissiveIntensity={0.4 + phoneGlow * 2.5} />
              </mesh>
            </group>
          )}
        </Arm>

        {/* head */}
        <group position={[0, 1.6, 0.01]} rotation={[pose.head[0] + nod, pose.head[1], pose.head[2]]}>
          <mesh castShadow scale={[1, 1.08, 0.98]}>
            <sphereGeometry args={[0.19, 64, 64]} />
            <Skin c={P.skin} />
          </mesh>
          {/* jaw and a soft double chin */}
          <mesh position={[0, -0.08, 0.03]} scale={[1, 0.7, 0.95]}>
            <sphereGeometry args={[0.165, 40, 40]} />
            <Skin c={P.skin} />
          </mesh>
          <mesh position={[0, -0.155, 0.06]} scale={[1.1, 0.55, 0.9]}>
            <sphereGeometry args={[0.1, 24, 24]} />
            <Skin c={P.skin} />
          </mesh>
          {/* cheekbones */}
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.095 * s, -0.03 + cheekLift, 0.125]} scale={[1, 0.8, 0.8]}>
              <sphereGeometry args={[0.06, 20, 20]} />
              <Skin c={P.skin} />
            </mesh>
          ))}
          {/* ears with inner fold */}
          {[1, -1].map((s) => (
            <group key={s} position={[0.185 * s, 0, -0.01]}>
              <mesh scale={[0.4, 1, 0.7]}>
                <sphereGeometry args={[0.05, 16, 16]} />
                <Skin c={P.skin} />
              </mesh>
              <mesh position={[0.012 * s, 0, 0.005]} scale={[0.25, 0.7, 0.45]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <Skin c={P.skin} dark />
              </mesh>
            </group>
          ))}
          {/* hair: textured cap, front volume, parting, back and grey temples */}
          <mesh position={[0, 0.03, -0.012]} rotation={[-0.25, 0, 0]}>
            <sphereGeometry args={[0.2, 48, 24, 0, Math.PI * 2, 0, 1.25]} />
            <meshStandardMaterial map={hair} roughness={0.7} color="#ffffff" />
          </mesh>
          <mesh position={[0.03, 0.17, 0.08]} rotation={[0.3, 0, -0.2]} scale={[1.3, 0.55, 0.9]}>
            <sphereGeometry args={[0.09, 24, 16]} />
            <meshStandardMaterial map={hair} roughness={0.7} color="#ffffff" />
          </mesh>
          <mesh position={[-0.06, 0.205, 0.07]} rotation={[0.3, 0, 0.1]}>
            <boxGeometry args={[0.003, 0.004, 0.12]} />
            <meshStandardMaterial color="#5a3a2a" />
          </mesh>
          <mesh position={[0, -0.01, -0.05]} scale={[1.02, 1.05, 0.9]}>
            <sphereGeometry args={[0.192, 32, 16, Math.PI * 0.62, Math.PI * 0.76, 0.4, 1.6]} />
            <meshStandardMaterial map={hair} roughness={0.75} color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.168 * s, 0.035, 0.03]} scale={[0.5, 1, 0.9]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color={P.grey} roughness={0.8} />
            </mesh>
          ))}
          {/* eyes with pupils, catch lights and soft bags */}
          {[1, -1].map((s) => (
            <group key={s} position={[0.068 * s, 0.025, 0.152]}>
              <mesh>
                <sphereGeometry args={[0.044, 28, 28]} />
                <meshPhysicalMaterial color={P.white} roughness={0.15} clearcoat={1} clearcoatRoughness={0.05} />
              </mesh>
              <mesh position={[look[0] * 0.012, look[1] * 0.01, 0.034]}>
                <sphereGeometry args={[0.024, 24, 24]} />
                <meshPhysicalMaterial color={P.iris} roughness={0.2} clearcoat={1} />
              </mesh>
              <mesh position={[look[0] * 0.013, look[1] * 0.011, 0.045]}>
                <sphereGeometry args={[0.012, 12, 12]} />
                <meshBasicMaterial color="#080404" />
              </mesh>
              <mesh position={[look[0] * 0.012 + 0.009, look[1] * 0.01 + 0.011, 0.055]}>
                <sphereGeometry args={[0.006, 8, 8]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              <mesh geometry={lidGeo} rotation={[0.25, 0, 0]}>
                <Skin c={P.skin} />
              </mesh>
              <mesh position={[0, -0.04, 0.012]} rotation={[0.2, 0, Math.PI]} scale={[1, 0.6, 1]}>
                <torusGeometry args={[0.035, 0.007, 8, 20, Math.PI]} />
                <Skin c={P.skin} dark />
              </mesh>
            </group>
          ))}
          {/* brows: two segments each for a natural arch */}
          {[1, -1].map((s) => (
            <group key={s} position={[0.07 * s, 0.094 + brow[1], 0.172]} rotation={[0.1, 0, -brow[0] * s]}>
              <RoundedBox args={[0.045, 0.02, 0.022]} radius={0.009} position={[-0.015 * s, 0, 0]}>
                <meshStandardMaterial map={hair} color="#ffffff" roughness={0.8} />
              </RoundedBox>
              <RoundedBox args={[0.04, 0.016, 0.02]} radius={0.007} position={[0.024 * s, -0.005, -0.004]} rotation={[0, 0, -0.25 * s]}>
                <meshStandardMaterial map={hair} color="#ffffff" roughness={0.8} />
              </RoundedBox>
            </group>
          ))}
          {/* nose with bridge and nostrils */}
          <mesh position={[0, 0.02, 0.18]} rotation={[-0.3, 0, 0]}>
            <capsuleGeometry args={[0.016, 0.05, 6, 12]} />
            <Skin c={P.skin} />
          </mesh>
          <mesh position={[0, -0.025, 0.19]} scale={[1.15, 0.9, 0.9]}>
            <sphereGeometry args={[0.035, 24, 24]} />
            <Skin c={P.skin} />
          </mesh>
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.016 * s, -0.045, 0.205]}>
              <sphereGeometry args={[0.008, 8, 8]} />
              <meshBasicMaterial color="#2a1408" />
            </mesh>
          ))}
          {/* smile lines */}
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.06 * s, -0.075, 0.172]} rotation={[0, 0, 0.35 * s]}>
              <capsuleGeometry args={[0.004, 0.05 + cheekLift, 4, 6]} />
              <Skin c={P.skin} dark />
            </mesh>
          ))}
          {/* full moustache: three tapered strokes per side */}
          {moustache &&
            [1, -1].map((s) => (
              <group key={s} position={[0, -0.068, 0.182]}>
                {[
                  {x: 0.018, r: 0.02, l: 0.035, rz: 0.15},
                  {x: 0.045, r: 0.017, l: 0.035, rz: 0.45},
                  {x: 0.068, r: 0.011, l: 0.03, rz: 0.85},
                ].map((p, i) => (
                  <mesh key={i} position={[p.x * s, -i * 0.007, -i * 0.006]} rotation={[0, 0.25 * s, (Math.PI / 2 + p.rz) * s]}>
                    <capsuleGeometry args={[p.r, p.l, 6, 12]} />
                    <meshStandardMaterial map={hair} color="#ffffff" roughness={0.85} />
                  </mesh>
                ))}
              </group>
            ))}
          {/* mouth */}
          <group position={[0, -0.105, 0.181]}>
            <mesh scale={[0.042 * (0.7 + m.wide * 0.6 - m.round * 0.3), 0.004 + m.open * 0.034, 0.02]}>
              <sphereGeometry args={[1, 24, 16]} />
              <meshStandardMaterial color={P.mouth} roughness={0.9} />
            </mesh>
            {m.open > 0.3 && (
              <mesh position={[0, 0.004 + m.open * 0.02, 0.012]} scale={[0.03, 0.006, 0.01]}>
                <sphereGeometry args={[1, 16, 8]} />
                <meshStandardMaterial color={P.white} roughness={0.3} />
              </mesh>
            )}
            {m.open > 0.5 && (
              <mesh position={[0, -0.006, 0.006]} scale={[0.02, 0.008, 0.01]}>
                <sphereGeometry args={[1, 12, 8]} />
                <meshStandardMaterial color="#a8444a" roughness={0.6} />
              </mesh>
            )}
            {m.open < 0.15 && (
              <mesh position={[0, smile >= 0 ? 0.026 : -0.03, 0.004]} rotation={[0, 0, smile >= 0 ? Math.PI + (Math.PI - arcLen) / 2 : (Math.PI - arcLen) / 2]}>
                <torusGeometry args={[0.032, 0.0055, 8, 24, arcLen]} />
                <meshStandardMaterial color={P.lip} roughness={0.7} />
              </mesh>
            )}
          </group>
          {/* lower lip */}
          <mesh position={[0, -0.125 - m.open * 0.02, 0.172]} scale={[1, 0.45, 0.6]}>
            <sphereGeometry args={[0.03, 16, 12]} />
            <meshStandardMaterial color={P.lip} roughness={0.55} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
