import React from 'react';
import {C, FONT} from './theme';

/* Vantaverse mark drawn flat: two bars forming a V with a pin at the foot */
export const Mark: React.FC<{size: number}> = ({size}) => (
  <g transform={`scale(${size / 400})`}>
    <rect x={-200} y={-200} width={400} height={400} rx={96} fill={C.ink} />
    <path d="M-110 -112 L-3 112" stroke="#C9CDD8" strokeWidth={90} strokeLinecap="round" />
    <path d="M103 -112 L-3 112" stroke={C.white} strokeWidth={90} strokeLinecap="round" />
    <circle cx={-3} cy={122} r={12} fill={C.ink} />
  </g>
);

/* top-right badge, every shot before the end card */
export const Brand: React.FC = () => (
  <g transform="translate(714 120)">
    <rect width={310} height={78} rx={39} fill={C.white} />
    <g transform="translate(40 39)"><Mark size={60} /></g>
    <text x={80} y={51} fontFamily={FONT} fontSize={34} fontWeight={800} fill={C.ink}>Vantaverse</text>
  </g>
);

/* large lock-up for the end card */
export const BrandLarge: React.FC<{y?: number}> = ({y = 1800}) => (
  <g transform={`translate(540 ${y})`}>
    <rect x={-290} y={-66} width={580} height={132} rx={66} fill={C.white} />
    <g transform="translate(-212 0)"><Mark size={100} /></g>
    <text x={-138} y={23} fontFamily={FONT} fontSize={66} fontWeight={900} fill={C.ink}>Vantaverse</text>
  </g>
);

export const SmallCta: React.FC<{word: string; x?: number; y?: number}> = ({word, x = 56, y = 120}) => (
  <g transform={`translate(${x} ${y})`} fontFamily={FONT}>
    <rect width={360} height={78} rx={39} fill={C.white} />
    <text x={28} y={50} fontSize={29} fontWeight={600} fill={C.ink}>Comment</text>
    <text x={192} y={50} fontSize={29} fontWeight={900} fill={C.coral}>{word}</text>
  </g>
);

/* frame-1 question */
export const Hook: React.FC<{line1: string; line2: string; scale?: number; y?: number}> = ({line1, line2, scale = 1, y = 330}) => (
  <g transform={`translate(540 ${y}) scale(${scale})`} textAnchor="middle" fontFamily={FONT} fontWeight={900}>
    <rect x={-500} y={-108} width={1000} height={232} rx={48} fill={C.ink} />
    <text y={-18} fontSize={66} fill={C.white}>{line1}</text>
    <text y={90} fontSize={104} fill={C.marigold}>{line2}</text>
  </g>
);

/* one story line per beat */
export const Caption: React.FC<{text: string; scale?: number; color?: string; y?: number}> = ({text, scale = 1, color = C.ink, y = 266}) => (
  <g transform={`translate(540 ${y}) scale(${Math.max(0, scale)})`} fontFamily={FONT}>
    <rect x={-470} y={-52} width={940} height={104} rx={52} fill={color} />
    <text y={19} textAnchor="middle" fontSize={54} fontWeight={800} fill={C.white}>{text}</text>
  </g>
);

export const EndCard: React.FC<{question: string; word: string; scale?: number}> = ({question, word, scale = 1}) => (
  <g textAnchor="middle" fontFamily={FONT}>
    <text x={540} y={300} fontSize={Math.min(70, 1750 / question.length)} fontWeight={800} fill={C.ink}>{question}</text>
    <g transform={`translate(540 588) scale(${scale})`} fontWeight={900}>
      <rect x={-446} y={-184} width={892} height={380} rx={64} fill={C.coral} />
      <text y={-62} fontSize={80} fill={C.white}>Comment</text>
      <rect x={-396} y={-22} width={792} height={180} rx={40} fill={C.white} />
      <text y={130} fontSize={160} letterSpacing={4} fill={C.ink}>{word}</text>
    </g>
  </g>
);
