import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, antic, ip, mix, pop, seg, settle} from './theme';
import {Cast, OWNER, Outfit, P, Person, Phone, Seated, Tea} from './rig';
import {Bg, Card, Rings, Shop, SmallCta, Sparkles} from './set';

/* ONE MAN. TWO SHADOWS - pure flat 2D. Design lock: marigold-shirt owner + tea
   glass, ink shadow = real shadow, teal shadow = Vantaverse agent. */

type S = {f: number; t: number};
const blinkAt = (t: number) => (t % 2.7 > 2.58 ? 1 : 0);
const At: React.FC<{x: number; y: number; s?: number; flip?: boolean; children: React.ReactNode}> =
({x, y, s = 1, flip, children}) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{children}</g>;

const TEA_HAND: P = [126, -418];
const ownerIdle = (t: number) => ({
  handR: [TEA_HAND[0], TEA_HAND[1] + Math.sin(t * 2.4) * 4] as P, bendR: 1,
  holdR: <Tea t={t} />, drop: Math.sin(t * 2.4) * 3, blink: blinkAt(t), t,
});

const SHOPPERS: Outfit[] = [
  {kind: 'saree', top: C.teal, topShade: '#079B8F', bottom: C.tealSoft, skin: '#8F5533', hair: C.hair, bun: true},
  {kind: 'shirt', top: C.coral, topShade: '#E85535', bottom: C.ink, skin: '#B97B4E', hair: C.hair},
  {kind: 'saree', top: '#E8920A', topShade: '#C97A05', bottom: C.marigold, skin: '#7F4A2B', hair: C.hair, bun: true},
];

/* queue of customers, each holding a phone (or smiling once served) */
const Queue: React.FC<{t: number; f: number; xs: number[]; y: number; s: number; served?: boolean}> = ({t, xs, y, s, served}) => (
  <g>
    {xs.map((x, i) => {
      const bob = Math.sin(t * 3 + i * 1.7);
      return (
        <At key={i} x={x} y={y + (i % 2) * 34} s={s * (i === 1 ? 1.05 : 0.96)}>
          <Cast skew={0.7} len={0.26}><Person outfit={SHOPPERS[i]} mono={C.floorShade} /></Cast>
          <Person outfit={SHOPPERS[i]} t={t} drop={bob * 4} headTilt={bob * 3} blink={blinkAt(t + i)}
            mood={served ? 'happy' : i === 1 ? 'tired' : 'calm'}
            handR={served ? [106, -256] : [132, -406 + bob * 5]} bendR={1}
            holdR={served ? undefined : <Phone rot={8} s={0.85} />} />
        </At>
      );
    })}
  </g>
);

