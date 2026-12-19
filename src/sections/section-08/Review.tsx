import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, Avatar, Box, C, Check, Fade, Pill, Stage, T, col, p} from './kit';

export const Review: React.FC = () => {
  const f = useCurrentFrame();
  const pillsIn = p(f, 4, 22);
  const diffIn = p(f, 28, 24);
  const line1 = p(f, 50, 18);
  const line2 = p(f, 66, 18);
  const comment = p(f, 108, 26);
  const checkIn = p(f, 150, 24);
  const passed = p(f, 200, 16);
  const protIn = p(f, 232, 24);
  const rule1 = p(f, 256, 14);
  const rule2 = p(f, 272, 14);
  const strip = p(f, 296, 30);

  return (
    <Stage title="Proposed changes">
      {/* base <- compare */}
      <Pill x={120} y={252} w={290} h={58} color={C.green} size={36} mono o={pillsIn}>base: main</Pill>
      <Arrow pts={[[525, 281], [420, 281]]} p={p(f, 18, 22)} color={C.muted} w={5} head={20} />
      <Pill x={530} y={252} w={580} h={58} color={C.orange} size={36} mono o={pillsIn}>compare: feature/welcome</Pill>

      {/* diff */}
      <Fade p={diffIn}>
        <Box x={120} y={350} w={1060} h={240} stroke={C.border} r={14}>
          <rect x={121} y={351} width={1058} height={58} fill={C.bg} />
          <T x={150} y={390} size={32} fill={C.muted} mono>index.html</T>
        </Box>
      </Fade>
      <g opacity={line1}>
        <rect x={122} y={420} width={1056} height={80} fill={C.red} fillOpacity={0.14} />
        <T x={150} y={471} size={40} mono fill={C.red}>- Hello, friend!</T>
      </g>
      <g opacity={line2}>
        <rect x={122} y={500} width={1056} height={89} fill={C.green} fillOpacity={0.14} />
        <T x={150} y={552} size={40} mono fill={C.green}>+ Hello, friend! Welcome to GitHub.</T>
      </g>

      {/* one review comment */}
      <Fade p={comment}>
        <line x1={225} y1={590} x2={225} y2={620} stroke={C.amber} strokeWidth={3} />
        <Box x={120} y={620} w={1060} h={100} stroke={C.amber} sw={3} r={14}>
          <Avatar cx={175} cy={670} r={26} color={C.muted} letter="R" ring />
          <T x={225} y={657} size={32} fill={C.muted}>Review comment</T>
          <T x={225} y={702} size={36}>Message is clear. Keep it one line.</T>
        </Box>
      </Fade>

      {/* checks */}
      <Fade p={checkIn}>
        <Box x={1240} y={350} w={560} h={130} stroke={col(passed, C.amber, C.green)} sw={3}>
          <T x={1270} y={405} size={44} weight={700}>Check</T>
          <T x={1270} y={455} size={36} fill={C.amber} o={1 - passed}>Example check: pending</T>
          <T x={1270} y={455} size={36} fill={C.green} o={passed}>Example check: passed</T>
          <circle cx={1760} cy={400} r={14} fill={col(passed, C.amber, C.green)} />
        </Box>
      </Fade>

      {/* optional branch protection */}
      <Fade p={protIn}>
        <Box x={1240} y={500} w={560} h={220} stroke={C.border} sw={3} dash>
          <T x={1270} y={550} size={38} weight={700}>Branch protection</T>
          <T x={1770} y={550} size={32} fill={C.muted} anchor="end">optional</T>
          <rect x={1272} y={596} width={36} height={36} rx={8} fill="none" stroke={C.green} strokeWidth={3} />
          <Check x={1279} y={604} s={22} p={rule1} w={4} />
          <T x={1328} y={628} size={36}>Require review</T>
          <rect x={1272} y={652} width={36} height={36} rx={8} fill="none" stroke={C.green} strokeWidth={3} />
          <Check x={1279} y={660} s={22} p={rule2} w={4} />
          <T x={1328} y={684} size={36}>Require checks</T>
        </Box>
      </Fade>

      {/* Pull Request vs git pull */}
      <Fade p={strip}>
        <Box x={120} y={780} w={820} h={170} stroke={C.amber} sw={3} r={14}>
          <text x={150} y={832} fontFamily="Arial, sans-serif" fontSize={40} fontWeight={700} fill={C.text}>
            Pull Request
            <tspan fontSize={32} fontWeight={400} fill={C.muted}>{'   review, then merge'}</tspan>
          </text>
        </Box>
        <Pill x={150} y={870} w={320} color={C.orange} mono>feature/welcome</Pill>
        <Arrow pts={[[480, 896], [570, 896]]} p={strip} color={C.amber} w={4} head={18} />
        <Pill x={580} y={870} w={120} color={C.green} mono>main</Pill>
        <Box x={980} y={780} w={820} h={170} stroke={C.blue} sw={3} r={14}>
          <text x={1010} y={832} fontFamily="Consolas, monospace" fontSize={40} fill={C.text}>
            git pull
            <tspan fontFamily="Arial, sans-serif" fontSize={32} fill={C.muted}>{'   updates your local branch'}</tspan>
          </text>
        </Box>
        <Pill x={1010} y={870} w={250} color={C.blue} mono>origin/main</Pill>
        <Arrow pts={[[1270, 896], [1360, 896]]} p={strip} color={C.blue} w={4} head={18} />
        <Pill x={1370} y={870} w={120} color={C.green} mono>main</Pill>
      </Fade>
    </Stage>
  );
};
