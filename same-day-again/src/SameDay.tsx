import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, staticFile, useCurrentFrame} from 'remotion';
import {C, ip, mix, pop, seg, settle, antic} from './theme';
import {Cast, Person, PersonProps, Phone, Tea} from './rig';
import {At, TEA_HAND, blinkAt, ownerIdle, walkPose} from './cast';
import {Brand, BrandLarge, Caption, EndCard, Hook, SmallCta} from './ui';
import {AlarmClock, Bubble, Calendar, FilmStrip, Grain, Rewind, Shutter} from './loop';
import {ASKS, REGULARS} from './Board';

type S = {f: number; t: number};
const FPS = 30;

const Owner: React.FC<PersonProps & {x: number; y: number; s: number; t: number}> = ({x, y, s, t, ...p}) => (
  <At x={x} y={y} s={s}>
    <Cast skew={-0.6} len={0.22}><Person {...ownerIdle(t)} {...p} mono={C.floorShade} holdR={undefined} /></Cast>
    <Person {...ownerIdle(t)} {...p} />
  </At>
);

/* a regular; `walk` 0..1 is how much they are still stepping */
const Guest: React.FC<{i: number; x: number; y: number; s: number; t: number; walk?: number; happy?: boolean}> =
({i, x, y, s, t, walk = 0, happy}) => {
  const p = {...walkPose(t + i * 0.3, walk), blink: blinkAt(t + i * 0.7), headTilt: Math.sin(t * 2 + i) * 3, mood: (happy ? 'happy' : 'calm') as 'happy' | 'calm'};
  return (
    <At x={x} y={y} s={s}>
      <Cast skew={0.6} len={0.2}><Person outfit={REGULARS[i]} mono={C.floorShade} {...p} /></Cast>
      <Person outfit={REGULARS[i]} {...p} handR={[132, -406]} bendR={1} holdR={i % 2 ? <Phone rot={8} s={0.8} /> : undefined} />
    </At>
  );
};

/* soft circle that opens the next scene */
const Wipe: React.FC<{f: number; color: string; children: React.ReactNode; id: string}> = ({f, color, children, id}) => {
  const r = seg(f, 0, 14) * 2300;
  return (
    <g>
      <clipPath id={id}><circle cx={540} cy={1100} r={r} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {f < 14 && <circle cx={540} cy={1100} r={r} fill="none" stroke={color} strokeWidth={40} />}
    </g>
  );
};

/* ---------- 0-3s hook: one "loop", then the same frames played backwards ---------- */
const LoopOne: React.FC<{f: number; level: number}> = ({f, level}) => {
  const walk = 1 - seg(f, 6, 26);
  return (
    <FilmStrip level={level}>
      <Shutter open={mix(0.62, 1, seg(f, 0, 30))} />
      <AlarmClock x={860} y={620} s={0.95 + settle(f, 0, 0.12)} spin={f * 1.5} ring={f < 24 && f % 8 < 5} />
      <Owner x={330} y={1640} s={1.22} t={f / FPS} mood="happy" handL={[-196, -560 + Math.sin(f * 0.5) * 24]} />
      <Guest i={0} x={mix(940, 800, seg(f, 0, 26))} y={1690} s={1.02} t={f / FPS} walk={walk} />
      <Bubble x={800} y={960} text="Rate evlo?" s={1.25 * pop(f + 10, 0, 14) * (1 + settle(f, 22, 0.08))} />
    </FilmStrip>
  );
};
const Scene1: React.FC<S> = ({f}) => {
  const rewinding = f >= 48 && f < 66;
  const local = f < 48 ? f : rewinding ? ip(f, [48, 66], [47, 0]) : f - 66;
  return (
    <g>
      <LoopOne f={local} level={seg(f, 60, 72)} />
      {rewinding && (
        <g>
          {Array.from({length: 9}).map((_, i) => <rect key={i} y={(i * 233 + f * 97) % 1920} width={1080} height={10 + (i % 3) * 14} fill={i % 2 ? C.teal : C.coral} opacity={0.55} />)}
          <Rewind x={540} y={1100} s={2.4 + settle(f, 48, 0.3)} color={C.coral} />
        </g>
      )}
      <Brand />
      <Hook line1="Innaikkum adhe" line2="KELVI-YA?" y={360} scale={1 + settle(f, 66, 0.06)} />
      <SmallCta word="LOOP" x={660} y={1600} />
      {f >= 48 && f < 54 && <rect width={1080} height={1920} fill={C.white} opacity={1 - (f - 48) / 6} />}
    </g>
  );
};

