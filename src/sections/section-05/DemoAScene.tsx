import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, pr, tint} from './tokens';
import {CuePill, FILE_W, FileCard, Heading, Terminal} from './ui';

// Scene 4 (local frame 0 = global 1410). Pause at local 390. Live demo checkpoint A.
const STEP_LINES: {n: number; lines: string[]}[] = [
  {n: 1, lines: ['git --version']},
  {n: 2, lines: ['git config --global user.name "Your Name"', 'git config --global user.email "you@example.com"']},
  {n: 3, lines: ['git init -b main']},
];

const LINE_H = 52;

export const DemoAScene: React.FC = () => {
  const f = useCurrentFrame();

  const cardO = pr(f, 20, 24);
  const stepT = [pr(f, 50, 24), pr(f, 100, 24), pr(f, 150, 24)];
  const termO = pr(f, 205, 26);
  const termLines = [pr(f, 235, 20), pr(f, 270, 20), pr(f, 305, 20)];
  const fileO = pr(f, 240, 26);

  return (
    <>
      <Heading text="Live demo: first commit" f={f} start={0} />
      <CuePill text="Switch to terminal" o={pr(f, 20, 20)} />

      {/* setup cheat card */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 236 + (1 - cardO) * 14,
          width: 1680,
          height: 340,
          boxSizing: 'border-box',
          padding: '20px 36px',
          borderRadius: 20,
          border: `2px solid ${C.border}`,
          background: C.surface,
          opacity: cardO,
        }}
      >
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: C.muted, height: 44, lineHeight: '44px'}}>Setup, once</div>
        {STEP_LINES.map((s, i) => (
          <div
            key={s.n}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 28,
              marginTop: i === 0 ? 14 : 12,
              opacity: stepT[i],
              transform: `translateX(${(1 - stepT[i]) * 16}px)`,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                boxSizing: 'border-box',
                border: `2px solid ${C.amber}`,
                background: tint(C.amber, 0.14),
                color: C.text,
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: 30,
                lineHeight: '44px',
                textAlign: 'center',
                flex: '0 0 48px',
              }}
            >
              {s.n}
            </div>
            <div>
              {s.lines.map((l) => (
                <div key={l} style={{fontFamily: MONO, fontSize: 32, lineHeight: `${LINE_H}px`, height: LINE_H, color: C.text, whiteSpace: 'pre'}}>
                  {l}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* first commit block */}
      <Terminal
        x={120}
        y={608}
        w={1020}
        title="First commit"
        o={termO}
        lines={[
          {text: 'git status', t: termLines[0]},
          {text: 'git add index.html', t: termLines[1]},
          {text: 'git commit -m "Add greeting page"', t: termLines[2]},
        ]}
      />

      {/* file stays visible */}
      <div
        style={{
          position: 'absolute',
          left: 1200,
          top: 608 + (1 - fileO) * 14,
          width: 600,
          height: 290,
          boxSizing: 'border-box',
          borderRadius: 20,
          border: `2px solid ${C.border}`,
          background: 'rgba(22,27,34,0.55)',
          opacity: fileO,
        }}
      >
        <div style={{padding: '18px 24px', fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.text}}>Working Directory</div>
      </div>
      <FileCard x={1200 + (600 - FILE_W) / 2} y={608 + 84} text="Hello, friend!" color={tint(C.muted, 0.7)} compact o={fileO} />
    </>
  );
};
