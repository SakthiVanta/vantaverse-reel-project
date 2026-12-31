import React from 'react';
import {C} from './theme';

/* Flat character rig. Origin = between the feet. Arms use two-bone IK, so
   elbows always bend cleanly. `mono` draws the same body as a solid shadow. */
export type P = [number, number];
export type Mood = 'calm' | 'tired' | 'happy' | 'surprised';

/* mitten hand with thumb and two finger creases, turned along the forearm */
export const Hand: React.FC<{at: P; from: P; skin: string; crease?: string}> = ({at, from, skin, crease}) => {
  const a = (Math.atan2(at[1] - from[1], at[0] - from[0]) * 180) / Math.PI;
  const up = Math.cos((a * Math.PI) / 180) >= 0 ? -1 : 1;
  return (
    <g transform={`translate(${at}) rotate(${a})`}>
      <path d="M-12 -17 Q4 -23 22 -17 Q36 -12 34 0 Q36 14 20 18 Q2 22 -12 16 Z" fill={skin} />
      <path d={`M-4 ${up * 12} Q6 ${up * 34} 18 ${up * 25} Q22 ${up * 18} 12 ${up * 12} Z`} fill={skin} />
      {crease && <path d="M18 -5 L31 -5 M18 6 L31 6" stroke={crease} strokeWidth={3.5} strokeLinecap="round" />}
    </g>
  );
};

const limb = (s: P, h: P, l1: number, l2: number, bend: number): {e: P; h: P} => {
  const dx = h[0] - s[0], dy = h[1] - s[1];
  const d = Math.max(Math.abs(l1 - l2) + 1, Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx);
  const b = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const e: P = [s[0] + Math.cos(a + b * bend) * l1, s[1] + Math.sin(a + b * bend) * l1];
  return {e, h: [s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d]};
};

export type Outfit = {
  kind: 'owner' | 'saree' | 'shirt';
  top: string; topShade: string; bottom: string; skin: string; hair: string; bun?: boolean;
};
export const OWNER: Outfit = {kind: 'owner', top: C.marigold, topShade: C.amber, bottom: C.veshti, skin: C.skin, hair: C.hair};

export type PersonProps = {
  outfit?: Outfit; mono?: string; eye?: boolean;
  handL?: P; handR?: P; bendL?: number; bendR?: number;
  footL?: P; footR?: P; drop?: number; sit?: boolean;
  lean?: number; headTilt?: number; mood?: Mood; blink?: number; t?: number;
  holdL?: React.ReactNode; holdR?: React.ReactNode;
};

