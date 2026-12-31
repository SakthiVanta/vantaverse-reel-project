import {interpolate} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Poppins';

export const {fontFamily: FONT} = loadFont('normal', {weights: ['600', '800', '900'], subsets: ['latin']});

export const C = {
  cream: '#FFF3D6', marigold: '#FFB703', coral: '#FF6B4A',
  ink: '#14213D', teal: '#00B8A9', white: '#FFFFFF',
  skin: '#A9683F', skinDark: '#8A5030', hair: '#2A1B14', veshti: '#FFFCF0',
  ground: '#FFE6B0', floorShade: '#F7D38A', amber: '#E8920A', coralSoft: '#FFA88F',
  tealSoft: '#9BE3DA', tealPale: '#D5F3EC', peach: '#FFE0C2', leather: '#6B3F22',
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ip = (f: number, a: number[], b: number[]) => interpolate(f, a, b, clamp);
/** smooth ease in-out 0..1 between two frames */
export const seg = (f: number, a: number, b: number) => {
  const x = ip(f, [a, b], [0, 1]);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
/** overshoot pop 0..1 */
export const pop = (f: number, a: number, dur = 16) => {
  const x = ip(f, [a, a + dur], [0, 1]);
  return x <= 0 ? 0 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2);
};
/** damped wobble after frame a: follow-through for heads, cards, landings */
export const settle = (f: number, a: number, amp = 1) =>
  f < a ? 0 : amp * Math.exp(-(f - a) / 9) * Math.sin((f - a) * 0.55);
/** small dip before a move starts: anticipation, 0 -> 1 -> 0 */
export const antic = (f: number, a: number, dur = 10) => Math.sin(ip(f, [a - dur, a], [0, 1]) * Math.PI);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
