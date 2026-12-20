import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Section} from '../../shared/contract';
import {Backdrop} from './Backdrop';
import {Finale} from './Finale';
import {GitScene} from './GitScene';
import {Interview, interviewCue} from './Interview';
import {Intro} from './Intro';
import {Network} from './Network';
import {Callouts, Rail} from './Rail';
import {C, SANS} from './palette';

export {interviewCue};

/**
 * Everything is a pure function of the section-local frame:
 *   0-299    1991 Linux kernel      (cue 270)
 *   300-689  scale problem -> Git   (cue 660)
 *   690-899  TED interview card     (cue 870)
 *   900-1079 2008, Git != GitHub    (end)
 */
const Scene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, color: C.text, fontFamily: SANS, overflow: 'hidden'}}>
      <Backdrop />
      <Network f={f} />
      <Intro f={f} />
      <Rail f={f} />
      <Callouts f={f} />
      <GitScene f={f} />
      <Interview f={f} />
      <Finale f={f} />
    </AbsoluteFill>
  );
};

export default {
  id: 'section-03',
  title: 'The Birth of Git',
  durationInFrames: 1080,
  Component: Scene,
  pauseFrames: [270, 660, interviewCue.pauseFrame],
} satisfies Section;
