import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {type Section, theme} from '../../shared/contract';
import {Comparison} from './comparison';
import {Workflow} from './workflow';
import {Answers, Closing, Questions} from './quiz';

function Scene() {
  const {fps} = useVideoConfig();
  return <AbsoluteFill data-section-twelve="" style={{
    background: theme.bg, color: theme.text, fontFamily: theme.font, overflow: 'hidden',
  }}>
    <Sequence name="Before and after" from={0} durationInFrames={15 * fps}>
      <Comparison />
    </Sequence>
    <Sequence name="The Git workflow" from={15 * fps} durationInFrames={12 * fps}>
      <Workflow />
    </Sequence>
    <Sequence name="Quiz questions" from={27 * fps} durationInFrames={12 * fps}>
      <Questions />
    </Sequence>
    <Sequence name="Answers and practice" from={39 * fps} durationInFrames={10 * fps}>
      <Answers />
    </Sequence>
    <Sequence name="Questions and resources" from={49 * fps} durationInFrames={9 * fps}>
      <Closing />
    </Sequence>
  </AbsoluteFill>;
}

export default {
  id: 'section-12',
  title: 'Recap & Q&A',
  durationInFrames: 1740,
  Component: Scene,
  pauseFrames: [420, 780, 1140, 1440],
} satisfies Section;