/* side-profile shadow sitting on the floor, typing; drawn from the owner's feet */
const TypingShadow: React.FC<{t: number}> = ({t}) => {
  const tap = (p: number) => Math.sin(t * Math.PI * 8 + p) * 15;
  const nod = Math.sin(t * Math.PI * 2) * 2.5;
  return (
    <g>
      {/* ribbon from the owner's feet into the shadow's body */}
      <path d="M350 1178 L492 1178 C500 1340 420 1420 420 1540 L250 1640 C200 1440 340 1330 350 1178 Z" fill={C.ink} />
      {/* crossed legs and torso, leaning into the work */}
      <path d="M190 1780 Q180 1690 300 1672 L520 1680 Q640 1690 690 1762 Q704 1806 640 1808 L250 1812 Q192 1816 190 1780 Z" fill={C.ink} />
      <path d="M236 1724 Q214 1520 330 1440 Q420 1396 486 1470 Q522 1540 470 1720 Z" fill={C.ink} />
      {/* head in profile with the same quiff */}
      <g transform={`rotate(${14 + nod} 430 1440)`}>
        <path d="M356 1360 C350 1270 410 1236 468 1246 C494 1222 552 1236 556 1274 C590 1290 590 1326 566 1340 L572 1366 L598 1398 L566 1406 C566 1452 530 1478 486 1470 L470 1500 L400 1490 L404 1446 C374 1430 358 1400 356 1360 Z" fill={C.ink} />
        <ellipse cx={530} cy={1362} rx={11} ry={14} fill={C.cream} />
      </g>
      {/* two arms reaching to the phone */}
      <g fill="none" stroke={C.ink} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M380 1540 L500 1650 L668 ${1586 + tap(0)}`} strokeWidth={46} />
        <path d={`M440 1520 L590 1590 L738 ${1508 + tap(2.6)}`} strokeWidth={40} />
      </g>
      <g transform={`translate(760 1572) rotate(18) scale(1.75)`}><Phone /></g>
      <circle cx={694} cy={1584 + tap(0)} r={28} fill={C.ink} />
      <circle cx={752} cy={1514 + tap(2.6)} r={24} fill={C.ink} />
    </g>
  );
};

/* 1. Hook: owner perfectly still with tea, the shadow on the floor keeps typing */
const Scene1: React.FC<S> = ({f, t}) => {
  const title = seg(f, 56, 76);
  return (
    <g>
      <Bg t={t} horizon={1180} sunX={920} sunY={520} />
      <TypingShadow t={t} />
      <At x={420} y={1185} s={1.08}>
        <Person {...ownerIdle(0)} t={t} drop={0} blink={f > 92 && f < 98 ? 1 : 0} mood={f > 92 ? 'surprised' : 'calm'} headTilt={seg(f, 92, 104) * 7 - antic(f, 92) * 4 + settle(f, 104, 3)} />
      </At>
      <Rings x={760} y={1572} t={t} />
      {[0, 1, 2].map((i) => {
        const p = pop(f, 14 + i * 24);
        const rise = seg(f, 14 + i * 24, 50 + i * 24);
        return p > 0 ? <Card key={i} x={mix(780, [820, 890, 790][i], rise)} y={mix(1470, [1020, 870, 720][i], rise) + Math.sin(t * 3 + i) * 7}
          s={p} kind="bell" rot={[-7, 6, -4][i]} /> : null;
      })}
      <g transform={`translate(540 ${294 + (1 - title) * 30})`} opacity={title} textAnchor="middle" fontFamily={FONT} fontWeight={900}>
        <text y={0} fontSize={76} fill={C.ink}>ONE MAN.</text>
        <text y={86} fontSize={76} fill={C.coral}>TWO SHADOWS.</text>
      </g>
      <SmallCta />
    </g>
  );
};

/* 2. Rush: queue piles up, ink shadow runs with parcels, owner drains */
const Scene2: React.FC<S> = ({f, t}) => {
  const w = t * Math.PI * 3.4, step = Math.sin(w);
  const x = mix(1240, 760, seg(f, 0, 46)) + Math.sin(f / 24) * 90 * seg(f, 46, 70) + settle(f, 46, -40);
  return (
    <g>
      <Bg t={t} horizon={1180} sunX={160} sunY={380} />
      <Shop x={340} y={580} t={t}>
        <At x={350} y={780} s={1.02}>
          <Person t={t} mood="tired" headTilt={9} lean={3} drop={10 + Math.sin(t * 5) * 3}
            handL={[-40, -548 + Math.sin(t * 5) * 6]} bendL={1} handR={TEA_HAND} bendR={1} holdR={<Tea t={t * 0.3} />} />
        </At>
      </Shop>
      <Queue t={t} f={f} xs={[105, 270, 435]} y={1570} s={0.92} />
      <At x={x} y={1750} s={1.02} flip>
        <Cast skew={-0.8} len={0.2}><Person mono={C.floorShade} /></Cast>
        <Person mono={C.ink} eye t={t} lean={11} headTilt={8} drop={-Math.abs(step) * 16}
          footL={[-40 + step * 76, -Math.max(0, Math.cos(w)) * 46]} footR={[40 - step * 76, -Math.max(0, -Math.cos(w)) * 46]}
          handL={[52, -360]} bendL={1} handR={[150, -372]} bendR={1} />
        <g transform={`translate(112 ${-424 - Math.abs(step) * 16})`}>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${i * 8} ${-i * 84 + Math.sin(w * 2 + i) * 6}) rotate(${Math.sin(w + i) * 5})`}>
              <rect x={-62} y={-42} width={124} height={84} rx={12} fill={i ? C.marigold : C.coral} />
              <rect x={-9} y={-42} width={18} height={84} fill={C.cream} />
            </g>
          ))}
        </g>
      </At>
      {[0, 1, 2].map((i) => <Card key={i} x={[190, 330, 130][i]} y={[880, 720, 560][i] + Math.sin(t * 6 + i * 2) * 10} s={pop(f, 20 + i * 30) * 0.92} kind="bell" rot={[-8, 7, -3][i]} />)}
      <SmallCta />
    </g>
  );
};

