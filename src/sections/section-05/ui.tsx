import React from 'react';
import {C, MONO, SANS, pr, tint} from './tokens';

/* ---------- Heading + cue ---------- */

export const Heading: React.FC<{text: string; f: number; start?: number; end?: number}> = ({
  text,
  f,
  start = 0,
  end = 1000000,
}) => {
  const i = pr(f, start, 16);
  const o = i * (1 - pr(f, end, 14));
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        top: 120,
        height: 90,
        lineHeight: '90px',
        fontFamily: SANS,
        fontWeight: 700,
        fontSize: 72,
        letterSpacing: -1,
        color: C.text,
        whiteSpace: 'nowrap',
        opacity: o,
        transform: `translateX(${(1 - i) * -18}px)`,
      }}
    >
      {text}
    </div>
  );
};

export const CuePill: React.FC<{text: string; o: number}> = ({text, o}) => (
  <div
    style={{
      position: 'absolute',
      right: 120,
      top: 128,
      height: 66,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '0 26px',
      borderRadius: 33,
      border: `2px solid ${C.amber}`,
      background: tint(C.amber, 0.12),
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 36,
      color: C.text,
      opacity: o,
      whiteSpace: 'nowrap',
    }}
  >
    <span style={{fontFamily: MONO, color: C.amber, fontSize: 36}}>{'>_'}</span>
    {text}
  </div>
);

/* ---------- Zone (Working Directory / Staging Area / Local Repository) ---------- */

export const Zone: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  subMono?: boolean;
  subColor?: string;
  o?: number;
  glow?: number;
  glowColor?: string;
}> = ({x, y, w, h, title, sub, subMono, subColor = C.muted, o = 1, glow = 0, glowColor = C.orange}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y + (1 - o) * 14,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 20,
      border: `2px solid ${C.border}`,
      background: 'rgba(22,27,34,0.55)',
      opacity: o,
      boxShadow: glow > 0.01 ? `0 0 0 ${2 * glow}px ${tint(glowColor, glow)}, 0 0 ${44 * glow}px ${tint(glowColor, 0.35 * glow)}` : 'none',
    }}
  >
    <div style={{padding: '22px 24px 0 24px', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: '44px', color: C.text}}>{title}</div>
      <div
        style={{
          marginTop: 4,
          fontFamily: subMono ? MONO : SANS,
          fontWeight: subMono ? 700 : 400,
          fontSize: 32,
          lineHeight: '40px',
          color: subColor,
        }}
      >
        {sub}
      </div>
    </div>
  </div>
);

export const Placeholder: React.FC<{x: number; y: number; w: number; h: number; o: number}> = ({x, y, w, h, o}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 16,
      border: `2px dashed ${C.border}`,
      opacity: o,
    }}
  />
);

/* ---------- State badge + file card ---------- */

export type FileState = 'untracked' | 'staged' | 'committed' | 'modified' | 'same';

export const STATE_COLOR: Record<FileState, string> = {
  untracked: C.muted,
  staged: C.orange,
  committed: C.green,
  modified: C.amber,
  same: C.muted,
};

export const STATE_LABEL: Record<FileState, string> = {
  untracked: 'Untracked',
  staged: 'Staged',
  committed: 'Committed',
  modified: 'Modified',
  same: 'Same as C1',
};

export const Badge: React.FC<{state: FileState; label?: string; scale?: number}> = ({state, label, scale = 1}) => {
  const c = STATE_COLOR[state];
  return (
    <div
      style={{
        display: 'inline-block',
        boxSizing: 'border-box',
        height: 40,
        lineHeight: '36px',
        padding: '0 14px',
        borderRadius: 20,
        border: `2px ${state === 'untracked' ? 'dashed' : 'solid'} ${c}`,
        background: tint(c, state === 'same' ? 0.06 : 0.14),
        color: state === 'same' || state === 'untracked' ? C.muted : C.text,
        fontFamily: SANS,
        fontWeight: 700,
        fontSize: 30,
        whiteSpace: 'nowrap',
        transform: `scale(${scale})`,
        transformOrigin: 'left center',
      }}
    >
      {label ?? STATE_LABEL[state]}
    </div>
  );
};

export const FILE_W = 380;
export const FILE_H = 196;
export const FILE_H_COMPACT = 144;

