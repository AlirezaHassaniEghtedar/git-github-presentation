import React from 'react';
import {C, MONO, SANS, eInOut, pop, prog} from './palette';
import {Wipe} from './Wipe';

const B = 584; // diagram base frame
const LANE = {a: 650, m: 470, b: 290};
const MX = [1130, 1290, 1450, 1610, 1770];

const PATH_A = 'M1130 470 C1130 570 1160 650 1230 650 L1450 650 C1530 650 1610 570 1610 470';
const PATH_B = 'M1290 470 C1290 370 1320 290 1390 290 L1610 290 C1690 290 1770 370 1770 470';

const Drawn: React.FC<{d: string; p: number; color: string}> = ({d, p, color}) =>
  p <= 0 ? null : (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={5}
      strokeLinecap="butt"
      strokeDasharray="1 1"
      strokeDashoffset={1 - p}
    />
  );

const Commit: React.FC<{x: number; y: number; f: number; at: number; color: string; merge?: boolean}> = ({x, y, f, at, color, merge}) => {
  const p = pop(f, at, 14);
  if (p <= 0) return null;
  return <circle cx={x} cy={y} r={15 * p} fill={merge ? color : C.bg} stroke={color} strokeWidth={5} />;
};

const Label: React.FC<{f: number; at: number; y: number; color: string; text: string}> = ({f, at, y, color, text}) => (
  <div style={{position: 'absolute', right: 1920 - 1086, top: y - 22}}>
    <Wipe f={f} inA={at} inB={at + 16} align="right">
      <div style={{fontFamily: MONO, fontSize: 36, lineHeight: '44px', color}}>{text}</div>
    </Wipe>
  </div>
);

const stroke = {fill: 'none', strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

const Icon: React.FC<{kind: number}> = ({kind}) => (
  <svg width={56} height={56} viewBox="0 0 56 56">
    {kind === 0 && <polyline points="32,4 12,32 26,32 22,52 44,22 30,22" stroke={C.orange} {...stroke} />}
    {kind === 1 && (
      <>
        <polyline points="6,18 46,18 38,10" stroke={C.orange} {...stroke} />
        <polyline points="50,38 10,38 18,30" stroke={C.orange} {...stroke} />
      </>
    )}
    {kind === 2 && (
      <>
        <line x1={28} y1={12} x2={12} y2={42} stroke={C.orange} {...stroke} />
        <line x1={28} y1={12} x2={44} y2={42} stroke={C.orange} {...stroke} />
        <line x1={12} y1={42} x2={44} y2={42} stroke={C.orange} {...stroke} />
        <circle cx={28} cy={12} r={6} fill={C.bg} stroke={C.orange} strokeWidth={3.5} />
        <circle cx={12} cy={42} r={6} fill={C.bg} stroke={C.orange} strokeWidth={3.5} />
        <circle cx={44} cy={42} r={6} fill={C.bg} stroke={C.orange} strokeWidth={3.5} />
      </>
    )}
    {kind === 3 &&
      [0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={6 + c * 17} y={6 + r * 17} width={12} height={12} rx={2} fill="none" stroke={C.orange} strokeWidth={3.5} />),
      )}
  </svg>
);

const GOALS = ['Speed', 'Parallel development', 'Distributed', 'Large projects'];

/** Orange "Git" name, the four design goals and a simple branching diagram. */
export const GitScene: React.FC<{f: number}> = ({f}) => {
  if (f < 570 || f > 714) return null;
  const ex = prog(f, 690, 708, eInOut);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ex, transform: `translateX(${-40 * ex}px)`}}>
      <div style={{position: 'absolute', left: 120, top: 130}}>
        <Wipe f={f} inA={578} inB={610}>
          <div style={{fontFamily: SANS, fontSize: 110, fontWeight: 700, letterSpacing: -2, lineHeight: 1, color: C.orange}}>Git</div>
        </Wipe>
      </div>

      {GOALS.map((g, i) => {
        const at = 590 + i * 10;
        const ip = pop(f, at, 16);
        return (
          <div key={g} style={{position: 'absolute', left: 120, top: 340 + i * 100, height: 56}}>
            <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${ip})`, opacity: ip > 0 ? 1 : 0}}>
              <Icon kind={i} />
            </div>
            <div style={{position: 'absolute', left: 88, top: -2}}>
              <Wipe f={f} inA={at + 2} inB={at + 24}>
                <div style={{fontFamily: SANS, fontSize: 52, lineHeight: '60px', color: C.text, whiteSpace: 'nowrap'}}>{g}</div>
              </Wipe>
            </div>
          </div>
        );
      })}

      <Label f={f} at={B} y={LANE.m} color={C.green} text="main" />
      <Label f={f} at={B + 6} y={LANE.a} color={C.orange} text="feature-a" />
      <Label f={f} at={B + 12} y={LANE.b} color={C.orange} text="feature-b" />

      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {/* main lane grows as merges arrive */}
        <Drawn d="M1130 470 L1450 470" p={prog(f, B, B + 18, eInOut)} color={C.green} />
        <Drawn d="M1450 470 L1610 470" p={prog(f, B + 30, B + 38, eInOut)} color={C.green} />
        <Drawn d="M1610 470 L1770 470" p={prog(f, B + 36, B + 44, eInOut)} color={C.green} />
        {/* feature branches: fork, commit, merge */}
        <Drawn d={PATH_A} p={prog(f, B + 6, B + 34, eInOut)} color={C.orange} />
        <Drawn d={PATH_B} p={prog(f, B + 12, B + 40, eInOut)} color={C.orange} />

        <Commit f={f} at={B + 1} x={MX[0]} y={LANE.m} color={C.green} />
        <Commit f={f} at={B + 7} x={MX[1]} y={LANE.m} color={C.green} />
        <Commit f={f} at={B + 13} x={MX[2]} y={LANE.m} color={C.green} />
        <Commit f={f} at={B + 34} x={MX[3]} y={LANE.m} color={C.green} merge />
        <Commit f={f} at={B + 40} x={MX[4]} y={LANE.m} color={C.green} merge />

        <Commit f={f} at={B + 18} x={1290} y={LANE.a} color={C.orange} />
        <Commit f={f} at={B + 25} x={1450} y={LANE.a} color={C.orange} />
        <Commit f={f} at={B + 24} x={1450} y={LANE.b} color={C.orange} />
        <Commit f={f} at={B + 31} x={1610} y={LANE.b} color={C.orange} />
      </svg>
    </div>
  );
};
