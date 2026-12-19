import {AbsoluteFill, Sequence} from 'remotion';
import {sections} from './sections';
import {theme} from './shared/contract';
let position = 0;
export const timeline = sections.map(section => {
  if (!Number.isInteger(section.durationInFrames) || section.durationInFrames < 2) throw new Error('Invalid duration: '+section.id);
  const start = position;
  position += section.durationInFrames;
  const cues = (section.pauseFrames ?? []).map(frame => {
    if (!Number.isInteger(frame) || frame <= 0 || frame >= section.durationInFrames - 1) throw new Error('Invalid pause cue: '+section.id);
    return start + frame;
  });
  return {...section,start,end:position-1,cues};
});
export const totalFrames = position;
export const pausePoints = [...new Set(timeline.flatMap(s=>[...s.cues,s.end]))].sort((a,b)=>a-b);
export const sectionAt = (frame:number) => Math.max(0,timeline.findIndex(s=>frame<=s.end));
export function Presentation() {
  return <AbsoluteFill style={{background:theme.bg}}>
    {timeline.map(s=><Sequence key={s.id} name={s.title} from={s.start} durationInFrames={s.durationInFrames}><s.Component/></Sequence>)}
  </AbsoluteFill>;
}
