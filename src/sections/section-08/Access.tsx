import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, Avatar, C, Fade, Pill, Stage, T, Tag, p} from './kit';

export const Access: React.FC = () => {
  const f = useCurrentFrame();

  return (
    <Stage title="Who can push?">
      <line x1={960} y1={260} x2={960} y2={890} stroke={C.border} strokeWidth={2} />

      {/* LEFT: collaborator with write access */}
      <Fade p={p(f, 12, 22)}>
        <Avatar cx={156} cy={290} r={30} color={C.blue} letter="S" />
        <T x={206} y={304} size={48} weight={700}>Collaborator</T>
        <Pill x={560} y={266} w={230} color={C.green}>write access</Pill>
      </Fade>
      <Tag x={285} y={380} w={480} h={120} label="Shared repo" sub="hosted on GitHub" color={C.blue} pr={p(f, 28, 24)} />
      <Tag x={285} y={760} w={480} h={120} label="Clone" sub="local copy" color={C.muted} pr={p(f, 48, 24)} />
      <Arrow pts={[[360, 512], [360, 748]]} p={p(f, 70, 28)} color={C.muted} />
      <Fade p={p(f, 82, 16)}>
        <T x={382} y={636} size={32} fill={C.muted}>clone</T>
      </Fade>
      <Arrow pts={[[600, 748], [600, 512]]} p={p(f, 100, 30)} color={C.blue} />
      <Fade p={p(f, 112, 16)}>
        <T x={622} y={636} size={32} fill={C.blue}>push</T>
      </Fade>

      {/* RIGHT: contributor without write access */}
      <Fade p={p(f, 150, 22)}>
        <Avatar cx={1026} cy={290} r={30} color={C.muted} letter="C" ring />
        <T x={1076} y={304} size={48} weight={700}>Contributor</T>
        <Pill x={1400} y={266} w={290} color={C.amber}>no write access</Pill>
      </Fade>
      <Tag x={1070} y={380} w={480} h={120} label="Shared repo" sub="upstream" color={C.blue} pr={p(f, 168, 24)} />
      <Arrow pts={[[1130, 506], [1130, 564]]} p={p(f, 195, 20)} color={C.blue} head={18} />
      <Fade p={p(f, 205, 14)}>
        <T x={1152} y={546} size={32} fill={C.blue}>fork</T>
      </Fade>
      <Tag x={1070} y={570} w={480} h={120} label="Fork on your account" sub="related hosted repository" color={C.blue} pr={p(f, 205, 24)} size={38} />
      <Arrow pts={[[1130, 696], [1130, 754]]} p={p(f, 238, 20)} color={C.muted} head={18} />
      <Fade p={p(f, 248, 14)}>
        <T x={1152} y={740} size={32} fill={C.muted}>clone</T>
      </Fade>
      <Tag x={1070} y={760} w={480} h={120} label="Clone" sub="local copy" color={C.muted} pr={p(f, 238, 24)} />
      <Arrow pts={[[1450, 754], [1450, 696]]} p={p(f, 270, 20)} color={C.blue} head={18} />
      <Fade p={p(f, 280, 14)}>
        <T x={1472} y={740} size={32} fill={C.blue}>push</T>
      </Fade>
      <Arrow pts={[[1550, 630], [1640, 630], [1640, 440], [1560, 440]]} p={p(f, 300, 40)} color={C.amber} />
      <Fade p={p(f, 325, 16)}>
        <T x={1660} y={528} size={36} fill={C.amber} weight={700}>Pull</T>
        <T x={1660} y={572} size={36} fill={C.amber} weight={700}>Request</T>
      </Fade>
    </Stage>
  );
};
