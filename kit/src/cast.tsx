import React from 'react';
import {C} from './theme';
import {Outfit, P, Tea} from './rig';

/* The recurring cast. Do not restyle these per reel. */
export const INK = C.ink;   // real shadow
export const AGENT = C.teal; // Vantaverse agent

export const CUSTOMERS: Outfit[] = [
  {kind: 'shirt', top: C.teal, topShade: '#079B8F', bottom: C.ink, skin: '#8F5533', hair: C.hair},
  {kind: 'saree', top: C.coral, topShade: '#E85535', bottom: C.coralSoft, skin: '#B97B4E', hair: C.hair, bun: true},
  {kind: 'shirt', top: C.marigold, topShade: C.amber, bottom: C.ink, skin: '#7F4A2B', hair: C.hair},
];

/* right hand position when holding the tea glass */
export const TEA_HAND: P = [126, -418];

export const blinkAt = (t: number) => (t % 2.7 > 2.58 ? 1 : 0);

/* spread on <Person> for the owner standing with tea; t = seconds */
export const ownerIdle = (t: number) => ({
  handR: [TEA_HAND[0], TEA_HAND[1] + Math.sin(t * 2.4) * 4] as P, bendR: 1,
  holdR: <Tea t={t} />, drop: Math.sin(t * 2.4) * 3, blink: blinkAt(t), t,
});

/* spread on <Person> for a walk cycle; amount 0..1 fades it in and out */
export const walkPose = (t: number, amount = 1) => {
  const w = t * Math.PI * 3.4, step = Math.sin(w) * amount;
  return {
    drop: -Math.abs(step) * 14,
    footL: [-40 + step * 60, -Math.max(0, Math.cos(w)) * 36 * amount] as P,
    footR: [40 - step * 60, -Math.max(0, -Math.cos(w)) * 36 * amount] as P,
  };
};

export const At: React.FC<{x: number; y: number; s?: number; flip?: boolean; children: React.ReactNode}> =
({x, y, s = 1, flip, children}) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{children}</g>;