export const FileCard: React.FC<{
  x: number;
  y: number;
  w?: number;
  name?: string;
  text: string;
  caret?: boolean;
  color: string;
  state?: FileState | null;
  badgeLabel?: string;
  badgeScale?: number;
  tag?: string;
  compact?: boolean;
  o?: number;
  scale?: number;
}> = ({
  x,
  y,
  w = FILE_W,
  name = 'index.html',
  text,
  caret,
  color,
  state = null,
  badgeLabel,
  badgeScale = 1,
  tag,
  compact,
  o = 1,
  scale = 1,
}) => {
  const h = compact ? FILE_H_COMPACT : FILE_H;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '16px 20px',
        borderRadius: 16,
        border: `2px ${state === 'untracked' ? 'dashed' : 'solid'} ${color}`,
        background: C.surface,
        opacity: o,
        transform: `scale(${scale})`,
        boxShadow: `0 0 28px ${tint(color, 0.16)}`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 36}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 18, height: 24, boxSizing: 'border-box', border: `2px solid ${C.muted}`, borderRadius: 3}} />
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text}}>{name}</div>
        </div>
        {tag ? (
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 700,
              fontSize: 30,
              height: 36,
              lineHeight: '32px',
              padding: '0 12px',
              boxSizing: 'border-box',
              borderRadius: 18,
              border: `2px solid ${C.green}`,
              color: C.green,
            }}
          >
            {tag}
          </div>
        ) : null}
      </div>
      <div
        style={{
          marginTop: 12,
          height: 64,
          lineHeight: '64px',
          boxSizing: 'border-box',
          padding: '0 14px',
          borderRadius: 10,
          background: C.bg,
          fontFamily: MONO,
          fontSize: 36,
          color: C.text,
          whiteSpace: 'pre',
          overflow: 'hidden',
        }}
      >
        {text}
        {caret ? (
          <span style={{display: 'inline-block', width: 3, height: 38, marginLeft: 2, verticalAlign: 'middle', background: C.text}} />
        ) : null}
      </div>
      {!compact ? (
        <div style={{marginTop: 12, height: 40}}>
          {state ? <Badge state={state} label={badgeLabel} scale={badgeScale} /> : null}
        </div>
      ) : null}
    </div>
  );
};

/* ---------- Command pill ---------- */

export const CmdPill: React.FC<{
  cx: number;
  cy: number;
  text: string;
  color?: string;
  o?: number;
  glow?: number;
  size?: number;
}> = ({cx, cy, text, color = C.muted, o = 1, glow = 0, size = 36}) => (
  <div
    style={{
      position: 'absolute',
      left: cx,
      top: cy,
      transform: `translate(-50%, calc(-50% + ${(1 - o) * 8}px))`,
      boxSizing: 'border-box',
      height: size + 22,
      lineHeight: `${size + 18}px`,
      padding: '0 8px',
      borderRadius: 12,
      border: `2px solid ${glow > 0.05 ? C.orange : color}`,
      background: glow > 0.05 ? tint(C.orange, 0.12 + 0.1 * glow) : C.surface,
      color: C.text,
      fontFamily: MONO,
      fontWeight: 700,
      fontSize: size,
      whiteSpace: 'nowrap',
      opacity: o,
      boxShadow: glow > 0.01 ? `0 0 ${34 * glow}px ${tint(C.orange, 0.45 * glow)}` : 'none',
    }}
  >
    {text}
  </div>
);

/* ---------- SVG helpers ---------- */

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
    {children}
  </svg>
);

/** Straight arrow drawn from (x1,y1) to (x2,y2); `t` is draw progress 0..1. */
export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color: string;
  width?: number;
}> = ({x1, y1, x2, y2, t, color, width = 4}) => {
  if (t <= 0.001) return null;
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const headO = Math.max(0, Math.min(1, (t - 0.8) / 0.2));
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - t}
      />
      <polygon points="0,0 -26,-13 -26,13" fill={color} opacity={headO} transform={`translate(${x2} ${y2}) rotate(${ang})`} />
    </g>
  );
};

/** Arbitrary path (curves, brackets) with optional arrow head at (hx,hy) pointing at `hAng` degrees. */
export const PathLine: React.FC<{
  d: string;
  t: number;
  color: string;
  width?: number;
  head?: {x: number; y: number; ang: number};
  dashed?: boolean;
  o?: number;
}> = ({d, t, color, width = 4, head, dashed, o = 1}) => {
  if (t <= 0.001 || o <= 0.001) return null;
  const headO = Math.max(0, Math.min(1, (t - 0.8) / 0.2));
  return (
    <g opacity={o}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={dashed ? undefined : '1 1'}
        strokeDashoffset={dashed ? undefined : 1 - t}
        opacity={dashed ? t : 1}
      />
      {head ? (
        <polygon points="0,0 -24,-12 -24,12" fill={color} opacity={headO} transform={`translate(${head.x} ${head.y}) rotate(${head.ang})`} />
      ) : null}
    </g>
  );
};

/* ---------- Terminal-like block ---------- */

export const Terminal: React.FC<{
  x: number;
  y: number;
  w: number;
  title: string;
  lines: {text: string; t: number}[];
  o: number;
  lineH?: number;
}> = ({x, y, w, title, lines, o, lineH = 64}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y + (1 - o) * 14,
      width: w,
      boxSizing: 'border-box',
      borderRadius: 16,
      border: `2px solid ${C.border}`,
      background: C.surface,
      overflow: 'hidden',
      opacity: o,
    }}
  >
    <div
      style={{
        height: 56,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 22px',
        background: C.bg,
        borderBottom: `2px solid ${C.border}`,
      }}
    >
      {[0, 1, 2].map((i) => (
        <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: C.border}} />
      ))}
      <div style={{marginLeft: 12, fontFamily: SANS, fontSize: 32, color: C.muted}}>{title}</div>
    </div>
    <div style={{padding: '18px 28px'}}>
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            height: lineH,
            lineHeight: `${lineH}px`,
            fontFamily: MONO,
            fontSize: 36,
            color: C.text,
            whiteSpace: 'pre',
            opacity: l.t,
            transform: `translateX(${(1 - l.t) * 14}px)`,
          }}
        >
          <span style={{color: C.green, fontWeight: 700}}>{'$ '}</span>
          {l.text}
        </div>
      ))}
    </div>
  </div>
);
