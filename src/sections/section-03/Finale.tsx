import React from 'react';
import {C, SANS, pop} from './palette';
import {Wipe} from './Wipe';

const GitIcon: React.FC = () => (
  <svg width={120} height={120} viewBox="0 0 120 120" fill="none" stroke={C.orange} strokeWidth={6} strokeLinecap="round">
    <circle cx={36} cy={24} r={10} />
    <circle cx={36} cy={96} r={10} />
    <circle cx={84} cy={40} r={10} />
    <line x1={36} y1={34} x2={36} y2={86} />
    <path d="M84 50 C84 72 36 60 36 74" />
  </svg>
);

const RemoteIcon: React.FC = () => (
  <svg width={120} height={120} viewBox="0 0 120 120" fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round">
    <rect x={14} y={16} width={92} height={40} rx={10} />
    <rect x={14} y={64} width={92} height={40} rx={10} />
    <circle cx={34} cy={36} r={4} fill={C.blue} />
    <circle cx={34} cy={84} r={4} fill={C.blue} />
    <line x1={56} y1={36} x2={90} y2={36} />
    <line x1={56} y1={84} x2={90} y2={84} />
  </svg>
);

const Column: React.FC<{f: number; at: number; cx: number; word: string; caption: string; color: string; icon: React.ReactNode}> = ({f, at, cx, word, caption, color, icon}) => {
  const ip = pop(f, at, 18);
  return (
    <div style={{position: 'absolute', left: cx - 320, top: 290, width: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
      <div style={{height: 120, transform: `scale(${ip})`, opacity: ip > 0 ? 1 : 0}}>{icon}</div>
      <Wipe f={f} inA={at + 4} inB={at + 30} align="center">
        <div style={{fontFamily: SANS, fontSize: 110, fontWeight: 700, letterSpacing: -2, lineHeight: '120px', color}}>{word}</div>
      </Wipe>
      <Wipe f={f} inA={at + 14} inB={at + 36} align="center">
        <div style={{fontFamily: SANS, fontSize: 44, lineHeight: '52px', color: C.muted, whiteSpace: 'nowrap'}}>{caption}</div>
      </Wipe>
    </div>
  );
};

/** 2008: Git and GitHub as two separate, labelled things. */
export const Finale: React.FC<{f: number}> = ({f}) => {
  if (f < 1012) return null;
  const np = pop(f, 1040, 16);
  return (
    <>
      <Column f={f} at={1018} cx={500} word="Git" caption="Version control tool" color={C.orange} icon={<GitIcon />} />
      <Column f={f} at={1028} cx={1503} word="GitHub" caption="Hosts repositories online" color={C.blue} icon={<RemoteIcon />} />
      <svg
        width={140}
        height={120}
        viewBox="0 0 140 120"
        style={{position: 'absolute', left: 890, top: 434, transform: `scale(${np})`, opacity: np > 0 ? 1 : 0}}
        fill="none"
        stroke={C.text}
        strokeWidth={10}
        strokeLinecap="round"
      >
        <line x1={20} y1={44} x2={120} y2={44} />
        <line x1={20} y1={76} x2={120} y2={76} />
        <line x1={96} y1={8} x2={44} y2={112} />
      </svg>
    </>
  );
};

