import React from 'react';
import {C, FONT, pop} from './theme';

export const Bg: React.FC<{wall?: string; floor?: string; horizon?: number; t: number; sunX?: number; sunY?: number; town?: string[]}> =
({wall = C.cream, floor = C.ground, horizon = 1270, t, sunX = 930, sunY = 330, town = ['#FFE3BC', '#FFD9C4', '#BFE6D3']}) => (
  <g>
    <rect width={1080} height={1920} fill={wall} />
    <circle cx={sunX} cy={sunY} r={104} fill={C.marigold} />
    <circle cx={sunX} cy={sunY} r={136 + Math.sin(t * 2) * 6} fill="none" stroke={C.marigold} strokeWidth={6} opacity={0.4} />
    {[[150, 520, 1], [760, 690, 0.7]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + Math.sin(t * 0.5 + i * 3) * 22} ${y}) scale(${s})`} fill={C.white} opacity={0.85}>
        <rect x={-90} y={0} width={180} height={44} rx={22} />
        <circle cx={-24} cy={2} r={34} /><circle cx={28} cy={6} r={26} />
      </g>
    ))}
    {town && (
      <g transform={`translate(0 ${horizon})`}>
        {[[-30, 190, 250, 0], [170, 150, 170, 1], [330, 170, 215, 0], [610, 160, 160, 1], [780, 140, 235, 0], [930, 190, 180, 1]].map(([x, w, h, roof], i) => (
          <g key={i} fill={i % 2 ? town[0] : town[1]}>
            <rect x={x} y={-h} width={w} height={h} />
            {roof ? <path d={`M${x - 14} ${-h} L${x + w / 2} ${-h - 62} L${x + w + 14} ${-h} Z`} /> : <rect x={x - 12} y={-h - 18} width={w + 24} height={24} rx={8} />}
            {[0, 1].map((k) => <rect key={k} x={x + 30 + k * (w - 100)} y={-h + 44} width={40} height={52} rx={20} fill={wall} />)}
          </g>
        ))}
        {[62, 1012].map((px, i) => (
          <g key={px} transform={`translate(${px} 0)`}>
            <path d="M0 0 Q-10 -150 8 -300" stroke={town[2]} strokeWidth={18} fill="none" strokeLinecap="round" />
            {[-150, -105, -55, -10, 35].map((a, k) => <path key={a} transform={`translate(8 -300) rotate(${a + Math.sin(t * 1.6 + k + i) * 4})`} d="M0 0 Q70 -44 150 0 Q70 -4 0 0 Z" fill={town[2]} />)}
          </g>
        ))}
      </g>
    )}
    <rect y={horizon} width={1080} height={1920 - horizon} fill={floor} />
    <rect y={horizon} width={1080} height={12} fill={C.marigold} opacity={0.35} />
  </g>
);

export const SmallCta: React.FC = () => (
  <g transform="translate(56 120)" fontFamily={FONT}>
    <rect width={360} height={78} rx={39} fill={C.white} />
    <text x={28} y={50} fontSize={29} fontWeight={600} fill={C.ink}>Comment</text>
    <text x={192} y={50} fontSize={29} fontWeight={900} fill={C.coral}>SHADOW</text>
  </g>
);

const Plant: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-52, -26, 0, 26, 52].map((a, i) => (
      <path key={a} transform={`rotate(${a + Math.sin(t * 2.2 + i) * 4} 0 -62)`} d="M0 -60 C-30 -100 -20 -150 0 -170 C20 -150 30 -100 0 -60 Z"
        fill={i % 2 ? C.teal : '#0A9C90'} />
    ))}
    <path d="M-46 -70 L46 -70 L34 0 L-34 0 Z" fill={C.coral} />
    <rect x={-52} y={-80} width={104} height={18} rx={9} fill="#E85535" />
  </g>
);

/* Straight-on flat shop. Local origin = top-left of awning; counter top at y=600. */
export const Shop: React.FC<{x: number; y: number; t: number; cool?: boolean; children?: React.ReactNode}> =
({x, y, t, cool = false, children}) => {
  const W = 700;
  const goods = [C.coral, C.teal, C.marigold, C.coralSoft, C.tealSoft, C.ink, C.coral];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={40} width={W} height={760} rx={18} fill={C.white} />
      <rect x={34} y={150} width={W - 68} height={450} rx={12} fill={cool ? C.tealPale : C.peach} />
      {/* shelves: jars, boxes, bottles */}
      {[282, 402].map((sy, row) => (
        <g key={sy}>
          {goods.map((g, i) => {
            const gx = 70 + i * 86, kind = (i + row) % 3;
            return kind === 0 ? (
              <g key={i}><rect x={gx} y={sy - 66} width={54} height={66} rx={16} fill={g} /><rect x={gx + 8} y={sy - 80} width={38} height={16} rx={5} fill={C.ink} /><rect x={gx + 10} y={sy - 44} width={34} height={22} rx={6} fill={C.cream} /></g>
            ) : kind === 1 ? (
              <g key={i}><rect x={gx - 2} y={sy - 44} width={60} height={44} rx={6} fill={g} /><rect x={gx + 6} y={sy - 82} width={44} height={38} rx={6} fill={C.marigold} /><rect x={gx + 6} y={sy - 28} width={44} height={8} fill={C.cream} /></g>
            ) : (
              <g key={i}><path d={`M${gx + 16} ${sy - 86} h22 v20 q18 10 18 30 v36 h-58 v-36 q0 -20 18 -30 Z`} fill={g} /><rect x={gx - 2} y={sy - 36} width={58} height={20} fill={C.cream} /></g>
            );
          })}
          <rect x={52} y={sy} width={W - 104} height={14} rx={7} fill={C.amber} />
        </g>
      ))}
      {children}
      {/* counter */}
      <rect x={-18} y={600} width={W + 36} height={36} rx={12} fill={C.amber} />
      <rect x={0} y={636} width={W} height={164} fill={C.marigold} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={34 + i * 166} y={664} width={136} height={108} rx={14} fill="none" stroke={C.amber} strokeWidth={9} />)}
      {/* tea kettle on counter */}
      <g transform="translate(626 600)">
        {[0, 1].map((i) => { const p = (t * 0.5 + i * 0.5) % 1; return <path key={i} d={`M${-58 - i * 8} ${-86 - p * 44} c14 -12 -14 -22 0 -38`} stroke="#D9A441" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)} />; })}
        <path d="M-40 0 Q-52 -68 0 -72 Q52 -68 40 0 Z" fill={C.ink} />
        <path d="M-32 -38 L-66 -76" stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
        <path d="M-26 -64 Q0 -112 26 -64" stroke={C.ink} strokeWidth={10} fill="none" />
        <circle cx={0} cy={-76} r={9} fill={C.coral} />
      </g>
      {/* signboard */}
      <rect x={W / 2 - 210} y={66} width={420} height={70} rx={18} fill={C.ink} />
      <text x={W / 2} y={115} textAnchor="middle" fontFamily={FONT} fontSize={38} fontWeight={800} letterSpacing={7} fill={C.cream}>VANTAVERSE</text>
      {/* awning with swaying scallops */}
      <path d={`M-10 -40 L${W + 10} -40 L${W + 38} 44 L-38 44 Z`} fill={C.coral} />
      {Array.from({length: 9}).map((_, i) => {
        const w = (W + 76) / 9, ax = -38 + i * w, d = Math.sin(t * 2.4 + i * 0.7) * 4;
        return <path key={i} d={`M${ax} 44 h${w} v14 q${-w / 2 + d} ${w * 0.62 + d} ${-w} 0 Z`} fill={i % 2 ? C.cream : C.coral} />;
      })}
      {Array.from({length: 4}).map((_, i) => <path key={i} d={`M${82 + i * 156} -40 h78 l10 84 h-84 Z`} fill={C.cream} />)}
      <Plant x={-6} y={600} s={0.82} t={t} />
    </g>
  );
};

export const Card: React.FC<{x: number; y: number; s?: number; kind: 'bell' | 'tick'; rot?: number}> =
({x, y, s = 1, kind, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(0, s)})`}>
    <rect x={-84} y={-44} width={184} height={104} rx={30} fill={C.ink} opacity={0.14} />
    <rect x={-92} y={-52} width={184} height={104} rx={30} fill={C.white} />
    <circle cx={-46} cy={0} r={32} fill={kind === 'bell' ? C.coral : C.teal} />
    {kind === 'bell' ? (
      <g fill={C.white}><path d="M-62 9 q4 -4 4 -14 a12 13 0 0 1 24 0 q0 10 4 14 Z" /><circle cx={-46} cy={15} r={5} /></g>
    ) : (
      <path d="M-61 0 l11 12 l20 -23" stroke={C.white} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    )}
    <rect x={2} y={-18} width={66} height={14} rx={7} fill={C.ink} opacity={0.6} />
    <rect x={2} y={8} width={46} height={14} rx={7} fill={C.ink} opacity={0.22} />
  </g>
);

export const Rings: React.FC<{x: number; y: number; t: number; color?: string}> = ({x, y, t, color = C.coral}) => (
  <g fill="none" stroke={color}>
    {[0, 1, 2].map((i) => { const p = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={x} cy={y} r={52 + p * 100} strokeWidth={9 - p * 5} opacity={1 - p} />; })}
  </g>
);

export const Sparkles: React.FC<{x: number; y: number; f: number; from: number; color?: string}> = ({x, y, f, from, color = C.teal}) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const s = pop(f, from + i * 3) * (1 - Math.min(1, Math.max(0, (f - from - 28 - i * 3) / 12)));
      const a = (i / 6) * Math.PI * 2 + 0.4;
      return s > 0.02 ? <path key={i} transform={`translate(${x + Math.cos(a) * 230} ${y + Math.sin(a) * 280}) scale(${s * (i % 2 ? 1 : 1.5)})`}
        d="M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30 Z" fill={color} /> : null;
    })}
  </g>
);
