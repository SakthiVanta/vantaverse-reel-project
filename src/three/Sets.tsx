// Sets: Selvam's shop interior and the Coimbatore street, all from code geometry and procedural textures.
// Quality techniques used here: PBR materials (clear-coat paint, glass, chrome), GPU instancing for grass
// and background trees, emissive lights that glow at night, fog for depth.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBox, Instances, Instance} from '@react-three/drei';
import {useTextTexture} from './Stage';
import {floorTex, plasterTex, paintTex, woodTex, boxTex, facadeTex, skyTex} from './textures';
import {Selvam, POSES} from './Selvam';

const W = {
  cream: '#eadcb8',
  teal: '#2f6f6a',
  wood: '#6b4226',
  woodLight: '#8a5a36',
  steel: '#c9cdd1',
};

// Deterministic pseudo-random so every render is identical.
const rnd = (i: number) => {
  const s = Math.sin(i * 91.17 + 7.3) * 43758.5453;
  return s - Math.floor(s);
};

// Clear-coat car paint.
const Paint: React.FC<{color: string}> = ({color}) => <meshPhysicalMaterial color={color} roughness={0.35} metalness={0.3} clearcoat={1} clearcoatRoughness={0.08} />;

export const Motor: React.FC<{position: [number, number, number]; color: string; scale?: number}> = ({position, color, scale = 1}) => (
  <group position={position} scale={scale}>
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.11, 0.11, 0.26, 28]} />
      <Paint color={color} />
    </mesh>
    {[-0.09, -0.045, 0, 0.045, 0.09].map((x) => (
      <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.113, 0.007, 6, 28]} />
        <Paint color={color} />
      </mesh>
    ))}
    <mesh position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.07, 0.09, 0.04, 24]} />
      <meshStandardMaterial color="#555" metalness={0.6} roughness={0.4} />
    </mesh>
    <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.018, 0.018, 0.08, 12]} />
      <meshStandardMaterial color={W.steel} metalness={1} roughness={0.15} />
    </mesh>
    <RoundedBox args={[0.08, 0.05, 0.06]} radius={0.008} position={[-0.02, 0.12, 0]}>
      <meshStandardMaterial color="#222" roughness={0.5} />
    </RoundedBox>
    <RoundedBox args={[0.22, 0.04, 0.17]} radius={0.01} position={[0, -0.12, 0]}>
      <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
    </RoundedBox>
  </group>
);

// Backpacks, trolley cases and handbags for the bag shop.
const Bag: React.FC<{position: [number, number, number]; color: string; kind: number; scale?: number}> = ({position, color, kind, scale = 1}) => (
  <group position={position} scale={scale}>
    <RoundedBox args={kind === 1 ? [0.24, 0.34, 0.16] : kind === 2 ? [0.3, 0.2, 0.13] : [0.26, 0.28, 0.17]} radius={kind === 0 ? 0.08 : 0.035} castShadow>
      <meshPhysicalMaterial color={color} roughness={0.45} clearcoat={0.5} />
    </RoundedBox>
    <mesh position={[0, kind === 1 ? 0.19 : kind === 2 ? 0.1 : 0.15, 0]}>
      <torusGeometry args={[kind === 2 ? 0.09 : 0.05, 0.012, 8, 20, Math.PI]} />
      <meshStandardMaterial color="#222" roughness={0.6} />
    </mesh>
    <mesh position={[0, -0.03, kind === 2 ? 0.07 : 0.088]}>
      <boxGeometry args={[0.18, kind === 1 ? 0.22 : 0.09, 0.012]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
    <mesh position={[0, kind === 1 ? 0.085 : 0.02, kind === 2 ? 0.08 : 0.098]}>
      <boxGeometry args={[0.16, 0.008, 0.004]} />
      <meshStandardMaterial color="#d9d4c7" metalness={0.9} roughness={0.2} />
    </mesh>
  </group>
);

const LabelBox: React.FC<{position: [number, number, number]; size: [number, number, number]; label: string; tint?: string}> = ({position, size, label, tint}) => (
  <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial map={boxTex(label, tint)} roughness={0.85} />
  </mesh>
);

export const Clock: React.FC<{position: [number, number, number]; hours: number}> = ({position, hours}) => {
  const h = (hours % 12) / 12;
  const mins = hours % 1;
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.04, 48]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.021]}>
        <circleGeometry args={[0.215, 48]} />
        <meshStandardMaterial color="#f8f4ea" roughness={0.6} />
      </mesh>
      {Array.from({length: 12}).map((_, i) => (
        <mesh key={i} position={[Math.sin((i / 12) * Math.PI * 2) * 0.18, Math.cos((i / 12) * Math.PI * 2) * 0.18, 0.024]}>
          <circleGeometry args={[i % 3 === 0 ? 0.016 : 0.009, 8]} />
          <meshBasicMaterial color="#222" />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.03]} rotation={[0, 0, -h * Math.PI * 2]}>
        <planeGeometry args={[0.022, 0.24]} />
        <meshBasicMaterial color="#111" />
      </mesh>
      <mesh position={[0, 0, 0.032]} rotation={[0, 0, -mins * Math.PI * 2]}>
        <planeGeometry args={[0.014, 0.36]} />
        <meshBasicMaterial color="#111" />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <circleGeometry args={[0.018, 16]} />
        <meshBasicMaterial color="#b3261e" />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <circleGeometry args={[0.215, 48]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.08} roughness={0.05} clearcoat={1} />
      </mesh>
    </group>
  );
};

