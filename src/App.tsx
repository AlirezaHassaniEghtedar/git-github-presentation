import {memo, useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject} from 'react';
import {createPortal} from 'react-dom';
import {Player, type CallbackListener, type PlayerRef} from '@remotion/player';
import {InterviewLink} from './player/InterviewLink';
import {PlayerControls, SectionList, type ScaleMode} from './player/PlayerControls';
import {ShortcutGuide} from './player/ShortcutGuide';
import {useOverlay} from './player/useOverlay';
import {usePresenter} from './player/usePresenter';
import {WIDTH, HEIGHT, FPS} from './shared/contract';
import {Presentation, timeline, totalFrames, pausePoints, sectionAt} from './timeline';

const stageStyle = {'--video-ratio': WIDTH / HEIGHT} as CSSProperties;
const playerStyle = {width: '100%', height: '100%'};

const Video = memo(function Video({player}: {player: RefObject<PlayerRef | null>}) {
  return <Player ref={player} component={Presentation} durationInFrames={totalFrames}
    compositionWidth={WIDTH} compositionHeight={HEIGHT} fps={FPS} style={playerStyle}
    controls={false} clickToPlay={false} spaceKeyToPlayOrPause={false}
    moveToBeginningWhenEnded={false} />;
});

export function App() {
  const player = useRef<PlayerRef>(null);
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef(0);
  const running = useRef(false);
  const automatic = useRef(true);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [autoPause, setAutoPause] = useState(true);
  const [full, setFull] = useState(false);
  const [scale, setScale] = useState<ScaleMode>('fit');
  const [floating, setFloating] = useState(false);
  const [fullscreenMessage, setFullscreenMessage] = useState('');
  const active = sectionAt(frame);
  const overlay = useOverlay(full, stage);

  const seek = useCallback((target: number) => {
    const next = Math.max(0, Math.min(totalFrames - 1, Math.round(target)));
    // A manual seek starts a new interval for detecting playback cues.
    previous.current = next;
    player.current?.seekTo(next);
    setFrame(next);
  }, []);

  const jump = useCallback((index: number) => {
    if (index < 0 || index >= timeline.length) return;
    player.current?.pause();
    seek(timeline[index].start);
  }, [seek]);

  const scrub = (target: number) => {
    player.current?.pause();
    seek(target);
  };

  const toggle = useCallback(() => {
    const current = player.current;
    if (!current) return;
    if (running.current) {
      current.pause();
      return;
    }
    if (previous.current === totalFrames - 1) seek(0);
    current.play();
  }, [seek]);

  const fullscreen = useCallback(() => {
    const element = stage.current;
    if (!element) return;
    setFullscreenMessage('');
    const request = document.fullscreenElement === element
      ? document.exitFullscreen()
      : element.requestFullscreen?.();
    if (!request) setFullscreenMessage('Fullscreen is unavailable in this browser.');
    else void request.catch(() => setFullscreenMessage('Fullscreen could not start. Try again from the video window.'));
  }, []);

  const keys = useCallback((event: KeyboardEvent) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    // Both windows use these shortcuts. Element instanceof checks are realm-specific.
    const target = event.target as Element | null;
    if (target?.closest?.('input, select, textarea, [contenteditable]')) return;
    if (event.code === 'Space' && target?.closest?.('button')) return;
    const index = sectionAt(previous.current);
    switch (event.code) {
      case 'Space': toggle(); break;
      case 'ArrowRight': seek(previous.current + 5 * FPS); break;
      case 'ArrowLeft': seek(previous.current - 5 * FPS); break;
      case 'ArrowDown': jump(index + 1); break;
      case 'ArrowUp': jump(index - 1); break;
      case 'KeyF':
        if (event.currentTarget !== window && document.fullscreenElement !== stage.current) {
          setFullscreenMessage('Press F in the video window to enter fullscreen.');
        } else {
          fullscreen();
        }
        break;
      default: return;
    }
    event.preventDefault();
  }, [fullscreen, jump, seek, toggle]);

  const presenter = usePresenter(keys);

  useEffect(() => {
    const current = player.current;
    if (!current) return;
    const onFrame: CallbackListener<'frameupdate'> = ({detail: {frame: next}}) => {
      if (running.current && automatic.current && next > previous.current) {
        const cue = pausePoints.find(point => point > previous.current && point <= next);
        if (cue !== undefined) {
          current.pause();
          seek(cue);
          return;
        }
      }
      previous.current = next;
      setFrame(next);
    };
    const onPlay = () => {
      running.current = true;
      setPlaying(true);
    };
    const onPause = () => {
      running.current = false;
      setPlaying(false);
    };
    const onFull = () => {
      setFull(document.fullscreenElement === stage.current);
      setFullscreenMessage('');
    };
    current.addEventListener('frameupdate', onFrame);
    current.addEventListener('play', onPlay);
    current.addEventListener('pause', onPause);
    current.addEventListener('ended', onPause);
    document.addEventListener('fullscreenchange', onFull);
    window.addEventListener('keydown', keys);
    return () => {
      current.removeEventListener('frameupdate', onFrame);
      current.removeEventListener('play', onPlay);
      current.removeEventListener('pause', onPause);
      current.removeEventListener('ended', onPause);
      document.removeEventListener('fullscreenchange', onFull);
      window.removeEventListener('keydown', keys);
    };
  }, [keys, seek]);

  const controls = <PlayerControls frame={frame} active={active} playing={playing} autoPause={autoPause}
    scale={scale} onScale={setScale} onScrub={scrub} onToggle={toggle} onJump={jump}
    onSkip={seconds => seek(previous.current + seconds * FPS)}
    onAutoPause={enabled => {
      automatic.current = enabled;
      setAutoPause(enabled);
    }} />;
  const interviewLink = <InterviewLink section={timeline[active]} frame={frame} onPause={scrub} />;
  const message = presenter.message || fullscreenMessage;

  return <main>
    <header className="player-header">
      <div><div className="eyebrow">CRASH COURSE</div><h1>Git <span>&amp;</span> GitHub</h1></div>
      <ShortcutGuide />
    </header>
    <section className="workspace">
      <SectionList active={active} onJump={jump} />
      <div className="stage" ref={stage} style={stageStyle} data-scale={scale}
        data-idle={full && overlay.idle} {...overlay.stageEvents}>
        <div className="screen">
          <div className="video">
            <Video player={player} />
            {interviewLink}
          </div>
        </div>
        <div className="reveal-edge" aria-hidden="true" onPointerEnter={overlay.wake} />
        <div className="overlay-bounds">
          <div className="control overlay" data-floating={floating && !presenter.popup}
            style={overlay.positionStyle} {...overlay.panelEvents}>
            {presenter.popup ? <div className="window-actions">
              <button onClick={presenter.focus}>Focus presenter window</button>
              <button onClick={presenter.close}>Return controls here</button>
              <button onClick={fullscreen}>{full ? 'Exit fullscreen' : 'Fullscreen'}</button>
            </div> : <>
              {floating && <div className="drag-handle" {...overlay.dragEvents}>
                <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true">
                  <circle cx="3" cy="3" r="1.25" /><circle cx="9" cy="3" r="1.25" />
                  <circle cx="3" cy="8" r="1.25" /><circle cx="9" cy="8" r="1.25" />
                  <circle cx="3" cy="13" r="1.25" /><circle cx="9" cy="13" r="1.25" />
                </svg>
                Drag controls
              </div>}
              {controls}
              <div className="window-actions">
                <button onClick={() => setFloating(value => !value)}>
                  {floating ? 'Dock controls' : 'Float controls'}
                </button>
                <button onClick={presenter.open}>Presenter window</button>
                <button onClick={fullscreen}>{full ? 'Exit fullscreen' : 'Fullscreen'}</button>
              </div>
            </>}
            {message && <p className="player-message" role="status">{message}</p>}
          </div>
        </div>
      </div>
    </section>
    {presenter.popup && createPortal(<div className="presenter">
      <div className="presenter-heading">
        <h1>Presenter controls</h1>
        <button onClick={presenter.close}>Return controls</button>
      </div>
      <p className="presenter-hint" role="status">{fullscreenMessage || (full
        ? 'Video is fullscreen.'
        : 'Move this window to your second screen, then press F in the video window.')}</p>
      <div className="control">{controls}</div>
      {interviewLink}
      <SectionList active={active} onJump={jump} />
    </div>, presenter.popup.container)}
  </main>;
}
