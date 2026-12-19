import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, lin, pr, tint} from './tokens';
import {CuePill, Heading} from './ui';

// Scene 6 (local frame 0 = global 2340). Pause at local 390. Live demo checkpoint B.
type Row = {n: number; node: React.ReactNode; tag: React.ReactNode};

const mono = (s: string) => <span style={{fontFamily: MONO, fontWeight: 700}}>{s}</span>;

const ROWS: Row[] = [
  {n: 1, node: <span style={{fontFamily: SANS, fontWeight: 700}}>Edit index.html</span>, tag: <span style={{fontFamily: MONO, color: C.amber}}>Hello, Git!</span>},
  {n: 2, node: mono('git diff'), tag: 'working tree vs index'},
  {n: 3, node: mono('git add index.html'), tag: 'into the Staging Area'},
  {n: 4, node: mono('git diff --staged'), tag: 'index vs HEAD'},
  {n: 5, node: mono('git commit -m "Update greeting to Git"'), tag: 'creates C2'},
  {
    n: 6,
    node: (
      <>
        {mono('git log --oneline')}
        <span style={{color: C.muted, margin: '0 22px'}}>|</span>
        <span style={{color: C.muted}}>{mono('git show HEAD')}</span>
      </>
    ),
    tag: 'history',
  },
];

const ROW_TOP = 236;
const ROW_H = 104;
const ROW_GAP = 16;

export const DemoBScene: React.FC = () => {
  const f = useCurrentFrame();
  const rail = lin(f, 40, 260);
  const railTop = ROW_TOP + ROW_H / 2;
  const railH = (ROWS.length - 1) * (ROW_H + ROW_GAP);

  return (
    <>
      <Heading text="Live demo: second commit" f={f} start={0} />
      <CuePill text="Terminal: same file" o={pr(f, 20, 20)} />

      <div
        style={{
          position: 'absolute',
          left: 174,
          top: railTop,
          width: 4,
          height: railH * rail,
          background: C.border,
        }}
      />

      {ROWS.map((r, i) => {
        const t = pr(f, 36 + i * 50, 24);
        return (
          <div
            key={r.n}
            style={{
              position: 'absolute',
              left: 120,
              top: ROW_TOP + i * (ROW_H + ROW_GAP) + (1 - t) * 18,
              width: 1680,
              height: ROW_H,
              boxSizing: 'border-box',
              borderRadius: 18,
              border: `2px solid ${C.border}`,
              background: C.surface,
              display: 'flex',
              alignItems: 'center',
              opacity: t,
            }}
          >
            <div
              style={{
                marginLeft: 28,
                width: 56,
                height: 56,
                borderRadius: 28,
                boxSizing: 'border-box',
                border: `2px solid ${C.amber}`,
                background: tint(C.amber, 0.16),
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: 34,
                lineHeight: '52px',
                textAlign: 'center',
                color: C.text,
                flex: '0 0 56px',
              }}
            >
              {r.n}
            </div>
            <div style={{marginLeft: 36, fontSize: 40, color: C.text, whiteSpace: 'nowrap'}}>{r.node}</div>
            <div style={{marginLeft: 'auto', marginRight: 36, fontFamily: SANS, fontSize: 34, color: C.muted, whiteSpace: 'nowrap'}}>{r.tag}</div>
          </div>
        );
      })}
    </>
  );
};
