import React from 'react';
import {C, MONO, SANS, clamp01, ease, ramp} from './palette';
import {useT} from './shell';

type TxtProps = {
  x: number;
  y: number;
  size: number;
  children?: React.ReactNode;
  fill?: string;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  mono?: boolean;
  opacity?: number;
  spacing?: number;
};

export const Txt: React.FC<TxtProps> = ({
  x,
  y,
  size,
  children,
  fill = C.text,
  weight = 400,
  anchor = 'start',
  mono = false,
  opacity = 1,
  spacing = 0,
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={weight}
    fill={fill}
    textAnchor={anchor}
    opacity={opacity}
    style={{
      fontFamily: mono ? MONO : SANS,
      letterSpacing: spacing === 0 ? undefined : spacing,
      whiteSpace: 'pre',
    }}
  >
    {children}
  </text>
);

/** Fade + slight drift in, driven by scene-local time. */
export const Rise: React.FC<{
  at: number;
  dur?: number;
  dx?: number;
  dy?: number;
  children?: React.ReactNode;
}> = ({at, dur = 26, dx = 0, dy = 22, children}) => {
  const t = useT();
  const p = ramp(t, at, at + dur);
  return (
    <g opacity={p} transform={`translate(${(1 - p) * dx} ${(1 - p) * dy})`}>
      {children}
    </g>
  );
};

export const Panel: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  stroke?: string;
  fill?: string;
  sw?: number;
  dash?: string;
  opacity?: number;
}> = ({x, y, w, h, rx = 18, stroke = C.border, fill = C.surface, sw = 2.5, dash, opacity = 1}) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={rx}
    fill={fill}
    stroke={stroke}
    strokeWidth={sw}
    strokeDasharray={dash}
    opacity={opacity}
  />
);

export const Avatar: React.FC<{cx: number; cy: number; r: number; who: 'ali' | 'sara'}> = ({
  cx,
  cy,
  r,
  who,
}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={who === 'ali' ? C.orange : C.blue} />
    <Txt x={cx} y={cy + r * 0.39} size={r * 1.1} weight={700} anchor="middle" fill={C.bg}>
      {who === 'ali' ? 'A' : 'S'}
    </Txt>
  </g>
);

export const FileIcon: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  lines?: number;
}> = ({x, y, w, h, color = C.muted, lines = 3}) => {
  const f = w * 0.3;
  return (
    <g>
      <path
        d={`M${x} ${y} H${x + w - f} L${x + w} ${y + f} V${y + h} H${x} Z`}
        fill={C.bg}
        stroke={color}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d={`M${x + w - f} ${y} V${y + f} H${x + w}`}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {Array.from({length: lines}, (_, i) => (
        <rect
          key={i}
          x={x + w * 0.18}
          y={y + h * 0.46 + i * h * 0.16}
          width={w * (i === lines - 1 ? 0.36 : 0.64)}
          height={3}
          rx={1.5}
          fill={color}
        />
      ))}
    </g>
  );
};

/** Straight arrow (or plain link when head = 0) drawn from p = 0 to p = 1. */
export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  w?: number;
  p?: number;
  head?: number;
  both?: boolean;
  dash?: string;
  opacity?: number;
}> = ({x1, y1, x2, y2, color = C.muted, w = 4, p = 1, head = 16, both = false, dash, opacity = 1}) => {
  if (p <= 0.001) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const dist = p * len;
  const inset = head > 0 ? head * 0.8 : 0;
  const s = both ? inset : 0;
  const e = Math.max(s, dist - inset);
  const tipX = x1 + ux * dist;
  const tipY = y1 + uy * dist;
  const headPts = `0,0 ${-head},${-head * 0.55} ${-head},${head * 0.55}`;
  return (
    <g opacity={opacity}>
      <line
        x1={x1 + ux * s}
        y1={y1 + uy * s}
        x2={x1 + ux * e}
        y2={y1 + uy * e}
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
        strokeDasharray={dash}
      />
      {head > 0 && (
        <polygon points={headPts} fill={color} transform={`translate(${tipX} ${tipY}) rotate(${ang})`} />
      )}
      {head > 0 && both && (
        <polygon points={headPts} fill={color} transform={`translate(${x1} ${y1}) rotate(${ang + 180})`} />
      )}
    </g>
  );
};

