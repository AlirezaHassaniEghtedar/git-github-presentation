import {memo, type CSSProperties} from 'react';
import {FPS} from '../shared/contract';
import {timeline, totalFrames} from '../timeline';

export type ScaleMode = 'fit' | 'fill';

function clock(frame: number) {
  const seconds = Math.floor(frame / FPS);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

const duration = clock(totalFrames);

export const SectionList = memo(function SectionList({active, onJump}: {
  active: number;
  onJump: (index: number) => void;
}) {
  return <aside className="section-list" aria-label="Sections">
    <h2>Sections</h2>
    {timeline.map((section, index) => <button key={section.id} type="button"
      className={active === index ? 'chapter active' : 'chapter'}
      aria-current={active === index ? 'step' : undefined} onClick={() => onJump(index)}>
      <span className="num">{String(index + 1).padStart(2, '0')}</span>
      <span className="chapter-title">{section.title}</span>
      <span className="duration">{clock(section.durationInFrames)}</span>
    </button>)}
  </aside>;
});

type ControlProps = {
  frame: number;
  active: number;
  playing: boolean;
  autoPause: boolean;
  scale: ScaleMode;
  onScale: (scale: ScaleMode) => void;
  onScrub: (frame: number) => void;
  onToggle: () => void;
  onJump: (index: number) => void;
  onSkip: (seconds: number) => void;
  onAutoPause: (enabled: boolean) => void;
};

export function PlayerControls({
  frame, active, playing, autoPause, scale, onScale, onScrub, onToggle, onJump, onSkip, onAutoPause,
}: ControlProps) {
  const currentTime = clock(frame);
  const progressStyle = {'--progress': `${frame / (totalFrames - 1) * 100}%`} as CSSProperties;

  return <>
    <div className="progress">
      <span className="current-section" title={timeline[active].title}>{timeline[active].title}</span>
      <span className="timecode">{currentTime} <span>/</span> {duration}</span>
      <input aria-label="Timeline" aria-valuetext={`${currentTime} of ${duration}`}
        type="range" min={0} max={totalFrames - 1} value={frame} style={progressStyle}
        onChange={event => onScrub(Number(event.currentTarget.value))} />
    </div>
    <div className="transport">
      <div className="transport-buttons" role="group" aria-label="Playback">
        <button type="button" aria-label="Previous section" title="Previous section (↑)"
          onClick={() => onJump(active - 1)} disabled={active === 0}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M2 2h2v12H2zM14 2v12L5 8z" />
          </svg>
        </button>
        <button type="button" aria-label="Back five seconds" onClick={() => onSkip(-5)}>−5s</button>
        <button type="button" className="primary" onClick={onToggle}>{playing ? 'Pause' : 'Play'}</button>
        <button type="button" aria-label="Forward five seconds" onClick={() => onSkip(5)}>+5s</button>
        <button type="button" aria-label="Next section" title="Next section (↓)"
          onClick={() => onJump(active + 1)} disabled={active === timeline.length - 1}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M12 2h2v12h-2zM2 2l9 6-9 6z" />
          </svg>
        </button>
        <button type="button" onClick={() => onJump(active)}>Restart section</button>
      </div>
      <div className="view-settings">
        <label><input type="checkbox" checked={autoPause}
          onChange={event => onAutoPause(event.currentTarget.checked)} /> Auto-pause</label>
        <div className="scale" role="group" aria-label="Fullscreen scaling">
          <button type="button" aria-pressed={scale === 'fit'} onClick={() => onScale('fit')}
            title="Show the entire video">Fit</button>
          <button type="button" aria-pressed={scale === 'fill'} onClick={() => onScale('fill')}
            title="Fill the screen and crop the edges">Fill</button>
        </div>
      </div>
    </div>
  </>;
}