/* 3. Stillness: shadow stops and looks at its owner */
const Scene3: React.FC<S> = ({f, t}) => {
  const push = 1 + seg(f, 0, 118) * 0.08;
  const look = seg(f, 26, 58);
  return (
    <g>
      <g transform={`translate(540 1100) scale(${push}) translate(-540 -1100)`}>
        <Bg t={t * 0.2} wall={C.peach} floor="#FFD59E" town={['#FFCFA3', '#FFC9AE', '#F5B98A']} horizon={1420} sunX={540} sunY={420} />
        <At x={790} y={1520} s={1.28}>
          <Cast skew={0.6} len={0.3}><Person mono="#F2B873" /></Cast>
          <Person t={t} mood={f > 66 ? 'surprised' : 'tired'} headTilt={-11 * look + antic(f, 30) * 6 + settle(f, 58, -4)} handR={TEA_HAND} bendR={1} holdR={<Tea t={t * 0.3} />} blink={blinkAt(t)} />
        </At>
        <At x={270} y={1520} s={1.28}>
          <Cast skew={-0.6} len={0.3}><Person mono="#F2B873" /></Cast>
          <Person mono={C.ink} eye={look > 0.35} drop={14 * look + Math.sin(t * 4) * 4 * (1 - look)}
            headTilt={15 * look - antic(f, 28) * 8 + settle(f, 58, 5)} handL={[-92, -250]} handR={[92, -250]} lean={4 * look} />
        </At>
        {[0, 1, 2].map((i) => <circle key={i} cx={474 + i * 66} cy={640} r={19 * pop(f, 54 + i * 14)} fill={C.ink} />)}
      </g>
      <SmallCta />
    </g>
  );
};

/* 4. Split: ink shadow sits to rest, teal shadow steps out and takes over */
const Scene4: React.FC<S> = ({f, t}) => {
  const seated = f >= 20;
  const squash = antic(f, 20, 14) * 0.12 + settle(f, 20, 0.09);
  const out = seg(f, 40, 76);
  const up = seg(f, 74, 92) * (1 - seg(f, 102, 118));
  const walk = seg(f, 118, 172);
  const moving = walk > 0 && walk < 1 ? 1 : 0;
  const w = t * Math.PI * 3.4, step = Math.sin(w) * moving;
  return (
    <g>
      <Bg t={t} wall={C.tealPale} town={['#BCE8DF', '#C9EDE4', '#8FD6CB']} horizon={1180} sunX={170} sunY={380} />
      <Shop x={470} y={580} t={t} cool />
      <At x={690} y={1480} s={0.96}>
        <Cast skew={0.6} len={0.3}><Person mono={C.floorShade} /></Cast>
        <Person {...ownerIdle(t)} mood={out > 0.3 && walk < 0.9 ? 'surprised' : 'happy'} headTilt={mix(-8, 6, walk) + settle(f, 44, -6)} />
      </At>
      <At x={290} y={1700} s={1.3}>
        <g transform={`scale(${1 + squash * 0.7} ${1 - squash})`}>
          {seated ? <Seated color={C.ink} gap={C.ground} breathe={Math.sin(t * 2) * 4} bow={seg(f, 24, 56)} />
            : <Person mono={C.ink} drop={seg(f, 4, 20) * 80} headTilt={8 * seg(f, 4, 20)} />}
        </g>
      </At>
      <g opacity={ip(f, [40, 46], [0, 1])}>
        <At x={mix(320, 640, out) + walk * 300} y={mix(1640, 1750, out) - walk * 80} s={mix(0.6, 1.12, out)}>
          <g transform={`scale(${1 - settle(f, 76, 0.07)} ${1 + settle(f, 76, 0.1) - antic(f, 74, 8) * 0.07})`}>
            <Person mono={C.teal} eye t={t} drop={-up * 14 - Math.abs(step) * 14} headTilt={-up * 8 + settle(f, 118, 6)} lean={moving * 5 - antic(f, 118, 10) * 7}
              footL={[-40 + step * 60, -Math.max(0, Math.cos(w)) * 36 * moving]} footR={[40 - step * 60, -Math.max(0, -Math.cos(w)) * 36 * moving]}
              handL={[mix(-112 + step * 60, -168, up), mix(-268, -640, up)]} bendL={1}
              handR={[mix(112 - step * 60, 168, up), mix(-268, -640, up)]} bendR={-1} />
          </g>
        </At>
      </g>
      <Sparkles x={480} y={1280} f={f} from={48} />
      <SmallCta />
    </g>
  );
};

