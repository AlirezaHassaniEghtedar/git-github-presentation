import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Dot, Draw, Fade, Pill, Stage, T, p} from './kit';

const ZIPS = [
  {n: 'hello-friend.zip', cx: 400, cy: 400, r: -5},
  {n: 'hello-friend-final.zip', cx: 520, cy: 485, r: 4},
  {n: 'hello-friend-final-2.zip', cx: 410, cy: 570, r: -3},
  {n: 'hello-friend-REAL.zip', cx: 530, cy: 655, r: 5},
  {n: 'hello-friend-sara.zip', cx: 420, cy: 740, r: -4},
];

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const beforeHead = p(f, 4, 16);
  const dim = p(f, 105, 35);
  const afterHead = p(f, 105, 22);
  const mainLine = p(f, 115, 35);
  const dot1 = p(f, 125, 14);
  const dot2 = p(f, 145, 14);
  const feat = p(f, 140, 35);
  const featDot = p(f, 160, 14);
  const featPill = p(f, 165, 16);
  const mergeDot = p(f, 172, 14);
  const mergeLbl = p(f, 182, 16);
  const final = p(f, 150, 36);

  return (
    <Stage>
      {/* BEFORE */}
      <g opacity={1 - 0.5 * dim}>
        <Fade p={beforeHead}>
          <T x={120} y={270} size={48} weight={700}>Before: ZIP copies</T>
        </Fade>
        {ZIPS.map((z, i) => {
          const a = p(f, 12 + i * 10, 20);
          return (
            <g key={z.n} opacity={a} transform={`translate(0 ${(1 - a) * -40}) rotate(${z.r} ${z.cx} ${z.cy})`}>
              <rect x={z.cx - 250} y={z.cy - 42} width={500} height={84} rx={12} fill={C.surface} stroke={C.border} strokeWidth={2} />
              <rect x={z.cx - 250} y={z.cy - 42} width={10} height={84} rx={4} fill={C.amber} />
              <T x={z.cx} y={z.cy + 11} size={32} mono anchor="middle">{z.n}</T>
            </g>
          );
        })}
        <g opacity={p(f, 75, 20)} transform="rotate(-8 880 330)">
          <T x={880} y={340} size={44} weight={700} fill={C.amber} anchor="middle">Which one?</T>
        </g>
      </g>

      {/* AFTER */}
      <Fade p={afterHead}>
        <T x={1040} y={270} size={48} weight={700}>After: shared history</T>
      </Fade>
      <Fade p={afterHead}>
        <Pill x={1040} y={574} w={120} color={C.green} mono>main</Pill>
      </Fade>
      <Draw d="M1160 600 L1760 600" p={mainLine} color={C.green} />
      <Draw d="M1240 582 L1240 520 Q1240 430 1330 430 L1560 430 Q1640 430 1640 510 L1640 582" p={feat} color={C.orange} />
      <Dot cx={1240} cy={600} color={C.green} pr={dot1} />
      <Dot cx={1420} cy={600} color={C.green} pr={dot2} />
      <Dot cx={1420} cy={430} color={C.orange} pr={featDot} />
      <Fade p={featPill} dy={-10}>
        <Pill x={1262} y={340} w={316} color={C.orange} mono>feature/welcome</Pill>
      </Fade>
      <Dot cx={1640} cy={600} r={24} color={C.green} pr={mergeDot} />
      <Fade p={mergeLbl}>
        <T x={1640} y={672} size={36} fill={C.amber} weight={700} anchor="middle">Pull Request</T>
      </Fade>

      {/* closing line */}
      <g opacity={final} transform={`translate(0 ${(1 - final) * 24})`}>
        <T x={960} y={905} size={78} weight={700} anchor="middle">Collaborate without losing your work.</T>
      </g>
    </Stage>
  );
};
