import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import type {Section} from '../../shared/contract';
import {C, SANS} from './palette';
import {SceneShell, TRANS} from './shell';
import {Scene1Version} from './Scene1Version';
import {Scene2Architectures} from './Scene2Architectures';
import {Scene3GitVsGitHub} from './Scene3GitVsGitHub';
import {Scene4LocalRemote} from './Scene4LocalRemote';
import {Scene5Check} from './Scene5Check';

// Storyboard boundaries in frames (30 fps). Pause cues sit at 330 / 780 / 1260 / 1740,
// each at least 30 frames before the next boundary, so the cross-fade never touches a pause frame.
const SCENES: ReadonlyArray<{name: string; start: number; end: number; Comp: React.FC}> = [
  {name: 'Version control', start: 0, end: 360, Comp: Scene1Version},
  {name: 'Three architectures', start: 360, end: 810, Comp: Scene2Architectures},
  {name: 'Git vs GitHub', start: 810, end: 1290, Comp: Scene3GitVsGitHub},
  {name: 'Local and remote', start: 1290, end: 1770, Comp: Scene4LocalRemote},
  {name: 'Knowledge check', start: 1770, end: 2100, Comp: Scene5Check},
];

const Scene: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.bg, fontFamily: SANS}}>
    {SCENES.map(({name, start, end, Comp}, i) => {
      const lead = i === 0 ? 0 : TRANS;
      const total = end - start + lead;
      return (
        <Sequence key={name} name={name} from={start - lead} durationInFrames={total} layout="none">
          <SceneShell lead={lead} total={total} fadeOut={i < SCENES.length - 1}>
            <Comp />
          </SceneShell>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

export default {
  id: 'section-04',
  title: 'Version Control & GitHub',
  durationInFrames: 2100,
  Component: Scene,
  pauseFrames: [330, 780, 1260, 1740],
} satisfies Section;
