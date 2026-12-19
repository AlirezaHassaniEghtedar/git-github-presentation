import React from 'react';
import {C, ease, ramp} from './palette';
import {useT} from './shell';
import {Arrow, Chain, FileIcon, Machine, Panel, Rise, Txt} from './parts';

const COLS = [120, 700, 1280];
const COL_W = 520;

const TITLES = [
  {title: 'Local', sub: 'history on one computer', at: 0},
  {title: 'Centralized', sub: 'history on a central server', at: 78},
  {title: 'Distributed', sub: 'full history on every clone', at: 160},
];

export const Scene2Architectures: React.FC = () => {
  const t = useT();

  // Column 1: one computer
  const c1Shown = ramp(t, 30, 66, ease.linear) * 3;

  // Column 2: server + two clients
  const c2Shown = ramp(t, 100, 140, ease.linear) * 3;
  const c2Line = ramp(t, 125, 155);

  // Column 3: three clones, then the network goes away
  const c3Shown = ramp(t, 195, 235, ease.linear) * 2;
  const c3Line = ramp(t, 215, 245);
  const cut = ramp(t, 285, 315, ease.inOut);
  const newCommit = ramp(t, 335, 355, ease.linear);
  const ring = ramp(t, 340, 375, ease.linear);
  const blShown = c3Shown + newCommit;

  // Link geometry in column 3
  const TOP = {x: 1430, y: 345, w: 220, h: 130};
  const BL = {x: 1280, y: 590, w: 220, h: 130};
  const BR = {x: 1580, y: 590, w: 220, h: 130};
  const links = [
    {x1: 1540, y1: 497, x2: 1390, y2: 590},
    {x1: 1540, y1: 497, x2: 1690, y2: 590},
    {x1: 1500, y1: 655, x2: 1580, y2: 655},
  ];

  return (
    <g>
      {/* Column titles + hairlines (aligned columns) */}
      {TITLES.map((c, i) => (
        <Rise key={c.title} at={c.at} dur={24}>
          <Txt x={COLS[i]} y={200} size={72} weight={700} spacing={-1}>
            {c.title}
          </Txt>
          <Txt x={COLS[i]} y={252} size={36} fill={C.muted}>
            {c.sub}
          </Txt>
          <rect x={COLS[i]} y={280} width={COL_W} height={2} fill={C.border} />
        </Rise>
      ))}

      {/* ---------- Local VCS ---------- */}
      <Rise at={12} dur={26}>
        <Machine
          x={220}
          y={450}
          w={320}
          h={190}
          chainN={3}
          shown={c1Shown}
          stroke={C.muted}
        />
      </Rise>
      <Rise at={60} dur={22} dy={10}>
        <Txt x={380} y={725} size={40} anchor="middle">
          One computer
        </Txt>
      </Rise>

      {/* ---------- Centralized VCS ---------- */}
      <Rise at={92} dur={26}>
        <Txt x={960} y={325} size={36} anchor="middle" fill={C.muted}>
          Server
        </Txt>
        <Panel x={830} y={345} w={260} h={130} rx={16} stroke={C.blue} sw={3} />
        <circle cx={858} cy={372} r={6} fill={C.blue} />
        <Chain x={915} y={425} n={3} gap={55} r={16} shown={c2Shown} />
      </Rise>
      {[
        {cx: 810, at: 105},
        {cx: 1110, at: 118},
      ].map(({cx, at}) => (
        <Rise key={cx} at={at} dur={26}>
          <Machine x={cx - 110} y={590} w={220} h={130} chainN={0} stroke={C.muted} />
          <Txt x={cx} y={785} size={36} anchor="middle" fill={C.muted}>
            Client
          </Txt>
        </Rise>
      ))}
      <Arrow x1={920} y1={477} x2={810} y2={588} head={0} p={c2Line} color={C.muted} w={4} />
      <Arrow x1={1000} y1={477} x2={1110} y2={588} head={0} p={c2Line} color={C.muted} w={4} />

      {/* ---------- Distributed VCS ---------- */}
      <Rise at={174} dur={26}>
        <Txt x={1540} y={325} size={36} anchor="middle" fill={C.muted}>
          Full clone
        </Txt>
        <Machine {...TOP} chainN={3} shown={c3Shown} stroke={C.muted} />
      </Rise>
      <Rise at={188} dur={26}>
        <Machine
          {...BL}
          chainN={3}
          shown={blShown}
          ringIndex={2}
          ring={ring}
          stroke={C.muted}
        />
        <Txt x={1390} y={785} size={36} anchor="middle" fill={C.muted}>
          Full clone
        </Txt>
      </Rise>
      <Rise at={200} dur={26}>
        <Machine {...BR} chainN={3} shown={c3Shown} stroke={C.muted} />
        <Txt x={1690} y={785} size={36} anchor="middle" fill={C.muted}>
          Full clone
        </Txt>
      </Rise>

      {/* Live links, replaced by dashed amber links when the network goes away */}
      {links.map((l, i) => (
        <g key={i}>
          <Arrow {...l} head={0} p={c3Line} color={C.muted} w={4} opacity={1 - cut} />
          <Arrow {...l} head={0} p={cut > 0 ? 1 : 0} color={C.amber} w={4} dash="9 9" opacity={cut * 0.9} />
          {cut > 0 && (
            <g
              transform={`translate(${(l.x1 + l.x2) / 2} ${(l.y1 + l.y2) / 2}) scale(${ease.out(cut)})`}
              opacity={cut}
            >
              <line x1={-13} y1={-13} x2={13} y2={13} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
              <line x1={13} y1={-13} x2={-13} y2={13} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}

      <Rise at={300} dur={22} dy={10}>
        <Txt x={1540} y={850} size={40} weight={700} anchor="middle" fill={C.amber}>
          Network off
        </Txt>
      </Rise>
      <Rise at={355} dur={22} dy={10}>
        <Txt x={1540} y={900} size={38} anchor="middle" fill={C.green}>
          Local commits still work
        </Txt>
      </Rise>

      {/* Legend */}
      <Rise at={40} dur={22} dy={8}>
        <FileIcon x={120} y={925} w={24} h={30} color={C.muted} lines={2} />
        <Txt x={160} y={950} size={34} fill={C.muted}>
          working files
        </Txt>
        <Chain x={410} y={940} n={3} gap={30} r={8} shown={3} />
        <Txt x={500} y={950} size={34} fill={C.muted}>
          history
        </Txt>
      </Rise>
    </g>
  );
};
