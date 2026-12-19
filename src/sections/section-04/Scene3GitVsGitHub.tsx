import React from 'react';
import {C, ease, ramp} from './palette';
import {useT} from './shell';
import {Arrow, Avatar, Machine, Panel, Rise, ServerIcon, Txt} from './parts';

const HOSTS = [
  {name: 'GitHub', x: 1020, at: 345, accent: C.blue},
  {name: 'GitLab', x: 1290, at: 365, accent: C.muted},
  {name: 'Bitbucket', x: 1560, at: 385, accent: C.muted},
];

export const Scene3GitVsGitHub: React.FC = () => {
  const t = useT();

  // Git card: file -> history happens on one machine, no network
  const gitChain = ramp(t, 85, 125, ease.linear) * 3;
  const gitArrow = ramp(t, 110, 135);

  // GitHub card: two people share one remote
  const hubArrows = ramp(t, 225, 255);

  const tree = ramp(t, 335, 365);

  return (
    <g>
      {/* Two large cards */}
      <Rise at={0} dur={30} dx={-30} dy={0}>
        <Panel x={120} y={130} w={780} h={590} rx={24} stroke={C.orange} sw={3.5} />
        <Txt x={170} y={270} size={110} weight={700} fill={C.orange} spacing={-2}>
          Git
        </Txt>
        <Txt x={170} y={345} size={46}>
          Distributed version
        </Txt>
        <Txt x={170} y={402} size={46}>
          control tool
        </Txt>
      </Rise>
      <Rise at={10} dur={30} dx={30} dy={0}>
        <Panel x={1020} y={130} w={780} h={590} rx={24} stroke={C.blue} sw={3.5} />
        <Txt x={1070} y={270} size={110} weight={700} fill={C.blue} spacing={-2}>
          GitHub
        </Txt>
        <Txt x={1070} y={345} size={46}>
          Repository hosting &amp;
        </Txt>
        <Txt x={1070} y={402} size={46}>
          collaboration platform
        </Txt>
      </Rise>

      {/* Git: works locally */}
      <Rise at={70} dur={26} dy={16}>
        <Machine
          x={360}
          y={436}
          w={300}
          h={140}
          chainN={3}
          shown={gitChain}
          arrow={gitArrow}
          arrowColor={C.orange}
          stroke={C.orange}
        />
      </Rise>
      <Rise at={140} dur={22} dy={10}>
        <Txt x={170} y={684} size={40}>
          Works locally, no network needed
        </Txt>
      </Rise>

      {/* GitHub: shared remote */}
      <Rise at={180} dur={24} dy={16}>
        <Avatar cx={1130} cy={468} r={34} who="ali" />
        <Avatar cx={1130} cy={554} r={34} who="sara" />
        <ServerIcon x={1450} y={436} w={220} h={150} color={C.blue} />
      </Rise>
      <Arrow x1={1180} y1={468} x2={1438} y2={468} color={C.blue} w={4} head={13} both p={hubArrows} />
      <Arrow x1={1180} y1={554} x2={1438} y2={554} color={C.blue} w={4} head={13} both p={hubArrows} />
      <Rise at={265} dur={22} dy={10}>
        <Txt x={1070} y={684} size={40}>
          Hosts shared remote repositories
        </Txt>
      </Rise>

      {/* Second row: optional hosting services */}
      <Arrow x1={312} y1={726} x2={312} y2={806} color={C.muted} w={4} head={14} dash="4 10" p={ramp(t, 320, 345)} />
      <Rise at={330} dur={22} dy={10}>
        <Txt x={120} y={878} size={44} weight={700}>
          Optional remote hosting
        </Txt>
      </Rise>
      <path
        d="M1410 726 V766 M1140 812 V766 H1680 V812 M1410 766 V812"
        fill="none"
        stroke={C.muted}
        strokeWidth={4}
        strokeLinejoin="round"
        strokeDasharray="4 10"
        strokeLinecap="round"
        opacity={tree}
      />
      {HOSTS.map((h) => (
        <Rise key={h.name} at={h.at} dur={22} dy={14}>
          <Panel x={h.x} y={812} w={240} h={110} rx={55} stroke={h.accent} fill={C.surface} sw={3} />
          <Txt x={h.x + 120} y={882} size={42} weight={700} anchor="middle">
            {h.name}
          </Txt>
        </Rise>
      ))}
    </g>
  );
};
