import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {Arrow, Box, CodeChip, DocGlyph, prog, Reveal, Shell, Text} from './ui';

const COL_X = [120, 700, 1280];
const COL_W = 520;
const CX = COL_X.map((x) => x + COL_W / 2);
const DW = 120;
const DH = 150;

export const S2Restore: React.FC = () => {
  const f = useCurrentFrame();
  const r1 = 300;
  const r2 = 610;
  const p1 = prog(f, 150, 24);
  const p2 = prog(f, 330, 24);
  const a1 = prog(f, 118, 34);
  const a2 = prog(f, 298, 34);
  return (
    <Shell title="Restore vs unstage" cue={{text: 'LIVE DEMO · restore / unstage', at: 405, out: 462}}>
      <Reveal at={10}>
        {COL_X.map((x, i) => (
          <React.Fragment key={x}>
            <Box x={x} y={285} w={COL_W} h={630} bg="rgba(22,27,34,0.75)" />
            <Text x={x} y={232} w={COL_W} size={40} weight={700} align="center">
              {['Working Directory', 'Index', 'HEAD'][i]}
            </Text>
          </React.Fragment>
        ))}
      </Reveal>

      {/* Row 1: git restore index.html */}
      <Reveal at={40}>
        <CodeChip x={150} y={r1 + 6} size={38}>
          git restore index.html
        </CodeChip>
      </Reveal>
      <Reveal at={52}>
        <DocGlyph x={CX[0] - DW / 2} y={r1 + 78} w={DW} h={DH} lines={['base', 'e1', 'e2']} to={['base', 'e1', 'none']} p={p1} />
        <DocGlyph x={CX[1] - DW / 2} y={r1 + 78} w={DW} h={DH} lines={['base', 'e1', 'none']} />
        <DocGlyph x={CX[2] - DW / 2} y={r1 + 78} w={DW} h={DH} lines={['base', 'none', 'none']} />
      </Reveal>
      <Reveal at={105} dy={0}>
        <Text x={CX[0] + DW / 2} y={r1 + 78 + DH / 2 - 56} w={CX[1] - CX[0] - DW} size={36} color={C.muted} align="center">
          from Index
        </Text>
      </Reveal>
      <Arrow x1={CX[1] - DW / 2 - 10} y1={r1 + 78 + DH / 2} x2={CX[0] + DW / 2 + 12} y2={r1 + 78 + DH / 2} color={C.red} p={a1} />
      <Reveal at={185}>
        <Text x={150} y={r1 + 248} size={38} weight={700} color={C.red}>
          Edit 2 discarded
        </Text>
      </Reveal>

      {/* Row 2: git restore --staged index.html */}
      <Reveal at={222}>
        <CodeChip x={150} y={r2 + 6} size={38}>
          git restore --staged index.html
        </CodeChip>
      </Reveal>
      <Reveal at={234}>
        <DocGlyph x={CX[0] - DW / 2} y={r2 + 78} w={DW} h={DH} lines={['base', 'e1', 'e2']} />
        <DocGlyph x={CX[1] - DW / 2} y={r2 + 78} w={DW} h={DH} lines={['base', 'e1', 'none']} to={['base', 'none', 'none']} p={p2} />
        <DocGlyph x={CX[2] - DW / 2} y={r2 + 78} w={DW} h={DH} lines={['base', 'none', 'none']} />
      </Reveal>
      <Reveal at={285} dy={0}>
        <Text x={CX[1] + DW / 2} y={r2 + 78 + DH / 2 - 56} w={CX[2] - CX[1] - DW} size={36} color={C.muted} align="center">
          from HEAD
        </Text>
      </Reveal>
      <Arrow x1={CX[2] - DW / 2 - 10} y1={r2 + 78 + DH / 2} x2={CX[1] + DW / 2 + 12} y2={r2 + 78 + DH / 2} color={C.green} p={a2} />
      <Reveal at={368}>
        <Text x={COL_X[1] + 30} y={r2 + 248} size={36} weight={700} color={C.green}>
          Edits kept, staging undone
        </Text>
      </Reveal>
    </Shell>
  );
};

