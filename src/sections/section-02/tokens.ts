import {Easing, interpolate, interpolateColors} from 'remotion';

/** Shared palette (mirrors the lecture contract). */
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

export const outE = Easing.bezier(0.22, 1, 0.36, 1);
export const inOutE = Easing.bezier(0.65, 0, 0.35, 1);
export const popE = Easing.out(Easing.back(1.8));
export const linE = (t: number) => t;

/** Clamped, eased tween between two frames. */
export const tw = (
  f: number,
  a: number,
  b: number,
  from = 0,
  to = 1,
  easing: (t: number) => number = outE,
): number =>
  interpolate(f, [a, b], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const rgba = (hex: string, a: number): string => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

export const mixC = (p: number, a: string, b: string): string =>
  interpolateColors(Math.min(1, Math.max(0, p)), [0, 1], [a, b]);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
