import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, MONO, SANS, clamp01, inOutE, t} from './palette';

export type P = readonly [number, number];

/* ---------- full-frame shell ---------- */

export const Frame: React.FC<{children: React.ReactNode; enter?: boolean}> = ({children, enter = true}) => {
  const f = useCurrentFrame();
  const p = enter ? t(f, 0, 14) : 1;
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(139,148,158,0.13) 1.5px, transparent 0)',
          backgroundSize: '60px 60px',
          opacity: 0.5,
        }}
      />
      <AbsoluteFill style={{opacity: 0.3 + 0.7 * p, transform: `translateY(${(1 - p) * 16}px)`}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Title: React.FC<{text: string; delay?: number}> = ({text, delay = 0}) => {
  const f = useCurrentFrame();
  const p = t(f, delay, delay + 16);
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        top: 112,
        fontFamily: SANS,
        fontWeight: 700,
        fontSize: 76,
        lineHeight: '80px',
        letterSpacing: -1,
        color: C.text,
        whiteSpace: 'nowrap',
        opacity: p,
        transform: `translateX(${(1 - p) * -24}px)`,
      }}
    >
      {text}
    </div>
  );
};

export const Canvas: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg
    width={1920}
    height={1080}
    viewBox="0 0 1920 1080"
    style={{position: 'absolute', left: 0, top: 0}}
  >
    {children}
  </svg>
);

export const Txt: React.FC<{
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  mono?: boolean;
  weight?: number;
  opacity?: number;
  children: React.ReactNode;
}> = ({x, y, size = 36, fill = C.text, anchor = 'start', mono = false, weight = 400, opacity = 1, children}) => {
  if (opacity <= 0.001) return null;
  return (
    <text
      x={x}
      y={y}
      dy="0.36em"
      textAnchor={anchor}
      fontFamily={mono ? MONO : SANS}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      opacity={opacity}
      style={{whiteSpace: 'pre'}}
    >
      {children}
    </text>
  );
};

/* ---------- graph primitives ---------- */

export const CommitNode: React.FC<{
  x: number;
  y: number;
  r?: number;
  label: string;
  kind?: 'green' | 'orange';
  p?: number; // appear 0..1
  pending?: number; // 0..1 amber dashed "not committed yet"
  old?: number; // 0..1 muted dotted "old commit"
  ring?: number; // pulse 0..1
  ringColor?: string;
  outline?: number; // static outline opacity
  outlineColor?: string;
}> = ({x, y, r = 48, label, kind = 'green', p = 1, pending = 0, old = 0, ring = 0, ringColor = C.amber, outline = 0, outlineColor = C.green}) => {
  if (p <= 0.001) return null;
  const col = kind === 'green' ? C.green : C.orange;
  const solid = (1 - pending) * (1 - old);
  const labelColor = old > 0.5 ? C.muted : pending > 0.5 ? C.amber : C.bg;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={clamp01(p * 2)}>
      <circle r={r + 14} fill={col} opacity={0.12 * solid} />
      <circle r={r} fill={col} opacity={solid} />
      <circle r={r - 2} fill={C.bg} stroke={C.amber} strokeWidth={4} strokeDasharray="10 9" opacity={pending} />
      <circle r={r - 2} fill={C.bg} stroke={C.muted} strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" opacity={old} />
      {outline > 0 && <circle r={r + 10} fill="none" stroke={outlineColor} strokeWidth={4} opacity={outline} />}
      {ring > 0 && ring < 1 && (
        <circle r={r + 10 + ring * 24} fill="none" stroke={ringColor} strokeWidth={4} opacity={(1 - ring) * 0.9} />
      )}
      <text x={0} y={0} dy="0.36em" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.round(r * 0.82)} fill={labelColor}>
        {label}
      </text>
    </g>
  );
};

/** Line from `from` to `to`, shortened by radii; arrowhead at `to`. Child -> parent for ancestry. */
export const Edge: React.FC<{
  from: P;
  to: P;
  r1?: number;
  r2?: number;
  gap?: number;
  p?: number;
  color?: string;
  dashed?: boolean;
  opacity?: number;
  w?: number;
  head?: boolean;
}> = ({from, to, r1 = 0, r2 = 0, gap = 6, p = 1, color = C.muted, dashed = false, opacity = 1, w = 4, head = true}) => {
  if (p <= 0.001 || opacity <= 0.001) return null;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const L = Math.hypot(dx, dy);
  if (L < 1) return null;
  const ux = dx / L;
  const uy = dy / L;
  const sx = from[0] + ux * (r1 + gap);
  const sy = from[1] + uy * (r1 + gap);
  const tx = to[0] - ux * (r2 + gap);
  const ty = to[1] - uy * (r2 + gap);
  const cx = sx + (tx - sx) * p;
  const cy = sy + (ty - sy) * p;
  const ang = (Math.atan2(uy, ux) * 180) / Math.PI;
  return (
    <g opacity={opacity}>
      <line
        x1={sx}
        y1={sy}
        x2={cx}
        y2={cy}
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
        strokeDasharray={dashed ? '12 10' : undefined}
      />
      {head && p > 0.05 && (
        <polygon points="0,0 -20,-11 -20,11" fill={color} transform={`translate(${cx} ${cy}) rotate(${ang})`} />
      )}
    </g>
  );
};

