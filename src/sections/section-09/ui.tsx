import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, MONO, SANS} from './theme';

export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** 0 → 1 progress between start and start+dur, clamped, eased. */
export const prog = (frame: number, start: number, dur: number): number =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Triangle pulse: 0 → 1 → 0 across [start, start+dur]. */
export const bump = (frame: number, start: number, dur: number): number =>
  interpolate(frame, [start, start + dur / 2, start + dur], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/** Full-frame wrapper so children can use absolute 1920x1080 coordinates. */
export const Reveal: React.FC<{
  at: number;
  dur?: number;
  dy?: number;
  children?: React.ReactNode;
}> = ({at, dur = 24, dy = 18, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1920,
        height: 1080,
        opacity: p,
        transform: `translateY(${(1 - p) * dy}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const Shell: React.FC<{
  title: string;
  first?: boolean;
  cue?: {text: string; at: number; out: number};
  children?: React.ReactNode;
}> = ({title, first, cue, children}) => {
  const f = useCurrentFrame();
  const enter = first ? 1 : prog(f, 0, 16);
  const rule = prog(f, 4, 26);
  const cueOp = cue ? prog(f, cue.at, 16) * (1 - prog(f, cue.out, 12)) : 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, fontFamily: SANS, color: C.text, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${C.border} 1.5px, transparent 1.5px)`,
          backgroundSize: '60px 60px',
          opacity: 0.3,
        }}
      />
      <AbsoluteFill style={{opacity: enter, transform: `translateX(${(1 - enter) * 48}px)`}}>
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 110,
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: -1.5,
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 204,
            height: 6,
            width: 140 * rule,
            borderRadius: 3,
            backgroundColor: C.orange,
          }}
        />
        {cue ? (
          <div
            style={{
              position: 'absolute',
              right: 120,
              top: 118,
              height: 64,
              padding: '0 26px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              borderRadius: 32,
              border: `2px solid ${C.green}`,
              backgroundColor: C.surface,
              fontSize: 36,
              fontWeight: 700,
              opacity: cueOp,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{width: 16, height: 16, borderRadius: 8, backgroundColor: C.green}} />
            {cue.text}
          </div>
        ) : null}
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  border?: string;
  bg?: string;
  radius?: number;
  bw?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x, y, w, h, border = C.border, bg = C.surface, radius = 22, bw = 2, style, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: radius,
      border: `${bw}px solid ${border}`,
      backgroundColor: bg,
      boxSizing: 'border-box',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Text: React.FC<{
  x: number;
  y: number;
  w?: number;
  size?: number;
  color?: string;
  weight?: number;
  mono?: boolean;
  align?: 'left' | 'center' | 'right';
  lh?: number;
  nowrap?: boolean;
  children?: React.ReactNode;
}> = ({x, y, w, size = 36, color = C.text, weight = 400, mono, align = 'left', lh = 1.2, nowrap = true, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      fontSize: size,
      color,
      fontWeight: weight,
      fontFamily: mono ? MONO : SANS,
      textAlign: align,
      lineHeight: lh,
      whiteSpace: nowrap ? 'nowrap' : 'normal',
    }}
  >
    {children}
  </div>
);

