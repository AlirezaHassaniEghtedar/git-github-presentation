import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import type {Section} from '../../shared/contract';
import {C, SANS, tw} from './tokens';
import {Scene1} from './Scene1';
import {Scene2} from './Scene2';
import {Scene3} from './Scene3';
import {Scene4} from './Scene4';
import {Scene5} from './Scene5';
import {Scene6} from './Scene6';

/** Each scene owns a storyboard span; the previous scene lingers 8 frames to cross-fade. */
const SCENES: {from: number; dur: number; C: React.FC}[] = [
  {from: 0, dur: 390, C: Scene1},
  {from: 390, dur: 450, C: Scene2},
  {from: 840, dur: 510, C: Scene3},
  {from: 1350, dur: 480, C: Scene4},
  {from: 1830, dur: 510, C: Scene5},
  {from: 2340, dur: 480, C: Scene6},
];
const OVERLAP = 8;

const Fade: React.FC<{dur: number; first: boolean; last: boolean; children: React.ReactNode}> = ({
  dur,
  first,
  last,
  children,
}) => {
  const f = useCurrentFrame();
  const inP = first ? 1 : tw(f, 0, OVERLAP, 0, 1, (t) => t);
  const outP = last ? 1 : 1 - tw(f, dur, dur + OVERLAP, 0, 1, (t) => t);
  return (
    <AbsoluteFill style={{opacity: Math.min(inP, outP)}}>{children}</AbsoluteFill>
  );
};

const Scene: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text, fontFamily: SANS, overflow: 'hidden'}}>
    {SCENES.map((s, i) => (
      <Sequence
        key={s.from}
        from={s.from}
        durationInFrames={s.dur + (i < SCENES.length - 1 ? OVERLAP : 0)}
        name={`scene-02-${i + 1}`}
      >
        <Fade dur={s.dur} first={i === 0} last={i === SCENES.length - 1}>
          <s.C />
        </Fade>
      </Sequence>
    ))}
  </AbsoluteFill>
);

export default {
  id: 'section-02',
  title: 'Life Without Git',
  durationInFrames: 2820,
  Component: Scene,
  pauseFrames: [360, 810, 1320, 1800, 2310],
} satisfies Section;
