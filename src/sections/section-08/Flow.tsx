import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, Avatar, Box, C, Stage, T, col, p} from './kit';

type Step = {l: string; s: string; c: string; mono?: boolean; who: 'S' | 'A'};

// Sara authors the change (1-6); Ali reviews, merges and updates his clone (7-9).
const STEPS: Step[] = [
  {l: 'Issue / Task', s: 'the goal', c: C.amber, who: 'S'},
  {l: 'Feature Branch', s: 'feature/welcome', c: C.orange, mono: true, who: 'S'},
  {l: 'Develop', s: 'edit index.html', c: C.orange, who: 'S'},
  {l: 'Commit', s: 'git commit', c: C.orange, mono: true, who: 'S'},
  {l: 'Push', s: 'git push', c: C.blue, mono: true, who: 'S'},
  {l: 'Pull Request', s: 'propose changes', c: C.amber, who: 'S'},
  {l: 'Review', s: 'feedback', c: C.amber, who: 'A'},
  {l: 'Merge', s: 'into main', c: C.green, who: 'A'},
  {l: 'Update', s: 'git pull', c: C.green, mono: true, who: 'A'},
];

const W = 420;
const H = 160;
const XS = [210, 750, 1290];
const YS = [290, 530, 770];
const ROW_START = [15, 135, 255];
const ROW_END = [135, 255, 350];

export const Flow: React.FC = () => {
  const f = useCurrentFrame();
  const intro = p(f, 0, 16);

  return (
    <Stage title="Team workflow">
      {/* legend */}
      <Avatar cx={1500} cy={168} r={26} color={C.blue} letter="S" />
      <T x={1540} y={182} size={40}>Sara</T>
      <Avatar cx={1670} cy={168} r={26} color={C.orange} letter="A" />
      <T x={1710} y={182} size={40}>Ali</T>

      {/* connectors */}
      {STEPS.slice(0, 8).map((_, i) => {
        const r = Math.floor(i / 3);
        const c = i % 3;
        if (c < 2) {
          const y = YS[r] + H / 2;
          return (
            <Arrow
              key={i}
              pts={[[XS[c] + W + 10, y], [XS[c + 1] - 10, y]]}
              p={p(f, ROW_START[r] + c * 30 + 25, 25) * intro}
              color={C.muted}
              w={4}
              head={20}
            />
          );
        }
        const ym = YS[r] + H + 38;
        return (
          <Arrow
            key={i}
            pts={[[XS[2] + W / 2, YS[r] + H + 8], [XS[2] + W / 2, ym], [XS[0] + W / 2, ym], [XS[0] + W / 2, YS[r + 1] - 8]]}
            p={p(f, ROW_START[r + 1] - 35, 40)}
            color={C.muted}
            w={4}
            head={18}
          />
        );
      })}

      {/* nodes */}
      {STEPS.map((s, i) => {
        const r = Math.floor(i / 3);
        const c = i % 3;
        const x = XS[c];
        const y = YS[r];
        const lit = p(f, ROW_START[r] + c * 30, 18);
        const focus = p(f, ROW_START[r], 20) * (1 - p(f, ROW_END[r], 20));
        const stroke = col(lit, C.border, s.c);
        return (
          <g key={s.l} opacity={intro * (0.5 + 0.5 * lit)}>
            <Box x={x} y={y} w={W} h={H} stroke={stroke} sw={3} glow={focus} glowColor={s.c}>
              <T x={x + W / 2} y={y + 80} size={44} weight={700} anchor="middle" fill={col(lit, C.muted, C.text)}>
                {s.l}
              </T>
              <T x={x + W / 2} y={y + 128} size={32} mono={s.mono} anchor="middle" fill={col(lit, C.muted, s.c)}>
                {s.s}
              </T>
            </Box>
            <circle cx={x + 34} cy={y} r={24} fill={C.bg} stroke={stroke} strokeWidth={3} />
            <T x={x + 34} y={y + 10} size={28} weight={700} anchor="middle">
              {String(i + 1)}
            </T>
            <Avatar cx={x + W - 34} cy={y} r={26} color={s.who === 'S' ? C.blue : C.orange} letter={s.who} o={lit} />
          </g>
        );
      })}
    </Stage>
  );
};
