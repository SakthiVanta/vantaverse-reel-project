import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './theme';
import {Cast, OWNER, Outfit, Person, Phone, Tea} from './rig';
import {At, CUSTOMERS, ownerIdle, walkPose} from './cast';
import {Brand, Caption, EndCard, Hook, SmallCta, BrandLarge} from './ui';
import {AlarmClock, Bubble, Calendar, FilmStrip, Grain, Rewind, Shutter} from './loop';

/* the five regulars: three from the kit plus two new */
export const REGULARS: Outfit[] = [
  ...CUSTOMERS,
  {kind: 'saree', top: C.teal, topShade: '#079B8F', bottom: C.tealSoft, skin: '#A9683F', hair: '#B9BECB', bun: true},
  {kind: 'shirt', top: C.white, topShade: '#D9DCE4', bottom: C.coral, skin: '#B97B4E', hair: C.hair},
];
export const ASKS = ['Rate?', 'Timing?', 'Location?', 'Stock?', 'Offer?'];

const Cust: React.FC<{i: number; x: number; y: number; s: number}> = ({i, x, y, s}) => (
  <At x={x} y={y} s={s}>
    <Cast skew={0.6} len={0.2}><Person outfit={REGULARS[i]} mono={C.floorShade} /></Cast>
    <Person outfit={REGULARS[i]} handR={[132, -406]} bendR={1} holdR={i % 2 ? <Phone rot={8} s={0.8} /> : undefined} />
  </At>
);
const Own: React.FC<React.ComponentProps<typeof Person> & {x: number; y: number; s: number}> = ({x, y, s, ...p}) => (
  <At x={x} y={y} s={s}>
    <Cast skew={-0.6} len={0.22}><Person mono={p.mono ?? C.floorShade} /></Cast>
    <Person {...ownerIdle(0.2)} {...p} />
  </At>
);

/* 1. hook */
const P1 = () => (
  <FilmStrip level={0}>
    <Shutter open={0.62} />
    <AlarmClock x={860} y={620} s={0.95} ring />
    <Own x={330} y={1640} s={1.22} mood="happy" handL={[-196, -560]} />
    <Cust i={0} x={820} y={1690} s={1.02} />
    <Bubble x={800} y={960} text="Rate evlo?" s={1.25} />
    <Rewind x={560} y={1190} s={0.9} color={C.coral} />
  </FilmStrip>
);
const Top1 = () => (<><Brand /><Hook line1="Innaikkum adhe" line2="KELVI-YA?" y={360} /><SmallCta word="LOOP" x={660} y={1600} /></>);

/* 2. loops speed up */
const P2 = () => (
  <g>
    <FilmStrip level={1}>
      <Shutter open={1} />
      <Calendar x={260} y={520} s={1.2} date="1" tearing />
      <AlarmClock x={820} y={520} s={0.85} spin={-70} />
      <Own x={540} y={1330} s={0.9} mood="tired" headTilt={8} />
      {[0, 1, 2, 3, 4].map((i) => <Cust key={i} i={i} x={130 + i * 205} y={1760 + (i % 2) * 70} s={0.62} />)}
      {ASKS.map((q, i) => <Bubble key={q} x={150 + i * 195} y={1190 + (i % 2) * 110} text={q} s={0.78} />)}
    </FilmStrip>
  </g>
);

/* 3. glitch: he sees the loop */
const P3 = () => {
  const scene = (
    <g>
      <Shutter open={1} wall={C.cream} />
      <AlarmClock x={850} y={600} s={0.8} spin={-200} />
      <Own x={540} y={1800} s={1.75} mood="surprised" handR={[60, -470]} />
    </g>
  );
  return (
    <FilmStrip level={2}>
      {scene}
      {[[700, 60, 46], [980, 44, -60], [1330, 30, 34]].map(([y, h, dx], i) => (
        <g key={i}>
          <clipPath id={`g${i}`}><rect x={0} y={y} width={1080} height={h} /></clipPath>
          <g clipPath={`url(#g${i})`}><g transform={`translate(${dx} 0)`}>{scene}</g></g>
          <rect x={0} y={y} width={1080} height={6} fill={i % 2 ? C.teal : C.coral} />
        </g>
      ))}
      <Bubble x={300} y={800} text="200 rubaai..." s={0.95} />
    </FilmStrip>
  );
};

