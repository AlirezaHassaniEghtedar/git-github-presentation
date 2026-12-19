import {Easing, interpolate} from 'remotion';

// Shared palette from the production contract (values are fixed by the brief).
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

export const outE = Easing.bezier(0.16, 1, 0.3, 1);
export const inOutE = Easing.bezier(0.65, 0, 0.35, 1);
export const popE = Easing.out(Easing.back(1.6));
export const linE = (n: number) => n;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Clamped 0..1 progress between frames a and b (a < b). */
export const t = (f: number, a: number, b: number, e: (n: number) => number = outE) =>
  interpolate(f, [a, b], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: e,
  });

/** Deterministic typing: number of characters visible at frame f. */
export const typed = (s: string, f: number, at: number, cps = 0.9) =>
  s.slice(0, Math.max(0, Math.min(s.length, Math.floor((f - at) * cps))));