/* ---------- 3-9s: five resets, each shorter ---------- */
const CUTS = [0, 45, 90, 126, 156, 180]; // resets at 4.5s, 6.0s, 7.2s, 8.2s
const Scene2: React.FC<S> = ({f, t}) => {
  const n = Math.min(4, CUTS.filter((c) => f >= c).length - 1);
  const a = CUTS[n], b = CUTS[n + 1], local = f - a, len = b - a;
  const back = seg(f, b - 8, b); // whip backwards just before the next reset
  const level = 1 + Math.min(2, n * 0.5 + seg(f, a, a + 8) * 0.5);
  return (
    <g>
      <FilmStrip level={level}>
        <Shutter open={1} />
        <Calendar x={260} y={520} s={1.2 + settle(f, a, 0.08)} date="1" />
        {n > 0 && local < 20 && (
          <g transform={`translate(${260 + local * 26} ${540 + local * local * 2.2}) rotate(${local * 13})`} opacity={1 - local / 20}>
            <rect x={-100} y={-80} width={200} height={170} rx={16} fill={C.white} stroke={C.coral} strokeWidth={6} />
          </g>
        )}
        <AlarmClock x={820} y={520} s={0.85} spin={-f * (3 + n * 3)} ring={local < 10 && f % 6 < 4} />
        <Owner x={540} y={1330} s={0.9} t={t} mood={n < 1 ? 'happy' : n < 2 ? 'calm' : 'tired'} headTilt={n * 3} drop={n * 5} />
        {Array.from({length: n + 1}).map((_, i) => {
          const fresh = i === n;
          const x = 130 + i * 205 + (fresh ? (1 - seg(f, a, a + len * 0.45)) * 420 : 0) + back * (260 + i * 90);
          return <Guest key={i} i={i} x={x} y={1760 + (i % 2) * 70} s={0.62} t={t} walk={fresh && local < len * 0.45 ? 1 : back} />;
        })}
        {ASKS.slice(0, n + 1).map((q, i) => (
          <Bubble key={q} x={150 + i * 195} y={1190 + (i % 2) * 110} text={q}
            s={0.78 * (i === n ? pop(f, a + len * 0.35, 10) : 1) * (1 - back)} />
        ))}
      </FilmStrip>
      {back > 0 && <Rewind x={540} y={960} s={1.6 * Math.sin(back * Math.PI)} color={C.coral} />}
      <SmallCta word="LOOP" /><Brand />
      <Caption text="5 kelvi. 2 mani neram pochu." color={C.coral} scale={pop(f, 4) + settle(f, 126, 0.08)} />
    </g>
  );
};

