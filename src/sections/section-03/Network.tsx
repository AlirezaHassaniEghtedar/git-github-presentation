import React from 'react';
import {interpolateColors} from 'remotion';
import {C, eInOut, keys, lerp, mulberry32, pop, prog} from './palette';

type Dot = {x: number; y: number; appear: number; phase: number};

const N = 44;
const CYCLE = 96;

const buildDots = (): Dot[] => {
  const rng = mulberry32(1991);
  return Array.from({length: N}, (_, i) => {
    const a = i * 2.39996 + (rng() - 0.5) * 0.5;
    const r = 130 + 200 * Math.sqrt((i + 1) / N) + (rng() - 0.5) * 22;
    return {
      x: Math.cos(a) * r,
      y: Math.sin(a) * r,
      // first 12 contributors arrive in scene 1, the rest as the project scales
      appear: i < 12 ? 66 + i * 14 : 322 + (i - 12) * 2,
      phase: rng(),
    };
  });
};
const DOTS = buildDots();
const LINUS = {x: Math.cos((200 * Math.PI) / 180) * 118, y: Math.sin((200 * Math.PI) / 180) * 118};
const KERNEL_R = 76;

const Chip: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-8} y={-10} width={16} height={20} rx={3} fill={C.bg} stroke={C.green} strokeWidth={1.8} />
    <line x1={-4} y1={-3} x2={4} y2={-3} stroke={C.green} strokeWidth={1.5} />
    <line x1={-4} y1={3} x2={2} y2={3} stroke={C.green} strokeWidth={1.5} />
  </g>
);

/** Contributor dots, connecting lines and patch chips converging on the kernel. */
export const Network: React.FC<{f: number}> = ({f}) => {
  const dim = keys(f, [0, 366, 404, 566, 590], [1, 1, 0.14, 0.14, 0]);
  if (dim <= 0 || f > 590) return null;

  const move = prog(f, 300, 360, eInOut);
  const cx = lerp(1360, 960, move);
  const cy = lerp(480, 470, move);
  const s = lerp(1.25, 1.0, move);

  const load = prog(f, 340, 392, eInOut);
  const ring = interpolateColors(load, [0, 1], [C.green, C.amber]);
  const kPop = pop(f, 22, 20);
  const lPop = pop(f, 52, 14);
  const lLine = prog(f, 58, 76);

  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: dim}}>
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        {/* connection lines */}
        {DOTS.map((n, i) => {
          const p = prog(f, n.appear + 4, n.appear + 20);
          if (p <= 0) return null;
          return (
            <line
              key={`l${i}`}
              x1={n.x}
              y1={n.y}
              x2={n.x * (1 - p)}
              y2={n.y * (1 - p)}
              stroke={C.border}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
        {lLine > 0 && (
          <line
            x1={LINUS.x}
            y1={LINUS.y}
            x2={LINUS.x * (1 - lLine)}
            y2={LINUS.y * (1 - lLine)}
            stroke={C.muted}
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        )}

        {/* patch chips travelling to the kernel */}
        {DOTS.map((n, i) =>
          [0, 1].map((k) => {
            const start = k === 0 ? n.appear + 22 : Math.max(n.appear + 22, 330 + n.phase * 30);
            if (f < start) return null;
            const t = ((((f - start) / CYCLE + n.phase + k * 0.5) % 1) + 1) % 1;
            const o = Math.min(1, t * 6, (1 - t) * 6);
            return <Chip key={`c${i}-${k}`} x={n.x * (1 - t)} y={n.y * (1 - t)} o={o} />;
          }),
        )}

        {/* contributor dots */}
        {DOTS.map((n, i) => {
          const p = pop(f, n.appear, 14);
          if (p <= 0) return null;
          return <circle key={`d${i}`} cx={n.x} cy={n.y} r={9 * p} fill={C.muted} />;
        })}

        {/* kernel node */}
        {load > 0 &&
          [0, 20].map((o) => {
            const ph = ((f + o) % 40) / 40;
            return (
              <circle
                key={`h${o}`}
                cx={0}
                cy={0}
                r={KERNEL_R + 46 * ph}
                fill="none"
                stroke={ring}
                strokeWidth={2}
                opacity={(1 - ph) * 0.5 * load}
              />
            );
          })}
        <g transform={`scale(${kPop})`}>
          <circle cx={0} cy={0} r={KERNEL_R} fill={C.surface} stroke={ring} strokeWidth={4} />
          <text x={0} y={0} dy="0.35em" textAnchor="middle" fontSize={36} fontWeight={700} fill={C.text} fontFamily="Arial, sans-serif">
            kernel
          </text>
        </g>

        {/* Linus: the human origin of the project */}
        {lPop > 0 && (
          <g transform={`translate(${LINUS.x} ${LINUS.y}) scale(${lPop})`}>
            <circle r={24} fill="none" stroke={C.text} strokeWidth={2} opacity={0.35} />
            <circle r={15} fill={C.text} />
          </g>
        )}
      </g>
    </svg>
  );
};
