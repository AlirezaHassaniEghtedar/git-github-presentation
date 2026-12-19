import React from 'react';
import {C, MONO} from './theme';
import {Box, Reveal, Shell, Text} from './ui';

const COL_X = [560, 990, 1420];
const CELL_W = 380;
const ROW_Y = [310, 470, 630];
const ROW_H = 140;

type Kind = 'mv' | 'reset' | 'danger' | 'keep';
const KINDS: Record<Kind, {text: string; color: string}> = {
  mv: {text: 'moves', color: C.orange},
  reset: {text: 'resets', color: C.amber},
  danger: {text: 'overwritten', color: C.red},
  keep: {text: 'unchanged', color: C.muted},
};

const ROWS: {mode: string; sub: string; color: string; cells: Kind[]}[] = [
  {mode: '--soft', sub: '', color: C.text, cells: ['mv', 'keep', 'keep']},
  {mode: '--mixed', sub: 'default', color: C.text, cells: ['mv', 'reset', 'keep']},
  {mode: '--hard', sub: 'danger', color: C.red, cells: ['mv', 'reset', 'danger']},
];

export const S4ResetModes: React.FC = () => (
  <Shell title="Reset modes">
    <Reveal at={14}>
      <Text x={120} y={238} size={40} mono color={C.muted} weight={700}>
        git reset
      </Text>
      {['Branch', 'Index', 'Working Tree'].map((h, i) => (
        <Text key={h} x={COL_X[i]} y={232} w={CELL_W} size={44} weight={700} align="center">
          {h}
        </Text>
      ))}
    </Reveal>
    {ROWS.map((r, ri) => {
      const base = 50 + ri * 70;
      const hard = ri === 2;
      return (
        <React.Fragment key={r.mode}>
          <Reveal at={base}>
            <Box x={120} y={ROW_Y[ri]} w={420} h={ROW_H} border={hard ? C.red : C.border} bw={hard ? 3 : 2} radius={18} />
            <div
              style={{
                position: 'absolute',
                left: 120,
                top: ROW_Y[ri],
                width: 420,
                height: ROW_H,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: MONO,
              }}
            >
              <span style={{fontSize: 48, fontWeight: 700, color: r.color}}>{r.mode}</span>
              {r.sub ? <span style={{fontSize: 34, color: hard ? C.red : C.muted, fontFamily: 'Arial, sans-serif'}}>{r.sub}</span> : null}
            </div>
          </Reveal>
          {r.cells.map((k, ci) => {
            const kd = KINDS[k];
            const active = k !== 'keep';
            return (
              <Reveal key={ci} at={base + 10 + ci * 10}>
                <Box
                  x={COL_X[ci]}
                  y={ROW_Y[ri]}
                  w={CELL_W}
                  h={ROW_H}
                  radius={18}
                  border={active ? kd.color : C.border}
                  bw={active ? 3 : 2}
                  bg={active ? `${kd.color}29` : C.surface}
                  style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, fontWeight: 700, color: kd.color}}
                >
                  {kd.text}
                </Box>
              </Reveal>
            );
          })}
        </React.Fragment>
      );
    })}
    <Reveal at={290}>
      <Box x={120} y={810} w={1680} h={120} border={C.red} bw={3} radius={24} />
      <Text x={160} y={842} size={40}>
        <span style={{fontFamily: MONO, fontWeight: 700, color: C.red}}>--hard</span>
        <span> can erase uncommitted edits. </span>
        <span style={{fontWeight: 700, color: C.red}}>Not for real work.</span>
      </Text>
    </Reveal>
  </Shell>
);

