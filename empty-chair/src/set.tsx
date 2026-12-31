import React from 'react';
import {C, FONT} from './theme';

export const Salon: React.FC<{t: number; wall?: string; mirrors?: number[]; clock?: [number, number]; spin?: number; spot?: boolean}> =
({t, wall = C.cream, mirrors = [], clock, spin = 0, spot = false}) => (
  <g>
    <rect width={1080} height={1920} fill={wall} />
    {mirrors.map((x) => (
      <g key={x} transform={`translate(${x} 640)`}>
        <rect x={-132} y={-30} width={264} height={440} rx={132} fill={C.marigold} />
        <rect x={-112} y={-10} width={224} height={400} rx={112} fill={C.tealPale} />
        <path d="M-60 120 L20 40 M-44 190 L70 76" stroke={C.white} strokeWidth={14} strokeLinecap="round" />
      </g>
    ))}
    {/* shelf, bottles, plant */}
    <rect x={40} y={520} width={250} height={16} rx={8} fill={C.amber} />
    {[C.coral, C.teal, C.marigold, C.ink].map((col, i) => (
      <g key={i}><rect x={62 + i * 56} y={520 - 62 - (i % 2) * 18} width={36} height={62 + (i % 2) * 18} rx={12} fill={col} /><rect x={72 + i * 56} y={520 - 78 - (i % 2) * 18} width={16} height={18} rx={4} fill={C.ink} /></g>
    ))}
    {spot && <circle cx={520} cy={900} r={430} fill={C.marigold} />}
    {clock && (
      <g transform={`translate(${clock[0]} ${clock[1]})`}>
        <circle r={104} fill={C.coral} /><circle r={84} fill={C.white} />
        {Array.from({length: 12}).map((_, i) => <rect key={i} x={-3} y={-76} width={6} height={14} rx={3} fill={C.ink} transform={`rotate(${i * 30})`} />)}
        <path d="M0 0 L0 -44" stroke={C.ink} strokeWidth={12} strokeLinecap="round" transform={`rotate(${t * spin * 30})`} />
        <path d="M0 0 L0 -66" stroke={C.coral} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * spin * 360})`} />
        <circle r={10} fill={C.ink} />
      </g>
    )}
    <rect y={1340} width={1080} height={580} fill={C.ground} />
    <rect y={1340} width={1080} height={12} fill={C.marigold} opacity={0.4} />
    {Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 180 - 40} y={1480 + (i % 2) * 190} width={90} height={12} rx={6} fill={C.floorShade} />)}
  </g>
);

/* salon chair, origin = floor centre */
export const Chair: React.FC<{mono?: string}> = ({mono}) => {
  const c = (x: string) => mono ?? x;
  return (
    <g>
      <ellipse cx={0} cy={-12} rx={112} ry={20} fill={c(C.ink)} />
      <rect x={-18} y={-166} width={36} height={154} fill={c(C.ink)} />
      <rect x={-96} y={-86} width={192} height={18} rx={9} fill={c(C.amber)} />
      <rect x={-28} y={-486} width={56} height={80} fill={c(C.ink)} />
      <rect x={-70} y={-506} width={140} height={62} rx={28} fill={c(C.coral)} />
      <rect x={-108} y={-426} width={216} height={236} rx={48} fill={c(C.coral)} />
      {!mono && <rect x={-74} y={-394} width={148} height={172} rx={32} fill="none" stroke={C.coralSoft} strokeWidth={9} />}
      <rect x={-140} y={-212} width={280} height={56} rx={28} fill={c(C.coral)} />
      {[-156, 116].map((x) => <rect key={x} x={x} y={-292} width={40} height={112} rx={20} fill={c(C.ink)} />)}
    </g>
  );
};

/* barber cape over a seated person (drop = 90) */
export const Cape: React.FC<{color?: string}> = ({color = C.white}) => (
  <g>
    <path d="M-42 -410 Q0 -396 42 -410 C92 -370 132 -250 146 -150 Q74 -126 0 -148 Q-74 -126 -146 -150 C-132 -250 -92 -370 -42 -410 Z" fill={color} />
    <path d="M-40 -408 Q0 -388 40 -408" stroke={C.coral} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M-60 -330 L-84 -160 M60 -330 L84 -160" stroke={C.ink} strokeWidth={6} opacity={0.12} strokeLinecap="round" />
  </g>
);

export const Scissors: React.FC<{open: number; color?: string}> = ({open, color = C.ink}) => (
  <g transform="rotate(-8)">
    {[1, -1].map((d) => (
      <g key={d} transform={`rotate(${d * open})`}>
        <path d="M0 -7 L-92 -2 L0 9 Z" fill={color} />
        <circle cx={34} cy={d * 14} r={17} fill="none" stroke={color} strokeWidth={10} />
      </g>
    ))}
    <circle r={6} fill={C.marigold} />
  </g>
);

/* hair bits falling from (x,y) down to floor */
export const Clippings: React.FC<{x: number; y: number; floor: number; t: number; n?: number}> = ({x, y, floor, t, n = 26}) => (
  <g stroke={C.hair} strokeWidth={9} strokeLinecap="round" fill="none">
    {Array.from({length: n}).map((_, i) => {
      const p = (t * (0.55 + (i % 5) * 0.07) + i * 0.137) % 1;
      const px = x + ((i * 53) % 200) - 100 + Math.sin(p * 7 + i) * 18, py = y + p * p * (floor - y);
      return <path key={i} d="M-11 0 q11 -13 22 0" transform={`translate(${px} ${py}) rotate(${p * 420 + i * 40})`} />;
    })}
  </g>
);

export const Pile: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.hair} strokeWidth={9} strokeLinecap="round" fill="none">
    {Array.from({length: 18}).map((_, i) => <path key={i} d="M-11 0 q11 -13 22 0" transform={`translate(${((i * 47) % 150) - 75} ${((i * 29) % 26) - 13}) rotate(${i * 67})`} />)}
  </g>
);

export const Slot: React.FC<{x: number; y: number; time: string; on: number; booked?: boolean}> = ({x, y, time, on, booked}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + Math.sin(on * Math.PI) * 0.18})`} fontFamily={FONT}>
    <rect x={-88} y={-36} width={176} height={72} rx={36} fill={booked ? C.teal : on > 0 ? C.coral : C.white} />
    <text y={13} textAnchor="middle" fontSize={38} fontWeight={800} fill={booked || on > 0 ? C.white : C.ink}>{time}</text>
  </g>
);

