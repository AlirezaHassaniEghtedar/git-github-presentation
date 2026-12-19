import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import type {Section} from '../../shared/contract';
import {C} from './kit';
import {Flow} from './Flow';
import {Access} from './Access';
import {Feature} from './Feature';
import {Review} from './Review';
import {Sync} from './Sync';
import {Outro} from './Outro';

// Scene boundaries (global frames). Total = 2460.
//   0-419 Team flow | 420-929 Access/Fork/Clone | 930-1439 Sara's feature
//   1440-1889 PR + review | 1890-2219 Merge & receive | 2220-2459 Before vs after
const Scene: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.bg}}>
    <Sequence from={0} durationInFrames={420}>
      <Flow />
    </Sequence>
    <Sequence from={420} durationInFrames={510}>
      <Access />
    </Sequence>
    <Sequence from={930} durationInFrames={510}>
      <Feature />
    </Sequence>
    <Sequence from={1440} durationInFrames={450}>
      <Review />
    </Sequence>
    <Sequence from={1890} durationInFrames={330}>
      <Sync />
    </Sequence>
    <Sequence from={2220} durationInFrames={240}>
      <Outro />
    </Sequence>
  </AbsoluteFill>
);

export default {
  id: 'section-08',
  title: 'Team Collaboration',
  durationInFrames: 2460,
  Component: Scene,
  pauseFrames: [390, 900, 1410, 1860, 2190],
} satisfies Section;