/* 5. Agent is the hero; queue is small at the side; owner and real shadow rest */
const Scene5: React.FC<S> = ({f, t}) => {
  const enter = pop(f, 2, 22);
  const tap = Math.sin(t * Math.PI * 3);
  const wave = seg(f, 96, 112) * (1 - seg(f, 156, 174));
  return (
    <g>
      <Bg t={t} wall={C.tealPale} town={['#BCE8DF', '#C9EDE4', '#8FD6CB']} horizon={1180} sunX={150} sunY={400} />
      <At x={400} y={640} s={0.92}><Shop x={0} y={0} t={t} cool /></At>
      <Queue t={t} f={f} xs={[860, 940, 1020]} y={1470} s={0.56} served={f > 40} />
      <At x={540} y={1660} s={1.56}>
        <Cast skew={0.7} len={0.14}><Person mono={C.floorShade} /></Cast>
        <g transform={`scale(${2 - enter} ${enter})`}>
          <Person mono={C.teal} eye t={t} drop={Math.sin(t * 3) * 4} headTilt={Math.sin(t * 1.5) * 4 + wave * 6 + settle(f, 112, 5)}
            handL={[mix(-30, -190, wave), mix(-372, -500 + Math.sin(t * 9) * 22, wave) + antic(f, 96) * 40]} bendL={1}
            handR={[104, -396 + tap * 9]} bendR={1}
            holdR={<g transform="translate(-30 2) rotate(-12)"><rect x={-62} y={-48} width={124} height={92} rx={14} fill={C.white} /><circle cx={-24} cy={-4} r={22} fill={C.teal} /><path d="M-34 -4 l8 8 l14 -16" stroke={C.white} strokeWidth={7} fill="none" strokeLinecap="round" /><rect x={8} y={-20} width={40} height={11} rx={5} fill={C.ink} opacity={0.5} /><rect x={8} y={2} width={28} height={11} rx={5} fill={C.ink} opacity={0.25} /></g>} />
        </g>
      </At>
      {[0, 1, 2].map((i) => {
        const p = (f / 90 + i / 3) % 1;
        return <Card key={i} x={mix(720, 930, p)} y={mix(1010, 520 + i * 40, p) - Math.sin(p * Math.PI) * 60}
          s={Math.sin(Math.min(1, p * 1.15) * Math.PI) * 0.85 * ip(f, [20, 34], [0, 1])} kind="tick" rot={-10 + p * 20} />;
      })}
      <At x={150} y={1610} s={0.86}>
        <Cast skew={0.8} len={0.16}><Person mono={C.floorShade} /></Cast>
        <Person {...ownerIdle(t)} mood="happy" headTilt={-5 + Math.sin(t * 2) * 2}
          handR={[mix(126, 62, seg(f, 70, 100) * (1 - seg(f, 140, 170))), mix(-418, -482, seg(f, 70, 100) * (1 - seg(f, 140, 170)))]} />
      </At>
      {/* real shadow napping on a pillow */}
      <g transform="translate(560 1815)">
        <rect x={-92} y={-14} width={200} height={80} rx={36} fill={C.white} />
        <g transform={`translate(440 16) rotate(-90) scale(0.66 ${0.66 + Math.sin(t * 2) * 0.012})`}>
          <Person mono={C.ink} handL={[-40, -340]} bendL={-1} handR={[40, -330]} bendR={1} />
        </g>
        {[0, 1, 2].map((i) => { const p = (t * 0.45 + i / 3) % 1; return <text key={i} x={-90 - p * 50} y={-40 - p * 130} fontSize={36 + p * 40} fontFamily={FONT} fontWeight={900} fill={C.ink} opacity={Math.sin(p * Math.PI)}>z</text>; })}
      </g>
      <SmallCta />
    </g>
  );
};

