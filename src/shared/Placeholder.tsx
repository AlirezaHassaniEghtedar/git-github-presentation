import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme} from './contract';

export function Placeholder({title, id}: {title:string; id:string}) {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{background:theme.bg,color:theme.text,fontFamily:theme.font,padding:120,justifyContent:'center',overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 80% 20%, #f050331d, transparent 55%)'}}/>
    <div style={{position:'relative',opacity:interpolate(frame,[0,20],[0.75,1],{extrapolateRight:'clamp'}),translate:'0 '+interpolate(frame,[0,20],[24,0],{extrapolateRight:'clamp'})+'px'}}>
      <div style={{fontSize:32,color:theme.git,fontFamily:theme.mono,marginBottom:32}}>{id.toUpperCase()} / GIT &amp; GITHUB</div>
      <h1 style={{fontSize:110,lineHeight:1.05,margin:'0 0 35px',maxWidth:1500}}>{title}</h1>
      <div style={{fontSize:42,color:theme.muted}}>Section placeholder · ready for replacement</div>
    </div>
  </AbsoluteFill>;
}

