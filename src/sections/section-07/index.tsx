import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {type Section, theme} from '../../shared/contract';
import {Connect, Repository} from './repositories';
import {Authentication, Clone} from './access';
import {Checkpoint, Exchange} from './exchange';

function Scene() {
  const {fps} = useVideoConfig();
  return <AbsoluteFill data-section-seven="" style={{background: theme.bg,
    color: theme.text, fontFamily: theme.font, overflow: 'hidden'}}>
    <Sequence from={0} durationInFrames={13 * fps} name="Remote repository"><Repository /></Sequence>
    <Sequence from={13 * fps} durationInFrames={16 * fps} name="Connect and first push"><Connect /></Sequence>
    <Sequence from={29 * fps} durationInFrames={15 * fps} name="HTTPS and SSH"><Authentication /></Sequence>
    <Sequence from={44 * fps} durationInFrames={17 * fps} name="Clone vs ZIP"><Clone /></Sequence>
    <Sequence from={61 * fps} durationInFrames={13 * fps} name="Fetch, pull and push"><Exchange /></Sequence>
    <Sequence from={74 * fps} durationInFrames={9 * fps} name="Live demo checkpoint"><Checkpoint /></Sequence>
  </AbsoluteFill>;
}

export default {
  id: 'section-07',
  title: 'Remote Repositories',
  durationInFrames: 2490,
  Component: Scene,
  pauseFrames: [360, 840, 1290, 1800, 2190],
} satisfies Section;
