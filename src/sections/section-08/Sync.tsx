import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Avatar, Box, C, Check, Dot, Fade, Pill, Stage, T, col, mix, p} from './kit';

const X1 = 420;
const X2 = 840;

export const Sync: React.FC = () => {
  const f = useCurrentFrame();
  const intro = p(f, 4, 22);

  // 1) merge on GitHub
  const merged = p(f, 35, 15);
  const remoteLine = p(f, 55, 30);
  const remoteC2 = p(f, 80, 14);
  const remoteMain = p(f, 55, 40);
  // 2) git fetch origin
  const fetchStart = p(f, 110, 10);
  const fetchActive = fetchStart * (1 - p(f, 160, 10));
  const fetchDone = p(f, 165, 14);
  const trackMove = p(f, 130, 40);
  const localLine = p(f, 135, 30);
  const localC2 = p(f, 162, 14);
  // 3) git pull --ff-only
  const pullStart = p(f, 190, 10);
  const pullActive = pullStart * (1 - p(f, 240, 10));
  const pullDone = p(f, 245, 14);
  const mainMove = p(f, 200, 40);
  const fileNew = p(f, 222, 22);
  const cap1 = p(f, 125, 16) * (1 - p(f, 190, 12));
  const cap2 = p(f, 205, 16);

  const chip = (x: number, w: number, label: string, started: number, active: number, done: number) => (
    <g opacity={intro}>
      <rect x={x} y={830} width={w} height={84} rx={14} fill={C.surface} stroke={col(started, C.border, C.green)} strokeWidth={3} />
      <rect x={x} y={830} width={w} height={84} rx={14} fill={C.green} fillOpacity={0.14 * active} />
      <T x={x + 28} y={886} size={40} mono fill={col(started, C.muted, C.text)}>
        {label}
      </T>
      <Check x={x + w - 52} y={858} s={26} p={done} />
    </g>
  );

  return (
    <Stage title="Merge, then update">
      {/* remote */}
      <Fade p={intro}>
        <Box x={120} y={250} w={1060} h={215} stroke={C.blue} sw={3}>
          <T x={150} y={302} size={40} weight={700} fill={C.blue}>origin (GitHub)</T>
        </Box>
      </Fade>
      <line x1={X1} y1={395} x2={mix(X1, X2, remoteLine)} y2={395} stroke={C.green} strokeWidth={6} opacity={remoteLine > 0.01 ? 1 : 0} />
      <Dot cx={X1} cy={395} color={C.green} pr={intro} />
      <Dot cx={X2} cy={395} color={C.green} pr={remoteC2} />
      <T x={X1} y={448} size={32} fill={C.muted} anchor="middle" o={intro}>Hello, friend!</T>
      <T x={X2} y={448} size={32} fill={C.muted} anchor="middle" o={remoteC2}>Add welcome message</T>
      <Pill x={mix(X1, X2, remoteMain) - 65} y={322} w={130} color={C.green} mono o={intro}>main</Pill>

      {/* PR state */}
      <Fade p={intro}>
        <Box x={1240} y={250} w={560} h={215} stroke={col(merged, C.amber, C.green)} sw={3}>
          <T x={1270} y={305} size={40} weight={700}>Pull Request</T>
          <Pill x={1270} y={330} w={170} h={56} size={36} color={C.amber} o={1 - merged}>Open</Pill>
          <Pill x={1270} y={330} w={190} h={56} size={36} color={C.green} o={merged}>Merged</Pill>
          <T x={1270} y={436} size={32} mono fill={C.muted}>feature/welcome into main</T>
        </Box>
      </Fade>

      {/* Ali's clone */}
      <Fade p={intro}>
        <Box x={120} y={490} w={1060} h={300} stroke={C.border}>
          <Avatar cx={165} cy={530} r={24} color={C.orange} letter="A" />
          <T x={205} y={543} size={40} weight={700}>Ali's clone</T>
        </Box>
      </Fade>
      <line x1={X1} y1={650} x2={mix(X1, X2, localLine)} y2={650} stroke={C.green} strokeWidth={6} opacity={localLine > 0.01 ? 1 : 0} />
      <Dot cx={X1} cy={650} color={C.green} pr={intro} />
      <Dot cx={X2} cy={650} color={C.green} pr={localC2} />
      <Pill x={mix(X1, X2, trackMove) - 125} y={574} w={250} color={C.blue} mono o={intro}>origin/main</Pill>
      <Pill x={mix(X1, X2, mainMove) - 60} y={684} w={120} color={C.green} mono o={intro}>main</Pill>
      <T x={150} y={768} size={34} fill={C.muted} o={cap1}>fetch updates origin/main only</T>
      <T x={150} y={768} size={34} fill={C.green} o={cap2}>pull moves main and the working file</T>

      {/* working file */}
      <Fade p={intro}>
        <Box x={1240} y={490} w={560} h={300} stroke={col(fileNew, C.border, C.green)} sw={3}>
          <T x={1270} y={542} size={32} mono fill={C.muted}>index.html</T>
          <T x={1770} y={542} size={32} anchor="end" fill={C.muted}>working file</T>
          <T x={1270} y={642} size={40} mono>Hello, friend!</T>
          <T x={1270} y={702} size={40} mono fill={C.green} o={fileNew}>Welcome to GitHub.</T>
          <T x={1270} y={766} size={36} fill={C.muted} o={1 - fileNew}>old</T>
          <T x={1270} y={766} size={36} fill={C.green} weight={700} o={fileNew}>updated</T>
        </Box>
      </Fade>

      {/* commands */}
      {chip(120, 490, 'git fetch origin', fetchStart, fetchActive, fetchDone)}
      {chip(640, 540, 'git pull --ff-only', pullStart, pullActive, pullDone)}
      <T x={1240} y={886} size={32} fill={C.muted} o={intro}>Fast-forward: main is only behind</T>
    </Stage>
  );
};
