import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {appear, Canvas, Commit, heading, MergeGraph, progress, Trace} from './graphics';

const folders = ['project-final', 'project-final-new', 'project-really-final'];

function Copies({frame}: {frame: number}) {
  return <div style={{display: 'grid', gap: 9}}>
    {folders.map((name, index) => {
      const color = [theme.muted, theme.amber, theme.git][index];
      return <div key={name} style={{
        display: 'flex', alignItems: 'center', gap: 19, marginLeft: 42 * index,
        color, font: `38px/1.3 ${theme.mono}`,
        ...appear(frame, index * 13 - 20, 19),
      }}>
        <svg width="58" height="48" viewBox="0 0 64 52" aria-hidden="true">
          <path d="M4 10a6 6 0 0 1 6-6h16l8 8h20a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z"
            fill={theme.surface} stroke={color} strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
        {name}
      </div>;
    })}
  </div>;
}

function History({frame}: {frame: number}) {
  return <div style={{...appear(frame, 28), width: 720}}>
    <div style={{fontSize: 46, fontWeight: 700}}>Commit history</div>
    <svg width="720" height="95" aria-hidden="true" style={{display: 'block'}}>
      <Trace d="M24 52H681" color={theme.green} amount={progress(frame, 39, 91)} />
      {[24, 243, 462, 681].map((x, index) => <Commit key={x}
        x={x} y={52} color={theme.green} amount={progress(frame, 36 + 15 * index, 50 + 15 * index)} radius={23} />)}
    </svg>
  </div>;
}

function ZipTransfer({frame}: {frame: number}) {
  const travel = progress(frame, 111, 151);
  return <div style={{width: 710, textAlign: 'center', ...appear(frame, 86)}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontSize: 44, fontWeight: 700}}>
      <span style={{color: theme.git}}>Ali</span>
      <div style={{width: 482, position: 'relative', display: 'flex', alignItems: 'center'}}>
        <div style={{width: '100%', borderTop: `3px dashed ${theme.muted}`}} />
        <code style={{position: 'absolute', left: 196 * travel, paddingBlock: 12, width: 286,
          borderRadius: 14, background: theme.surface, color: theme.amber, border: `2px solid ${theme.amber}`,
          font: `38px ${theme.mono}`, boxSizing: 'border-box'}}>
          project.zip
        </code>
      </div>
      <span style={{color: theme.blue}}>Sara</span>
    </div>
    <div style={{fontSize: 40, marginTop: 34}}>Merge files by hand</div>
  </div>;
}

function Pair({frame, start, before, after}: {
  frame: number; start: number; before: ReactNode; after: ReactNode;
}) {
  return <div style={{
    display: 'grid', gridTemplateColumns: '750px 180px 750px', alignItems: 'center',
    height: 232, borderTop: `2px solid ${theme.border}`, boxSizing: 'border-box',
  }}>
    {before}
    <svg width="86" height="48" aria-hidden="true" style={{justifySelf: 'center', ...appear(frame, start, 14)}}>
      <path d="M9 24H73m-16-16 16 16-16 16" strokeWidth="5" fill="none"
        stroke={theme.muted} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {after}
  </div>;
}

export function Comparison() {
  const frame = useCurrentFrame();
  return <Canvas shot="comparison">
    <div style={{display: 'grid', gridTemplateColumns: '930px 1fr', height: 136}}>
      <div style={heading}>Before Git</div>
      <div style={heading}>With Git</div>
    </div>
    <Pair frame={frame} start={18}
      before={<Copies frame={frame} />}
      after={<History frame={frame} />} />
    <Pair frame={frame} start={140}
      before={<ZipTransfer frame={frame} />}
      after={<MergeGraph frame={frame - 145} review />} />
    <Pair frame={frame} start={268}
      before={<div style={{display: 'flex', alignItems: 'center', gap: 26, ...appear(frame, 235)}}>
        <svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true">
          <path d="M37 12Q43 1 49 12L81 69Q85 78 74 78H12Q1 78 5 69Z" fill={theme.amber + '13'}
            stroke={theme.amber} strokeWidth="4" />
          <path d="M43 32V48M43 61V62" stroke={theme.amber} strokeWidth="7" strokeLinecap="round" />
        </svg>
        <div>
          <div style={{fontSize: 46, fontWeight: 700}}>A broken change</div>
          <div style={{fontSize: 40, color: theme.muted, marginTop: 9}}>Which copy worked?</div>
        </div>
      </div>}
      after={<div style={{display: 'grid', gap: 24}}>
        {[
          ['Unstaged edit', 'git restore index.html'],
          ['Latest commit', 'git revert HEAD'],
        ].map(([problem, command], index) => <div key={problem} style={{
          display: 'grid', gridTemplateColumns: '283px 1fr', alignItems: 'center',
          fontSize: 37, ...appear(frame, 280 + index * 44),
        }}>
          {problem}
          <code style={{font: `36px ${theme.mono}`, color: theme.green}}>{command}</code>
        </div>)}
      </div>} />
  </Canvas>;
}