/* ---------- 9-13s: glitch, then dead silence ---------- */
const Scene3: React.FC<S> = ({f, t}) => {
  const frozen = f >= 45; // mid-sip
  const sip = seg(f, 24, 45);
  const look = seg(f, 70, 90);
  const push = 1 + seg(f, 60, 120) * 0.14;
  const scene = (
    <g>
      <Shutter open={1} wall={C.cream} />
      <AlarmClock x={850} y={600} s={0.8} spin={frozen ? -200 : -f * 9} />
      <g transform={`translate(540 1300) scale(${push}) translate(-540 -1300)`}>
        <Owner x={540} y={1800} s={1.75} t={frozen ? 1.5 : t} mood={look > 0.5 ? 'surprised' : sip > 0.5 ? 'calm' : 'tired'}
          handR={[mix(TEA_HAND[0], 62, sip), mix(TEA_HAND[1], -484, sip)]} headTilt={mix(mix(6, -6, sip), 0, look)} blink={f > 92 && f < 97 ? 1 : 0} />
      </g>
    </g>
  );
  const bands = f < 50 ? [[700, 60, 46], [980, 44, -60], [1330, 30, 34]] : [];
  return (
    <g>
      <FilmStrip level={2}>
        {scene}
        {bands.map(([y, h, dx], i) => {
          const jump = ((Math.floor(f / 3) * (i + 2) * 137) % 180) - 90;
          return f % 12 < 7 ? (
            <g key={i}>
              <clipPath id={`g${i}`}><rect x={0} y={y + jump} width={1080} height={h} /></clipPath>
              <g clipPath={`url(#g${i})`}><g transform={`translate(${dx + jump} 0)`}>{scene}</g></g>
              <rect x={0} y={y + jump} width={1080} height={6} fill={i % 2 ? C.teal : C.coral} />
            </g>
          ) : null;
        })}
        {/* he answers first; the question arrives after */}
        <Bubble x={300} y={800} text="200 rubaai..." s={0.95 * pop(f, 6) * (1 - seg(f, 40, 48))} />
        <Bubble x={820} y={880} text="Rate?" s={0.95 * pop(f, 22) * (1 - seg(f, 40, 48))} />
      </FilmStrip>
      <SmallCta word="LOOP" /><Brand />
      <Caption text="...naan loop-la irukkena?" scale={pop(f, 62, 20)} />
    </g>
  );
};

/* ---------- 13-20s: the agent steps out of the frame and answers first ---------- */
const REPLIES = ['200 rubaai!', '9 to 9!', 'Bus stand pakkam!', 'Stock irukku!', '10% offer!'];
const Scene4: React.FC<S> = ({f, t}) => {
  const level = mix(2, 0.4, seg(f, 60, 200));
  const enter = seg(f, 6, 44);
  const AT = [46, 74, 102, 130, 156];
  const n = AT.filter((a) => f >= a - 14).length - 1;
  const a = n >= 0 ? AT[n] : 0;
  const torn = f >= 180; // 19s
  const point = n >= 0 ? seg(f, a - 8, a) * (1 - seg(f, a + 14, a + 22)) : 0;
  return (
    <g>
      <FilmStrip level={level}>
        <Shutter open={1} />
        <Calendar x={270} y={520} s={1 + settle(f, 180, 0.18)} date={torn ? '2' : '1'} />
        {torn && f < 204 && (
          <g transform={`translate(${270 + (f - 180) * 22} ${540 + (f - 180) ** 2 * 2}) rotate(${(f - 180) * 12})`} opacity={1 - (f - 180) / 24}>
            <rect x={-100} y={-80} width={200} height={170} rx={16} fill={C.white} stroke={C.coral} strokeWidth={6} />
          </g>
        )}
        <Owner x={300} y={1600} s={0.95} t={t} mood={f < 100 ? 'surprised' : 'happy'} headTilt={settle(f, 46, -8)} />
        {AT.map((at, i) => {
          const come = seg(f, at - 14, at - 2), go = seg(f, at + 20, at + 44);
          if (come === 0 || go === 1) return null;
          return <Guest key={i} i={i} x={mix(1220, 620, come) - go * 800} y={1800} s={0.74} t={t} walk={come < 1 || go > 0 ? 1 : 0} happy={f > at + 8} />;
        })}
        {n >= 0 && <Bubble x={560} y={1150} text={ASKS[n]} s={0.85 * pop(f, a + 6, 10) * (1 - seg(f, a + 18, a + 24))} />}
      </FilmStrip>
      {/* drawn outside the clip so it breaks the loop frame */}
      <At x={mix(1240, 915, enter)} y={1690} s={1.26}>
        <Person mono={C.teal} eye t={t} {...walkPose(t, enter < 1 ? 1 : 0)} lean={-5 * enter} headTilt={-6 * point}
          handL={[mix(-106, -220, point), mix(-256, -520, point)]} bendL={1} handR={[112, -268]} />
      </At>
      {n >= 0 && <Bubble x={640} y={780} text={REPLIES[n]} color={C.teal} ink={C.white} s={1.1 * pop(f, a, 10) * (1 - seg(f, a + 22, a + 28))} />}
      <SmallCta word="LOOP" /><Brand />
      <Caption text="Kekkum munnadiye bathil!" color={C.teal} scale={pop(f, 30) + settle(f, 180, 0.1)} />
    </g>
  );
};

