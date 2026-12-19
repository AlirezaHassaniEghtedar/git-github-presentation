import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import type {Section} from '../../shared/contract';
import {C} from './palette';
import {Scene1, Scene2, Scene3} from './ScenesA';
import {Scene4, Scene5, Scene6, Scene7} from './ScenesB';

// Scene boundaries (global frames): 0 | 480 | 960 | 1470 | 1950 | 2460 | 2820 | 3180
// Every pause frame sits 30 frames before a boundary, so each diagram is settled and held.
const Scene: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.bg}}>
    <Sequence from={0} durationInFrames={480}><Scene1 /></Sequence>
    <Sequence from={480} durationInFrames={480}><Scene2 /></Sequence>
    <Sequence from={960} durationInFrames={510}><Scene3 /></Sequence>
    <Sequence from={1470} durationInFrames={480}><Scene4 /></Sequence>
    <Sequence from={1950} durationInFrames={510}><Scene5 /></Sequence>
    <Sequence from={2460} durationInFrames={360}><Scene6 /></Sequence>
    <Sequence from={2820} durationInFrames={360}><Scene7 /></Sequence>
  </AbsoluteFill>
);

export default {
  id: 'section-06',
  title: 'Branches, Merge & Conflict',
  durationInFrames: 3180,
  Component: Scene,
  pauseFrames: [450, 930, 1440, 1920, 2430, 2790],
} satisfies Section;
