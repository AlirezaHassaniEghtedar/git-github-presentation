import {Composition, Folder, registerRoot} from 'remotion';
import {Presentation,totalFrames} from './timeline';
import {sections} from './sections';
import {FPS,WIDTH,HEIGHT} from './shared/contract';
function Root() {
  return <>
    <Composition id="FullPresentation" component={Presentation} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={totalFrames}/>
    <Folder name="Sections">{sections.map(s=><Composition key={s.id} id={s.id} component={s.Component} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={s.durationInFrames}/>)}</Folder>
  </>;
}
registerRoot(Root);
