import birthOfGit, {interviewCue} from '../sections/section-03';
import type {timeline} from '../timeline';

type Props = {
  section: (typeof timeline)[number];
  frame: number;
  onPause: (frame: number) => void;
};

export function InterviewLink({section, frame, onPause}: Props) {
  const local = frame - section.start;
  const {buttonFrom, pauseFrame, exitFrame} = interviewCue;
  if (section.id !== birthOfGit.id || local < buttonFrom || local >= exitFrame) return null;

  // An early click consumes the same cue so resuming won't immediately pause again.
  const pauseForClip = () => onPause(Math.max(frame, section.start + pauseFrame));
  const opacity = Math.min(1, (local - buttonFrom + 1) / 10, (exitFrame - local) / 10);
  return <a className="interview-link" href="https://www.youtube.com/watch?v=o8NPllzkFhE&t=512s"
    target="_blank" rel="noopener noreferrer" onClick={pauseForClip} style={{opacity}}
    title="Open the TED interview on YouTube at 08:32 in a new tab">
    <svg viewBox="0 0 32 22" aria-hidden="true">
      <rect width="32" height="22" rx="6" fill="#f00" />
      <path d="M13 5.6 22 11 13 16.4Z" fill="#fff" />
    </svg>
    Play Video
  </a>;
}
