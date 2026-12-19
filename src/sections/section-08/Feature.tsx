import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, Avatar, Box, C, Check, Dot, Draw, Fade, Pill, Stage, T, col, lin, p} from './kit';

const CMDS = [
  {t: 'git switch -c feature/welcome', start: 80, end: 130},
  {t: 'git add index.html', start: 195, end: 240},
  {t: 'git commit -m "Add welcome message"', start: 250, end: 295},
  {t: 'git push -u origin feature/welcome', start: 305, end: 350},
];
const ROW_Y = [540, 616, 692, 768]; // row centers
const ADDED = ' Welcome to GitHub.';

export const Feature: React.FC = () => {
  const f = useCurrentFrame();
  const frameIn = p(f, 4, 20);
  const fileIn = p(f, 22, 22);
  const typed = Math.floor(lin(f, 135, 50) * ADDED.length);
  const branchSwap = p(f, 100, 15);
  const stModified = p(f, 135, 10) * (1 - p(f, 203, 8));
  const stStaged = p(f, 205, 10) * (1 - p(f, 260, 8));
  const stCommitted = p(f, 262, 10);
  const pushP = p(f, 310, 30);
  const remoteLane = p(f, 335, 35);
  const featDot = p(f, 365, 14);
  const featPill = p(f, 372, 16);
  const unchanged = p(f, 392, 18);

  return (
    <Stage title="Sara's feature">
      {/* Sara's clone */}
      <Fade p={frameIn}>
        <Box x={120} y={250} w={840} h={630} stroke={C.border}>
          <Avatar cx={160} cy={292} r={24} color={C.blue} letter="S" />
          <T x={198} y={304} size={40} weight={700}>Sara's clone</T>
        </Box>
      </Fade>
      <Pill x={800} y={268} w={130} color={C.green} mono o={frameIn * (1 - branchSwap)}>main</Pill>
      <Pill x={600} y={268} w={330} color={C.orange} mono o={frameIn * branchSwap}>feature/welcome</Pill>

      {/* file */}
      <Fade p={fileIn}>
        <rect x={150} y={340} width={780} height={150} rx={12} fill={C.bg} stroke={C.border} strokeWidth={2} />
        <T x={174} y={388} size={32} fill={C.muted} mono>index.html</T>
        <T x={906} y={388} size={32} anchor="end" fill={C.amber} o={stModified}>modified</T>
        <T x={906} y={388} size={32} anchor="end" fill={C.green} o={stStaged}>staged</T>
        <T x={906} y={388} size={32} anchor="end" fill={C.orange} o={stCommitted}>committed</T>
        <text x={174} y={452} fontSize={36} fontFamily="Consolas, monospace" style={{whiteSpace: 'pre'}}>
          <tspan fill={C.text}>Hello, friend!</tspan>
          <tspan fill={C.green}>{ADDED.slice(0, typed)}</tspan>
        </text>
      </Fade>

      {/* commands */}
      {CMDS.map((c, i) => {
        const appear = p(f, 42 + i * 8, 18);
        const started = p(f, c.start, 10);
        const active = started * (1 - p(f, c.end, 10));
        const done = p(f, c.end, 14);
        const y = ROW_Y[i];
        return (
          <g key={c.t} opacity={appear}>
            <rect x={150} y={y - 32} width={780} height={64} rx={10} fill={C.orange} fillOpacity={0.14 * active} />
            <rect x={150} y={y - 32} width={6} height={64} rx={3} fill={C.orange} opacity={active} />
            <T x={176} y={y + 12} size={34} mono fill={col(started, C.muted, C.text)}>
              {c.t}
            </T>
            <Check x={888} y={y - 14} s={28} p={done} />
          </g>
        );
      })}

      {/* clone / push arrows between the two frames */}
      <Arrow pts={[[1050, 330], [972, 330]]} p={p(f, 26, 24)} color={C.muted} head={20} />
      <Fade p={p(f, 36, 14)}>
        <T x={1011} y={304} size={32} fill={C.muted} anchor="middle">clone</T>
      </Fade>
      <Arrow pts={[[972, ROW_Y[3]], [1050, ROW_Y[3]]]} p={pushP} color={C.blue} head={20} />
      <Fade p={pushP}>
        <T x={1011} y={ROW_Y[3] - 28} size={32} fill={C.blue} anchor="middle">push</T>
      </Fade>

      {/* remote */}
      <Fade p={frameIn}>
        <Box x={1060} y={250} w={740} h={630} stroke={C.blue} sw={3}>
          <T x={1090} y={304} size={40} weight={700} fill={C.blue}>origin (GitHub)</T>
        </Box>
      </Fade>
      <Fade p={p(f, 20, 22)}>
        {/* main lane */}
        <line x1={1220} y1={540} x2={1440} y2={540} stroke={C.green} strokeWidth={6} />
        <Pill x={1440} y={514} w={130} color={C.green} mono>main</Pill>
        <Dot cx={1220} cy={540} color={C.green} />
        <T x={1220} y={496} size={32} fill={C.muted} anchor="middle">Hello, friend!</T>
      </Fade>
      {/* feature lane appears after push */}
      <Draw d="M1220 558 L1220 700 Q1220 768 1290 768 L1400 768" p={remoteLane} color={C.orange} />
      <Dot cx={1400} cy={768} color={C.orange} pr={featDot} />
      <Fade p={featPill} dx={-14} dy={0}>
        <Pill x={1440} y={742} w={316} color={C.orange} mono>feature/welcome</Pill>
      </Fade>
      <Fade p={featDot}>
        <T x={1400} y={826} size={32} fill={C.muted} anchor="middle">Add welcome message</T>
      </Fade>
      <Fade p={unchanged}>
        <T x={1440} y={622} size={36} fill={C.green} weight={700}>main unchanged</T>
      </Fade>
    </Stage>
  );
};