/* ---------- 20-27s: a new day with real work ---------- */
const Box: React.FC<{color: string}> = ({color}) => (
  <g><rect x={-60} y={-50} width={120} height={100} rx={14} fill={color} /><rect x={-60} y={-10} width={120} height={16} fill={C.white} opacity={0.6} /></g>
);
const Scene5: React.FC<S> = ({f, t}) => {
  /* carry two boxes to the counter, then enjoy the tea */
  const carry = (from: number) => seg(f, from, from + 34);
  const c1 = carry(10), c2 = carry(56);
  const working = f < 100;
  const lift = f < 44 ? Math.sin(c1 * Math.PI) : Math.sin(c2 * Math.PI);
  const sip = seg(f, 130, 146) * (1 - seg(f, 164, 178));
  const bubbles: Array<[number, string]> = [[24, 'Stock irukku!'], [78, '9 to 9!'], [132, '10% offer!']];
  return (
    <g>
      <Shutter open={1} wall={C.tealPale} />
      <Calendar x={180} y={520} s={0.8} date="2" />
      <At x={790} y={1440} s={0.82}>
        <Person mono={C.teal} eye t={t} handR={[170, -470 + Math.sin(t * 5) * 20]} bendR={1} handL={[-120, -360]} headTilt={Math.sin(t * 3) * 4} />
      </At>
      {bubbles.map(([at, text]) => <Bubble key={text} x={820} y={760} text={text} color={C.teal} ink={C.white} s={0.85 * pop(f, at, 10) * (1 - seg(f, at + 36, at + 44))} />)}
      {[0, 70, 140].map((at, k) => {
        const p = ip(f, [at, at + 90], [0, 1]);
        return p > 0 && p < 1 ? <Guest key={at} i={(k + 2) % 5} x={mix(1200, 720, Math.min(1, p * 1.6)) + Math.max(0, p - 0.7) * 1700} y={1760} s={0.62} t={t} walk={p < 0.62 || p > 0.7 ? 1 : 0} happy={p > 0.62} /> : null;
      })}
      {working ? (
        <Owner x={390 - lift * 60} y={1800} s={1.3} t={t} mood="happy" holdR={undefined}
          handL={[-60, mix(-300, -430, lift)]} handR={[60, mix(-300, -430, lift)]} bendL={-1} bendR={1} lean={lift * 4} />
      ) : (
        <Owner x={390} y={1800} s={1.3} t={t} mood="happy" handR={[mix(TEA_HAND[0], 62, sip), mix(TEA_HAND[1], -484, sip)]}
          headTilt={-8 * sip + settle(f, 178, 4)} holdR={<g transform="scale(1.35)"><Tea t={t} /></g>} />
      )}
      {[[c1, 10, C.coral, 0], [c2, 56, C.marigold, -96]].map(([p, at, color, dy], k) => {
        const q = p as number, start = at as number;
        const held = f >= start - 6 && q < 1;
        const x = held ? 390 - lift * 60 : q >= 1 ? 190 : 390;
        const y = held ? 1800 - 1.3 * mix(330, 460, lift) : q >= 1 ? 1650 + (dy as number) : -200;
        return <g key={k} transform={`translate(${x} ${y}) scale(${1 + settle(f, start + 34, 0.12)})`}><Box color={color as string} /></g>;
      })}
      <SmallCta word="LOOP" /><Brand />
      <Caption text="Pudhu naal. Soodaana tea." color={C.teal} scale={pop(f, 12) + settle(f, 130, 0.08)} />
    </g>
  );
};