export const CounterPhone: React.FC<{position: [number, number, number]; glow: number; rotation?: [number, number, number]}> = ({position, glow, rotation = [-Math.PI / 2, 0, 0.3]}) => {
  const screen = useTextTexture(
    [
      {text: 'WhatsApp Business', size: 30, color: '#ffffff', weight: 800},
      {text: glow > 0.6 ? 'பதில் அனுப்பியாச்சு' : 'புது மெசேஜ்', size: 34, color: '#7fe3ff', weight: 700},
    ],
    '#0b2a22',
    256,
    512,
  );
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[0.085, 0.17, 0.012]} radius={0.007}>
        <meshStandardMaterial color="#2a4a3a" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0, 0.0068]}>
        <planeGeometry args={[0.074, 0.154]} />
        <meshStandardMaterial map={screen} emissiveMap={screen} emissive="#ffffff" emissiveIntensity={0.15 + glow * 1.6} />
      </mesh>
      {glow > 0.05 && <pointLight position={[0, 0, 0.15]} intensity={glow * 1.6} distance={1.6} color="#9fe8ff" />}
    </group>
  );
};

// A brass oil lamp (kuthuvilakku) with a flickering flame.
const Lamp: React.FC<{position: [number, number, number]; frame: number}> = ({position, frame}) => {
  const flicker = 0.85 + Math.sin(frame * 0.9) * 0.08 + Math.sin(frame * 2.3) * 0.05;
  return (
    <group position={position} scale={0.7}>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.04, 24]} />
        <meshStandardMaterial color="#c9973a" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.012, 0.018, 0.2, 12]} />
        <meshStandardMaterial color="#c9973a" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.06, 0.03, 0.03, 24]} />
        <meshStandardMaterial color="#c9973a" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0.045, 0.29, 0]} scale={[1, 1.6 * flicker, 1]}>
        <sphereGeometry args={[0.012, 10, 10]} />
        <meshBasicMaterial color="#ffd27a" toneMapped={false} />
      </mesh>
      <pointLight position={[0.045, 0.32, 0.05]} intensity={0.8 * flicker} distance={1.4} color="#ffb357" />
    </group>
  );
};

// Framed picture with a jasmine and marigold garland, common in Tamil shops.
const FramedPicture: React.FC<{position: [number, number, number]}> = ({position}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 320;
    const g = c.getContext('2d')!;
    const grd = g.createRadialGradient(128, 150, 10, 128, 160, 200);
    grd.addColorStop(0, '#ffe7a3');
    grd.addColorStop(0.5, '#e08a3a');
    grd.addColorStop(1, '#7a2b1f');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 320);
    g.fillStyle = 'rgba(80,25,15,0.85)';
    for (let i = 0; i < 6; i++) g.fillRect(70 + i * 6, 250 - i * 30, 116 - i * 12, 30);
    g.beginPath();
    g.arc(128, 75, 10, 0, Math.PI * 2);
    g.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <group position={position}>
      <RoundedBox args={[0.46, 0.56, 0.04]} radius={0.01}>
        <meshStandardMaterial color="#c9973a" metalness={0.8} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0, 0.022]}>
        <planeGeometry args={[0.38, 0.48]} />
        <meshStandardMaterial map={tex} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[0.38, 0.48]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.1} roughness={0.05} clearcoat={1} />
      </mesh>
      <Instances limit={30}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial roughness={0.8} />
        {Array.from({length: 26}).map((_, i) => {
          const a = Math.PI * 0.05 + (i / 25) * Math.PI * 0.9;
          return <Instance key={i} position={[Math.cos(a) * 0.25, -Math.sin(a) * 0.32 + 0.22, 0.05]} color={i % 3 === 0 ? '#fbfaf2' : '#f28c1a'} />;
        })}
      </Instances>
    </group>
  );
};

// Serial bulb string lights, a Tamil Nadu shop-front staple at night.
const SerialLights: React.FC<{from: [number, number, number]; to: [number, number, number]; frame: number; on: boolean; count?: number}> = ({from, to, frame, on, count = 28}) => {
  const colors = ['#ff4d4d', '#ffd84d', '#4dff88', '#4dc3ff', '#ff7af5'];
  return (
    <Instances limit={count}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial toneMapped={false} />
      {Array.from({length: count}).map((_, i) => {
        const t = i / (count - 1);
        const sag = Math.sin(t * Math.PI) * 0.18;
        const c = colors[(i + Math.floor(frame / 6)) % colors.length];
        return <Instance key={i} position={[from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - sag, from[2] + (to[2] - from[2]) * t]} color={on ? c : '#333'} />;
      })}
    </Instances>
  );
};

type ShopProps = {
  time?: 'day' | 'afternoon' | 'night' | 'golden';
  clockHours?: number;
  phoneGlow?: number;
  showPhoneOnCounter?: boolean;
  fanAngle?: number;
  shaft?: number; // sun shaft strength
  frame?: number;
};

