import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SANS, inOutE, lerp, popE, rgba, tw} from './tokens';
import {FolderIcon, Heading} from './parts';

const M = [
  {x: 960, y: 400},
  {x: 1160, y: 400},
  {x: 1360, y: 400},
  {x: 1560, y: 400},
];
const M5 = {x: 1740, y: 400};
const F1 = {x: 1260, y: 600};
const F2 = {x: 1460, y: 600};

const CHAOS = [
  {x: 230, y: 330, r: -12},
  {x: 560, y: 650, r: 9},
  {x: 860, y: 330, r: -6},
  {x: 1160, y: 720, r: 14},
  {x: 1480, y: 300, r: -10},
  {x: 1700, y: 650, r: 7},
];
const TARGET = [M[0], M[1], M[2], M[3], M[3], M[3]];

const NEEDS = [
  {t: 'History', c: C.green, at: 130},
  {t: 'Diff', c: C.amber, at: 172},
  {t: 'Restore', c: C.text, at: 236},
  {t: 'Parallel work', c: C.orange, at: 306},
  {t: 'Merge', c: C.green, at: 380},
];

const Icon: React.FC<{i: number; c: string}> = ({i, c}) => {
  const s = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg viewBox="0 0 60 60" width={52} height={52}>
      {i === 0 && (
        <>
          <circle cx="30" cy="30" r="22" {...s} />
          <path d="M30 16 V31 L40 37" {...s} />
        </>
      )}
      {i === 1 && (
        <>
          <rect x="6" y="10" width="26" height="38" rx="4" {...s} />
          <rect x="28" y="14" width="26" height="38" rx="4" {...s} />
          <path d="M14 22 H24 M19 17 V27" {...s} />
          <path d="M36 40 H46" {...s} />
        </>
      )}
      {i === 2 && (
        <>
          <path d="M14 22 A20 20 0 1 1 10 34" {...s} />
          <path d="M12 8 V22 H26" {...s} />
        </>
      )}
      {i === 3 && (
        <>
          <path d="M16 6 V54" {...s} />
          <path d="M16 24 C16 38 44 28 44 50" {...s} />
          <circle cx="16" cy="8" r="4" fill={c} />
          <circle cx="44" cy="52" r="4" fill={c} />
        </>
      )}
      {i === 4 && (
        <>
          <path d="M14 6 V22 C14 34 44 28 44 40" {...s} />
          <path d="M44 6 V22 C44 30 30 32 30 40 V54" {...s} />
          <circle cx="30" cy="54" r="4" fill={c} />
        </>
      )}
    </svg>
  );
};