export const Person: React.FC<PersonProps> = ({
  outfit = OWNER, mono, eye, handL = [-106, -256], handR = [106, -256], bendL = 1, bendR = -1,
  footL = [-40, 0], footR = [40, 0], drop = 0, sit = false, lean = 0, headTilt = 0,
  mood = 'calm', blink = 0, t = 0, holdL, holdR,
}) => {
  const c = (x: string) => mono ?? x;
  const o = outfit;
  const dy = drop + (sit ? 190 : 0);
  const sL: P = [-72, -446 + dy], sR: P = [72, -446 + dy];
  const L = limb(sL, [handL[0], handL[1]], 106, 100, bendL);
  const R = limb(sR, [handR[0], handR[1]], 106, 100, bendR);
  const hemL = Math.min(-58, footL[0] - 30), hemR = Math.max(58, footR[0] + 30);
  const sway = Math.sin(t * 6) * 3;

  const arm = (s: P, a: {e: P; h: P}, shade: boolean) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${s} L${a.e} L${a.h}`} stroke={c(o.skin)} strokeWidth={31} />
      <path d={`M${s} L${s[0] + (a.e[0] - s[0]) * 0.82},${s[1] + (a.e[1] - s[1]) * 0.82}`}
        stroke={c(shade ? o.topShade : o.top)} strokeWidth={50} />
      <Hand at={a.h} from={a.e} skin={c(o.skin)} crease={mono ? undefined : C.skinDark} />
    </g>
  );
  const foot = (p: P, dir: number) => (
    <g transform={`translate(${p[0]} ${p[1]})`}>
      <path d={`M${-24 * dir} -26 q${28 * dir} -6 ${54 * dir} 14 q${6 * dir} 12 ${-10 * dir} 14 L${-26 * dir} 2 Z`} fill={c(o.skin)} />
      <rect x={-34 + dir * 8} y={-4} width={68} height={12} rx={6} fill={c(C.leather)} />
    </g>
  );

  return (
    <g>
      {!sit && foot(footL, -1)}
      {!sit && foot(footR, 1)}
      {/* lower body */}
      {sit ? (
        <path d="M-132 -4 Q-150 -76 -66 -104 L66 -104 Q150 -76 132 -4 Q0 26 -132 -4 Z" fill={c(o.bottom)} />
      ) : o.kind === 'shirt' ? (
        <g fill="none" stroke={c(o.bottom)} strokeWidth={54} strokeLinecap="round">
          <path d={`M-30 ${-288 + dy} L${footL[0]} ${footL[1] - 36}`} />
          <path d={`M30 ${-288 + dy} L${footR[0]} ${footR[1] - 36}`} />
          <path d={`M-34 ${-290 + dy} L34 ${-290 + dy}`} />
        </g>
      ) : (
        <g>
          <path d={`M-64 ${-306 + dy} L64 ${-306 + dy} Q${hemR - 4} ${-160 + dy} ${hemR + sway} -24 Q0 ${-10 - sway} ${hemL + sway} -24 Q${hemL + 4} ${-160 + dy} -64 ${-306 + dy} Z`} fill={c(o.bottom)} />
          {!mono && (
            <g fill="none" strokeLinecap="round">
              <path d={`M${hemL + 4 + sway} -36 Q0 ${-22 - sway} ${hemR - 4 + sway} -36`} stroke={o.kind === 'owner' ? C.marigold : C.cream} strokeWidth={13} />
              <path d={`M18 ${-290 + dy} Q26 -170 ${22 + sway * 2} -40`} stroke={C.marigold} strokeWidth={o.kind === 'owner' ? 11 : 0} />
              <path d={`M-22 ${-270 + dy} Q-34 -180 ${-30 + sway} -90`} stroke="#EADFC4" strokeWidth={6} />
            </g>
          )}
        </g>
      )}
      <g transform={`rotate(${lean} 0 ${-290 + dy})`}>
        {arm(sL, L, false)}
        {/* torso */}
        <path d={`M-40 ${-488 + dy} Q-88 ${-482 + dy} -92 ${-436 + dy} L-70 ${-292 + dy} Q0 ${-280 + dy} 70 ${-292 + dy} L92 ${-436 + dy} Q88 ${-482 + dy} 40 ${-488 + dy} Z`} fill={c(o.top)} />
        {!mono && (
          <g>
            <path d={`M34 ${-487 + dy} Q88 ${-482 + dy} 92 ${-436 + dy} L70 ${-292 + dy} L38 ${-289 + dy} Q62 ${-390 + dy} 34 ${-487 + dy} Z`} fill={o.topShade} />
            {o.kind === 'saree' ? (
              <path d={`M-76 ${-474 + dy} L-28 ${-486 + dy} L72 ${-296 + dy} L20 ${-288 + dy} Z`} fill={o.bottom} />
            ) : (
              <g>
                <path d={`M-30 ${-490 + dy} L0 ${-446 + dy} L30 ${-490 + dy} L42 ${-474 + dy} L14 ${-450 + dy} L0 ${-464 + dy} L-14 ${-450 + dy} L-42 ${-474 + dy} Z`} fill={o.topShade} />
                <path d={`M0 ${-440 + dy} L0 ${-294 + dy}`} stroke={o.topShade} strokeWidth={5} />
                {[-420, -378, -336].map((y) => <circle key={y} cx={0} cy={y + dy} r={5.5} fill={C.cream} />)}
                <path d={`M26 ${-420 + dy} h38 v30 q-19 14 -38 0 Z`} fill={o.topShade} />
              </g>
            )}
            {o.kind !== 'saree' && (
              <g stroke={o.topShade} strokeWidth={5} fill="none" strokeLinecap="round">
                <path d={`M-70 ${-432 + dy} q20 12 30 34`} />
                <path d={`M-58 ${-330 + dy} q26 -4 40 10`} />
                <path d={`M16 ${-318 + dy} q16 -12 34 -10`} />
              </g>
            )}
            {o.kind === 'owner' && <rect x={-70} y={-306 + dy} width={140} height={16} rx={8} fill={C.cream} />}
          </g>
        )}
        {/* head */}
        <g transform={`translate(0 ${dy}) rotate(${headTilt} 0 -500)`}>
          <rect x={-20} y={-520} width={40} height={46} rx={14} fill={c(o.skin)} />
          {o.bun && <circle cx={52} cy={-612} r={32} fill={c(o.hair)} />}
          {o.bun && !mono && [0, 1, 2, 3].map((i) => <circle key={i} cx={66 + Math.cos(i * 1.4) * 14} cy={-618 + Math.sin(i * 1.4) * 22} r={7} fill={C.white} />)}
          <circle cx={-66} cy={-566} r={15} fill={c(o.skin)} />
          <circle cx={66} cy={-566} r={15} fill={c(o.skin)} />
          <path d="M-66 -590 C-70 -656 70 -656 66 -590 C66 -532 40 -498 0 -498 C-40 -498 -66 -532 -66 -590 Z" fill={c(o.skin)} />
          {!mono && (
            <g fill="none" stroke={C.skinDark} strokeWidth={4} strokeLinecap="round">
              <path d="M-70 -572 q-7 6 0 13" /><path d="M70 -572 q7 6 0 13" />
            </g>
          )}
          {/* hair: one clean shape */}
          {o.kind === 'saree' ? (
            <path d="M-70 -558 C-86 -668 -40 -668 0 -668 C50 -668 86 -650 70 -558 C62 -606 40 -626 6 -630 C-20 -598 -52 -596 -70 -558 Z" fill={c(o.hair)} />
          ) : (
            <path d="M-70 -576 C-80 -642 -50 -668 -18 -662 C-6 -690 46 -690 52 -660 C78 -652 78 -614 68 -576 C62 -604 54 -614 44 -620 C14 -606 -28 -616 -46 -628 C-60 -614 -64 -598 -70 -576 Z" fill={c(o.hair)} />
          )}
          {!mono && (
            <g>
              <g stroke={o.hair} strokeWidth={8} strokeLinecap="round" fill="none">
                {mood === 'tired' ? (<><path d="M-42 -588 L-14 -596" /><path d="M42 -588 L14 -596" /></>)
                  : mood === 'surprised' ? (<><path d="M-42 -604 q14 -12 28 -2" /><path d="M42 -604 q-14 -12 -28 -2" /></>)
                  : (<><path d="M-42 -595 q14 -7 28 -2" /><path d="M42 -595 q-14 -7 -28 -2" /></>)}
              </g>
              {mood === 'happy' ? (
                <g stroke={o.hair} strokeWidth={7} strokeLinecap="round" fill="none"><path d="M-40 -564 q12 -16 24 0" /><path d="M16 -564 q12 -16 24 0" /></g>
              ) : mood === 'tired' || blink > 0.5 ? (
                <g stroke={o.hair} strokeWidth={7} strokeLinecap="round" fill="none"><path d="M-40 -568 q12 9 24 0" /><path d="M16 -568 q12 9 24 0" /></g>
              ) : (
                <g>
                  {[-28, 28].map((x) => (
                    <g key={x}>
                      <ellipse cx={x} cy={-567} rx={14} ry={mood === 'surprised' ? 15 : 11.5} fill={C.white} />
                      <circle cx={x + 2} cy={-566} r={8} fill={o.hair} />
                      <circle cx={x + 5} cy={-569} r={2.8} fill={C.white} />
                      <path d={`M${x - 14} -572 Q${x} -585 ${x + 14} -572`} stroke={o.hair} strokeWidth={4.5} fill="none" strokeLinecap="round" />
                    </g>
                  ))}
                </g>
              )}
              <path d="M2 -562 q10 18 -8 20" stroke={C.skinDark} strokeWidth={6} fill="none" strokeLinecap="round" />
              {o.kind !== 'saree' && <path d="M-22 -656 Q10 -676 40 -652" stroke="#5A3D2E" strokeWidth={8} fill="none" strokeLinecap="round" />}
              <circle cx={-44} cy={-540} r={11} fill={C.coral} opacity={0.4} />
              <circle cx={44} cy={-540} r={11} fill={C.coral} opacity={0.4} />
              {o.kind === 'owner' && <path d="M0 -530 C-12 -542 -34 -538 -44 -520 C-28 -518 -12 -516 0 -524 C12 -516 28 -518 44 -520 C34 -538 12 -542 0 -530 Z" fill={o.hair} />}
              {o.kind === 'saree' && <circle cx={0} cy={-605} r={6} fill={C.coral} />}
              {mood === 'happy' ? <path d="M-18 -516 Q0 -494 18 -516 Z" fill={C.white} stroke={o.hair} strokeWidth={5} strokeLinejoin="round" />
                : mood === 'surprised' ? <ellipse cx={0} cy={-511} rx={8} ry={9} fill={o.hair} />
                : <path d={mood === 'tired' ? 'M-13 -507 Q0 -515 13 -507' : 'M-13 -512 Q0 -503 13 -512'} stroke={o.hair} strokeWidth={6} fill="none" strokeLinecap="round" />}
            </g>
          )}
          {mono && eye && <ellipse cx={28} cy={-567} rx={10} ry={12} fill={C.cream} />}
          {mono && eye && <ellipse cx={-18} cy={-567} rx={10} ry={12} fill={C.cream} />}
        </g>
        {holdL && <g transform={`translate(${L.h})`}>{holdL}</g>}
        {arm(sR, R, true)}
        {holdR && (
          <g transform={`translate(${R.h})`}>
            {holdR}
            {/* fingers wrapped round the front of the glass / phone */}
            {[-6, 8, 22].map((y) => <rect key={y} x={-4} y={y - 6} width={30} height={12} rx={6} fill={c(o.skin)} stroke={mono ? undefined : C.skinDark} strokeWidth={2.5} />)}
          </g>
        )}
      </g>
    </g>
  );
};

/* cross-legged rest, head bowed. Background-coloured edges keep every limb readable. */
export const Seated: React.FC<{color: string; gap: string; breathe?: number; bow?: number}> = ({color, gap, breathe = 0, bow = 1}) => {
  const line = (d: string, w: number) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={gap} strokeWidth={w + 16} /><path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
  const hy = -372 + bow * 34 + breathe;
  return (
    <g>
      <path d={`M-52 ${-318 + breathe} Q0 ${-340 + breathe} 52 ${-318 + breathe} L60 -96 L-60 -96 Z`} fill={color} />
      {line('M-48 -88 L-188 -62 L40 -22', 58)}
      {line('M48 -88 L188 -62 L-40 -22', 58)}
      <ellipse cx={68} cy={-18} rx={40} ry={19} fill={color} stroke={gap} strokeWidth={7} />
      <ellipse cx={-68} cy={-18} rx={40} ry={19} fill={color} stroke={gap} strokeWidth={7} />
      {line(`M-58 ${-296 + breathe} L-150 -188 L-170 -88`, 36)}
      {line(`M58 ${-296 + breathe} L150 -188 L170 -88`, 36)}
      <Hand at={[-174, -70]} from={[-164, -130]} skin={color} />
      <Hand at={[174, -70]} from={[164, -130]} skin={color} />
      <g transform={`translate(0 ${hy})`}>
        <circle r={66} fill={color} stroke={gap} strokeWidth={9} />
        <path d="M-66 -10 C-80 -76 -46 -100 -16 -92 C-4 -118 46 -116 52 -90 C80 -80 82 -40 64 -8 Z" fill={color} />
        <g stroke={C.cream} strokeWidth={7} fill="none" strokeLinecap="round">
          <path d="M-34 14 q11 10 22 0" /><path d="M12 14 q11 10 22 0" />
        </g>
      </g>
    </g>
  );
};

export const Tea: React.FC<{t: number; mono?: string}> = ({t, mono}) => (
  <g transform="translate(-6 -30)">
    {[0, 1, 2].map((i) => {
      const p = (t * 0.55 + i / 3) % 1;
      return <path key={i} d={`M${-12 + i * 12} ${-18 - p * 46} c14 -12 -14 -24 0 -40`} stroke={mono ?? '#D9A441'}
        strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)} />;
    })}
    <path d="M-27 -12 L27 -12 L20 56 Q0 62 -20 56 Z" fill={mono ?? C.white} />
    {!mono && <path d="M-23 2 L23 2 L18 48 Q0 53 -18 48 Z" fill="#C96A12" />}
    {!mono && <path d="M-25 -6 L25 -6 L23 4 L-23 4 Z" fill="#F3C27A" />}
  </g>
);

export const Phone: React.FC<{rot?: number; s?: number}> = ({rot = 0, s = 1}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-32} y={-58} width={64} height={112} rx={14} fill={C.ink} stroke={C.white} strokeWidth={5} />
    <rect x={-22} y={-44} width={44} height={82} rx={6} fill={C.white} />
    <rect x={-16} y={-36} width={26} height={13} rx={6} fill={C.tealSoft} />
    <rect x={-8} y={-16} width={24} height={13} rx={6} fill={C.coral} />
    <rect x={-16} y={4} width={30} height={13} rx={6} fill={C.marigold} />
  </g>
);

/* Long flat cast shadow: the same silhouette laid onto the floor from the feet. */
export const Cast: React.FC<{skew?: number; len?: number; children: React.ReactNode; opacity?: number}> =
({skew = 0.55, len = 0.6, children, opacity = 1}) => (
  <g transform={`matrix(1 0 ${-skew} ${-len} 0 0)`} opacity={opacity}>{children}</g>
);
