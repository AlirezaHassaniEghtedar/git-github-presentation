import React, {createContext, useContext} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ease, ramp} from './palette';

/** Length (frames) of the cross-fade that bridges two scenes. */
export const TRANS = 14;

// Scene-local time, measured from the scene's nominal start frame.
const TimeContext = createContext(0);
export const useT = (): number => useContext(TimeContext);

/**
 * Wraps one storyboard scene. A scene mounts TRANS frames before its nominal start
 * (cross-fading in while the previous scene fades out) so every pause frame
 * (>= 30 frames before a boundary) sees a complete, static composition.
 */
export const SceneShell: React.FC<{
  lead: number;
  total: number;
  fadeOut: boolean;
  children?: React.ReactNode;
}> = ({lead, total, fadeOut, children}) => {
  const f = useCurrentFrame();
  const inP = lead > 0 ? ramp(f, 0, lead, ease.inOut) : 1;
  const outP = fadeOut ? ramp(f, total - TRANS, total, ease.inOut) : 0;
  const opacity = inP * (1 - outP);
  const dy = (1 - inP) * 26 - outP * 18;
  return (
    <TimeContext.Provider value={f - lead}>
      <AbsoluteFill style={{opacity, transform: `translateY(${dy}px)`}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
          {children}
        </svg>
      </AbsoluteFill>
    </TimeContext.Provider>
  );
};
