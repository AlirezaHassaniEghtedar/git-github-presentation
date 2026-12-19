import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Box, bump, CodeChip, DocGlyph, Node, Reveal, Shell, Text} from './ui';

const COL_W = 390;
const GAP = 40;
const TOP = 260;
const BOX_H = 500;

const STATES = [
  {name: ['Working', 'changes'], color: C.amber, tools: ['git restore']},
  {name: ['Staged', 'changes'], color: C.green, tools: ['git restore', '--staged']},
  {name: ['Local', 'commit'], color: C.orange, tools: ['git revert', 'git reset']},
  {name: ['Shared', 'commit'], color: C.blue, tools: ['git revert']},
];

export const S1States: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shell title="What stage is the mistake?" first>
      {STATES.map((s, i) => {
        const x = 120 + i * (COL_W + GAP);
        const cx = x + COL_W / 2;
        const hi = bump(f, 215 + i * 28, 28);
        return (
          <React.Fragment key={s.name[0] + i}>
            <Reveal at={18 + i * 22}>
              <Box x={x} y={TOP} w={COL_W} h={BOX_H} border={C.border} />
              <Box x={x} y={TOP} w={COL_W} h={BOX_H} border={s.color} bw={4} bg="transparent" style={{opacity: 0.55 + hi * 0.45}} />
              {i === 0 ? <DocGlyph x={cx - 55} y={TOP + 40} w={110} h={140} lines={['base', 'base', 'e2']} /> : null}
              {i === 1 ? <DocGlyph x={cx - 55} y={TOP + 40} w={110} h={140} lines={['base', 'e1', 'none']} border={C.green} /> : null}
              {i === 2 ? <Node cx={cx} cy={TOP + 110} color={C.orange} size={110} filled /> : null}
              {i === 3 ? (
                <>
                  <Node cx={cx} cy={TOP + 100} color={C.blue} size={100} filled />
                  <Text x={x} y={TOP + 158} w={COL_W} size={32} color={C.blue} mono align="center" weight={700}>
                    origin
                  </Text>
                </>
              ) : null}
              <Text x={x} y={TOP + 210} w={COL_W} size={50} weight={700} align="center" lh={1.15}>
                {s.name[0]}
                <br />
                {s.name[1]}
              </Text>
              <div style={{position: 'absolute', left: x + 40, top: TOP + 350, width: COL_W - 80, height: 2, backgroundColor: C.border}} />
            </Reveal>
            <Reveal at={100 + i * 14} dy={12}>
              {s.tools.map((t, j) => (
                <Text key={t} x={x} y={TOP + 372 + j * 50} w={COL_W} size={36} mono weight={700} align="center" color={s.color}>
                  {t}
                </Text>
              ))}
            </Reveal>
            {i < 3 ? (
              <Reveal at={40 + i * 22}>
                <Text x={x + COL_W} y={TOP + 205} w={GAP} size={64} color={C.muted} align="center" weight={700}>
                  ›
                </Text>
              </Reveal>
            ) : null}
          </React.Fragment>
        );
      })}
      <Reveal at={170}>
        <Box x={120} y={800} w={1680} h={120} border={C.amber} bw={3} radius={24} />
        <Text x={170} y={830} size={44} weight={700} color={C.amber}>
          Inspect first
        </Text>
        <CodeChip x={700} y={826} size={44}>
          git status
        </CodeChip>
        <CodeChip x={1070} y={826} size={44}>
          git diff
        </CodeChip>
        <Text x={1440} y={838} size={36} color={C.muted}>
          then pick the tool
        </Text>
      </Reveal>
    </Shell>
  );
};
