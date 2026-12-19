import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, pr, tint} from './tokens';
import {Heading} from './ui';

// Scene 7 (local frame 0 = global 2760, runs to the end of the section).
type Kind = 'root' | 'tracked' | 'concept' | 'ignored';
type Item = {name: string; kind: Kind; at: number; matchAt?: number};

const ITEMS: Item[] = [
  {name: 'project/', kind: 'root', at: 22},
  {name: 'index.html', kind: 'tracked', at: 38},
  {name: 'package.json', kind: 'concept', at: 52},
  {name: 'package-lock.json', kind: 'concept', at: 66},
  {name: '.gitignore', kind: 'tracked', at: 80},
  {name: 'node_modules/', kind: 'ignored', at: 94, matchAt: 215},
  {name: 'dist/', kind: 'ignored', at: 108, matchAt: 245},
  {name: '.env', kind: 'ignored', at: 122, matchAt: 275},
];

const TREE_X = 120;
const TREE_Y = 236;
const TREE_W = 900;
const ROW_H = 70;
const IGN_LINES = [
  {text: 'node_modules/', at: 215},
  {text: 'dist/', at: 245},
  {text: '.env', at: 275},
];

const Pill: React.FC<{label: string; color: string; dashed?: boolean; o: number; scale?: number}> = ({label, color, dashed, o, scale = 1}) => (
  <div
    style={{
      boxSizing: 'border-box',
      height: 44,
      lineHeight: '40px',
      padding: '0 16px',
      borderRadius: 22,
      border: `2px ${dashed ? 'dashed' : 'solid'} ${color}`,
      background: tint(color, 0.12),
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 30,
      color: color === C.muted ? C.muted : C.text,
      opacity: o,
      transform: `scale(${scale})`,
      transformOrigin: 'right center',
      whiteSpace: 'nowrap',
    }}
  >
    {label}
  </div>
);

export const IgnoreScene: React.FC = () => {
  const f = useCurrentFrame();
  const treeO = pr(f, 8, 24);

  return (
    <>
      <Heading text=".gitignore and dependencies" f={f} start={0} />

      {/* project tree */}
      <div
        style={{
          position: 'absolute',
          left: TREE_X,
          top: TREE_Y + (1 - treeO) * 14,
          width: TREE_W,
          height: ITEMS.length * ROW_H + 40,
          boxSizing: 'border-box',
          borderRadius: 20,
          border: `2px solid ${C.border}`,
          background: 'rgba(22,27,34,0.55)',
          opacity: treeO,
        }}
      />
      {ITEMS.map((it, i) => {
        const t = pr(f, it.at, 20);
        const m = it.matchAt !== undefined ? pr(f, it.matchAt, 14) : 0;
        const isRoot = it.kind === 'root';
        const dim = it.kind === 'ignored' ? 1 - 0.45 * m : 1;
        const rowY = TREE_Y + 20 + i * ROW_H;
        const flash = it.matchAt !== undefined ? Math.sin(Math.PI * pr(f, it.matchAt, 30, (x) => x)) : 0;
        let pill: React.ReactNode = null;
        if (it.kind === 'tracked') pill = <Pill label="tracked" color={C.green} o={t} />;
        if (it.kind === 'concept') pill = <Pill label="tracked" color={C.green} dashed o={t} />;
        if (it.kind === 'ignored') pill = <Pill label="ignored" color={C.muted} dashed o={m} scale={1 + 0.1 * flash} />;
        const nameColor = it.kind === 'ignored' ? C.text : it.kind === 'concept' ? C.text : C.text;
        return (
          <div
            key={it.name}
            style={{
              position: 'absolute',
              left: TREE_X + 20,
              top: rowY + (1 - t) * 10,
              width: TREE_W - 40,
              height: ROW_H - 8,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: isRoot ? '0 14px' : '0 14px 0 62px',
              borderRadius: 12,
              border: it.kind === 'concept' ? `2px dashed ${tint(C.green, 0.55)}` : `2px solid ${tint(C.amber, 0.7 * flash)}`,
              background: it.kind === 'tracked' ? tint(C.green, 0.07) : it.kind === 'concept' ? tint(C.green, 0.04) : 'transparent',
              opacity: t * dim,
            }}
          >
            <div style={{fontFamily: MONO, fontWeight: isRoot ? 700 : 400, fontSize: 38, color: nameColor}}>{it.name}</div>
            {pill}
          </div>
        );
      })}
      {/* tree connector */}
      <div
        style={{
          position: 'absolute',
          left: TREE_X + 44,
          top: TREE_Y + 20 + ROW_H - 6,
          width: 2,
          height: (ITEMS.length - 2) * ROW_H + 30,
          background: C.border,
          opacity: pr(f, 30, 40),
        }}
      />

      {/* .gitignore file */}
      <div
        style={{
          position: 'absolute',
          left: 1100,
          top: 236 + (1 - pr(f, 165, 24)) * 14,
          width: 700,
          height: 300,
          boxSizing: 'border-box',
          borderRadius: 18,
          border: `2px solid ${C.border}`,
          background: C.surface,
          opacity: pr(f, 165, 24),
          padding: '18px 28px',
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.text, height: 48}}>.gitignore</div>
        <div style={{marginTop: 10, borderRadius: 10, background: C.bg, padding: '10px 18px'}}>
          {IGN_LINES.map((l) => {
            const t = pr(f, l.at, 16);
            return (
              <div key={l.text} style={{height: 56, lineHeight: '56px', fontFamily: MONO, fontSize: 40, color: C.text, opacity: t, transform: `translateX(${(1 - t) * 12}px)`}}>
                {l.text}
              </div>
            );
          })}
        </div>
      </div>

      {/* legend */}
      <div style={{position: 'absolute', left: 1100, top: 572, width: 700, opacity: pr(f, 170, 24), fontFamily: SANS, fontSize: 32, color: C.muted, lineHeight: '48px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 34, height: 22, boxSizing: 'border-box', borderRadius: 6, border: `2px dashed ${C.green}`}} />
          Concept only, not in this demo
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 34, height: 22, boxSizing: 'border-box', borderRadius: 6, border: `2px dashed ${C.muted}`}} />
          Ignored files stay out of git status
        </div>
      </div>

      {/* untrack hint */}
      <div style={{position: 'absolute', left: 1100, top: 700, width: 700, opacity: pr(f, 350, 24), transform: `translateY(${(1 - pr(f, 350, 24)) * 10}px)`}}>
        <div style={{fontFamily: SANS, fontSize: 32, color: C.muted, lineHeight: '42px'}}>To stop tracking a file</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text, lineHeight: '56px'}}>{'git rm --cached <file>'}</div>
      </div>

      {/* key callout */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 858 + (1 - pr(f, 310, 26)) * 14,
          width: 1680,
          height: 96,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          padding: '0 36px',
          borderRadius: 18,
          border: `2px solid ${C.amber}`,
          background: tint(C.amber, 0.12),
          opacity: pr(f, 310, 26),
        }}
      >
        <div style={{width: 18, height: 18, borderRadius: 9, background: C.amber, flex: '0 0 18px'}} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, color: C.text, whiteSpace: 'nowrap'}}>
          Already tracked? .gitignore does not untrack.
        </div>
      </div>
    </>
  );
};
