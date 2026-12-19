import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';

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
  red: '#ff7b72', // only for the "removed" diff line
};
export const SANS = 'Arial, sans-serif';
export const MONO = 'Consolas, monospace';

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clampOpts = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Eased 0..1 progress between local frames [start, start+dur]. */
export const p = (f: number, start: number, dur: number): number =>
  interpolate(f, [start, start + dur], [0, 1], {...clampOpts, easing: ease});
/** Linear 0..1 progress. */
export const lin = (f: number, start: number, dur: number): number =>
  interpolate(f, [start, start + dur], [0, 1], clampOpts);
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const col = (t: number, a: string, b: string): string =>
  interpolateColors(t, [0, 1], [a, b]);

export const Fade: React.FC<{p?: number; dx?: number; dy?: number; children?: React.ReactNode}> = ({
  p: pr = 1,
  dx = 0,
  dy = 16,
  children,
}) => (
  <g opacity={pr} transform={`translate(${(1 - pr) * dx} ${(1 - pr) * dy})`}>
    {children}
  </g>
);

export const T: React.FC<{
  x: number;
  y: number;
  size: number;
  fill?: string;
  weight?: number;
  mono?: boolean;
  anchor?: 'start' | 'middle' | 'end';
  o?: number;
  children?: React.ReactNode;
}> = ({x, y, size, fill = C.text, weight = 400, mono = false, anchor = 'start', o = 1, children}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={weight}
    fontFamily={mono ? MONO : SANS}
    fill={fill}
    textAnchor={anchor}
    opacity={o}
    style={{whiteSpace: 'pre'}}
  >
    {children}
  </text>
);

export const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  fill?: string;
  sw?: number;
  r?: number;
  glow?: number;
  glowColor?: string;
  dash?: boolean;
  children?: React.ReactNode;
}> = ({x, y, w, h, stroke = C.border, fill = C.surface, sw = 2, r = 16, glow = 0, glowColor = C.blue, dash = false, children}) => (
  <g>
    {glow > 0.01 ? (
      <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={glowColor} strokeWidth={10} opacity={glow * 0.45} filter="url(#glow)" />
    ) : null}
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash ? '12 10' : undefined} />
    {children}
  </g>
);

/** Titled node: bold label + optional muted sub label, centered. */
export const Tag: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  color: string;
  pr?: number;
  size?: number;
}> = ({x, y, w, h, label, sub, color, pr = 1, size = 44}) => (
  <Fade p={pr} dy={22}>
    <Box x={x} y={y} w={w} h={h} stroke={color} sw={3}>
      <T x={x + w / 2} y={sub ? y + 56 : y + h / 2 + 14} size={size} weight={700} anchor="middle">
        {label}
      </T>
      {sub ? (
        <T x={x + w / 2} y={y + 98} size={32} fill={C.muted} anchor="middle">
          {sub}
        </T>
      ) : null}
    </Box>
  </Fade>
);

export const Pill: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  color: string;
  size?: number;
  mono?: boolean;
  o?: number;
  children?: React.ReactNode;
}> = ({x, y, w, h = 52, color, size = 32, mono = false, o = 1, children}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={2} />
    <T x={x + w / 2} y={y + h / 2 + size * 0.35} size={size} fill={color} mono={mono} anchor="middle" weight={mono ? 400 : 700}>
      {children}
    </T>
  </g>
);

export const Avatar: React.FC<{cx: number; cy: number; r: number; color: string; letter: string; o?: number; ring?: boolean}> = ({
  cx,
  cy,
  r,
  color,
  letter,
  o = 1,
  ring = false,
}) => (
  <g opacity={o}>
    <circle cx={cx} cy={cy} r={r} fill={ring ? C.surface : color} stroke={ring ? color : C.bg} strokeWidth={ring ? 3 : 4} />
    <T x={cx} y={cy + r * 0.38} size={r * 1.1} weight={700} fill={ring ? color : C.bg} anchor="middle">
      {letter}
    </T>
  </g>
);

export const Dot: React.FC<{cx: number; cy: number; r?: number; color: string; pr?: number}> = ({cx, cy, r = 18, color, pr = 1}) => (
  <circle cx={cx} cy={cy} r={r * (0.4 + 0.6 * pr)} fill={color} stroke={C.bg} strokeWidth={6} opacity={pr} />
);

/** Polyline arrow that draws itself; head appears at the end. */
export const Arrow: React.FC<{pts: [number, number][]; p: number; color?: string; w?: number; head?: number}> = ({
  pts,
  p: pr,
  color = C.muted,
  w = 5,
  head = 22,
}) => {
  const n = pts.length;
  const [ex, ey] = pts[n - 1];
  const [bx, by] = pts[n - 2];
  const len = Math.hypot(ex - bx, ey - by) || 1;
  const ux = (ex - bx) / len;
  const uy = (ey - by) / len;
  const d =
    pts
      .slice(0, n - 1)
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`)
      .join(' ') + ` L${ex - ux * head * 0.8} ${ey - uy * head * 0.8}`;
  const hp = interpolate(pr, [0.8, 1], [0, 1], clampOpts);
  const hx = ex - ux * head;
  const hy = ey - uy * head;
  const k = head * 0.45;
  return (
    <g opacity={pr > 0.001 ? 1 : 0}>
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - pr} />
      <polygon points={`${ex},${ey} ${hx - uy * k},${hy + ux * k} ${hx + uy * k},${hy - ux * k}`} fill={color} opacity={hp} />
    </g>
  );
};

/** Self-drawing path (no head). */
export const Draw: React.FC<{d: string; p: number; color: string; w?: number}> = ({d, p: pr, color, w = 6}) => (
  <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - pr} opacity={pr > 0.001 ? 1 : 0} />
);

export const Check: React.FC<{x: number; y: number; s?: number; color?: string; p: number; w?: number}> = ({x, y, s = 28, color = C.green, p: pr, w = 5}) => (
  <polyline
    points={`${x},${y + s * 0.55} ${x + s * 0.36},${y + s * 0.92} ${x + s},${y}`}
    pathLength={1}
    fill="none"
    stroke={color}
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeDasharray={1}
    strokeDashoffset={1 - pr}
    opacity={pr > 0.001 ? 1 : 0}
  />
);

/** Full-frame SVG stage: heading + brief, frame-driven entrance on every scene start (and on resume). */
export const Stage: React.FC<{title?: string; children?: React.ReactNode}> = ({title, children}) => {
  const f = useCurrentFrame();
  const t = p(f, 0, 14);
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', display: 'block'}}>
      <defs>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <g opacity={t} transform={`translate(${(1 - t) * 40} 0)`}>
        {title ? (
          <T x={120} y={200} size={80} weight={700}>
            {title}
          </T>
        ) : null}
        {children}
      </g>
    </svg>
  );
};
