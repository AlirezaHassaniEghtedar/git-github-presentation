import {useEffect,useRef,useState} from 'react';
import {Player,type PlayerRef,type CallbackListener} from '@remotion/player';
import {Presentation,timeline,totalFrames,pausePoints,sectionAt} from './timeline';
import {WIDTH,HEIGHT,FPS} from './shared/contract';

const clock = (frame:number) => {const seconds=Math.floor(frame/FPS);return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');};
export function App(){
  const player=useRef<PlayerRef>(null);
  const stage=useRef<HTMLDivElement>(null);
  const previous=useRef(0);
  const running=useRef(false);
  const automatic=useRef(true);
  const seeking=useRef(false);
  const [frame,setFrame]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [autoPause,setAutoPause]=useState(true);
  const [full,setFull]=useState(false);
  const active=sectionAt(frame);
  function seek(target:number){
    const n=Math.max(0,Math.min(totalFrames-1,Math.round(target)));
    seeking.current=true;
    previous.current=n;
    player.current?.seekTo(n);
    setFrame(n);
    seeking.current=false;
  }
  function jump(index:number){
    if(index<0 || index>=timeline.length)return;
    player.current?.pause();
    seek(timeline[index].start);
  }
  function toggle(){
    const p=player.current;
    if(!p)return;
    if(running.current){p.pause();return;}
    if(previous.current===totalFrames-1)seek(0);
    p.play();
  }
  function fullscreen(){
    if(document.fullscreenElement){void document.exitFullscreen();}
    else {void stage.current?.requestFullscreen().catch(()=>{});}
  }
  useEffect(()=>{
    const p=player.current;
    if(!p)return;
    const onFrame:CallbackListener<'frameupdate'>=e=>{
      const next=e.detail.frame;
      if(running.current && automatic.current && !seeking.current && next>previous.current){
        const cue=pausePoints.find(c=>c>previous.current && c<=next);
        if(cue!==undefined){
          p.pause();
          seek(cue);
          return;
        }
      }
      previous.current=next;setFrame(next);
    };
    const onPlay=()=>{running.current=true;setPlaying(true);};
    const onPause=()=>{running.current=false;setPlaying(false);};
    const onFull=()=>setFull(Boolean(document.fullscreenElement));
    p.addEventListener('frameupdate',onFrame);p.addEventListener('play',onPlay);p.addEventListener('pause',onPause);p.addEventListener('ended',onPause);
    document.addEventListener('fullscreenchange',onFull);
    const keys=(e:KeyboardEvent)=>{
      if(e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof HTMLElement && ['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)))return;
      const i=sectionAt(previous.current);
      switch(e.code){
        case 'Space':e.preventDefault();toggle();break;
        case 'ArrowRight':e.preventDefault();seek(previous.current+5*FPS);break;
        case 'ArrowLeft':e.preventDefault();seek(previous.current-5*FPS);break;
        case 'ArrowDown':e.preventDefault();jump(i+1);break;
        case 'ArrowUp':e.preventDefault();jump(i-1);break;
        case 'KeyF':e.preventDefault();fullscreen();break;
      }
    };
    window.addEventListener('keydown',keys);
    return()=>{p.removeEventListener('frameupdate',onFrame);p.removeEventListener('play',onPlay);p.removeEventListener('pause',onPause);p.removeEventListener('ended',onPause);document.removeEventListener('fullscreenchange',onFull);window.removeEventListener('keydown',keys);};
  },[]);
  return <main>
    <header><div><div className="eyebrow">CRASH COURSE</div><h1>Git <span>&amp;</span> GitHub</h1></div><span className="hint">Space · Play/Pause &nbsp; ← → · Seek &nbsp; ↑ ↓ · Chapter &nbsp; F · Fullscreen</span></header>
    <section className="workspace">
      <aside><h2>Sections</h2>{timeline.map((s,i)=><button key={s.id} className={'chapter '+(active===i?'active':'')} onClick={()=>jump(i)}><span className="num">{String(i+1).padStart(2,'0')}</span><span>{s.title}</span><span className="duration">{clock(s.durationInFrames)}</span></button>)}</aside>
      <div className="stage" ref={stage}>
        <div className="screen"><Player ref={player} component={Presentation} durationInFrames={totalFrames} compositionWidth={WIDTH} compositionHeight={HEIGHT} fps={FPS} style={{width:'100%',aspectRatio:'16 / 9'}} controls={false} clickToPlay={false} /></div>
        <div className="control">
          <div className="progress"><input aria-label="Timeline" type="range" min="0" max={totalFrames-1} value={frame} onChange={e=>{player.current?.pause();seek(Number(e.target.value));}}/><span>{clock(frame)} / {clock(totalFrames)}</span></div>
          <div className="buttons"><button onClick={()=>jump(active-1)} disabled={active===0}>⏮</button><button aria-label="Back five seconds" onClick={()=>seek(frame-5*FPS)}>−5s</button><button className="primary" onClick={toggle}>{playing?'Pause':'Play'}</button><button aria-label="Forward five seconds" onClick={()=>seek(frame+5*FPS)}>+5s</button><button onClick={()=>jump(active+1)} disabled={active===timeline.length-1}>⏭</button><button onClick={()=>{player.current?.pause();seek(timeline[active].start);}}>Restart section</button><label><input type="checkbox" checked={autoPause} onChange={e=>{automatic.current=e.target.checked;setAutoPause(e.target.checked);}}/> Auto-pause</label><button className="fullscreen" onClick={fullscreen}>{full?'Exit fullscreen':'Fullscreen'}</button></div>
        </div>
      </div>
    </section>
  </main>;
}

