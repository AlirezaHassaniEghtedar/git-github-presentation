import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {type Section, theme} from '../../shared/contract';
import {Automate, Plan, Portfolio} from './scenes';

function Scene() {
  const {fps} = useVideoConfig();
  return <AbsoluteFill data-section-eleven="" style={{
    background: theme.bg, color: theme.text, fontFamily: theme.font, overflow: 'hidden',
  }}>
    <Sequence from={0} durationInFrames={9 * fps} name="Plan and communicate">
      <Plan />
    </Sequence>
    <Sequence from={9 * fps} durationInFrames={11 * fps} name="Automate and release">
      <Automate />
    </Sequence>
    <Sequence from={20 * fps} durationInFrames={9 * fps} name="Build your portfolio">
      <Portfolio />
    </Sequence>
  </AbsoluteFill>;
}

export default {
  id: 'section-11',
  title: 'GitHub Ecosystem',
  durationInFrames: 870,
  Component: Scene,
  pauseFrames: [240, 570],
} satisfies Section;
