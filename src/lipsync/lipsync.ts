// Mouth shapes for the speaking character.
// When public/voice/<lineId>.wav exists and `npm run lipsync` has been run,
// visemes.json holds Rhubarb Lip Sync cues and the mouth follows the real voice.
// Otherwise a procedural "talking" pattern is used so previews still move.
import cues from './visemes.json';
import ampData from './amp.json';
import voice from '../voice.json';
import {FPS, LINES} from '../script';

export type Mouth = {open: number; wide: number; round: number};

type Cue = {start: number; end: number; value: string};
const CUES = cues as Record<string, {mouthCues: Cue[]}>;

// Rhubarb shapes A–H, X mapped to open/wide/round.
const SHAPES: Record<string, Mouth> = {
  X: {open: 0.0, wide: 0.5, round: 0},
  A: {open: 0.05, wide: 0.5, round: 0}, // M B P
  B: {open: 0.35, wide: 0.7, round: 0}, // K S T EE
  C: {open: 0.6, wide: 0.75, round: 0}, // EH AE
  D: {open: 1.0, wide: 0.8, round: 0}, // AA
  E: {open: 0.55, wide: 0.45, round: 0.6}, // AO ER
  F: {open: 0.3, wide: 0.3, round: 1}, // UW OW W
  G: {open: 0.2, wide: 0.65, round: 0}, // F V
  H: {open: 0.45, wide: 0.6, round: 0}, // L
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Mouth, b: Mouth, t: number): Mouth => ({
  open: lerp(a.open, b.open, t),
  wide: lerp(a.wide, b.wide, t),
  round: lerp(a.round, b.round, t),
});

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

export const HAS_VOICE = voice.ready; // false = silent preview with procedural mouth

export const mouthAt = (absFrame: number): Mouth => {
  const line = LINES.find((l) => l.speaker === 'OWNER' && absFrame >= l.from && absFrame < l.to);
  if (!line) return SHAPES.X;
  const t = (absFrame - line.from) / FPS;
  const real = CUES[line.id]?.mouthCues;
  if (real && real.length) {
    const i = real.findIndex((c) => t >= c.start && t < c.end);
    if (i < 0) return SHAPES.X;
    const cur = SHAPES[real[i].value] ?? SHAPES.X;
    const prev = i > 0 ? SHAPES[real[i - 1].value] ?? SHAPES.X : SHAPES.X;
    const blend = Math.min(1, (t - real[i].start) / 0.06);
    return mix(prev, cur, blend);
  }
  // From the voice file itself: loudness opens the mouth, brightness (s, sh, ee) widens it.
  const amp = (ampData as Record<string, number[][]>)[line.id];
  if (HAS_VOICE && amp && amp.length) {
    const i = Math.floor(absFrame - line.from);
    const a = amp[Math.min(amp.length - 1, Math.max(0, i))];
    const b = amp[Math.min(amp.length - 1, Math.max(0, i + 1))];
    const loud = (a[0] + b[0]) / 2;
    const bright = (a[1] + b[1]) / 2;
    const open = loud < 0.08 ? 0 : Math.min(1, loud * 1.15);
    return {open, wide: 0.45 + bright * 0.45, round: Math.max(0, 0.6 - bright) * (open > 0.4 ? 0.6 : 0.2)};
  }
  // Procedural: syllables about every 4 frames, with pauses at "..." and commas.
  const syl = Math.floor((absFrame - line.from) / 4);
  const phase = ((absFrame - line.from) % 4) / 4;
  const keys = Object.keys(SHAPES).filter((k) => k !== 'X');
  const a = SHAPES[keys[Math.floor(hash(syl) * keys.length)]];
  const b = SHAPES[keys[Math.floor(hash(syl + 1) * keys.length)]];
  const gap = hash(syl * 3.7) > 0.86 ? 0.15 : 1; // occasional short pause
  const fadeOut = Math.min(1, (line.to - absFrame) / 4);
  const m = mix(a, b, phase);
  return {...m, open: m.open * gap * fadeOut};
};

export const isSpeaking = (absFrame: number) =>
  LINES.some((l) => l.speaker === 'OWNER' && absFrame >= l.from && absFrame < l.to);