export const TAG_H = 60;
export const HEAD_W = 130;
export const HEAD_H = 58;
export const tagW = (text: string, fs = 36) => Math.round(text.length * fs * 0.6 + 48);

export const Tag: React.FC<{
  x: number;
  y: number;
  text: string;
  color: string;
  p?: number;
  opacity?: number;
}> = ({x, y, text, color, p = 1, opacity = 1}) => {
  if (p <= 0.001 || opacity <= 0.001) return null;
  const w = tagW(text);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={opacity * clamp01(p * 1.5)}>
      <rect x={-w / 2} y={-TAG_H / 2} width={w} height={TAG_H} rx={14} fill={C.surface} stroke={color} strokeWidth={3} />
      <text x={0} y={0} dy="0.36em" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={color}>
        {text}
      </text>
    </g>
  );
};

export const HeadTag: React.FC<{x: number; y: number; p?: number}> = ({x, y, p = 1}) => {
  if (p <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={clamp01(p * 1.5)}>
      <rect x={-HEAD_W / 2} y={-HEAD_H / 2} width={HEAD_W} height={HEAD_H} rx={14} fill={C.text} />
      <text x={0} y={0} dy="0.36em" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.bg}>
        HEAD
      </text>
    </g>
  );
};

/**
 * HEAD re-pointing: arrow retracts, tag slides, arrow extends again.
 * draw = frame the arrow first draws; move = frame the retract starts finishing (slide begins).
 */
export function headMotion(f: number, draw: number, move: number | null, dur = 26) {
  const aIn = t(f, draw, draw + 16);
  if (move === null) return {slide: 0, arrow: aIn, onNew: false};
  const out = t(f, move - 14, move);
  const slide = t(f, move, move + dur, inOutE);
  const in2 = t(f, move + dur, move + dur + 16);
  const onNew = f >= move;
  return {slide, arrow: onNew ? in2 : aIn * (1 - out), onNew};
}

/* ---------- HTML overlays ---------- */

type TermLine = {text: string; at: number; cps?: number};

export const Term: React.FC<{
  lines: TermLine[];
  f: number;
  x?: number;
  y?: number;
  appear: number;
  out?: number;
}> = ({lines, f, x = 120, y = 872, appear, out}) => {
  const op = t(f, appear, appear + 10) * (out === undefined ? 1 : 1 - t(f, out, out + 12));
  if (op <= 0.001) return null;
  const maxLen = Math.max(...lines.map((l) => l.text.length));
  const width = maxLen * 24 + 48 + 12;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        opacity: op,
        transform: `translateY(${(1 - t(f, appear, appear + 12)) * 12}px)`,
        background: C.surface,
        border: `2px solid ${C.border}`,
        borderRadius: 18,
        padding: '16px 36px',
        boxSizing: 'content-box',
        fontFamily: MONO,
        fontSize: 40,
        lineHeight: '52px',
        color: C.text,
        whiteSpace: 'pre',
      }}
    >
      {lines.map((ln, i) => {
        const cps = ln.cps ?? 0.9;
        const n = Math.max(0, Math.min(ln.text.length, Math.floor((f - ln.at) * cps)));
        const visible = f >= ln.at;
        const typing = visible && n < ln.text.length;
        const justDone = visible && n >= ln.text.length && f < ln.at + ln.text.length / cps + 14;
        const caret = (typing || justDone) && Math.floor(f / 8) % 2 === 0;
        const s = ln.text.slice(0, n);
        const isGit = s.startsWith('git');
        return (
          <div key={i} style={{visibility: visible ? 'visible' : 'hidden', height: 52}}>
            <span style={{color: C.muted}}>{'$ '}</span>
            <span style={{color: isGit ? C.orange : C.text}}>{isGit ? s.slice(0, 3) : s}</span>
            <span>{isGit ? s.slice(3) : ''}</span>
            <span style={{position: 'relative', display: 'inline-block', width: 0}}>
              <span
                style={{
                  position: 'absolute',
                  left: 3,
                  top: 8,
                  width: 18,
                  height: 36,
                  background: C.text,
                  opacity: caret ? 0.9 : 0,
                }}
              />
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const Pill: React.FC<{text: string; color: string; p: number}> = ({text, color, p}) => {
  if (p <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        right: 120,
        top: 122,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '10px 26px',
        border: `2px solid ${color}`,
        borderRadius: 999,
        background: C.surface,
        fontFamily: SANS,
        fontWeight: 700,
        fontSize: 32,
        color,
        opacity: p,
        transform: `translateY(${(1 - p) * -10}px)`,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{width: 14, height: 14, borderRadius: 7, background: color, display: 'inline-block'}} />
      {text}
    </div>
  );
};

export const CmdChip: React.FC<{cmd: string; note: string; p: number; x: number; y?: number}> = ({cmd, note, p, x, y = 872}) => {
  if (p <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        padding: '16px 36px',
        background: C.surface,
        border: `2px solid ${C.border}`,
        borderRadius: 18,
        height: 52,
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{fontFamily: MONO, fontSize: 40, color: C.text}}>
        <span style={{color: C.orange}}>git</span>
        {cmd.slice(3)}
      </span>
      <span style={{fontFamily: SANS, fontSize: 32, color: C.muted}}>{note}</span>
    </div>
  );
};
