import React from 'react';

/* Vantaverse mark drawn flat: two bars forming a V with a pin at the foot.
   Copy into a reel's src/ folder. Sizes are for a 1080x1920 SVG. */
const INK = '#14213D';

export const Mark: React.FC<{size: number}> = ({size}) => (
  <g transform={`scale(${size / 400})`}>
    <rect x={-200} y={-200} width={400} height={400} rx={96} fill={INK} />
    <path d="M-110 -112 L-3 112" stroke="#C9CDD8" strokeWidth={90} strokeLinecap="round" />
    <path d="M103 -112 L-3 112" stroke="#FFFFFF" strokeWidth={90} strokeLinecap="round" />
    <circle cx={-3} cy={122} r={12} fill={INK} />
  </g>
);

/* top-right badge for every shot */
export const Brand: React.FC<{font?: string}> = ({font = 'Poppins, sans-serif'}) => (
  <g transform="translate(714 120)">
    <rect width={310} height={78} rx={39} fill="#FFFFFF" />
    <g transform="translate(40 39)"><Mark size={60} /></g>
    <text x={80} y={51} fontFamily={font} fontSize={34} fontWeight={800} fill={INK}>Vantaverse</text>
  </g>
);
