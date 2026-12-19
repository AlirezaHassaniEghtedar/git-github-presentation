import React from 'react';
import {C, SANS, eInOut, pop, prog} from './palette';
import {Wipe} from './Wipe';

const CY = 480;
const GIT_X = 1240;
const LINUX_X = 1620;

/** Calm full-frame cue card for the externally played TED interview. */
export const Interview: React.FC<{f: number}> = ({f}) => {
  if (f < 700 || f > 920) return null;
  const ex = prog(f, 900, 914, eInOut);
  const border = prog(f, 706, 746, eInOut);
  const fill = prog(f, 706, 734);
  const gp = pop(f, 770, 16);
  const lp = pop(f, 780, 16);
  const arrow = prog(f, 794, 812);
  const chipsOn = f >= 814;

  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ex, transform: `translateX(${-40 * ex}px)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <rect x={120} y={120} width={1680} height={840} fill={C.surface} opacity={fill} />
        <rect x={120} y={120} width={1680} height={840} fill="none" stroke={C.border} strokeWidth={2} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - border} />

        {/* Git -> Linux relationship */}
        <g transform={`translate(${GIT_X} ${CY}) scale(${gp})`}>
          <circle r={90} fill={C.bg} stroke={C.orange} strokeWidth={5} />
          <text dy="0.35em" textAnchor="middle" fontSize={56} fontWeight={700} fill={C.text} fontFamily={SANS}>Git</text>
        </g>
        <g transform={`translate(${LINUX_X} ${CY}) scale(${lp})`}>
          <circle r={90} fill={C.bg} stroke={C.green} strokeWidth={5} />
          <text dy="0.35em" textAnchor="middle" fontSize={48} fontWeight={700} fill={C.text} fontFamily={SANS}>Linux</text>
        </g>
        {arrow > 0 && (
          <>
            <line x1={1348} y1={CY} x2={1348 + 146 * arrow} y2={CY} stroke={C.muted} strokeWidth={3} strokeLinecap="round" />
            {arrow >= 1 && <polygon points={`1514,${CY} 1494,${CY - 11} 1494,${CY + 11}`} fill={C.muted} />}
          </>
        )}
        {chipsOn &&
          [0, 0.5].map((o) => {
            const t = ((((f - 814) / 72 + o) % 1) + 1) % 1;
            const x = 1360 + 120 * t;
            const op = Math.min(1, t * 6, (1 - t) * 6);
            return (
              <g key={o} transform={`translate(${x} ${CY})`} opacity={op}>
                <rect x={-8} y={-10} width={16} height={20} rx={3} fill={C.bg} stroke={C.orange} strokeWidth={1.8} />
                <line x1={-4} y1={-3} x2={4} y2={-3} stroke={C.orange} strokeWidth={1.5} />
                <line x1={-4} y1={3} x2={2} y2={3} stroke={C.orange} strokeWidth={1.5} />
              </g>
            );
          })}
      </svg>

      <div style={{position: 'absolute', left: GIT_X, top: CY + 120, transform: 'translateX(-50%)', fontFamily: SANS, fontSize: 36, color: C.muted, opacity: prog(f, 784, 804), whiteSpace: 'nowrap'}}>
        version control
      </div>
      <div style={{position: 'absolute', left: LINUX_X, top: CY + 120, transform: 'translateX(-50%)', fontFamily: SANS, fontSize: 36, color: C.muted, opacity: prog(f, 792, 812), whiteSpace: 'nowrap'}}>
        Linux kernel
      </div>

      <div style={{position: 'absolute', left: 210, top: 270}}>
        <Wipe f={f} inA={724} inB={756}>
          <div style={{fontFamily: SANS, fontSize: 96, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.1, color: C.text}}>Linus Torvalds</div>
        </Wipe>
      </div>
      <div style={{position: 'absolute', left: 210, top: 392}}>
        <Wipe f={f} inA={740} inB={770}>
          <div style={{fontFamily: SANS, fontSize: 60, lineHeight: 1.2, color: C.muted, whiteSpace: 'nowrap'}}>— The Mind Behind Linux</div>
        </Wipe>
      </div>
      <div style={{position: 'absolute', left: 210, top: 512}}>
        <Wipe f={f} inA={756} inB={778}>
          <div style={{fontFamily: SANS, fontSize: 44, lineHeight: '56px', color: C.text, border: `2px solid ${C.border}`, borderRadius: 40, padding: '6px 28px'}}>TED 2016</div>
        </Wipe>
      </div>
      <div style={{position: 'absolute', left: 210, top: 790, display: 'flex'}}>
        <div style={{width: 6, background: C.orange, marginRight: 24, opacity: prog(f, 780, 796), alignSelf: 'stretch'}} />
        <Wipe f={f} inA={782} inB={808}>
          <div style={{fontFamily: SANS, fontSize: 44, lineHeight: '56px', color: C.text, whiteSpace: 'nowrap'}}>Git was created to maintain Linux</div>
        </Wipe>
      </div>
    </div>
  );
};
