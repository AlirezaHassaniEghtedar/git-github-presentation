import {Easing, interpolate} from 'remotion';

// Shared palette (values from the production contract).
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

// Geometry shared by the three-area scenes (Working Directory | Staging Area | Local Repository).
export const ZX = [120, 750, 1380] as const;
export const ZW = 420;

const clampOpts = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

/** Eased 0..1 progress between frame `start` and `start + dur`, clamped. */
export const pr = (f: number, start: number, dur: number, easing: (t: number) => number = easeOut): number =>
  interpolate(f, [start, start + dur], [0, 1], {...clampOpts, easing});

/** Linear 0..1 progress, clamped. */
export const lin = (f: number, start: number, dur: number): number =>
  interpolate(f, [start, start + dur], [0, 1], clampOpts);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** #rrggbb + alpha (0..1) -> #rrggbbaa */
export const tint = (hex: string, alpha: number): string => {
  const a = Math.max(0, Math.min(1, alpha));
  return hex + Math.round(a * 255).toString(16).padStart(2, '0');
};

/** Small deterministic "pop" bump (0 -> peak -> 0) starting at `since`. */
export const pop = (f: number, since: number, dur = 14, amount = 0.04): number =>
  1 + amount * Math.sin(Math.PI * lin(f, since, dur));