export const Shop: React.FC<ShopProps> = ({time = 'day', clockHours = 11, phoneGlow = 0, showPhoneOnCounter = false, fanAngle = 0, shaft = 0.5, frame = 0}) => {
  const night = time === 'night';
  const sign = useTextTexture(
    [
      {text: 'BALA BAGS', size: 100, color: '#fff4d6'},
      {text: 'School  •  Travel  •  Handbags  •  Madurai', size: 34, color: '#ffd27a', weight: 600},
    ],
    '#7a1f2b',
    1024,
    256,
  );
  const calendar = useTextTexture(
    [
      {text: 'JANUARY', size: 54, color: '#b3261e'},
      {text: '2027', size: 90, color: '#b3261e'},
      {text: 'PONGAL SEASON', size: 30, color: '#333', weight: 700},
    ],
    '#fff6e0',
    512,
    512,
  );
  const board = useTextTexture(
    [
      {text: "TODAY'S RATE", size: 56, color: '#ffffff'},
      {text: 'School bag ..... 650', size: 40, color: '#f4f0d0', weight: 600},
      {text: 'Handbag ........ 850', size: 40, color: '#f4f0d0', weight: 600},
      {text: 'Trolley ...... 2,400', size: 40, color: '#f4f0d0', weight: 600},
    ],
    '#1f2a24',
    512,
    384,
  );
  const shelfItems = useMemo(() => {
    const colors = ['#c2185b', '#1565c0', '#00897b', '#e65100', '#5e35b1', '#263238'];
    const labels = ['1HP MOTOR', 'PVC VALVE', 'STARTER', 'BEARING', 'COUPLING', 'IMPELLER'];
    const out: {x: number; y: number; c: string; kind: number; s: number; label: string}[] = [];
    let i = 0;
    for (const y of [0.82, 1.4, 1.98]) {
      for (let x = -1.75; x <= 1.75; x += 0.42) {
        i++;
        out.push({x: x + (rnd(i) - 0.5) * 0.06, y, c: colors[i % colors.length], kind: rnd(i * 3) > 0.45 ? 0 : 1, s: 0.8 + rnd(i * 7) * 0.35, label: labels[i % labels.length]});
      }
    }
    return out;
  }, []);
  const dust = useMemo(() => Array.from({length: 90}).map((_, i) => ({x: -1.4 + rnd(i) * 1.8, y: 0.4 + rnd(i * 2) * 2.4, z: 0.4 + rnd(i * 3) * 2.2, s: 0.6 + rnd(i * 5), p: rnd(i * 7) * 100})), []);

  const floor = floorTex([4, 5]);
  const wallTex = plasterTex(W.cream, [2, 1], 'back');
  const sideTex = plasterTex(W.cream, [2, 1.4], 'side');
  const dado = paintTex(W.teal, [3, 1]);
  const dadoSide = paintTex(W.teal, [2.5, 1]);
  const wood = woodTex(W.wood, [2, 1]);
  const woodL = woodTex(W.woodLight, [3, 0.2]);
  const woodPanel = woodTex(W.woodLight, [1, 1]);

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 10]} />
        <meshStandardMaterial map={floor} roughness={0.42} metalness={0.05} />
      </mesh>
      {/* back wall: plaster above, painted dado below */}
      <mesh position={[0, 2.1, -1.6]} receiveShadow>
        <boxGeometry args={[4.6, 2.4, 0.1]} />
        <meshStandardMaterial map={wallTex} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.45, -1.58]} receiveShadow>
        <boxGeometry args={[4.6, 0.9, 0.12]} />
        <meshStandardMaterial map={dado} roughness={0.45} />
      </mesh>
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh position={[2.3 * s, 1.65, 0.5]} receiveShadow>
            <boxGeometry args={[0.1, 3.3, 4.4]} />
            <meshStandardMaterial map={sideTex} roughness={0.92} />
          </mesh>
          <mesh position={[2.28 * s, 0.45, 0.5]}>
            <boxGeometry args={[0.1, 0.9, 4.4]} />
            <meshStandardMaterial map={dadoSide} roughness={0.45} />
          </mesh>
        </group>
      ))}
      {/* ceiling with wooden beams */}
      <mesh position={[0, 3.3, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.6, 4.4]} />
        <meshStandardMaterial map={plasterTex('#d8c8a6', [2, 2], 'ceil')} roughness={0.95} side={THREE.DoubleSide} />
      </mesh>
      {[-0.8, 0.4, 1.6].map((z) => (
        <mesh key={z} position={[0, 3.22, z]} castShadow>
          <boxGeometry args={[4.6, 0.14, 0.16]} />
          <meshStandardMaterial map={wood} roughness={0.8} />
        </mesh>
      ))}
      {/* ceiling fan */}
      <group position={[0, 3.05, 0.6]} rotation={[0, fanAngle, 0]}>
        <mesh>
          <cylinderGeometry args={[0.09, 0.09, 0.08, 20]} />
          <meshStandardMaterial color="#5c4a3a" metalness={0.4} roughness={0.4} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0.05, (i / 3) * Math.PI * 2, 0]} position={[0, -0.02, 0]}>
            <boxGeometry args={[1.3, 0.01, 0.13]} />
            <meshStandardMaterial color="#6e5642" roughness={0.6} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 3.17, 0.6]}>
        <cylinderGeometry args={[0.015, 0.015, 0.2, 8]} />
        <meshStandardMaterial color="#444" />
      </mesh>
      {/* wiring and a switch board */}
      {[2.95, 3.0].map((y) => (
        <mesh key={y} position={[0, y, -1.54]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.006, 0.006, 4.5, 6]} />
          <meshStandardMaterial color="#e8e4da" roughness={0.6} />
        </mesh>
      ))}
      <RoundedBox args={[0.18, 0.12, 0.03]} radius={0.01} position={[-1.9, 1.3, -1.53]}>
        <meshStandardMaterial color="#f2f0ea" roughness={0.4} />
      </RoundedBox>

      {/* shelves on back wall */}
      {[0.82, 1.4, 1.98].map((y) => (
        <group key={y}>
          <mesh position={[0, y, -1.36]} castShadow receiveShadow>
            <boxGeometry args={[4.1, 0.05, 0.42]} />
            <meshStandardMaterial map={woodL} roughness={0.7} />
          </mesh>
          {[-2.0, 0, 2.0].map((x) => (
            <mesh key={x} position={[x, y - 0.12, -1.4]}>
              <boxGeometry args={[0.04, 0.24, 0.3]} />
              <meshStandardMaterial color="#3a2a1a" roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
      {shelfItems.map((it, i) => {
        const kind = (i * 7) % 3;
        const half = kind === 1 ? 0.17 : kind === 2 ? 0.1 : 0.14;
        return <Bag key={i} position={[it.x, it.y + 0.025 + half * it.s, -1.34]} color={it.c} kind={kind} scale={it.s} />;
      })}
      <FramedPicture position={[0, 2.68, -1.53]} />
      <Lamp position={[-0.55, 2.0, -1.32]} frame={frame} />
      {/* trolley cases standing along the left wall */}
      {[-0.9, -0.45, 0, 0.45].map((z, i) => (
        <Bag key={z} position={[-2.0, 0.34, z]} color={['#1565c0', '#c2185b', '#263238', '#00897b'][i]} kind={1} scale={1.9} />
      ))}
      {/* wall clock, calendar and rate board */}
      <Clock position={[1.35, 2.75, -1.53]} hours={clockHours} />
      <mesh position={[-1.4, 2.65, -1.54]}>
        <planeGeometry args={[0.5, 0.55]} />
        <meshStandardMaterial map={calendar} roughness={0.8} />
      </mesh>
      <group position={[2.24, 2.55, -0.3]} rotation={[0, -Math.PI / 2, 0]}>
        <RoundedBox args={[0.8, 0.62, 0.03]} radius={0.01}>
          <meshStandardMaterial map={wood} roughness={0.7} />
        </RoundedBox>
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[0.72, 0.54]} />
          <meshStandardMaterial map={board} roughness={0.9} />
        </mesh>
      </group>
      {/* tube light */}
      <mesh position={[0, 3.05, -1.5]}>
        <boxGeometry args={[1.2, 0.05, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#eafcff" emissiveIntensity={night ? 0.15 : 1.4} toneMapped={false} />
      </mesh>
      {!night && <pointLight position={[0, 2.8, -1.1]} intensity={3} distance={5} color="#f0fbff" />}

      {/* counter */}
      <group position={[0, 0, 0.55]}>
        <RoundedBox args={[2.6, 0.98, 0.62]} radius={0.03} position={[0, 0.49, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={wood} roughness={0.55} />
        </RoundedBox>
        {[-0.85, 0, 0.85].map((x) => (
          <mesh key={x} position={[x, 0.5, 0.315]}>
            <boxGeometry args={[0.72, 0.68, 0.01]} />
            <meshStandardMaterial map={woodPanel} roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 1.0, 0]}>
          <boxGeometry args={[2.62, 0.02, 0.64]} />
          <meshPhysicalMaterial color="#cfe8e2" transmission={0.6} roughness={0.06} thickness={0.02} clearcoat={1} transparent opacity={0.7} />
        </mesh>
        {/* ledger book */}
        <group position={[-0.5, 1.03, 0.05]} rotation={[0, 0.25, 0]}>
          <RoundedBox args={[0.36, 0.03, 0.26]} radius={0.006} castShadow>
            <meshStandardMaterial color="#8b1e1e" roughness={0.7} />
          </RoundedBox>
          <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.33, 0.23]} />
            <meshStandardMaterial color="#f4ecd8" roughness={0.9} />
          </mesh>
          {Array.from({length: 8}).map((_, i) => (
            <mesh key={i} position={[0, 0.018, -0.09 + i * 0.026]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.3, 0.002]} />
              <meshBasicMaterial color="#8aa3c7" />
            </mesh>
          ))}
        </group>
        <RoundedBox args={[0.12, 0.02, 0.17]} radius={0.006} position={[-0.15, 1.02, 0.12]} rotation={[0, -0.2, 0]}>
          <meshStandardMaterial color="#2b2b2b" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[0.16, 0.025, 0.22]} radius={0.005} position={[0.9, 1.022, 0.05]} rotation={[0, 0.3, 0]}>
          <meshStandardMaterial color="#f2e6b8" roughness={0.9} />
        </RoundedBox>
        <mesh position={[-0.95, 1.06, -0.05]}>
          <cylinderGeometry args={[0.035, 0.029, 0.1, 24]} />
          <meshStandardMaterial color="#cfd3d6" metalness={1} roughness={0.12} />
        </mesh>
        {showPhoneOnCounter && <CounterPhone position={[0.35, 1.018, 0.08]} glow={phoneGlow} />}
      </group>

      {/* front opening with shutter, sign and serial lights */}
      <mesh position={[0, 3.2, 2.65]}>
        <boxGeometry args={[4.6, 0.3, 0.3]} />
        <meshStandardMaterial color="#6d6d6d" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.55, 2.7]}>
        <planeGeometry args={[4.4, 0.45]} />
        <meshStandardMaterial map={sign} emissive={night ? '#ffffff' : '#000000'} emissiveMap={sign} emissiveIntensity={night ? 0.6 : 0} />
      </mesh>
      <SerialLights from={[-2.2, 3.05, 2.5]} to={[2.2, 3.05, 2.5]} frame={frame} on={night || time === 'golden'} />
      {/* plastic stool near the door */}
      <group position={[1.6, 0, 1.9]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.15, 0.04, 24]} />
          <meshStandardMaterial color="#c62828" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.15, 0.19, 0.4, 24, 1, true]} />
          <meshStandardMaterial color="#c62828" roughness={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* sun shaft through the doorway with floating dust (instanced) */}
      {shaft > 0 && !night && (
        <>
          <mesh position={[-0.6, 1.6, 1.4]} rotation={[0.55, 0.25, 0.35]}>
            <cylinderGeometry args={[0.35, 1.1, 4.2, 24, 1, true]} />
            <meshBasicMaterial color={time === 'golden' ? '#ffb25e' : '#ffe2ae'} transparent opacity={0.07 * shaft} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
          <Instances limit={90}>
            <sphereGeometry args={[0.006, 6, 6]} />
            <meshBasicMaterial color="#fff2d0" transparent opacity={0.55 * shaft} blending={THREE.AdditiveBlending} depthWrite={false} />
            {dust.map((d, i) => (
              <Instance key={i} scale={d.s} position={[d.x + Math.sin((frame + d.p) / 40) * 0.08, d.y + Math.sin((frame + d.p) / 55) * 0.1, d.z]} />
            ))}
          </Instances>
        </>
      )}
      {night && <pointLight position={[0, 2.6, 3.5]} intensity={2} distance={8} color="#6f8cff" />}
    </group>
  );
};

