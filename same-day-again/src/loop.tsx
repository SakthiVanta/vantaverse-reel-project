import React from 'react';
import {C, FONT} from './theme';

/* paper grain: tiny flat flecks, same on every frame */
export const Grain: React.FC = () => (
  <g opacity={0.09}>
    {Array.from({length: 1400}).map((_, i) => (
      <circle key={i} cx={(i * 389.7) % 1080} cy={(i * 761.3) % 1920} r={1.6 + (i % 3) * 0.7} fill={i % 2 ? C.ink : C.white} />
    ))}
  </g>
);

/* film-strip border; `level` 0..3 shrinks the picture a step per reset */
export const FilmStrip: React.FC<{level: number; children: React.ReactNode}> = ({level, children}) => {
  const m = 34 + level * 46, w = 1080 - m * 2, h = 1920 - m * 2 * 1.5;
  const x = m, y = m * 1.5;
  return (
    <g>
      <rect width={1080} height={1920} fill={C.ink} />
      {Array.from({length: 22}).map((_, i) => [8, 1080 - 30].map((px) => <rect key={`${px}-${i}`} x={px} y={30 + i * 88} width={22} height={38} rx={6} fill={C.cream} />))}
      <clipPath id={`film${Math.round(level * 100)}`}><rect x={x} y={y} width={w} height={h} rx={36} /></clipPath>
      <g clipPath={`url(#film${Math.round(level * 100)})`}>
        <g transform={`translate(${x} ${y}) scale(${w / 1080} ${h / 1920})`}>{children}</g>
      </g>
    </g>
  );
};

/* shop front with a rolling shutter; open 0..1 */
export const Shutter: React.FC<{open: number; wall?: string}> = ({open, wall = C.peach}) => (
  <g>
    <rect width={1080} height={1920} fill={wall} />
    <g fill={C.coralSoft} opacity={0.5}>
      {[[-40, 620, 210], [180, 540, 170], [830, 600, 260]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={900} />)}
    </g>
    <rect x={90} y={520} width={900} height={950} rx={20} fill={C.white} />
    <rect x={130} y={640} width={820} height={830} fill={C.tealPale} />
    {[860, 1010].map((sy) => (
      <g key={sy}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={170 + i * 110} y={sy - 90 + (i % 2) * 20} width={70} height={90 - (i % 2) * 20} rx={14} fill={[C.coral, C.teal, C.marigold, C.ink][(i + (sy > 900 ? 1 : 0)) % 4]} />)}
        <rect x={150} y={sy} width={780} height={16} rx={8} fill={C.amber} />
      </g>
    ))}
    <clipPath id="door"><rect x={130} y={640} width={820} height={830} /></clipPath>
    <g clipPath="url(#door)">
      <g transform={`translate(0 ${-830 * open})`}>
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={130} y={640 + i * 60} width={820} height={60} fill={i % 2 ? '#C9CDD8' : '#B9BECB'} />)}
        <rect x={500} y={1430} width={80} height={22} rx={11} fill={C.ink} />
      </g>
    </g>
    <path d="M60 520 L1020 520 L990 640 L90 640 Z" fill={C.coral} />
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M${90 + i * 100} 640 h100 q-50 70 -100 0 Z`} fill={i % 2 ? C.cream : C.coral} />)}
    <rect y={1468} width={1080} height={452} fill={C.ground} />
    <rect y={1468} width={1080} height={12} fill={C.marigold} opacity={0.4} />
  </g>
);

export const AlarmClock: React.FC<{x: number; y: number; s?: number; spin?: number; ring?: boolean}> = ({x, y, s = 1, spin = 0, ring}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((d) => <circle key={d} cx={d * 74} cy={-96} r={42} fill={C.ink} />)}
    <circle r={112} fill={C.coral} />
    <circle r={90} fill={C.white} />
    <path d="M0 0 L-58 0" stroke={C.ink} strokeWidth={14} strokeLinecap="round" transform={`rotate(${spin})`} />
    <path d="M0 0 L0 -70" stroke={C.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${spin * 12})`} />
    <circle r={11} fill={C.coral} />
    <text y={56} textAnchor="middle" fontFamily={FONT} fontSize={32} fontWeight={800} fill={C.ink}>9:00</text>
    {ring && <g stroke={C.coral} strokeWidth={13} strokeLinecap="round"><path d="M-158 -70 l-34 -22 M-168 -6 h-42 M158 -70 l34 -22 M168 -6 h42" /></g>}
  </g>
);

export const Calendar: React.FC<{x: number; y: number; s?: number; date: string; tearing?: boolean}> = ({x, y, s = 1, date, tearing}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} textAnchor="middle" fontFamily={FONT} fontWeight={900}>
    <rect x={-100} y={-110} width={200} height={230} rx={24} fill={C.white} />
    <rect x={-100} y={-110} width={200} height={66} rx={24} fill={C.coral} />
    <text y={-63} fontSize={38} fill={C.white}>JAN</text>
    <text y={82} fontSize={130} fill={C.ink}>{date}</text>
    {tearing && (
      <g transform="translate(86 70) rotate(26)">
        <path d="M-96 -92 L96 -92 L96 96 L60 74 L30 100 L0 72 L-34 98 L-62 74 L-96 92 Z" fill={C.white} stroke={C.coral} strokeWidth={7} />
        <text y={40} fontSize={96} fill={C.ink}>1</text>
      </g>
    )}
  </g>
);

export const Bubble: React.FC<{x: number; y: number; text: string; color?: string; ink?: string; s?: number}> =
({x, y, text, color = C.white, ink = C.ink, s = 1}) => {
  const w = text.length * 25 + 64;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fontFamily={FONT}>
      <path d={`M-18 36 L4 76 L22 36 Z`} fill={color} />
      <rect x={-w / 2} y={-44} width={w} height={88} rx={44} fill={color} />
      <text y={15} textAnchor="middle" fontSize={42} fontWeight={800} fill={ink}>{text}</text>
    </g>
  );
};

/* rewind glyph for the SNAP */
export const Rewind: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.ink}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} stroke={color} strokeWidth={14} strokeLinejoin="round">
    <path d="M-6 -56 L-84 0 L-6 56 Z" /><path d="M82 -56 L4 0 L82 56 Z" />
  </g>
);