/** One history node ("snapshot") that pops in, optionally with an amber pulse ring. */
export const Node: React.FC<{
  cx: number;
  cy: number;
  r: number;
  p: number;
  color?: string;
  ring?: number;
}> = ({cx, cy, r, p, color = C.green, ring = 0}) => {
  const s = ease.out(clamp01(p));
  if (s <= 0) return null;
  return (
    <g>
      {ring > 0 && ring < 1 && (
        <circle
          cx={cx}
          cy={cy}
          r={r * (1 + ring * 1.1)}
          fill="none"
          stroke={C.amber}
          strokeWidth={4}
          opacity={(1 - ring) * 0.9}
        />
      )}
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <circle r={r} fill={color} stroke={C.bg} strokeWidth={3} />
      </g>
    </g>
  );
};

/** A line of history nodes. `shown` = how many nodes are visible (fractional while popping in). */
export const Chain: React.FC<{
  x: number;
  y: number;
  n: number;
  gap: number;
  r: number;
  shown: number;
  color?: string;
  ringIndex?: number;
  ring?: number;
}> = ({x, y, n, gap, r, shown, color = C.green, ringIndex = -1, ring = 0}) => (
  <g>
    {Array.from({length: Math.max(0, n - 1)}, (_, k) => {
      const i = k + 1;
      const ep = clamp01((shown - i) * 2);
      if (ep <= 0) return null;
      return (
        <line
          key={`e${i}`}
          x1={x + (i - 1) * gap}
          y1={y}
          x2={x + (i - 1) * gap + gap * ep}
          y2={y}
          stroke={color}
          strokeWidth={Math.max(3, r * 0.25)}
          strokeLinecap="round"
        />
      );
    })}
    {Array.from({length: n}, (_, i) => (
      <Node
        key={`n${i}`}
        cx={x + i * gap}
        cy={y}
        r={r}
        p={shown - i}
        color={color}
        ring={i === ringIndex ? ring : 0}
      />
    ))}
  </g>
);

/**
 * Generic computer: screen + stand, with an optional file icon and history chain
 * laid out in proportion to its width.
 */
export const Machine: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  file?: boolean;
  fileColor?: string;
  chainN?: number;
  shown?: number;
  ringIndex?: number;
  ring?: number;
  arrow?: number;
  arrowColor?: string;
  opacity?: number;
}> = ({
  x,
  y,
  w,
  h,
  stroke = C.muted,
  file = true,
  fileColor = C.muted,
  chainN = 0,
  shown = 0,
  ringIndex = -1,
  ring = 0,
  arrow = 0,
  arrowColor = C.muted,
  opacity = 1,
}) => {
  const fw = w * 0.16;
  const fh = fw * 1.27;
  const fx = x + w * 0.09;
  const cy = y + h / 2;
  const chainX = x + w * 0.46;
  const gap = w * 0.17;
  const r = w * 0.05;
  return (
    <g opacity={opacity}>
      <rect x={x + w / 2 - w * 0.09} y={y + h} width={w * 0.18} height={12} fill={C.border} />
      <rect x={x + w / 2 - w * 0.25} y={y + h + 12} width={w * 0.5} height={8} rx={4} fill={C.border} />
      <rect x={x} y={y} width={w} height={h} rx={16} fill={C.surface} stroke={stroke} strokeWidth={3} />
      {file && <FileIcon x={fx} y={cy - fh / 2} w={fw} h={fh} color={fileColor} />}
      {file && chainN > 0 && arrow > 0 && (
        <Arrow
          x1={fx + fw + 8}
          y1={cy}
          x2={chainX - r - 10}
          y2={cy}
          color={arrowColor}
          w={4}
          head={11}
          p={arrow}
        />
      )}
      {chainN > 0 && (
        <Chain
          x={chainX}
          y={cy}
          n={chainN}
          gap={gap}
          r={r}
          shown={shown}
          ringIndex={ringIndex}
          ring={ring}
        />
      )}
    </g>
  );
};

/** Three stacked slabs: a generic server / remote-repository glyph. */
export const ServerIcon: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  opacity?: number;
}> = ({x, y, w, h, color = C.blue, opacity = 1}) => {
  const gap = h * 0.07;
  const sh = (h - gap * 2) / 3;
  return (
    <g opacity={opacity}>
      {[0, 1, 2].map((i) => {
        const sy = y + i * (sh + gap);
        return (
          <g key={i}>
            <rect x={x} y={sy} width={w} height={sh} rx={12} fill={C.surface} stroke={color} strokeWidth={3} />
            <circle cx={x + w * 0.12} cy={sy + sh / 2} r={Math.min(7, sh * 0.14)} fill={color} />
            <rect x={x + w * 0.26} y={sy + sh / 2 - 3} width={w * 0.5} height={6} rx={3} fill={C.border} />
          </g>
        );
      })}
    </g>
  );
};
