// Single source of truth for timing, dialogue and captions.
// Swap the text or timings here to make the next episode.

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const BRAND = {
  name: 'VANTAVERSE',
  url: 'vantaverse.in',
  tagline: 'AI agents for your business',
  accent: '#4F7CFF',
  accentGlow: '#7FE3FF',
  highlight: '#FFD84D',
  // Put your logo at public/logo.png and set this to true.
  hasLogoFile: false,
};

import timing from './lipsync/timing.json';
import lines from './lines.json';

export type Speaker = 'VO' | 'OWNER';

export type Line = {
  id: string;
  speaker: Speaker;
  from: number; // frame
  to: number; // frame
  ta: string; // Tamil caption, as spoken
};

// The words live in src/lines.json, shared with the voice generator.
const TEXT = lines as Omit<Line, 'from' | 'to'>[];

// Shortest length of each shot (frames). A shot grows when its voice line needs more time.
const SHOT_BASE = {s1: 90, s2: 60, s3: 150, s4: 150, s5: 75, s6: 66, s7: 90, s8: 150, s9: 90, s10: 150, s11: 180};
export type ShotId = keyof typeof SHOT_BASE;

// Each block is one voice line over one or more shots. lead = frames before the line starts.
const BLOCKS: {shots: ShotId[]; line: string; lead: number}[] = [
  {shots: ['s1', 's2'], line: 'l1', lead: 2},
  {shots: ['s3'], line: 'l2', lead: 4},
  {shots: ['s4'], line: 'l3', lead: 4},
  {shots: ['s5'], line: 'l4a', lead: 2},
  {shots: ['s6'], line: 'l4b', lead: 6},
  {shots: ['s7'], line: 'l5', lead: 12},
  {shots: ['s8', 's9'], line: 'l6', lead: 4},
  {shots: ['s10'], line: 'l7', lead: 6},
  {shots: ['s11'], line: 'l8', lead: 4},
];

const T = timing as Record<string, number>;
const shotsOut = {} as Record<ShotId, readonly [number, number]>;
const linesOut: Line[] = [];
let cursor = 0;
for (const b of BLOCKS) {
  const base = b.shots.reduce((a, s) => a + SHOT_BASE[s], 0);
  const voiceFrames = Math.ceil((T[b.line] ?? 2) * FPS);
  const len = Math.max(base, b.lead + voiceFrames + 10);
  const extra = len - base;
  let t = cursor;
  b.shots.forEach((s, i) => {
    const add = i === b.shots.length - 1 ? len - (t - cursor) - SHOT_BASE[s] : Math.round((extra * SHOT_BASE[s]) / base);
    shotsOut[s] = [t, t + SHOT_BASE[s] + add] as const;
    t += SHOT_BASE[s] + add;
  });
  const txt = TEXT.find((x) => x.id === b.line)!;
  linesOut.push({...txt, from: cursor + b.lead, to: cursor + b.lead + voiceFrames});
  cursor += len;
}

export const SHOTS = shotsOut;
export const LINES = linesOut;
export const DURATION = cursor;

export const shotLen = (id: ShotId) => SHOTS[id][1] - SHOTS[id][0];

// Words get on-screen time in proportion to their length.
export const captionWords = (line: Line) => {
  const words = line.ta.split(/\s+/).filter(Boolean);
  const weights = words.map((w) => Math.max(2, [...w].length));
  const total = weights.reduce((a, b) => a + b, 0);
  const span = line.to - line.from;
  let t = line.from;
  return words.map((w, i) => {
    const d = (weights[i] / total) * span;
    const item = {word: w, from: t, to: t + d};
    t += d;
    return item;
  });
};
