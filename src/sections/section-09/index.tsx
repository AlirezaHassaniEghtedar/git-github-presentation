import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import type {Section} from '../../shared/contract';
import {C} from './theme';
import {S1States} from './S1States';
import {S2Restore} from './S2Restore';
import {S3RevertReset} from './S3RevertReset';
import {S4ResetModes} from './S4ResetModes';
import {S5Detached} from './S5Detached';
import {S6Tools} from './S6Tools';

// Storyboard (frames): 0–389 states · 390–869 restore/unstage · 870–1349 revert/reset
// · 1350–1769 reset modes · 1770–2099 detached HEAD · 2100–2429 other tools.
const Scene: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.bg}}>
    <Sequence from={0} durationInFrames={390}>
      <S1States />
    </Sequence>
    <Sequence from={390} durationInFrames={480}>
      <S2Restore />
    </Sequence>
    <Sequence from={870} durationInFrames={480}>
      <S3RevertReset />
    </Sequence>
    <Sequence from={1350} durationInFrames={420}>
      <S4ResetModes />
    </Sequence>
    <Sequence from={1770} durationInFrames={330}>
      <S5Detached />
    </Sequence>
    <Sequence from={2100} durationInFrames={330}>
      <S6Tools />
    </Sequence>
  </AbsoluteFill>
);

export default {
  id: 'section-09',
  title: 'Undo & Recovery',
  durationInFrames: 2430,
  Component: Scene,
  pauseFrames: [360, 840, 1320, 1740, 2070],
} satisfies Section;