const Dot: React.FC<{x: number; y: number; r: number; c: string; p: number}> = ({x, y, r, c, p}) => (
  <circle cx={x} cy={y} r={r * p} fill={c} stroke={C.bg} strokeWidth={5} opacity={Math.min(1, p * 2)} />
);

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();

  const chaosLines = 1 - tw(f, 20, 56);
  const flight = CHAOS.map((_, i) => tw(f, 55 + i * 9, 95 + i * 9, 0, 1, inOutE));
  const dots = [0, 1, 2, 3].map((i) => tw(f, 90 + i * 9, 110 + i * 9, 0, 1, popE));
  const lane = tw(f, 96, 160, 0, 1, inOutE);

  const diff = tw(f, 172, 198);
  const restore = tw(f, 238, 276, 0, 1, inOutE);
  const branch1 = tw(f, 308, 336, 0, 1, inOutE);
  const branch2 = tw(f, 330, 352);
  const fdots = [tw(f, 326, 342, 0, 1, popE), tw(f, 346, 362, 0, 1, popE)];
  const mergeC = tw(f, 382, 410, 0, 1, inOutE);
  const m5 = tw(f, 404, 424, 0, 1, popE);
  const vc = tw(f, 428, 456);

  return (
    <>
      <Heading opacity={tw(f, 0, 14)}>What we need</Heading>

      {/* need list */}
      {NEEDS.map((n, i) => {
        const lit = tw(f, n.at, n.at + 16);
        const o = 0.32 * tw(f, 112, 140) + 0.68 * lit;
        return (
          <div
            key={n.t}
            style={{
              position: 'absolute',
              left: 120,
              top: 260 + i * 112,
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              opacity: o,
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 22,
                background: C.surface,
                border: `3px solid ${lit > 0.5 ? n.c : C.border}`,
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon i={i} c={lit > 0.5 ? n.c : C.muted} />
            </div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, color: lit > 0.5 ? C.text : C.muted}}>{n.t}</div>
          </div>
        );
      })}

      {/* chaos remnants */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {[[0, 2], [1, 3], [2, 4], [3, 5], [0, 4], [1, 5]].map(([a, b], i) => (
          <path
            key={i}
            d={`M${CHAOS[a].x + 50} ${CHAOS[a].y + 40} Q${(CHAOS[a].x + CHAOS[b].x) / 2} ${(CHAOS[a].y + CHAOS[b].y) / 2 + (i % 2 ? 90 : -90)} ${CHAOS[b].x + 50} ${CHAOS[b].y + 40}`}
            fill="none"
            stroke={C.amber}
            strokeWidth={3}
            strokeDasharray="10 10"
            opacity={0.5 * chaosLines}
          />
        ))}

        {/* main lane */}
        <text x={960} y={340} fontFamily={SANS} fontWeight={700} fontSize={38} fill={C.green}>main</text>
        <line x1={M[0].x} y1={400} x2={lerp(M[0].x, M[3].x, lane)} y2={400} stroke={C.green} strokeWidth={8} strokeLinecap="round" />
        <line x1={M[2].x} y1={400} x2={lerp(M[2].x, M[3].x, diff)} y2={400} stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
        {M.map((m, i) => (
          <Dot key={i} x={m.x} y={m.y} r={22} c={C.green} p={dots[i]} />
        ))}

        {/* restore arc */}
        <path
          d="M1560 368 C1500 246 1220 246 1160 368"
          fill="none"
          stroke={C.text}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={1}
          pathLength={1}
          strokeDashoffset={1 - restore}
        />
        <g transform="translate(1160 376) rotate(116)" opacity={restore > 0.97 ? 1 : 0}>
          <path d="M0 0 L-36 -19 L-36 19 Z" fill={C.text} />
        </g>

        {/* branch */}
        <path
          d="M1160 400 C1160 520 1180 600 1260 600"
          fill="none"
          stroke={C.orange}
          strokeWidth={8}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - branch1}
        />
        <line x1={F1.x} y1={F1.y} x2={lerp(F1.x, F2.x, branch2)} y2={F2.y} stroke={C.orange} strokeWidth={8} strokeLinecap="round" />
        <Dot x={F1.x} y={F1.y} r={20} c={C.orange} p={fdots[0]} />
        <Dot x={F2.x} y={F2.y} r={20} c={C.orange} p={fdots[1]} />
        <text x={1190} y={668} fontFamily={SANS} fontWeight={700} fontSize={38} fill={C.orange} opacity={fdots[0]}>feature</text>

        {/* merge */}
        <path
          d="M1460 600 C1640 600 1740 540 1740 400"
          fill="none"
          stroke={C.orange}
          strokeWidth={8}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - mergeC}
        />
        <circle cx={M5.x} cy={M5.y} r={40 * m5} fill="none" stroke={rgba(C.green, 0.6)} strokeWidth={4} opacity={m5} />
        <Dot x={M5.x} y={M5.y} r={26} c={C.green} p={m5} />
        <line x1={M[3].x} y1={400} x2={lerp(M[3].x, M5.x, mergeC)} y2={400} stroke={C.green} strokeWidth={8} strokeLinecap="round" />
        {M.map((m, i) => (
          <Dot key={`top${i}`} x={m.x} y={m.y} r={22} c={C.green} p={dots[i]} />
        ))}
        <Dot x={M5.x} y={M5.y} r={26} c={C.green} p={m5} />

        {/* diff badge */}
        <g opacity={diff} transform={`translate(1460 ${470 - 10 * (1 - diff)})`}>
          <rect x={-66} y={-30} width={132} height={60} rx={30} fill={C.surface} stroke={C.amber} strokeWidth={3} />
          <text x={-34} y={14} fontFamily={SANS} fontWeight={700} fontSize={42} fill={C.green} textAnchor="middle">+</text>
          <text x={32} y={14} fontFamily={SANS} fontWeight={700} fontSize={42} fill={C.amber} textAnchor="middle">−</text>
        </g>
      </svg>

      {/* scattered folders */}
      {CHAOS.map((c, i) => {
        const t = TARGET[i];
        const p = flight[i];
        const x = lerp(c.x, t.x - 40, p);
        const y = lerp(c.y, t.y - 33, p);
        const sc = lerp(1, 0.35, p);
        const o = (1 - tw(f, 55 + i * 9 + 30, 55 + i * 9 + 40)) * tw(f, 0, 12);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              opacity: o,
              transform: `rotate(${c.r * (1 - p)}deg) scale(${sc * 1.0})`,
            }}
          >
            <FolderIcon w={100} color={i >= 3 ? C.amber : C.muted} fill={C.surface} />
          </div>
        );
      })}

      {/* Version Control */}
      <div
        style={{
          position: 'absolute',
          left: 940,
          top: 790,
          height: 100,
          padding: '0 36px 0 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          background: rgba(C.green, 0.12),
          border: `3px solid ${C.green}`,
          borderRadius: 50,
          opacity: vc,
          transform: `translateY(${(1 - vc) * 30}px)`,
        }}
      >
        <svg viewBox="0 0 70 60" width={70} height={60}>
          <path d="M8 30 H62 M20 30 C20 46 36 50 48 50" fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" />
          <circle cx="10" cy="30" r="7" fill={C.green} />
          <circle cx="36" cy="30" r="7" fill={C.green} />
          <circle cx="62" cy="30" r="7" fill={C.green} />
          <circle cx="48" cy="50" r="7" fill={C.orange} />
        </svg>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56, color: C.text, whiteSpace: 'nowrap'}}>
          Version Control
        </div>
      </div>
    </>
  );
};
