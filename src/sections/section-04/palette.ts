import {Easing, interpolate} from 'remotion';

// Shared palette from the production contract.
export const C = {
  bg: '#0d1117',
  surface: '#161b22',
  border: '#30363d',
  text: '#f0f6fc',
  muted: '#8b949e',
  orange: '#f05033', // Git / Ali / feature
  green: '#56d364', // main history
  blue: '#58a6ff', // remote / Sara
  amber: '#e3b341', // highlight / caution
} as const;

export const SANS = 'Arial, sans-serif';
export const MONO = 'Consolas, monospace';

export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  linear: (n: number): number => n,
};

/** 0 → 1 between `from` and `to` (local frames), clamped on both sides. */
export const ramp = (
  t: number,
  from: number,
  to: number,
  easing: (n: number) => number = ease.out,
): number =>
  interpolate(t, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const clamp01 = (n: number): number => Math.min(1, Math.max(0, n));
