import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Box, CodeChip, Edge, lerp, Node, prog, Reveal, Shell, Tag, Text} from './ui';

const CY = 570;
const nx = (panelX: number, i: number) => panelX + 130 + i * 190;
const LX = 120;
const RX = 1020;
const PW = 780;

export const S3RevertReset: React.FC = () => {
  const f = useCurrentFrame();

  // shared graph timing
  const nodeAt = (i: number) => 60 + i * 20;
  const nodeP = (i: number) => prog(f, nodeAt(i), 22);

  // left: revert
  const dP = prog(f, 200, 24);
  const dEdge = prog(f, 196, 26);
  const lMain = prog(f, 228, 32);
  // right: reset
  const rMain = prog(f, 240, 34);
  const ghost = prog(f, 272, 22);

  const mainLeftX = lerp(nx(LX, 2), nx(LX, 3), lMain);
  const mainRightX = lerp(nx(RX, 2), nx(RX, 1), rMain);

  return (
    <Shell title="Revert vs reset" cue={{text: 'LIVE DEMO · safe local revert', at: 405, out: 462}}>
      <Reveal at={12}>
        <Box x={LX} y={250} w={PW} h={555} />
        <Box x={RX} y={250} w={PW} h={555} />
        <Text x={LX + 36} y={270} size={56} weight={700} color={C.green}>
          Revert C
        </Text>
        <Text x={RX + 36} y={270} size={56} weight={700} color={C.amber}>
          Reset to B
        </Text>
      </Reveal>
      <Reveal at={30}>
        <CodeChip x={LX + 36} y={344} size={38}>
          git revert HEAD
        </CodeChip>
        <CodeChip x={RX + 36} y={344} size={38}>
          git reset B
        </CodeChip>
      </Reveal>

      {/* edges */}
      <Edge x1={nx(LX, 0)} x2={nx(LX, 1)} y={CY} p={nodeP(1)} />
      <Edge x1={nx(LX, 1)} x2={nx(LX, 2)} y={CY} p={nodeP(2)} />
      <Edge x1={nx(LX, 2)} x2={nx(LX, 3)} y={CY} p={dEdge} color={C.green} />
      <Edge x1={nx(RX, 0)} x2={nx(RX, 1)} y={CY} p={nodeP(1)} />
      <Edge x1={nx(RX, 1)} x2={nx(RX, 2)} y={CY} p={nodeP(2)} opacity={1 - ghost} />
      <Edge x1={nx(RX, 1)} x2={nx(RX, 2)} y={CY} dashed opacity={ghost * 0.8} />

      {/* nodes */}
      {['A', 'B', 'C'].map((l, i) => (
        <React.Fragment key={l}>
          <Node cx={nx(LX, i)} cy={CY} label={l} color={C.green} opacity={nodeP(i)} scale={0.6 + 0.4 * nodeP(i)} />
          {i < 2 ? (
            <Node cx={nx(RX, i)} cy={CY} label={l} color={C.green} opacity={nodeP(i)} scale={0.6 + 0.4 * nodeP(i)} />
          ) : (
            <>
              <Node cx={nx(RX, 2)} cy={CY} label="C" color={C.green} opacity={nodeP(2) * (1 - ghost * 0.4)} scale={0.6 + 0.4 * nodeP(2)} />
              <Node cx={nx(RX, 2)} cy={CY} label="C" color={C.muted} dashed opacity={ghost * 0.9} />
            </>
          )}
        </React.Fragment>
      ))}
      <Node cx={nx(LX, 3)} cy={CY} label="D" color={C.green} filled opacity={dP} scale={0.6 + 0.4 * dP} />

      {/* pointers */}
      <Reveal at={120} dy={0}>
        <Tag cx={mainLeftX} top={CY - 118} label="main" color={C.green} stem={18} />
        <Tag cx={mainRightX} top={CY - 118} label="main" color={C.green} stem={18} />
        <Tag cx={nx(LX, 2)} top={CY + 66} label="origin/main" color={C.blue} stem={18} />
        <Tag cx={nx(RX, 2)} top={CY + 66} label="origin/main" color={C.blue} stem={18} />
      </Reveal>

      {/* captions */}
      <Reveal at={300}>
        <Text x={LX + 36} y={710} size={36} color={C.text}>
          D undoes C
        </Text>
        <Text x={LX + 36} y={754} size={36} color={C.muted}>
          C stays in history
        </Text>
        <Text x={RX + 36} y={710} size={36} color={C.text}>
          No new commit
        </Text>
        <Text x={RX + 36} y={754} size={36} color={C.muted}>
          C left behind · recoverable for now
        </Text>
      </Reveal>

      <Reveal at={338}>
        <Box x={120} y={838} w={1680} h={100} border={C.blue} bw={3} radius={24} />
        <Text x={160} y={866} size={38}>
          <span style={{fontWeight: 700, color: C.blue}}>Shared commit: </span>
          <span>prefer revert. Coordinate before rewriting history.</span>
        </Text>
      </Reveal>
    </Shell>
  );
};