// ---------- Street ----------

const Awning: React.FC<{position: [number, number, number]; width: number; a: string; b: string; facing?: 1 | -1}> = ({position, width, a, b, facing = 1}) => {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const g = c.getContext('2d')!;
    for (let i = 0; i < 16; i++) {
      g.fillStyle = i % 2 ? a : b;
      g.fillRect(i * 16, 0, 16, 64);
    }
    g.fillStyle = 'rgba(0,0,0,0.15)';
    g.fillRect(0, 52, 256, 12);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(width / 1.2, 1);
    return t;
  }, [a, b, width]);
  return (
    <mesh position={position} rotation={[facing * 0.45, facing === 1 ? 0 : Math.PI, 0]} castShadow>
      <planeGeometry args={[width, 0.9]} />
      <meshStandardMaterial map={tex} side={THREE.DoubleSide} roughness={0.8} />
    </mesh>
  );
};

const Building: React.FC<{x: number; z: number; w: number; h: number; color: string; facing: 1 | -1; signText?: string; signBg?: string; awning?: [string, string]; lit?: boolean; i: number}> = ({x, z, w, h, color, facing, signText, signBg = '#1f3b73', awning, lit, i}) => {
  const sign = useTextTexture(signText ? [{text: signText, size: 70, color: '#ffffff'}] : [{text: '', size: 10, color: '#fff'}], signBg, 1024, 160);
  const facade = facadeTex(color);
  const d = 3;
  const front = facing * (d / 2);
  const rotY = facing === 1 ? 0 : Math.PI;
  return (
    <group position={[x, 0, z]}>
      <RoundedBox args={[w, h, d]} radius={0.05} position={[0, h / 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial map={facade} roughness={0.9} />
      </RoundedBox>
      <mesh position={[0, h + 0.15, front * 0.95]}>
        <boxGeometry args={[w + 0.1, 0.3, 0.2]} />
        <meshStandardMaterial color="#efe6d4" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.25, front + facing * 0.12]}>
        <boxGeometry args={[w + 0.05, 0.12, 0.25]} />
        <meshStandardMaterial color="#efe6d4" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.25, front + facing * 0.01]} rotation={[0, rotY, 0]}>
        <planeGeometry args={[w * 0.8, 2.3]} />
        <meshStandardMaterial color={lit ? '#ffcf8a' : '#4a3628'} emissive={lit ? '#ffb45a' : '#000'} emissiveIntensity={lit ? 0.6 : 0} roughness={0.9} />
      </mesh>
      {Array.from({length: 4}).map((_, k) => (
        <mesh key={k} position={[-w * 0.3 + k * w * 0.2, 0.7 + (k % 2) * 0.6, front + facing * 0.03]} rotation={[0, rotY, 0]}>
          <planeGeometry args={[w * 0.15, 0.35]} />
          <meshStandardMaterial color={['#c94f3d', '#e0b84a', '#4f8ac9', '#6aa84f'][(k + i) % 4]} roughness={0.8} />
        </mesh>
      ))}
      {h > 4 &&
        [-w * 0.25, w * 0.25].map((wx) => (
          <group key={wx} position={[wx, h - 1.4, front + facing * 0.01]} rotation={[0, rotY, 0]}>
            <mesh>
              <planeGeometry args={[0.8, 1.0]} />
              <meshStandardMaterial color={rnd(i + wx) > 0.5 ? '#2e4a5e' : '#5c4636'} emissive={lit && rnd(i * 2 + wx) > 0.4 ? '#ffd28a' : '#000'} emissiveIntensity={0.8} />
            </mesh>
            {[-0.2, 0, 0.2].map((bx) => (
              <mesh key={bx} position={[bx, 0, 0.01]}>
                <planeGeometry args={[0.025, 1.0]} />
                <meshStandardMaterial color="#3a3a3a" />
              </mesh>
            ))}
            <mesh position={[0, 0.62, 0.12]} rotation={[0.5, 0, 0]}>
              <planeGeometry args={[1.0, 0.3]} />
              <meshStandardMaterial color="#d8cdb8" side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      {signText && (
        <mesh position={[0, 2.75, front + facing * 0.06]} rotation={[0, rotY, 0]}>
          <planeGeometry args={[w * 0.9, w * 0.9 * (160 / 1024)]} />
          <meshStandardMaterial map={sign} emissiveMap={sign} emissive={lit ? '#ffffff' : '#000'} emissiveIntensity={lit ? 0.8 : 0} />
        </mesh>
      )}
      {awning && <Awning position={[0, 2.35, front + facing * 0.4]} width={w * 0.95} a={awning[0]} b={awning[1]} facing={facing} />}
      {i % 2 === 0 && (
        <mesh position={[w * 0.25, h + 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.7, 20]} />
          <meshStandardMaterial color="#2b2b2b" roughness={0.6} />
        </mesh>
      )}
    </group>
  );
};

const CoconutTree: React.FC<{position: [number, number, number]; h?: number; lean?: number; frame?: number}> = ({position, h = 6, lean = 0.1, frame = 0}) => (
  <group position={position} rotation={[0, 0, lean]}>
    <mesh position={[0, h / 2, 0]} castShadow>
      <cylinderGeometry args={[0.12, 0.2, h, 10]} />
      <meshStandardMaterial map={woodTex('#7a6048', [1, 4])} roughness={0.9} />
    </mesh>
    {Array.from({length: 11}).map((_, i) => (
      <group key={i} position={[0, h, 0]} rotation={[0.95 + rnd(i) * 0.3 + Math.sin(frame / 30 + i) * 0.03, (i / 11) * Math.PI * 2, 0]}>
        <mesh position={[0, 1.1, 0]} scale={[1, 1, 0.15]} castShadow>
          <coneGeometry args={[0.38, 2.4, 6, 1]} />
          <meshStandardMaterial color={i % 2 ? '#3f7a3a' : '#4e8c42'} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      </group>
    ))}
    {[0, 1, 2].map((k) => (
      <mesh key={k} position={[Math.cos(k * 2) * 0.15, h - 0.15, Math.sin(k * 2) * 0.15]}>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshStandardMaterial color="#6d7a2a" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

// Thousands of grass blades and hundreds of distant trees in a handful of draw calls (GPU instancing).
const Greenery: React.FC<{frame: number}> = ({frame}) => {
  const blades = useMemo(() => {
    const out: {p: [number, number, number]; r: number; s: number; c: string}[] = [];
    for (let i = 0; i < 2600; i++) {
      const side = i % 2 ? -3.35 : 5.4;
      const x = -30 + rnd(i * 1.3) * 60;
      const z = side + (rnd(i * 2.1) - 0.5) * (i % 2 ? 0.5 : 0.4);
      out.push({p: [x, 0.08, z], r: rnd(i * 3.7) * Math.PI, s: 0.6 + rnd(i * 5.3) * 0.9, c: ['#6f8f3a', '#86a24a', '#9a9a4a', '#5f7f34'][i % 4]});
    }
    return out;
  }, []);
  const far = useMemo(() => Array.from({length: 260}).map((_, i) => ({p: [-60 + rnd(i * 4.1) * 120, 0, -16 - rnd(i * 6.3) * 40] as [number, number, number], s: 1.2 + rnd(i * 8.1) * 2.2})), []);
  const wind = Math.sin(frame / 20) * 0.08;
  return (
    <group>
      <Instances limit={2600}>
        <coneGeometry args={[0.025, 0.32, 3, 1]} />
        <meshStandardMaterial roughness={0.9} />
        {blades.map((b, i) => (
          <Instance key={i} position={[b.p[0], b.p[1] + 0.16 * b.s, b.p[2]]} rotation={[wind * (0.5 + (i % 3) * 0.3), b.r, wind * 0.5]} scale={[1, b.s, 1]} color={b.c} />
        ))}
      </Instances>
      <Instances limit={260} castShadow>
        <coneGeometry args={[1, 3, 7, 1]} />
        <meshStandardMaterial roughness={0.9} />
        {far.map((t, i) => (
          <Instance key={i} position={[t.p[0], 1.5 * t.s, t.p[2]]} scale={t.s} color={i % 3 ? '#3f6e3a' : '#557d3f'} />
        ))}
      </Instances>
    </group>
  );
};

// The classic yellow and green auto-rickshaw, in clear-coat paint with glass and chrome.
const AutoRickshaw: React.FC<{position: [number, number, number]; rotation?: number; lit?: boolean}> = ({position, rotation = 0, lit}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <RoundedBox args={[1.2, 0.5, 2.2]} radius={0.15} position={[0, 0.55, 0]} castShadow>
      <Paint color="#2e7d32" />
    </RoundedBox>
    <RoundedBox args={[1.25, 0.12, 1.7]} radius={0.06} position={[0, 1.6, -0.15]} castShadow>
      <Paint color="#f9c80e" />
    </RoundedBox>
    {[-0.55, 0.55].map((x) => (
      <mesh key={x} position={[x, 1.2, 0.55]}>
        <cylinderGeometry args={[0.025, 0.025, 0.8, 10]} />
        <meshStandardMaterial color="#d6d9dc" metalness={1} roughness={0.12} />
      </mesh>
    ))}
    <mesh position={[0, 1.15, 0.78]} rotation={[-0.25, 0, 0]}>
      <planeGeometry args={[1.0, 0.7]} />
      <meshPhysicalMaterial color="#cfe8ff" transmission={0.8} roughness={0.03} thickness={0.01} transparent opacity={0.55} />
    </mesh>
    {[
      [0, 0.25, 1.0],
      [-0.55, 0.25, -0.7],
      [0.55, 0.25, -0.7],
    ].map((p, k) => (
      <group key={k} position={p as [number, number, number]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.2, 0.07, 10, 24]} />
          <meshStandardMaterial color="#141414" roughness={0.85} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.12, 16]} />
          <meshStandardMaterial color="#cfd3d6" metalness={1} roughness={0.15} />
        </mesh>
      </group>
    ))}
    <mesh position={[0, 0.95, 1.12]}>
      <sphereGeometry args={[0.07, 12, 12]} />
      <meshStandardMaterial color="#fff6d0" emissive="#fff0b0" emissiveIntensity={lit ? 3 : 0.4} toneMapped={false} />
    </mesh>
    {lit && <spotLight position={[0, 0.95, 1.2]} angle={0.5} penumbra={0.6} intensity={12} distance={10} color="#fff2c8" target-position={[0, 0, 6]} />}
  </group>
);

const EXTRAS = [
  {shirt: '#c0392b', line: '#8e2a20', lower: '#ffffff', x0: -9, z: -2.4, speed: 0.018, dir: 1},
  {shirt: '#2e86c1', line: '#1b4f72', lower: '#3b3b3b', x0: 7, z: 4.3, speed: 0.016, dir: -1},
  {shirt: '#f5f5f5', line: '#bbbbbb', lower: '#ffffff', x0: -3, z: 4.5, speed: 0.012, dir: 1},
  {shirt: '#7d3c98', line: '#4a235a', lower: '#2c3e50', x0: 10, z: -2.5, speed: 0.02, dir: -1},
];

const Birds: React.FC<{frame: number}> = ({frame}) => (
  <group>
    {Array.from({length: 6}).map((_, i) => {
      const x = -20 + ((frame * 0.08 + i * 4) % 40);
      const flap = Math.sin(frame * 0.6 + i) * 0.5;
      return (
        <group key={i} position={[x, 13 + rnd(i) * 3, -15 - rnd(i * 3) * 6]}>
          {[1, -1].map((s) => (
            <mesh key={s} position={[0.12 * s, 0, 0]} rotation={[0, 0, (0.3 + flap) * s]}>
              <boxGeometry args={[0.25, 0.02, 0.06]} />
              <meshBasicMaterial color="#1a1a1a" />
            </mesh>
          ))}
        </group>
      );
    })}
  </group>
);

export type SkyMood = 'dawn' | 'day' | 'dusk';
const SKY: Record<SkyMood, [string, string, number]> = {
  dawn: ['#6f8fbf', '#f6c49b', 10],
  day: ['#5aa0e8', '#d8ecff', 14],
  dusk: ['#2d2856', '#e88a6a', 8],
};

export const Street: React.FC<{lit?: boolean; rival?: boolean; sky?: SkyMood; frame?: number}> = ({lit = false, rival = true, sky = 'day', frame = 0}) => {
  const northColors = ['#e9d3a8', '#c98d6b', '#9fc2b5', '#e7b65c', '#d8d1c4', '#b7a3c9'];
  const southColors = ['#d6c4a0', '#8fb3c9', '#e3a88d', '#cfd8a3'];
  const north = [-12, -8, 0, 4.2, 8.2, 12.4];
  const skyMap = skyTex(SKY[sky][0], SKY[sky][1], SKY[sky][2], sky);
  const wires = useMemo(
    () =>
      [-0.4, 0, 0.4].flatMap((dz) =>
        [-10, -3, 4].map((x) => new THREE.CatmullRomCurve3(Array.from({length: 12}).map((_, j) => new THREE.Vector3(x + (j / 11) * 7, 6.55 - Math.sin((j / 11) * Math.PI) * 0.35, -2.2 + dz)))),
      ),
    [],
  );
  return (
    <group>
      <mesh>
        <sphereGeometry args={[95, 48, 24]} />
        <meshBasicMaterial map={skyMap} side={THREE.BackSide} fog={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial map={plasterTex('#8a7b66', [30, 30], 'ground')} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0.005, 1]}>
        <planeGeometry args={[80, 6]} />
        <meshStandardMaterial map={plasterTex('#3c3d40', [16, 1.2], 'road')} roughness={0.8} />
      </mesh>
      {Array.from({length: 20}).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-38 + i * 4, 0.01, 1]}>
          <planeGeometry args={[1.6, 0.12]} />
          <meshStandardMaterial color="#e8e1cf" roughness={0.8} />
        </mesh>
      ))}
      {[-2.6, 4.6].map((z) => (
        <group key={z}>
          <mesh position={[0, 0.08, z]} receiveShadow>
            <boxGeometry args={[80, 0.16, 1.2]} />
            <meshStandardMaterial map={floorTex([60, 1])} color="#c8b8a0" roughness={0.9} />
          </mesh>
          <Instances limit={40}>
            <boxGeometry args={[1.0, 0.02, 0.06]} />
            <meshStandardMaterial roughness={0.8} />
            {Array.from({length: 40}).map((_, i) => (
              <Instance key={i} position={[-40 + i * 2, 0.17, z + (z < 0 ? 0.6 : -0.6)]} color={i % 2 ? '#f2f2f2' : '#1a1a1a'} />
            ))}
          </Instances>
        </group>
      ))}
      {north.map((x, i) => (
        <Building
          key={x}
          i={i}
          x={x}
          z={-4.7}
          w={x === 0 ? 4.4 : 3.8}
          h={x === 0 ? 5.2 : 4 + rnd(i) * 3}
          color={x === 0 ? '#e9d9b4' : northColors[i % northColors.length]}
          facing={1}
          signText={x === 0 ? 'BALA BAGS' : ['TEXTILES', 'MOBILES', '', 'HARDWARES', 'BAKERY', 'MEDICALS'][i]}
          signBg={x === 0 ? '#7a1f2b' : ['#245a8c', '#2d6b3c', '#444', '#8c5a24', '#a23b6b', '#1f6f6a'][i]}
          awning={x === 0 ? ['#7a1f2b', '#f1e6cf'] : i % 2 ? ['#2d6b8c', '#f1e6cf'] : ['#c7772d', '#f1e6cf']}
          lit={lit}
        />
      ))}
      <SerialLights from={[-2.2, 3.4, -3.05]} to={[2.2, 3.4, -3.05]} frame={frame} on={lit} />
      {rival &&
        [-9, -4.6, 1, 5.4, 9.8].map((x, i) => (
          <Building
            key={x}
            i={i + 20}
            x={x}
            z={6.8}
            w={4}
            h={4.2 + rnd(i + 9) * 2.5}
            color={x === 1 ? '#bcd3e6' : southColors[i % southColors.length]}
            facing={-1}
            signText={x === 1 ? 'ONLINE DELIVERY' : ['STATIONERY', 'TEA STALL', '', 'TAILORS', 'JEWELLERY'][i]}
            signBg={x === 1 ? '#13497a' : ['#6b2d8c', '#8c2d2d', '#444', '#2d8c6b', '#8c7a2d'][i]}
            awning={i % 2 ? ['#3d7a3a', '#f1e6cf'] : ['#2d5a8c', '#f1e6cf']}
            lit={lit}
          />
        ))}
      {[-10, -3, 4, 11].map((x) => (
        <group key={x}>
          <mesh position={[x, 3.5, -2.2]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 7, 8]} />
            <meshStandardMaterial map={plasterTex('#9a958c', [1, 3], 'pole')} roughness={0.9} />
          </mesh>
          <mesh position={[x, 6.6, -2.2]}>
            <boxGeometry args={[1.2, 0.08, 0.08]} />
            <meshStandardMaterial color="#555" />
          </mesh>
          <mesh position={[x + 0.3, 6.2, -1.9]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.6, 0.04, 0.04]} />
            <meshStandardMaterial color="#555" />
          </mesh>
          <mesh position={[x + 0.55, 6.1, -1.9]}>
            <boxGeometry args={[0.3, 0.08, 0.14]} />
            <meshStandardMaterial color="#ddd" emissive={lit ? '#ffe2a8' : '#000'} emissiveIntensity={lit ? 3 : 0} toneMapped={!lit} />
          </mesh>
          {lit && <pointLight position={[x + 0.55, 5.9, -1.7]} intensity={7} distance={10} color="#ffcf8a" />}
        </group>
      ))}
      {wires.map((curve, k) => (
        <mesh key={k}>
          <tubeGeometry args={[curve, 24, 0.008, 4, false]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
      <CoconutTree position={[-6, 0, -9]} h={8} lean={0.08} frame={frame} />
      <CoconutTree position={[6.5, 0, -10]} h={9} lean={-0.1} frame={frame} />
      <CoconutTree position={[-2.5, 0, -11]} h={10} lean={0.04} frame={frame} />
      <CoconutTree position={[14, 0, 10]} h={8} lean={-0.06} frame={frame} />
      <Greenery frame={frame} />
      {[
        [-30, -70, 26, 14],
        [5, -80, 34, 18],
        [38, -72, 24, 12],
        [-55, -85, 30, 16],
      ].map(([x, z, r, h], i) => (
        <mesh key={i} position={[x, 0, z]} scale={[1, h / r, 0.6]}>
          <sphereGeometry args={[r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={i % 2 ? '#5f7a8c' : '#6d8798'} roughness={1} />
        </mesh>
      ))}
      <group position={[2.6, 0.16, -2.2]} rotation={[0, -0.4, 0]}>
        <RoundedBox args={[0.5, 0.45, 1.3]} radius={0.15} position={[0, 0.45, 0]} castShadow>
          <Paint color="#b3261e" />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.08, 0.6]} radius={0.03} position={[0, 0.72, -0.15]}>
          <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
        </RoundedBox>
        <mesh position={[0, 0.95, 0.55]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.6, 8]} />
          <meshStandardMaterial color="#d6d9dc" metalness={1} roughness={0.12} />
        </mesh>
        {[0.55, -0.55].map((z) => (
          <mesh key={z} position={[0, 0.18, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.17, 0.06, 10, 24]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
          </mesh>
        ))}
      </group>
      <AutoRickshaw position={[-4.5 + frame * 0.03, 0, 2.6]} rotation={Math.PI / 2} lit={lit} />
      {EXTRAS.map((e, i) => (
        <group key={i} position={[e.x0 + e.dir * frame * e.speed, 0.16, e.z]} rotation={[0, (e.dir * Math.PI) / 2, 0]} scale={0.95}>
          <Selvam
            frame={frame + i * 31}
            pose={{...POSES.idle, lsh: [Math.sin(frame / 6 + i) * 0.35, 0, 0.1], rsh: [-Math.sin(frame / 6 + i) * 0.35, 0, -0.1]}}
            palette={{shirt: e.shirt, shirtLine: e.line, shirtShade: e.line, veshti: e.lower, checked: i % 2}}
            moustache={i % 2 === 0}
            glasses={false}
            talkOverride={false}
          />
        </group>
      ))}
      <Birds frame={frame} />
    </group>
  );
};
