import React from 'react';
import {C, ease, ramp} from './palette';
import {useT} from './shell';
import {Arrow, Avatar, Chain, FileIcon, Panel, Rise, ServerIcon, Txt} from './parts';

const COL_X = {ali: 120, remote: 720, sara: 1320};
const COL_W = 480;
const CHAIN_Y = 695;

const chainX = (colX: number): number => colX + COL_W / 2 - 60;

export const Scene4LocalRemote: React.FC = () => {
  const t = useT();

  // Initial shared history: one snapshot everywhere
  const base = ramp(t, 60, 80, ease.linear);

  // Ali edits, then commits locally
  const edited = ramp(t, 120, 140) * (1 - ramp(t, 195, 212));
  const commitArrow = ramp(t, 165, 190);
  const aliNew = ramp(t, 190, 210, ease.linear);
  const aliRing = ramp(t, 195, 230, ease.linear);

  // Explicit, on-command transfers (conceptual preview)
  const pushLine = ramp(t, 285, 305);
  const pushPacket = ramp(t, 302, 325, ease.inOut);
  const remoteNew = ramp(t, 322, 342, ease.linear);
  const remoteRing = ramp(t, 326, 360, ease.linear);

  const pullLine = ramp(t, 360, 380);
  const pullPacket = ramp(t, 377, 400, ease.inOut);
  const saraNew = ramp(t, 397, 417, ease.linear);
  const saraRing = ramp(t, 401, 435, ease.linear);

  // "Not yet" notes
  const notesIn = ramp(t, 225, 250);
  const remoteNote = notesIn * (1 - ramp(t, 322, 340));
  const saraNote = notesIn * (1 - ramp(t, 397, 415));
  const aliNote = ramp(t, 215, 240);

  const packet = (x1: number, x2: number, p: number) => (
    <circle cx={x1 + (x2 - x1) * p} cy={CHAIN_Y} r={14} fill={C.green} opacity={p > 0 && p < 1 ? 1 : 0} />
  );

  return (
    <g>
      <Rise at={0} dur={24}>
        <Txt x={120} y={190} size={76} weight={700} spacing={-1.2}>
          Local and remote
        </Txt>
      </Rise>
      <Rise at={10} dur={24}>
        <Panel x={860} y={136} w={390} h={70} rx={35} stroke={C.muted} fill={C.bg} />
        <Txt x={1055} y={184} size={36} anchor="middle" fill={C.muted}>
          conceptual preview
        </Txt>
      </Rise>

      {/* Column headers */}
      <Rise at={20} dur={24}>
        <Avatar cx={154} cy={282} r={32} who="ali" />
        <Txt x={204} y={300} size={56} weight={700}>
          Ali
        </Txt>
      </Rise>
      <Rise at={28} dur={24}>
        <Txt x={960} y={298} size={52} weight={700} anchor="middle" fill={C.blue}>
          GitHub remote
        </Txt>
      </Rise>
      <Rise at={36} dur={24}>
        <Avatar cx={1354} cy={282} r={32} who="sara" />
        <Txt x={1404} y={300} size={56} weight={700}>
          Sara
        </Txt>
      </Rise>

      {/* Working files */}
      {[
        {x: COL_X.ali, at: 35, who: 'ali'},
        {x: COL_X.sara, at: 45, who: 'sara'},
      ].map(({x, at, who}) => (
        <Rise key={who} at={at} dur={24} dy={18}>
          <Panel x={x} y={350} w={COL_W} h={110} rx={16} />
          {who === 'ali' && (
            <Panel
              x={x}
              y={350}
              w={COL_W}
              h={110}
              rx={16}
              stroke={C.amber}
              fill="none"
              sw={4}
              opacity={edited}
            />
          )}
          <FileIcon x={x + 30} y={372} w={44} h={56} color={who === 'ali' && edited > 0.5 ? C.amber : C.muted} />
          <Txt x={x + 96} y={416} size={36} mono>
            index.html
          </Txt>
          {who === 'ali' && (
            <g opacity={edited}>
              <circle cx={x + COL_W - 118} cy={405} r={8} fill={C.amber} />
              <Txt x={x + COL_W - 98} y={416} size={34} fill={C.amber}>
                edited
              </Txt>
            </g>
          )}
        </Rise>
      ))}

      {/* Working files -> local repository */}
      <Arrow x1={360} y1={466} x2={360} y2={550} color={C.muted} w={4} head={14} p={ramp(t, 70, 90)} opacity={0.6} />
      <Arrow x1={1560} y1={466} x2={1560} y2={550} color={C.muted} w={4} head={14} p={ramp(t, 78, 98)} opacity={0.6} />
      <Arrow x1={360} y1={466} x2={360} y2={550} color={C.green} w={6} head={16} p={commitArrow} />
      <Txt x={384} y={516} size={36} mono fill={C.green} opacity={commitArrow}>
        commit
      </Txt>

      {/* Repositories */}
      <Rise at={40} dur={26} dy={18}>
        <Panel x={COL_X.ali} y={555} w={COL_W} h={210} rx={20} />
        <Txt x={COL_X.ali + 30} y={607} size={38} fill={C.muted}>
          Local repository
        </Txt>
      </Rise>
      <Rise at={50} dur={26} dy={18}>
        <Panel x={COL_X.sara} y={555} w={COL_W} h={210} rx={20} />
        <Txt x={COL_X.sara + 30} y={607} size={38} fill={C.muted}>
          Local repository
        </Txt>
      </Rise>
      <Rise at={30} dur={26} dy={18}>
        <Panel x={COL_X.remote} y={350} w={COL_W} h={415} rx={20} stroke={C.blue} sw={3.5} />
        <ServerIcon x={COL_X.remote + COL_W / 2 - 80} y={382} w={160} h={125} color={C.blue} />
        <Txt x={COL_X.remote + 30} y={607} size={38} fill={C.muted}>
          Remote repository
        </Txt>
      </Rise>

      {/* History chains */}
      <Chain x={chainX(COL_X.ali)} y={CHAIN_Y} n={2} gap={120} r={28} shown={base + aliNew} ringIndex={1} ring={aliRing} />
      <Chain
        x={chainX(COL_X.remote)}
        y={CHAIN_Y}
        n={2}
        gap={120}
        r={28}
        shown={base + remoteNew}
        ringIndex={1}
        ring={remoteRing}
      />
      <Chain x={chainX(COL_X.sara)} y={CHAIN_Y} n={2} gap={120} r={28} shown={base + saraNew} ringIndex={1} ring={saraRing} />

      {/* Explicit transfers */}
      <Arrow x1={606} y1={CHAIN_Y} x2={714} y2={CHAIN_Y} color={C.blue} w={5} head={16} p={pushLine} />
      <Txt x={660} y={CHAIN_Y - 36} size={36} mono anchor="middle" fill={C.blue} opacity={pushLine}>
        push
      </Txt>
      {packet(610, 710, pushPacket)}
      <Arrow x1={1206} y1={CHAIN_Y} x2={1314} y2={CHAIN_Y} color={C.blue} w={5} head={16} p={pullLine} />
      <Txt x={1260} y={CHAIN_Y - 36} size={36} mono anchor="middle" fill={C.blue} opacity={pullLine}>
        pull
      </Txt>
      {packet(1210, 1310, pullPacket)}

      {/* Notes under each repository */}
      <Txt x={360} y={815} size={38} anchor="middle" fill={C.green} opacity={aliNote}>
        committed locally
      </Txt>
      <Txt x={960} y={815} size={38} anchor="middle" fill={C.amber} opacity={remoteNote}>
        not here yet
      </Txt>
      <Txt x={1560} y={815} size={38} anchor="middle" fill={C.amber} opacity={saraNote}>
        not here yet
      </Txt>

      <Rise at={410} dur={22} dy={10}>
        <Txt x={120} y={915} size={40}>
          A commit stays local until you push it, then others pull.
        </Txt>
      </Rise>
    </g>
  );
};
