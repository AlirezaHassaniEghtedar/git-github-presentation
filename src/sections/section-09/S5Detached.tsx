import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Box, CodeChip, Edge, lerp, Node, prog, Reveal, Shell, Tag, Text} from './ui';

const NX = [200, 440, 680];
const LANES = [235, 550];
const cyOf = (lane: number) => LANES[lane] + 205;

const Chain: React.FC<{lane: number; at: number}> = ({lane, at}) => {
  const f = useCurrentFrame();
  const cy = cyOf(lane);
  const p = (i: number) => prog(f, at + i * 12, 20);
  return (
    <>
      <Edge x1={NX[0]} x2={NX[1]} y={cy} p={p(1)} />
      <Edge x1={NX[1]} x2={NX[2]} y={cy} p={p(2)} />
      {['A', 'B', 'C'].map((l, i) => (
        <Node key={l} cx={NX[i]} cy={cy} label={l} color={C.green} size={84} opacity={p(i)} scale={0.6 + 0.4 * p(i)} />
      ))}
    </>
  );
};

export const S5Detached: React.FC = () => {
  const f = useCurrentFrame();
  const cy1 = cyOf(0);
  const cy2 = cyOf(1);
  const mv = prog(f, 165, 40);
  const headX = lerp(NX[2], NX[1], mv);
  const headTop = lerp(cy2 - 184, cy2 - 112, mv);
  const headStem = lerp(20, 18, mv);
  const detached = mv > 0.5;
  return (
    <Shell title="Look at history, temporarily">
      <Reveal at={12}>
        <Box x={120} y={LANES[0]} w={1680} h={300} bg="rgba(22,27,34,0.75)" />
        <Box x={120} y={LANES[1]} w={1680} h={300} bg="rgba(22,27,34,0.75)" />
        <Text x={156} y={LANES[0] + 14} size={44} weight={700}>
          On a branch
        </Text>
        <Text x={156} y={LANES[1] + 14} size={44} weight={700} color={C.amber}>
          Detached HEAD
        </Text>
      </Reveal>

      <Chain lane={0} at={24} />
      <Reveal at={62} dy={0}>
        <Tag cx={NX[2]} top={cy1 - 112} label="main" color={C.green} stem={18} />
        <Tag cx={NX[2]} top={cy1 - 184} label="HEAD" color={C.text} stem={20} />
        <Text x={NX[1] - 60} y={cy1 + 52} w={120} size={32} mono color={C.muted} align="center">
          HASH
        </Text>
      </Reveal>
      <Reveal at={78}>
        <CodeChip x={1010} y={LANES[0] + 70} size={44}>
          git show HASH
        </CodeChip>
        <Text x={1010} y={LANES[0] + 170} size={36} color={C.muted}>
          Inspect only · HEAD stays on main
        </Text>
      </Reveal>

      <Chain lane={1} at={100} />
      <Reveal at={128} dy={0}>
        <Tag cx={NX[2]} top={cy2 - 112} label="main" color={C.green} stem={18} />
        <Text x={NX[1] - 60} y={cy2 + 52} w={120} size={32} mono color={C.muted} align="center">
          HASH
        </Text>
      </Reveal>
      <Reveal at={128} dy={0}>
        <Tag cx={headX} top={headTop} label="HEAD" color={detached ? C.amber : C.text} stem={headStem} />
      </Reveal>
      <Reveal at={146}>
        <CodeChip x={1010} y={LANES[1] + 70} size={44}>
          git switch --detach HASH
        </CodeChip>
        <Text x={1010} y={LANES[1] + 170} size={36} color={C.muted}>
          HEAD points at a commit, not a branch
        </Text>
      </Reveal>

      <Reveal at={215}>
        <Box x={120} y={866} w={1680} h={84} border={C.amber} bw={3} radius={24} />
        <Text x={160} y={884} size={38} weight={700} color={C.amber}>
          Clean tree first
        </Text>
        <Text x={640} y={886} size={36} color={C.muted}>
          Keep new work?
        </Text>
        <CodeChip x={980} y={876} size={34}>
          git switch -c new-branch
        </CodeChip>
      </Reveal>
    </Shell>
  );
};
