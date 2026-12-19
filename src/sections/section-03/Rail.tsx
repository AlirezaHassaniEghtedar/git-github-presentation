import React from 'react';
import {C, SANS, eIn, eInOut, eOut, keys, lerp, pop, prog, railX} from './palette';
import {Wipe} from './Wipe';

type RailNode = {
  year: number;
  color: string;
  name: string;
  nodeAt: number;
  yearIn: [number, number];
  nameIn: [number, number];
  align: 'left' | 'center' | 'right';
};

const NODES: RailNode[] = [
  {year: 1991, color: C.green, name: 'Linux kernel', nodeAt: 380, yearIn: [384, 408], nameIn: [386, 410], align: 'left'},
  {year: 2002, color: C.amber, name: 'BitKeeper', nodeAt: 434, yearIn: [436, 458], nameIn: [440, 464], align: 'center'},
  {year: 2005, color: C.orange, name: 'Git', nodeAt: 494, yearIn: [498, 518], nameIn: [598, 620], align: 'center'},
  {year: 2008, color: C.blue, name: 'GitHub', nodeAt: 948, yearIn: [950, 968], nameIn: [1040, 1058], align: 'right'},
];

const STAGE_Y = 470;
const FOOT_Y = 950;

/** 1991 -> 2008 timeline. Large mid-frame "stage" mode, then docks to a footer. */
export const Rail: React.FC<{f: number}> = ({f}) => {
  const v = keys(f, [0, 372, 400, 690, 708, 908, 932, 1080], [0, 0, 1, 1, 0, 0, 1, 1]);
  if (v <= 0) return null;
  const d = keys(f, [0, 562, 600, 880, 881, 1006, 1042, 1080], [0, 0, 1, 1, 0, 0, 1, 1], eInOut);

  const ly = lerp(STAGE_Y, FOOT_Y, d);
  const yearSize = lerp(72, 40, d);
  const nameSize = lerp(44, 36, d);
  const sw = lerp(4, 3, d);
  const nr = lerp(15, 11, d);

  const s1 = prog(f, 410, 440, eInOut);
  const s2 = prog(f, 474, 500, eInOut);
  const s3 = prog(f, 925, 955, eIn);

  const x91 = railX(1991);
  const x02 = railX(2002);
  const x05 = railX(2005);
  const x08 = railX(2008);

  return (
    <div style={{position: 'absolute', inset: 0, opacity: v}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {s1 > 0 && <line x1={x91} y1={ly} x2={lerp(x91, x02, s1)} y2={ly} stroke={C.muted} strokeWidth={sw} strokeLinecap="round" />}
        {s2 > 0 && <line x1={x02} y1={ly} x2={lerp(x02, x05, s2)} y2={ly} stroke={C.muted} strokeWidth={sw} strokeLinecap="round" />}
        {s3 > 0 && (
          <line
            x1={x05}
            y1={ly}
            x2={lerp(x05, x08, s3)}
            y2={ly}
            stroke={C.blue}
            strokeWidth={sw}
            strokeLinecap="round"
            strokeDasharray={`${sw * 2} ${sw * 4}`}
            strokeDashoffset={-Math.min(f, 960) * 3}
          />
        )}
        {NODES.map((n) => {
          const p = pop(f, n.nodeAt, 16);
          if (p <= 0) return null;
          return <circle key={n.year} cx={railX(n.year)} cy={ly} r={nr * p} fill={n.color} stroke={C.bg} strokeWidth={4} />;
        })}
      </svg>

      {NODES.map((n) => {
        const pos: React.CSSProperties =
          n.align === 'left'
            ? {left: 120}
            : n.align === 'right'
              ? {right: 120}
              : {left: railX(n.year)};
        return (
          <div
            key={n.year}
            style={{
              position: 'absolute',
              top: ly - 30,
              transform: n.align === 'center' ? 'translate(-50%, -100%)' : 'translateY(-100%)',
              whiteSpace: 'nowrap',
              fontFamily: SANS,
              ...pos,
            }}
          >
            <Wipe f={f} inA={n.yearIn[0]} inB={n.yearIn[1]} align={n.align}>
              <div style={{fontSize: yearSize, fontWeight: 700, lineHeight: 1.05, color: C.text}}>{n.year}</div>
            </Wipe>
            <Wipe f={f} inA={n.nameIn[0]} inB={n.nameIn[1]} align={n.align}>
              <div style={{fontSize: nameSize, lineHeight: 1.15, color: n.color}}>{n.name}</div>
            </Wipe>
          </div>
        );
      })}
    </div>
  );
};

type CalloutProps = {
  f: number;
  text: string;
  year: number;
  color: string;
  leadIn: [number, number];
  textIn: [number, number];
  outA: number;
  outB: number;
};

const Callout: React.FC<CalloutProps> = ({f, text, year, color, leadIn, textIn, outA, outB}) => {
  if (f < leadIn[0] || f > outB + 4) return null;
  const lead = prog(f, leadIn[0], leadIn[1], eOut) * (1 - prog(f, outA, outA + 14, eInOut));
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: railX(year) - 1.5,
          top: STAGE_Y + 28,
          width: 3,
          height: 100 * lead,
          background: color,
        }}
      />
      <div style={{position: 'absolute', right: 120, top: 612}}>
        <Wipe f={f} inA={textIn[0]} inB={textIn[1]} outA={outA} outB={outB} align="right">
          <div style={{fontFamily: SANS, fontSize: 88, fontWeight: 700, letterSpacing: -1, lineHeight: 1.1, color: C.text, whiteSpace: 'nowrap'}}>
            {text}
          </div>
        </Wipe>
      </div>
    </>
  );
};

/** Big stage-mode captions hanging off the rail: 2005 and 2008. */
export const Callouts: React.FC<{f: number}> = ({f}) => (
  <>
    <Callout f={f} text="A new tool was needed" year={2005} color={C.orange} leadIn={[506, 524]} textIn={[512, 540]} outA={566} outB={584} />
    <Callout f={f} text="2008 — GitHub launches" year={2008} color={C.blue} leadIn={[960, 972]} textIn={[966, 992]} outA={1008} outB={1026} />
  </>
);