/** Inline code chip. */
export const CodeChip: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  border?: string;
  children?: React.ReactNode;
}> = ({x, y, size = 40, color = C.text, border = C.border, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      height: size * 1.55,
      padding: `0 ${size * 0.5}px`,
      display: 'flex',
      alignItems: 'center',
      borderRadius: 14,
      border: `2px solid ${border}`,
      backgroundColor: C.bg,
      fontFamily: MONO,
      fontSize: size,
      fontWeight: 700,
      color,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

/** Label pill centred on cx; optional stem drawn down to the thing it points at. */
export const Tag: React.FC<{
  cx: number;
  top: number;
  label: string;
  color: string;
  stem?: number;
  opacity?: number;
}> = ({cx, top, label, color, stem = 0, opacity = 1}) => (
  <div style={{position: 'absolute', left: cx, top, transform: 'translateX(-50%)', opacity}}>
    <div
      style={{
        height: 52,
        padding: '0 22px',
        display: 'flex',
        alignItems: 'center',
        borderRadius: 26,
        border: `3px solid ${color}`,
        backgroundColor: C.bg,
        color,
        fontFamily: MONO,
        fontWeight: 700,
        fontSize: 34,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
      }}
    >
      {label}
    </div>
    {stem > 0 ? (
      <div style={{position: 'absolute', left: '50%', top: 52, width: 4, height: stem, marginLeft: -2, backgroundColor: color}} />
    ) : null}
  </div>
);

export const Node: React.FC<{
  cx: number;
  cy: number;
  label?: string;
  color: string;
  size?: number;
  dashed?: boolean;
  opacity?: number;
  scale?: number;
  filled?: boolean;
}> = ({cx, cy, label, color, size = 96, dashed, opacity = 1, scale = 1, filled}) => (
  <div
    style={{
      position: 'absolute',
      left: cx - size / 2,
      top: cy - size / 2,
      width: size,
      height: size,
      borderRadius: '50%',
      boxSizing: 'border-box',
      border: `${Math.max(5, size * 0.06)}px ${dashed ? 'dashed' : 'solid'} ${color}`,
      backgroundColor: filled ? `${color}33` : C.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.46,
      fontWeight: 700,
      color: C.text,
      opacity,
      transform: `scale(${scale})`,
    }}
  >
    {label}
  </div>
);

export const Edge: React.FC<{x1: number; x2: number; y: number; p?: number; color?: string; dashed?: boolean; opacity?: number}> = ({
  x1,
  x2,
  y,
  p = 1,
  color = C.line,
  dashed,
  opacity = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x1,
      top: y - 3,
      width: (x2 - x1) * p,
      height: 6,
      opacity,
      background: dashed ? `repeating-linear-gradient(90deg, ${color} 0 14px, transparent 14px 26px)` : color,
    }}
  />
);

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color: string; p: number; w?: number}> = ({
  x1,
  y1,
  x2,
  y2,
  color,
  p,
  w = 7,
}) => {
  if (p <= 0) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const tx = x1 + dx * p;
  const ty = y1 + dy * p;
  const hl = 30;
  const hw = 17;
  const bx = tx - ux * hl;
  const by = ty - uy * hl;
  const shaft = Math.max(0, len * p - hl * 0.8);
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}
    >
      <line x1={x1} y1={y1} x2={x1 + ux * shaft} y2={y1 + uy * shaft} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${tx},${ty} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`} fill={color} />
    </svg>
  );
};

export type LineKind = 'base' | 'e1' | 'e2' | 'none';
const KIND: Record<LineKind, {color: string; op: number}> = {
  base: {color: C.muted, op: 0.55},
  e1: {color: C.green, op: 1},
  e2: {color: C.amber, op: 1},
  none: {color: C.muted, op: 0},
};
const BAR_W = [0.62, 0.82, 0.72];

/** Small file glyph. Each line may cross-fade from `lines` to `to` as p goes 0 → 1. */
export const DocGlyph: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  lines: LineKind[];
  to?: LineKind[];
  p?: number;
  border?: string;
  opacity?: number;
}> = ({x, y, w = 120, h = 150, lines, to, p = 1, border = C.line, opacity = 1}) => {
  const padX = w * 0.15;
  const barH = h * 0.1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        borderRadius: w * 0.1,
        border: `${Math.max(3, w * 0.03)}px solid ${border}`,
        backgroundColor: C.bg,
        opacity,
      }}
    >
      {lines.map((from, i) => {
        const target = to ? to[i] : from;
        const top = h * (0.2 + i * 0.25);
        const bw = (w - padX * 2) * BAR_W[i];
        const bar = (k: LineKind, o: number, key: string) => (
          <div
            key={key}
            style={{
              position: 'absolute',
              left: padX,
              top,
              width: bw,
              height: barH,
              borderRadius: barH / 2,
              backgroundColor: KIND[k].color,
              opacity: KIND[k].op * o,
            }}
          />
        );
        return from === target ? bar(from, 1, `b${i}`) : [bar(from, 1 - p, `f${i}`), bar(target, p, `t${i}`)];
      })}
    </div>
  );
};