/* ---------- 27-30s: 9:00 again, he walks past it; end card ---------- */
const Scene6: React.FC<S> = ({f, t}) => {
  const walk = seg(f, 0, 32);
  return (
    <g>
      <rect width={1080} height={1920} fill={C.cream} />
      <rect y={1470} width={1080} height={450} fill={C.ground} />
      <AlarmClock x={mix(720, 180, seg(f, 24, 40))} y={mix(760, 1100, seg(f, 24, 40))} s={mix(1.4, 0.75, seg(f, 24, 40))} ring={f < 22 && f % 6 < 4} />
      <At x={mix(160, 600, walk)} y={mix(1500, 1660, walk)} s={mix(0.8, 1.15, walk)}>
        <Cast skew={-0.7} len={0.14}><Person mono={C.ink} {...walkPose(t, 1 - walk)} /></Cast>
        <Person {...ownerIdle(t)} {...walkPose(t, f < 32 ? 1 : 0)} mood="happy" headTilt={settle(f, 34, 5)} />
      </At>
      <g transform={`translate(0 ${(1 - seg(f, 20, 34)) * -900})`}>
        <EndCard question="Neenga loop-la maatiteengala?" word="LOOP" scale={1 + settle(f, 34, 0.07) + Math.sin(f * 0.2) * 0.012} />
      </g>
      <BrandLarge y={1820} />
    </g>
  );
};

/* ---------- audio: drop files into public/ and they are picked up ---------- */
const SCENES: Array<[number, number, React.FC<S>]> = [
  [0, 90, Scene1], [90, 270, Scene2], [270, 390, Scene3], [390, 600, Scene4], [600, 810, Scene5], [810, 900, Scene6],
];
/* seconds each voice line lasts; the bed only ducks while she speaks */
const VOICE_SECONDS: Record<string, number> = {
  'voice/line1.mp3': 2.34, 'voice/line2.mp3': 5.15, 'voice/line3.mp3': 3.27,
  'voice/line4.mp3': 3.97, 'voice/line5.mp3': 3.78, 'voice/line6.mp3': 2.64,
};

export const SameDay: React.FC = () => {
  const f = useCurrentFrame();
  const files = getStaticFiles().map((x) => x.name);
  const bed = ['sfx.wav', 'sfx.mp3'].find((n) => files.includes(n));
  const voices = SCENES.map(([from, to], i) => ({from, to, name: `voice/line${i + 1}.mp3`})).filter((v) => files.includes(v.name));
  const speaking = voices.some((v) => f >= v.from && f < Math.min(v.to, v.from + (VOICE_SECONDS[v.name] ?? 9) * FPS));
  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {SCENES.map(([from, to, Scene], i) => {
          /* the previous scene stays underneath while a wipe opens */
          if (f < from || f >= to + 14) return null;
          const local = f - from;
          const body = <Scene f={local} t={f / FPS} />;
          if (f >= to && i !== 3 && i !== 4) return null;
          if (i === 4) return <Wipe key={i} id="w5" f={local} color={C.teal}>{body}</Wipe>;
          if (i === 5) return <Wipe key={i} id="w6" f={local} color={C.coral}>{body}</Wipe>;
          return <g key={i}>{body}</g>;
        })}
        <Grain />
      </svg>
      {bed && <Audio src={staticFile(bed)} volume={speaking ? 0.4 : 1} />}
      {voices.map((v) => (
        <Sequence key={v.name} from={v.from} durationInFrames={v.to - v.from}><Audio src={staticFile(v.name)} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