/* 4. the agent steps out of the frame edge */
const P4 = () => (
  <g>
    <FilmStrip level={2}>
      <Shutter open={1} />
      <Calendar x={270} y={520} date="2" />
      <Own x={300} y={1600} s={0.95} mood="surprised" />
      <Cust i={1} x={520} y={1760} s={0.74} />
      <Cust i={2} x={700} y={1830} s={0.74} />
      <Bubble x={520} y={1150} text="Timing?" s={0.85} />
    </FilmStrip>
    {/* drawn outside the clip so it breaks the loop frame */}
    <At x={940} y={1690} s={1.24}>
      <Person mono={C.teal} eye {...walkPose(0.15)} handL={[-220, -520]} bendL={1} handR={[112, -268]} lean={-5} />
    </At>
    <Bubble x={640} y={780} text="9 to 9, ellaa naalum!" color={C.teal} ink={C.white} s={1.05} />
  </g>
);

/* 5. a new day */
const P5 = () => (
  <g>
    <Shutter open={1} wall={C.tealPale} />
    <Calendar x={180} y={520} s={0.8} date="2" />
    <At x={790} y={1440} s={0.82}><Person mono={C.teal} eye handR={[170, -470]} bendR={1} handL={[-120, -360]} /></At>
    <Bubble x={830} y={760} text="Stock irukku!" color={C.teal} ink={C.white} s={0.85} />
    <Cust i={3} x={960} y={1780} s={0.64} />
    <rect x={180} y={1440} width={420} height={40} rx={14} fill={C.amber} />
    <Own x={390} y={1800} s={1.3} mood="happy" holdR={<g transform="scale(1.35)"><Tea t={0.4} /></g>} />
    <rect x={120} y={1600} width={130} height={110} rx={14} fill={C.coral} />
    <rect x={136} y={1520} width={98} height={86} rx={12} fill={C.marigold} />
  </g>
);

/* 6. end card */
const P6 = () => (
  <g>
    <rect width={1080} height={1920} fill={C.cream} />
    <rect y={1470} width={1080} height={450} fill={C.ground} />
    <AlarmClock x={180} y={1100} s={0.75} />
    <At x={600} y={1660} s={1.15}>
      <Cast skew={-0.7} len={0.14}><Person mono={C.ink} /></Cast>
      <Person {...ownerIdle(0.2)} {...walkPose(0.21)} mood="happy" />
    </At>
    <EndCard question="Neenga loop-la maatiteengala?" word="LOOP" />
    <BrandLarge y={1820} />
  </g>
);

const PANELS = [P1, P2, P3, P4, P5, P6];
const LINES: Array<[string, string] | null> = [null, ['5 kelvi. 2 mani neram pochu.', C.coral], ['...naan loop-la irukkena?', C.ink],
  ['Kekkum munnadiye bathil!', C.teal], ['Pudhu naal. Soodaana tea.', C.teal], null];

export const Panel: React.FC<{n: number}> = ({n}) => {
  const Scene = PANELS[n];
  const line = LINES[n];
  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Scene />
        <Grain />
        {n === 0 ? <Top1 /> : n < 5 ? (<><SmallCta word="LOOP" /><Brand /><Caption text={line![0]} color={line![1]} /></>) : null}
      </svg>
    </AbsoluteFill>
  );
};

const Name: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={800} fill={C.ink}>{t}</text>
);

export const Sheet: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.cream}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Brand />
      <text x={56} y={170} fontFamily={FONT} fontSize={46} fontWeight={900} fill={C.ink}>Same Day Again: cast</text>
      {([['calm', 'Loop 1'], ['tired', 'Loop 9'], ['surprised', 'Glitch'], ['happy', 'New day']] as const).map(([mood, label], i) => (
        <g key={label}>
          <At x={150 + i * 260} y={760} s={0.66}><Person outfit={OWNER} {...ownerIdle(0.2)} mood={mood} /></At>
          <Name x={150 + i * 260} y={820} t={label} />
        </g>
      ))}
      <At x={300} y={1300} s={0.62}><Person mono={C.ink} eye /></At><Name x={300} y={1360} t="Ink shadow (the loop)" />
      <At x={760} y={1300} s={0.62}><Person mono={C.teal} eye handL={[-190, -520]} bendL={1} /></At><Name x={760} y={1360} t="Teal agent" />
      {REGULARS.map((o, i) => (
        <g key={i}>
          <At x={116 + i * 212} y={1800} s={0.5}><Person outfit={o} mood="calm" /></At>
          <Name x={116 + i * 212} y={1860} t={ASKS[i]} />
        </g>
      ))}
      <Grain />
    </svg>
  </AbsoluteFill>
);
