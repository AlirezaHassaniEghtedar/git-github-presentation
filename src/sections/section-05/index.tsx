import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import type {Section} from '../../shared/contract';
import {theme} from '../../shared/contract';
import {C, easeInOut, pr} from './tokens';
import {ZonesScene} from './ZonesScene';
import {SnapshotScene} from './SnapshotScene';
import {DemoAScene} from './DemoAScene';
import {DiffScene} from './DiffScene';
import {DemoBScene} from './DemoBScene';
import {IgnoreScene} from './IgnoreScene';

// The shared contract owns the palette; this section uses the same hex values via ./tokens.
void theme;

/** Frames a scene stays on screen past its nominal end, to cross-fade into the next scene. */
const OVERLAP = 12;

/**
 * Cross-fade wrapper. `end` is the scene's nominal end in local frames.
 * Out-fade starts 14 frames before `end`, always >= 16 frames after the preceding pause cue,
 * so every cue frame shows a complete, static diagram.
 */
const Shot: React.FC<{end: number; first?: boolean; last?: boolean; children: React.ReactNode}> = ({end, first, last, children}) => {
  const f = useCurrentFrame();
  const inn = first ? 1 : pr(f, 0, 14, easeInOut);
  const out = last ? 1 : 1 - pr(f, end - 14, 26, easeInOut);
  return <AbsoluteFill style={{opacity: inn * out}}>{children}</AbsoluteFill>;
};

const Backdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: C.bg,
      backgroundImage:
        'linear-gradient(rgba(240,246,252,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(240,246,252,0.028) 1px, transparent 1px)',
      backgroundSize: '60px 60px',
    }}
  />
);

const Scene: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.bg, overflow: 'hidden'}}>
    <Backdrop />

    {/* 00s-31s: three core areas + file lifecycle (one persistent set of zones) */}
    <Sequence from={0} durationInFrames={930 + OVERLAP}>
      <Shot end={930} first>
        <ZonesScene />
      </Shot>
    </Sequence>

    {/* 31s-47s: snapshots, HEAD */}
    <Sequence from={930} durationInFrames={480 + OVERLAP}>
      <Shot end={480}>
        <SnapshotScene />
      </Shot>
    </Sequence>

    {/* 47s-61s: live demo A */}
    <Sequence from={1410} durationInFrames={420 + OVERLAP}>
      <Shot end={420}>
        <DemoAScene />
      </Shot>
    </Sequence>

    {/* 61s-78s: diff and staging */}
    <Sequence from={1830} durationInFrames={510 + OVERLAP}>
      <Shot end={510}>
        <DiffScene />
      </Shot>
    </Sequence>

    {/* 78s-92s: live demo B */}
    <Sequence from={2340} durationInFrames={420 + OVERLAP}>
      <Shot end={420}>
        <DemoBScene />
      </Shot>
    </Sequence>

    {/* 92s-108s: .gitignore (final frame stays fully visible) */}
    <Sequence from={2760} durationInFrames={480}>
      <Shot end={480} last>
        <IgnoreScene />
      </Shot>
    </Sequence>
  </AbsoluteFill>
);

export default {
  id: 'section-05',
  title: 'Inside Git',
  durationInFrames: 3240,
  Component: Scene,
  pauseFrames: [420, 900, 1380, 1800, 2310, 2730],
} satisfies Section;
