import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {type Section, theme} from '../../shared/contract';
import {Families, Visibility} from './concepts';
import {Copyleft, Permissive} from './examples';
import {Choose, Quiz} from './decision';

function Scene() {
  const {fps} = useVideoConfig();
  return <AbsoluteFill data-section-ten="" style={{background: theme.bg, color: theme.text,
    fontFamily: theme.font, overflow: 'hidden'}}>
    <Sequence from={0} durationInFrames={15 * fps} name="Visibility and permission"><Visibility /></Sequence>
    <Sequence from={15 * fps} durationInFrames={15 * fps} name="Two license families"><Families /></Sequence>
    <Sequence from={30 * fps} durationInFrames={17 * fps} name="Permissive licenses"><Permissive /></Sequence>
    <Sequence from={47 * fps} durationInFrames={18 * fps} name="Copyleft licenses"><Copyleft /></Sequence>
    <Sequence from={65 * fps} durationInFrames={10 * fps} name="Unlicense and quiz"><Quiz /></Sequence>
    <Sequence from={75 * fps} durationInFrames={13 * fps} name="Choose and add a license"><Choose /></Sequence>
  </AbsoluteFill>;
}

export default {
  id: 'section-10',
  title: 'Licensing & Open Source',
  durationInFrames: 2640,
  Component: Scene,
  pauseFrames: [420, 870, 1380, 1920, 2220],
} satisfies Section;