export const SmallCta: React.FC<{x?: number; y?: number}> = ({x = 56, y = 120}) => (
  <g transform={`translate(${x} ${y})`} fontFamily={FONT}>
    <rect width={340} height={78} rx={39} fill={C.white} />
    <text x={28} y={50} fontSize={29} fontWeight={600} fill={C.ink}>Comment</text>
    <text x={192} y={50} fontSize={29} fontWeight={900} fill={C.coral}>CHAIR</text>
  </g>
);

/* visual sound: short strokes bursting on every snip */
export const Burst: React.FC<{x: number; y: number; p: number; s?: number; color?: string}> = ({x, y, p, s = 1, color = C.coral}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth={13} strokeLinecap="round" opacity={1 - p}>
    {[-150, -115, -80, -45, -10].map((a) => <path key={a} d={`M${62 + p * 46} 0 L${96 + p * 70} 0`} transform={`rotate(${a})`} />)}
  </g>
);

export const Coin: React.FC<{x: number; y: number; s?: number; spin?: number}> = ({x, y, s = 1, spin = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.55 + 0.45 * Math.abs(Math.cos(spin)))} ${s})`}>
    <circle r={40} fill={C.marigold} stroke={C.amber} strokeWidth={9} />
    <text y={16} textAnchor="middle" fontSize={46} fontWeight={900} fontFamily={FONT} fill={C.ink}>₹</text>
  </g>
);

/* dashed outline of the customer who never came */
export const Missing: React.FC<{x: number; y: number; s?: number; opacity: number}> = ({x, y, s = 1, opacity}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} fill="none" stroke={C.white} strokeWidth={14} strokeDasharray="26 22" strokeLinecap="round">
    <circle cx={0} cy={-70} r={70} />
    <path d="M-128 130 Q-120 6 0 6 Q120 6 128 130" />
  </g>
);

/* Vantaverse mark (from the site favicon), drawn flat: two bars forming a V, pin at the foot */
export const Mark: React.FC<{size: number}> = ({size}) => (
  <g transform={`scale(${size / 400})`}>
    <rect x={-200} y={-200} width={400} height={400} rx={96} fill={C.ink} />
    <path d="M-110 -112 L-3 112" stroke="#C9CDD8" strokeWidth={90} strokeLinecap="round" />
    <path d="M103 -112 L-3 112" stroke={C.white} strokeWidth={90} strokeLinecap="round" />
    <circle cx={-3} cy={122} r={12} fill={C.ink} />
  </g>
);

export const Brand: React.FC = () => (
  <g transform="translate(714 120)">
    <rect width={310} height={78} rx={39} fill={C.white} />
    <g transform="translate(40 39)"><Mark size={60} /></g>
    <text x={80} y={51} fontFamily={FONT} fontSize={34} fontWeight={800} fill={C.ink}>Vantaverse</text>
  </g>
);

/* story line pill; `pop` scales it in */
export const Caption: React.FC<{text: string; scale: number; color?: string; y?: number}> = ({text, scale, color = C.ink, y = 266}) => (
  <g transform={`translate(540 ${y}) scale(${Math.max(0, scale)})`} fontFamily={FONT}>
    <rect x={-470} y={-52} width={940} height={104} rx={52} fill={color} />
    <text y={19} textAnchor="middle" fontSize={54} fontWeight={800} fill={C.white}>{text}</text>
  </g>
);
