import React from 'react';
import {C, clamp01, ease, ramp} from './palette';
import {useT} from './shell';
import {Arrow, Avatar, Panel, Rise, Txt} from './parts';

const SNAPS = [
  {who: 'ali', name: 'Ali', day: 'Day 1', msg: 'Create index.html'},
  {who: 'sara', name: 'Sara', day: 'Day 2', msg: 'Mention Git'},
  {who: 'ali', name: 'Ali', day: 'Day 3', msg: 'Add a second line'},
] as const;

const CARD_X = [120, 700, 1280];
const CARD_W = 520;
const CARD_Y = 505;
const CARD_H = 170;
const CARD_AT = [110, 140, 170];
const FILES = ['index.html', 'index_copy.html', 'index_final_2.html'];

export const Scene1Version: React.FC = () => {
  const t = useT();

  // The folder-copies band steps back once structured history takes over.
  const folderDim = 1 - 0.3 * ramp(t, 100, 130, ease.inOut);

  // Diff selection: first snapshots 1 -> 2, then 2 -> 3 (final, stable state).
  const frame = ramp(t, 200, 220);
  const swap = ramp(t, 245, 265, ease.inOut);
  const dA = frame * (1 - swap);
  const dB = swap;
  const inv = [dA, dA + dB, dB];

  const bracket = (c1: number, c2: number, stem: number) => {
    const yb = CARD_Y + CARD_H + 10;
    return `M${c1} ${yb} v14 H${c2} v-14 M${stem} ${yb + 14} V730`;
  };
  const centers = CARD_X.map((x) => x + CARD_W / 2);

  return (
    <g>
      {/* Heading + definition label */}
      <Rise at={0}>
        <Txt x={120} y={190} size={88} weight={700} spacing={-1.5}>
          Version control
        </Txt>
      </Rise>
      <Rise at={14}>
        <Panel x={900} y={128} w={680} h={80} rx={40} stroke={C.muted} fill={C.bg} sw={2.5} />
        <Txt x={940} y={182} size={40}>
          Version Control System (VCS)
        </Txt>
      </Rise>

      {/* Band A: generic folder backup */}
      <g opacity={folderDim}>
        <Rise at={28}>
          <Txt x={120} y={316} size={44} weight={700}>
            Folder copies
          </Txt>
        </Rise>
        {FILES.map((name, i) => (
          <Rise key={name} at={40 + i * 14} dur={22} dy={16}>
            <Panel
              x={440 + i * 460}
              y={262}
              w={420}
              h={80}
              rx={14}
              fill={C.bg}
              stroke={C.muted}
              dash="10 8"
            />
            <Txt x={440 + i * 460 + 210} y={313} size={34} mono anchor="middle" fill={C.muted}>
              {name}
            </Txt>
          </Rise>
        ))}
        <Rise at={80} dur={22} dy={10}>
          <Txt x={440} y={398} size={36} fill={C.muted}>
            No author, no reason, no diff.
          </Txt>
        </Rise>
      </g>

      {/* Band B: structured history */}
      <Rise at={100} dur={24}>
        <Txt x={120} y={474} size={44} weight={700}>
          Structured history
        </Txt>
        <Txt x={1800} y={474} size={38} fill={C.muted} anchor="end">
          date, author, message
        </Txt>
      </Rise>

      {SNAPS.map((s, i) => {
        const x = CARD_X[i];
        return (
          <Rise key={s.day} at={CARD_AT[i]} dur={24} dy={26}>
            <Panel x={x} y={CARD_Y} w={CARD_W} h={CARD_H} />
            <Panel
              x={x}
              y={CARD_Y}
              w={CARD_W}
              h={CARD_H}
              stroke={C.amber}
              fill="none"
              sw={4}
              opacity={clamp01(inv[i])}
            />
            <Avatar cx={x + 56} cy={CARD_Y + 52} r={28} who={s.who} />
            <Txt x={x + 98} y={CARD_Y + 66} size={42} weight={700}>
              {s.name}
            </Txt>
            <Txt x={x + CARD_W - 30} y={CARD_Y + 66} size={38} fill={C.muted} anchor="end">
              {s.day}
            </Txt>
            <Txt x={x + 28} y={CARD_Y + 128} size={44} weight={700}>
              {s.msg}
            </Txt>
          </Rise>
        );
      })}

      {/* Connectors between adjacent snapshots */}
      {[0, 1].map((i) => (
        <Arrow
          key={i}
          x1={CARD_X[i] + CARD_W + 8}
          y1={CARD_Y + CARD_H / 2}
          x2={CARD_X[i + 1] - 8}
          y2={CARD_Y + CARD_H / 2}
          color={C.muted}
          w={4}
          head={12}
          p={ramp(t, CARD_AT[i + 1] + 4, CARD_AT[i + 1] + 24)}
        />
      ))}

      {/* Selected diff */}
      <path
        d={bracket(centers[0], centers[1], (centers[0] + centers[1]) / 2)}
        fill="none"
        stroke={C.amber}
        strokeWidth={4}
        strokeLinejoin="round"
        opacity={dA}
      />
      <path
        d={bracket(centers[1], centers[2], (centers[1] + centers[2]) / 2)}
        fill="none"
        stroke={C.amber}
        strokeWidth={4}
        strokeLinejoin="round"
        opacity={dB}
      />
      <g opacity={frame}>
        <Panel x={120} y={730} w={1680} h={150} rx={18} />
        <Txt x={160} y={800} size={48} weight={700} fill={C.amber}>
          Diff
        </Txt>
        <Panel x={620} y={745} w={1140} h={120} rx={12} fill={C.bg} />
      </g>
      <Txt x={160} y={850} size={36} fill={C.muted} opacity={dA}>
        snapshot 1 → 2
      </Txt>
      <Txt x={160} y={850} size={36} fill={C.muted} opacity={dB}>
        snapshot 2 → 3
      </Txt>
      <g opacity={dA}>
        <Txt x={650} y={795} size={40} mono fill={C.orange}>
          - Hello
        </Txt>
        <Txt x={650} y={842} size={40} mono fill={C.green}>
          + Hello Git
        </Txt>
      </g>
      <g opacity={dB}>
        <Txt x={650} y={795} size={40} mono fill={C.muted}>
          {'  Hello Git'}
        </Txt>
        <Txt x={650} y={842} size={40} mono fill={C.green}>
          + Version control
        </Txt>
      </g>

      <Rise at={275} dur={24} dy={10}>
        <Txt x={120} y={935} size={38} fill={C.muted}>
          A snapshot is recorded when you choose to, not on every edit.
        </Txt>
      </Rise>
    </g>
  );
};
