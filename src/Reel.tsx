// The full 40-second reel: shots in order, captions and brand mark on top, voice and music underneath.
import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {SHOTS, LINES, ShotId, BRAND} from './script';
import {HAS_VOICE} from './lipsync/lipsync';
import {Captions, Watermark, FONT} from './mg/Graphics';
import {Shot1, Shot2, Shot3, Shot4, Shot5, Shot6, Shot7, Shot8, Shot9, Shot10, Shot11} from './Shots';

// The web preview sets window.__VOICE_BASE__ so files load next to the page.
const voiceSrc = (id: string) => {
  const base = typeof window !== 'undefined' ? (window as unknown as {__VOICE_BASE__?: string}).__VOICE_BASE__ : undefined;
  return base ? `${base}${id}.wav` : staticFile(`voice/${id}.wav`);
};

// Set true after adding public/music.mp3 (royalty-free, beat drop near 0:16).
export const HAS_MUSIC = false;

const ORDER: [ShotId, React.FC][] = [
  ['s1', Shot1],
  ['s2', Shot2],
  ['s3', Shot3],
  ['s4', Shot4],
  ['s5', Shot5],
  ['s6', Shot6],
  ['s7', Shot7],
  ['s8', Shot8],
  ['s9', Shot9],
  ['s10', Shot10],
  ['s11', Shot11],
];

// The CTA keyword is on screen from 2.5 seconds until the end card.
const CtaPill: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 75 || f >= SHOTS.s11[0] + 40 || (f >= SHOTS.s7[0] && f < SHOTS.s7[1])) return null;
  return (
    <div style={{position: 'absolute', top: 108, right: 50, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: '#0b0f1a', background: BRAND.highlight, padding: '12px 26px', borderRadius: 999, boxShadow: '0 8px 24px rgba(0,0,0,0.35)'}}>
      கமெண்ட்: BAG
    </div>
  );
};

const MarkLayer: React.FC = () => {
  const f = useCurrentFrame();
  const hide = (f >= SHOTS.s7[0] && f < SHOTS.s7[1]) || f >= SHOTS.s11[0] + 40;
  return hide ? null : <Watermark />;
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  // Music ducks under speech.
  const speaking = LINES.some((l) => f >= l.from && f < l.to);
  const musicVol = interpolate(f, [0, 15], [0, 1], {extrapolateRight: 'clamp'}) * (speaking ? 0.18 : 0.4);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {ORDER.map(([id, Comp]) => (
        <Sequence key={id} from={SHOTS[id][0]} durationInFrames={SHOTS[id][1] - SHOTS[id][0]} name={id}>
          <Comp />
        </Sequence>
      ))}
      <MarkLayer />
      <CtaPill />
      <Captions absFrom={0} />
      {HAS_VOICE &&
        LINES.map((l) => (
          <Sequence key={l.id} from={l.from} name={`voice ${l.id}`}>
            <Audio src={voiceSrc(l.id)} />
          </Sequence>
        ))}
      {HAS_MUSIC && <Audio src={staticFile('music.mp3')} volume={musicVol} />}
    </AbsoluteFill>
  );
};