/* 6. End frame: big, clear CTA; owner with both shadows */
const Scene6: React.FC<S> = ({f, t}) => {
  const walk = 1 - seg(f, 20, 46);
  const step = Math.sin(t * Math.PI * 3.4) * walk;
  const q = seg(f, 10, 30), cta = pop(f, 30, 20), brand = seg(f, 62, 80);
  const grow = seg(f, 18, 56);
  const beat = 1 + Math.max(0, Math.sin((f - 60) / 30 * Math.PI * 2)) * 0.025 * (f > 60 ? 1 : 0);
  return (
    <g>
      <Bg t={t} horizon={1480} sunX={-200} sunY={0} />
      <g textAnchor="middle" fontFamily={FONT} fill={C.ink} opacity={q} transform={`translate(540 ${(1 - q) * 30})`}>
        <text y={262} fontSize={62} fontWeight={800}>Ungalukku oru</text>
        <text y={344} fontSize={62} fontWeight={800}>second shadow venuma?</text>
      </g>
      <g transform={`translate(540 588) scale(${cta * beat})`} textAnchor="middle" fontFamily={FONT} fontWeight={900}>
        <rect x={-446} y={-184} width={892} height={380} rx={64} fill={C.coral} />
        <text y={-62} fontSize={80} fill={C.white}>Comment</text>
        <rect x={-396} y={-22} width={792} height={180} rx={40} fill={C.white} />
        <text y={130} fontSize={156} letterSpacing={2} fill={C.ink}>SHADOW</text>
      </g>
      <At x={540} y={1490} s={1.02}>
        <Cast skew={mix(0, 0.95, grow)} len={mix(0.1, 0.52, grow)}><Person mono={C.ink} handL={[-150, -330]} /></Cast>
        <Cast skew={mix(0, -0.95, grow)} len={mix(0.1, 0.52, grow)}><Person mono={C.teal} handR={[150, -330]} /></Cast>
        <Person {...ownerIdle(t)} mood="happy" drop={-Math.abs(step) * 12}
          footL={[-40 + step * 40, -Math.max(0, step) * 24]} footR={[40 - step * 40, -Math.max(0, -step) * 24]}
          handL={[mix(-112, -176, seg(f, 70, 92)), mix(-268, -520 + Math.sin(t * 9) * 16, seg(f, 70, 92))]} />
      </At>
      <text x={540} y={1800} textAnchor="middle" fontFamily={FONT} fontSize={40} fontWeight={900} letterSpacing={14} fill={C.ink} opacity={brand}>VANTAVERSE</text>
    </g>
  );
};

/* main: 6 shots, same cut points as the sound track, flat circle wipes */
const SHOTS: Array<{start: number; end: number; Scene: React.FC<S>; wipe: string; at: P}> = [
  {start: 0, end: 120, Scene: Scene1, wipe: C.cream, at: [540, 960]},
  {start: 120, end: 270, Scene: Scene2, wipe: C.marigold, at: [880, 1590]},
  {start: 270, end: 390, Scene: Scene3, wipe: C.ink, at: [760, 1500]},
  {start: 390, end: 570, Scene: Scene4, wipe: C.teal, at: [270, 1300]},
  {start: 570, end: 780, Scene: Scene5, wipe: C.marigold, at: [690, 1000]},
  {start: 780, end: 900, Scene: Scene6, wipe: C.coral, at: [540, 1100]},
];
const WIPE = 22, R = 2300;
/* one voice line per shot: public/voice/line1.mp3 ... line6.mp3 */
const voiceFiles = () => {
  const have = new Set(getStaticFiles().map((x) => x.name.replace(/\\/g, '/')));
  return SHOTS.map((shot, i) => ({...shot, src: `voice/line${i + 1}.mp3`})).filter((v) => have.has(v.src));
};

export const TwoShadows: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const voices = voiceFiles();
  /* sound bed dips while a shot with a voice line is playing */
  const bed = (f: number) => voices.reduce((v, {start, end}) =>
    Math.min(v, ip(f, [start, start + 8, end - 8, end], [1, 0.28, 0.28, 1])), 1);
  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      <Audio src={staticFile('audio.wav')} volume={bed} />
      {voices.map(({src, start, end}) => (
        <Sequence key={src} from={start + 4} durationInFrames={end - start - 4}>
          <Audio src={staticFile(src)} />
        </Sequence>
      ))}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {SHOTS.map(({start, end, Scene, wipe, at}, i) => {
          if (frame < start - 6 || frame >= end + WIPE) return null;
          const local = Math.max(0, frame - start);
          const p = i === 0 ? 1 : seg(frame, start - 6, start + WIPE - 6);
          return (
            <g key={i}>
              <clipPath id={`w${i}`}><circle cx={at[0]} cy={at[1]} r={R * p} /></clipPath>
              <g clipPath={p < 1 ? `url(#w${i})` : undefined}><Scene f={local} t={t} /></g>
              {p > 0 && p < 1 && <circle cx={at[0]} cy={at[1]} r={R * p} fill="none" stroke={wipe} strokeWidth={22 * (1 - p) + 8} />}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
