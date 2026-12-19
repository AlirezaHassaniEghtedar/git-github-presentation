import {Easing, interpolate} from 'remotion';

/** Shared palette from the production contract (fixed values). */
export const C = {
  bg: '#0d1117',
  surface: '#161b22',
  border: '#30363d',
  text: '#f0f6fc',
  muted: '#8b949e',
  orange: '#f05033',
  green: '#56d364',
  blue: '#58a6ff',
  amber: '#e3b341',
} as const;

export const SANS = 'Arial, sans-serif';
export const MONO = 'Consolas, monospace';

export type Ease = (t: number) => number;
export const eOut: Ease = Easing.bezier(0.22, 1, 0.36, 1);
export const eInOut: Ease = Easing.bezier(0.65, 0, 0.35, 1);
export const eIn: Ease = Easing.bezier(0.7, 0, 0.84, 0);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0 -> 1 between frames a and b (clamped outside). */
export const prog = (f: number, a: number, b: number, easing: Ease = eOut): number =>
  interpolate(f, [a, b], [0, 1], {...clamp, easing});

/** 0 -> 1 with a small overshoot, used for dots/nodes popping in. */
export const pop = (f: number, a: number, d = 16): number =>
  interpolate(f, [a, a + d], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.7))});

/** Multi-keyframe interpolation, always clamped. */
export const keys = (f: number, input: number[], output: number[], easing?: Ease): number =>
  interpolate(f, input, output, {...clamp, easing});

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Timeline x position (px) of a year on the 1991-2008 rail. */
export const railX = (year: number): number => 160 + ((year - 1991) / 17) * 1600;

/** Seeded PRNG so layouts are identical on every render (no Math.random). */
export const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
