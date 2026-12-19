import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {type Section, theme} from '../../shared/contract';
import {ColdOpen, Reveal} from './story';
import {LearningGoals} from './goals';

function Scene() {
  const {fps} = useVideoConfig();

  return <AbsoluteFill data-opening="" style={{
    backgroundColor: theme.bg,
    color: theme.text,
    fontFamily: theme.font,
    overflow: 'hidden',
  }}>
    <Sequence from={0} durationInFrames={9 * fps} name="Cold open">
      <ColdOpen />
    </Sequence>
    <Sequence from={9 * fps} durationInFrames={10 * fps} name="Git and GitHub reveal">
      <Reveal />
    </Sequence>
    <Sequence from={19 * fps} durationInFrames={11 * fps} name="Learning goals">
      <LearningGoals />
    </Sequence>
  </AbsoluteFill>;
}

export default {
  id: 'section-01',
  title: 'Opening',
  durationInFrames: 900,
  Component: Scene,
  pauseFrames: [240, 540],
} satisfies Section;
