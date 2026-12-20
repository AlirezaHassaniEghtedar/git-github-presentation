import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, MONO, eInOut, prog} from './palette';
import {Wipe} from './Wipe';

// Section-local frames shared with the Player's interactive overlay.
export const interviewCue = {buttonFrom: 786, pauseFrame: 870, exitFrame: 900} as const;

export const Interview: React.FC<{f: number}> = ({f}) => {
  const {exitFrame} = interviewCue;
  if (f < 700 || f >= exitFrame + 14) return null;
  const enter = prog(f, 704, 730);
  const exit = prog(f, exitFrame, exitFrame + 14, eInOut);

  return (
    <div style={{
      position: 'absolute', inset: 120, overflow: 'hidden', background: C.bg,
      opacity: enter * (1 - exit), transform: `translateX(${-40 * exit}px)`,
    }}>
      <Img src={staticFile('section-03/linus-torvalds.jpg')} alt=""
        style={{position: 'absolute', left: '24%', top: 0, height: '100%', width: 'auto'}} />
      <div style={{
        position: 'absolute', inset: 0, border: `2px solid ${C.border}`,
        background: `linear-gradient(90deg, ${C.surface} 0%, ${C.bg} 24%, ${C.bg}ed 36%, ${C.bg}00 68%),
          linear-gradient(0deg, ${C.bg}f5 0%, ${C.bg}99 24%, ${C.bg}00 55%)`,
      }} />

      <Wipe f={f} inA={712} inB={738} style={{
        position: 'absolute', top: 85, left: 96, display: 'flex', alignItems: 'center', gap: 24,
      }}>
        <span style={{color: C.orange, fontSize: 52, fontWeight: 900, letterSpacing: -3}}>TED</span>
        <span style={{height: 36, width: 2, background: C.muted}} />
        <span style={{fontFamily: MONO, fontSize: 34, letterSpacing: 3}}>INTERVIEW 2016</span>
      </Wipe>
      <Wipe f={f} inA={724} inB={758} style={{
        position: 'absolute', top: 184, left: 92, width: 720,
        fontSize: 110, fontWeight: 700, letterSpacing: -4, lineHeight: 1,
      }}>
        The Mind Behind Linux
      </Wipe>
      <Wipe f={f} inA={746} inB={774} style={{
        position: 'absolute', top: 438, left: 96, fontSize: 50, color: '#c9d1d9',
      }}>
        Why Git was created
      </Wipe>
      <Wipe f={f} inA={758} inB={interviewCue.buttonFrom} style={{
        position: 'absolute', right: 90, top: 572, borderLeft: `6px solid ${C.orange}`,
        paddingLeft: 24, fontSize: 52, fontWeight: 700, letterSpacing: -1,
      }}>
        Linus Torvalds
      </Wipe>
    </div>
  );
};
