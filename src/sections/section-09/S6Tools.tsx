import React from 'react';
import {C, MONO} from './theme';
import {Box, DocGlyph, Node, Reveal, Shell, Text} from './ui';

const CARD_W = 820;
const CARD_H = 270;
const POS = [
  [120, 240],
  [980, 240],
  [120, 540],
  [980, 540],
];

const Svg: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <svg width={240} height={CARD_H} viewBox={`0 0 240 ${CARD_H}`} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    {children}
  </svg>
);

const AmendArt: React.FC<{x: number; y: number}> = ({x, y}) => (
  <>
    <Svg x={x} y={y}>
      <line x1={60} y1={135} x2={150} y2={135} stroke={C.line} strokeWidth={6} />
    </Svg>
    <Node cx={x + 60} cy={y + 135} label="B" color={C.green} size={72} />
    <Node cx={x + 168} cy={y + 168} label="C" color={C.muted} size={72} dashed opacity={0.7} />
    <Node cx={x + 168} cy={y + 110} label="C′" color={C.amber} size={72} filled />
  </>
);

const StashArt: React.FC<{x: number; y: number}> = ({x, y}) => (
  <>
    <DocGlyph x={x + 20} y={y + 60} w={84} h={108} lines={['base', 'e1', 'e2']} />
    <Svg x={x} y={y}>
      <line x1={116} y1={114} x2={150} y2={114} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
      <polygon points="162,114 146,104 146,124" fill={C.green} />
      <rect x={168} y={70} width={60} height={88} rx={10} fill="none" stroke={C.green} strokeWidth={5} />
      <line x1={180} y1={96} x2={216} y2={96} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
      <line x1={180} y1={116} x2={216} y2={116} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
      <line x1={180} y1={136} x2={216} y2={136} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
    </Svg>
  </>
);

const CherryArt: React.FC<{x: number; y: number}> = ({x, y}) => (
  <>
    <Svg x={x} y={y}>
      <line x1={36} y1={78} x2={110} y2={78} stroke={C.line} strokeWidth={5} />
      <line x1={36} y1={190} x2={190} y2={190} stroke={C.line} strokeWidth={5} />
      <line x1={110} y1={100} x2={190} y2={168} stroke={C.orange} strokeWidth={5} strokeDasharray="10 9" />
    </Svg>
    <Node cx={x + 36} cy={y + 78} color={C.orange} size={50} />
    <Node cx={x + 110} cy={y + 78} color={C.orange} size={50} filled />
    <Node cx={x + 36} cy={y + 190} color={C.green} size={50} />
    <Node cx={x + 110} cy={y + 190} color={C.green} size={50} />
    <Node cx={x + 190} cy={y + 190} color={C.orange} size={50} filled />
  </>
);

const ReflogArt: React.FC<{x: number; y: number}> = ({x, y}) => (
  <>
    {[0, 1, 2].map((i) => (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x + 14, top: y + 68 + i * 56 + 12, width: 16, height: 16, borderRadius: 8, backgroundColor: C.blue, opacity: 1 - i * 0.25}} />
        <Text x={x + 42} y={y + 68 + i * 56} size={32} mono color={C.blue} weight={700}>
          {`HEAD@{${i}}`}
        </Text>
      </React.Fragment>
    ))}
  </>
);

const CARDS = [
  {title: 'Amend', cmd: 'git commit --amend', desc: 'Rewrites the tip commit', color: C.amber, Art: AmendArt},
  {title: 'Stash', cmd: 'git stash', desc: 'Temporarily shelves local changes', color: C.green, Art: StashArt},
  {title: 'Cherry-pick', cmd: 'git cherry-pick HASH', desc: 'Applies one commit as a new commit', color: C.orange, Art: CherryArt},
  {title: 'Reflog', cmd: 'git reflog', desc: 'Local reference moves; recovery not guaranteed', color: C.blue, Art: ReflogArt},
];

export const S6Tools: React.FC = () => (
  <Shell title="Other tools">
    {CARDS.map((c, i) => {
      const [x, y] = POS[i];
      return (
        <Reveal key={c.title} at={10 + i * 30}>
          <Box x={x} y={y} w={CARD_W} h={CARD_H} border={c.color} bw={3} />
          <c.Art x={x + 24} y={y} />
          <div style={{position: 'absolute', left: x + 276, top: y + 20, width: CARD_W - 276 - 24, height: CARD_H - 40, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            <div style={{fontSize: 52, fontWeight: 700, color: c.color, lineHeight: 1.1}}>{c.title}</div>
            <div style={{fontSize: 32, fontFamily: MONO, fontWeight: 700, marginTop: 10, color: C.text}}>{c.cmd}</div>
            <div style={{fontSize: 36, color: C.muted, marginTop: 10, lineHeight: 1.2}}>{c.desc}</div>
          </div>
        </Reveal>
      );
    })}
    <Reveal at={170} dy={24}>
      <Text x={120} y={858} w={1680} size={72} weight={700} align="center">
        Choose by <span style={{color: C.orange}}>state</span>, not by guessing.
      </Text>
    </Reveal>
  </Shell>
);
