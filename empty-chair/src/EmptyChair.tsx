import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, antic, ip, mix, pop, seg, settle} from './theme';
import {Cast, Outfit, P, Person, Seated, Tea} from './rig';
import {Cape, Chair, Clippings, Pile, Salon, Scissors, Slot, SmallCta} from './set';

/* THE EMPTY CHAIR - pure flat 2D. Marigold-shirt owner + tea, ink shadow =
   the real (tired) shadow, teal shadow = Vantaverse agent. 30s. */

type S = {f: number; t: number};
const blinkAt = (t: number) => (t % 2.7 > 2.58 ? 1 : 0);
const At: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> =
({x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const snip = (t: number) => Math.max(0, Math.sin(t * Math.PI * 6)) * 22 + 3;

const idle = (t: number) => ({
  handR: [126, -418 + Math.sin(t * 2.4) * 4] as P, bendR: 1,
  holdR: <Tea t={t} />, drop: Math.sin(t * 2.4) * 3, blink: blinkAt(t), t,
});

const GUESTS: Outfit[] = [
  {kind: 'shirt', top: C.teal, topShade: '#079B8F', bottom: C.ink, skin: '#8F5533', hair: C.hair},
  {kind: 'saree', top: C.coral, topShade: '#E85535', bottom: C.coralSoft, skin: '#B97B4E', hair: C.hair, bun: true},
  {kind: 'shirt', top: C.marigold, topShade: C.amber, bottom: C.ink, skin: '#7F4A2B', hair: C.hair},
];
const XS = [200, 540, 880], TIMES = ['10:00', '10:30', '11:00'];
const SHADE = '#7E93B8';

/* a booked customer in a chair: shadow (can melt) or solid */
const Guest: React.FC<{i: number; t: number; melt?: number; solid?: number}> = ({i, t, melt = 0, solid = 0}) => (
  <g>
    {melt > 0 && <ellipse cx={0} cy={-6} rx={170 * melt} ry={26 * melt} fill={SHADE} opacity={0.6 * (1 - Math.max(0, melt - 0.7) * 3.3)} />}
    {solid < 1 && (
      <g transform={`scale(${1 + melt * 0.35} ${1 - melt * 0.9})`} opacity={(1 - melt) * (1 - solid)}>
        <Person outfit={GUESTS[i]} mono={SHADE} handL={[-34, -262]} handR={[34, -262]} drop={90} footL={[-52, -70]} footR={[52, -70]} />
        <Cape color={SHADE} />
      </g>
    )}
    {solid > 0 && (
      <g opacity={solid} transform={`scale(${1 + Math.sin(solid * Math.PI) * 0.06})`}>
        <Person outfit={GUESTS[i]} handL={[-34, -262]} handR={[34, -262]} drop={90 + Math.sin(t * 2.4 + i) * 3} footL={[-52, -70]} footR={[52, -70]} mood="happy" headTilt={Math.sin(t * 1.6 + i * 2) * 4} />
        <Cape />
      </g>
    )}
  </g>
);

/* 0-3s hook: ink shadow cuts hair above an empty chair while the owner sips tea */
const Scene1: React.FC<S> = ({f, t}) => (
  <g>
    <Salon t={t} mirrors={[560]} clock={[880, 380]} spin={2.4} />
    <At x={560} y={1450} s={1.25}><Cast skew={0.4} len={0.3}><Chair mono={C.floorShade} /></Cast><Chair /></At>
    <Clippings x={590} y={820} floor={1440} t={t} />
    <Pile x={600} y={1466} />
    <At x={880} y={1460} s={1.15}>
      <Person mono={C.ink} eye t={t} lean={-7 + Math.sin(t * 11) * 2} headTilt={-12 + Math.sin(t * 9) * 4} drop={Math.abs(Math.sin(t * 9)) * 8}
        handL={[-214 + Math.sin(t * 13) * 14, -522 + Math.cos(t * 10) * 16]} bendL={1}
        handR={[-96, -470 + Math.sin(t * 15) * 26]} bendR={-1} holdL={<Scissors open={snip(t)} />} />
    </At>
    <At x={190} y={1500} s={1.02}>
      <Cast skew={0.6} len={0.14}><Person mono={C.floorShade} /></Cast>
      <Person {...idle(t)} mood={f > 56 ? 'surprised' : 'calm'} headTilt={seg(f, 56, 70) * 8 - antic(f, 56) * 4 + settle(f, 70, 3)}
        handR={[126, mix(-470, -418, seg(f, 46, 62))]} />
    </At>
    <SmallCta y={1600} />
  </g>
);

/* 3-8s: three booked customers melt away at their slot times */
const Scene2: React.FC<S> = ({f, t}) => (
  <g>
    <Salon t={t} mirrors={XS} clock={[810, 330]} spin={1.6} />
    {XS.map((x, i) => {
      const at = 24 + i * 34;
      return (
        <g key={x}>
          <At x={x} y={1400} s={0.82}><Chair /><Guest i={i} t={t} melt={seg(f, at + 10, at + 46)} /></At>
          <Slot x={x} y={560} time={TIMES[i]} on={ip(f, [at, at + 12], [0, 1])} />
        </g>
      );
    })}
    <At x={150} y={1860} s={0.82}>
      <Person {...idle(t)} mood="tired" headTilt={mix(0, 10, seg(f, 60, 130))} />
    </At>
    <SmallCta />
  </g>
);

/* 8-12s: the real shadow slumps into a chair; the owner looks at it */
const Scene3: React.FC<S> = ({f, t}) => {
  const fall = seg(f, 14, 40), look = seg(f, 46, 70);
  const push = 1 + seg(f, 0, 120) * 0.07;
  return (
    <g>
      <g transform={`translate(540 1100) scale(${push}) translate(-540 -1100)`}>
        <Salon t={0} wall={C.peach} mirrors={[360]} clock={[860, 420]} spin={0.08} />
        <At x={360} y={1520} s={1.3}>
          <Cast skew={0.4} len={0.24}><Chair mono={C.floorShade} /></Cast>
          <Chair />
          <g transform={`scale(${1 + settle(f, 40, 0.07)} ${1 - settle(f, 40, 0.08)})`}>
            <Person outfit={GUESTS[0]} mono={C.ink} t={t} drop={mix(-20, 100, fall)} headTilt={26 * fall + Math.sin(t * 2) * 2} lean={8 * fall}
              footL={[mix(-40, -118, fall), 0]} footR={[mix(40, 126, fall), 0]}
              handL={[mix(-106, -150, fall), mix(-266, -170, fall)]} handR={[mix(106, 150, fall), mix(-266, -150, fall)]} />
          </g>
        </At>
        <At x={830} y={1520} s={1.2}>
          <Cast skew={0.5} len={0.2}><Person mono="#F2B873" /></Cast>
          <Person {...idle(t)} mood={look > 0.6 ? 'tired' : 'surprised'} headTilt={-13 * look + antic(f, 46) * 6 + settle(f, 70, -4)} />
        </At>
        <Pile x={560} y={1600} />
      </g>
      <SmallCta />
    </g>
  );
};

/* 12-20s: teal agent reminds each fading customer; they turn solid and sit */
const Scene4: React.FC<S> = ({f, t}) => {
  const hits = [50, 104, 158];
  const x = ip(f, [0, 34, 60, 88, 114, 142, 168, 210], [-160, 200, 200, 540, 540, 880, 880, 880]);
  const prev = ip(f - 3, [0, 34, 60, 88, 114, 142, 168, 210], [-160, 200, 200, 540, 540, 880, 880, 880]);
  const moving = Math.min(1, Math.abs(x - prev) / 14);
  const w = t * Math.PI * 3.4, step = Math.sin(w) * moving;
  const reach = Math.max(...hits.map((h) => seg(f, h - 14, h) * (1 - seg(f, h + 6, h + 20))));
  return (
    <g>
      <Salon t={t} wall={C.tealPale} mirrors={XS} clock={[810, 330]} spin={0.5} />
      {XS.map((cx, i) => {
        const h = hits[i];
        /* starts to dissolve, then the reminder catches it */
        const melt = seg(f, h - 44, h) * 0.55 * (1 - seg(f, h, h + 12));
        const dot = pop(f, h + 8);
        return (
          <g key={cx}>
            <At x={cx} y={1400} s={0.82}><Chair /><Guest i={i} t={t} melt={melt} solid={seg(f, h, h + 18)} /></At>
            <Slot x={cx} y={560} time={TIMES[i]} on={ip(f, [h - 30, h - 18], [0, 1])} booked={f >= h} />
            {f >= h && f < h + 30 && <circle cx={cx} cy={780} r={30 + (f - h) * 5} fill="none" stroke={C.coral} strokeWidth={10} opacity={1 - (f - h) / 30} />}
            <g transform={`translate(${cx} 660) scale(${Math.max(0, dot)})`}><circle r={28} fill={C.coral} /><circle r={10} fill={C.white} /></g>
            {f >= h - 6 && f < h + 26 && (
              <g transform={`translate(${cx + 90} ${720 - seg(f, h - 6, h + 20) * 60}) rotate(${Math.sin(f * 1.3) * 16}) scale(${pop(f, h - 6, 10)})`}>
                <path d="M-44 26 q14 -14 14 -44 a30 32 0 0 1 60 0 q0 30 14 44 Z" fill={C.marigold} /><circle cy={38} r={11} fill={C.marigold} />
              </g>
            )}
          </g>
        );
      })}
      <At x={x} y={1800} s={1.0}>
        <Person mono={C.teal} eye t={t} drop={-Math.abs(step) * 14} lean={moving * 6} headTilt={-6 * reach}
          footL={[-40 + step * 60, -Math.max(0, Math.cos(w)) * 36 * moving]} footR={[40 - step * 60, -Math.max(0, -Math.cos(w)) * 36 * moving]}
          handL={[-106 + step * 50, -256]} handR={[mix(106 - step * 50, 120, reach), mix(-256, -640, reach)]} bendR={reach > 0.4 ? 1 : -1} />
      </At>
      <SmallCta />
    </g>
  );
};

/* 20-27s: chairs full; owner and real shadow rest; teal sweeps on the beat */
const Scene5: React.FC<S> = ({f, t}) => {
  const sweep = Math.sin(t * Math.PI * 2);
  const bx = 820 + sweep * 60;
  return (
    <g>
      <Salon t={t} wall={C.tealPale} mirrors={XS} clock={[810, 330]} spin={0.05} />
      {XS.map((cx, i) => (
        <g key={cx}>
          <At x={cx} y={1400} s={0.82}><Chair /><Guest i={i} t={t} solid={1} /></At>
          <g transform={`translate(${cx} 660)`}><circle r={28} fill={C.coral} /><circle r={10} fill={C.white} /></g>
          <Slot x={cx} y={560} time={TIMES[i]} on={1} booked />
        </g>
      ))}
      <At x={430} y={1800} s={0.82}><Seated color={C.ink} gap={C.ground} breathe={Math.sin(t * 2) * 4} bow={0.6} /></At>
      <At x={170} y={1780} s={0.9}><Person {...idle(t)} mood="happy" headTilt={-5 + Math.sin(t * 2) * 3} /></At>
      <Pile x={bx - 140 - sweep * 20} y={1790} />
      <At x={900} y={1780} s={0.92}>
        <Person mono={C.teal} eye t={t} lean={-8 + sweep * 5} headTilt={-8 + sweep * 4} drop={Math.abs(sweep) * 8}
          handL={[-130 + sweep * 46, -300]} bendL={1} handR={[-30 + sweep * 30, -420]} bendR={1} />
        <g transform={`rotate(${38 - sweep * 14} ${-50 + sweep * 34} -380)`}>
          <path d={`M${-50 + sweep * 34} -440 L${-50 + sweep * 34} -60`} stroke={C.amber} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${-92 + sweep * 34} -66 h84 l18 66 h-120 Z`} fill={C.marigold} />
        </g>
      </At>
      <SmallCta />
    </g>
  );
};

/* 27-30s: owner walks to camera with both shadows; big CTA */
const Scene6: React.FC<S> = ({f, t}) => {
  const walk = 1 - seg(f, 34, 54);
  const step = Math.sin(t * Math.PI * 3.4) * walk;
  const q = seg(f, 2, 14), cta = pop(f, 8, 18), grow = seg(f, 6, 40);
  return (
    <g>
      <Salon t={t} />
      <g textAnchor="middle" fontFamily={FONT} fontWeight={800} fill={C.ink} opacity={q}>
        <text x={540} y={300} fontSize={76}>Ungal chair empty-ya?</text>
      </g>
      <g transform={`translate(540 588) scale(${cta})`} textAnchor="middle" fontFamily={FONT} fontWeight={900}>
        <rect x={-446} y={-184} width={892} height={380} rx={64} fill={C.coral} />
        <text y={-62} fontSize={80} fill={C.white}>Comment</text>
        <rect x={-396} y={-22} width={792} height={180} rx={40} fill={C.white} />
        <text y={130} fontSize={170} letterSpacing={6} fill={C.ink}>CHAIR</text>
      </g>
      <At x={540} y={mix(1420, 1520, seg(f, 0, 50))} s={mix(0.82, 1.06, seg(f, 0, 50))}>
        <Cast skew={mix(0, 0.95, grow)} len={mix(0.1, 0.5, grow)}><Person mono={C.ink} handL={[-150, -330]} /></Cast>
        <Cast skew={mix(0, -0.95, grow)} len={mix(0.1, 0.5, grow)}><Person mono={C.teal} handR={[150, -330]} /></Cast>
        <Person {...idle(t)} mood="happy" drop={-Math.abs(step) * 12}
          footL={[-40 + step * 40, -Math.max(0, step) * 24]} footR={[40 - step * 40, -Math.max(0, -step) * 24]} />
      </At>
      <text x={540} y={1800} textAnchor="middle" fontFamily={FONT} fontSize={40} fontWeight={900} letterSpacing={14} fill={C.ink} opacity={seg(f, 40, 58)}>VANTAVERSE</text>
    </g>
  );
};

const SHOTS: Array<{start: number; end: number; Scene: React.FC<S>; wipe: string; at: P}> = [
  {start: 0, end: 90, Scene: Scene1, wipe: C.cream, at: [540, 960]},
  {start: 90, end: 240, Scene: Scene2, wipe: C.coral, at: [560, 820]},
  {start: 240, end: 360, Scene: Scene3, wipe: C.ink, at: [360, 1200]},
  {start: 360, end: 600, Scene: Scene4, wipe: C.teal, at: [0, 1500]},
  {start: 600, end: 810, Scene: Scene5, wipe: C.marigold, at: [540, 900]},
  {start: 810, end: 900, Scene: Scene6, wipe: C.coral, at: [540, 1100]},
];
const WIPE = 18, R = 2300;

/* optional audio from Muse: public/sfx.(wav|mp3) and public/voice/line1..6.mp3 */
export const EmptyChair: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const have = new Set(getStaticFiles().map((x) => x.name.replace(/\\/g, '/')));
  const sfx = ['sfx.wav', 'sfx.mp3'].find((n) => have.has(n));
  const voices = SHOTS.map((shot, i) => ({...shot, src: `voice/line${i + 1}.mp3`})).filter((v) => have.has(v.src));
  const bed = (f: number) => voices.reduce((v, {start, end}) => Math.min(v, ip(f, [start, start + 8, end - 8, end], [1, 0.3, 0.3, 1])), 1);
  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      {sfx && <Audio src={staticFile(sfx)} volume={bed} />}
      {voices.map(({src, start, end}) => (
        <Sequence key={src} from={start + 4} durationInFrames={end - start - 4}><Audio src={staticFile(src)} /></Sequence>
      ))}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {SHOTS.map(({start, end, Scene, wipe, at}, i) => {
          if (frame < start - 5 || frame >= end + WIPE) return null;
          const p = i === 0 ? 1 : seg(frame, start - 5, start + WIPE - 5);
          return (
            <g key={i}>
              <clipPath id={`w${i}`}><circle cx={at[0]} cy={at[1]} r={R * p} /></clipPath>
              <g clipPath={p < 1 ? `url(#w${i})` : undefined}><Scene f={Math.max(0, frame - start)} t={t} /></g>
              {p > 0 && p < 1 && <circle cx={at[0]} cy={at[1]} r={R * p} fill="none" stroke={wipe} strokeWidth={22 * (1 - p) + 8} />}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
