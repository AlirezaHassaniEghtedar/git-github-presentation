import {AbsoluteFill, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {easeOut} from './story';

const goals = [
  {label: 'Track changes', color: theme.git, icon: 'M10 49h8m22 0h18m22 0h8M29 38a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm40 0a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z'},
  {label: 'Work safely', color: theme.green, icon: 'M48 17 76 29v21c0 15-12 26-28 33-16-7-28-18-28-33V29l28-12Zm-13 33 8 8 18-18'},
  {label: 'Collaborate', color: theme.git, icon: 'M29 37a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm38 0a11 11 0 1 0 0-22 11 11 0 0 0 0 22ZM12 70V59a17 17 0 0 1 28-13m44 24V59a17 17 0 0 0-28-13M36 68h24m-16 9-9-9 9-9m8 0 9 9-9 9'},
  {label: 'Share your code', color: theme.blue, icon: 'M30 68h42a14 14 0 0 0 1-28 21 21 0 0 0-39-9 17 17 0 0 0-4 37Zm19 6V43m-12 12 12-12 12 12'},
] as const;

function GoalRail() {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 124], [0, 1], easeOut);

  return <div style={{position: 'absolute', top: 327, left: 120, width: 1680, height: 278}}>
    <div aria-hidden="true" style={{position: 'absolute', left: 210, top: 94, width: 1260, height: 4,
      background: theme.border}} />
    <div aria-hidden="true" style={{position: 'absolute', left: 210, top: 94, width: 1260 * draw, height: 4,
      background: `linear-gradient(90deg, ${theme.git}, ${theme.green} 33%, ${theme.git} 66%, ${theme.blue})`,
      backgroundSize: '1260px 4px'}} />
    <ol style={{position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
      listStyle: 'none', margin: 0, padding: 0}}>
      {goals.map(({label, icon, color}, index) => {
        const enter = interpolate(frame, [10 + index * 28, 46 + index * 28], [0, 1], easeOut);
        return <li key={label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 31, color: theme.text, fontSize: 45, fontWeight: 600, letterSpacing: '-0.035em',
          opacity: enter, translate: `0 ${(1 - enter) * 20}px`}}>
          <div style={{width: 192, height: 192, border: `3px solid ${color}`, borderRadius: '50%',
            display: 'grid', placeItems: 'center', background: `radial-gradient(circle at center, ${color}16, ${theme.bg} 72%)`,
            boxShadow: `0 0 30px ${color}14`}}>
            <svg aria-hidden="true" width="108" height="108" viewBox="0 0 96 96" fill="none">
              <path d={icon} stroke={color} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {label}
        </li>;
      })}
    </ol>
  </div>;
}

function Board() {
  return <svg width="191" height="120" viewBox="0 0 191 120" aria-hidden="true" fill="none">
    <rect x="13" y="8" width="163" height="104" rx="11" fill="#192b28" stroke={theme.green} strokeWidth="2.5" />
    <path d="M16 29H5v62h11" fill="#465460" stroke={theme.muted} strokeWidth="2.5" />
    <path d="M13 38H7m6 9H7m6 26H7m6 9H7" stroke={theme.bg} strokeWidth="2" />
    <rect x="66" y="32" width="58" height="56" rx="4" fill="#26353c" stroke={theme.muted} strokeWidth="2" />
    <path d="M76 46h38v27H76z" fill={theme.surface} stroke={theme.border} strokeWidth="2" />
    <path d="M134 39h27v9h-18v8h18v9h-18v9h18v8h-27" stroke={theme.amber} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M32 42h13m-13 6h13m-13 24h13m-13 6h13m3-27h7v20h-7" stroke={theme.green} strokeOpacity=".6" strokeWidth="2" />
    {Array.from({length: 12}, (_, index) => <g key={index} fill={theme.amber}>
      <circle cx={33 + index * 11} cy="19" r="2.4" />
      <circle cx={33 + index * 11} cy="101" r="2.4" />
    </g>)}
    <circle cx="166" cy="61" r="3.6" fill={theme.green} />
  </svg>;
}

function MicroprocessorProject() {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [134, 188], [0, 1], easeOut);

  return <div role="img" aria-label="A code project beside an ESP32 board for the microprocessor class."
    style={{position: 'absolute', right: 120, top: 727, display: 'grid', gridTemplateColumns: 'auto 84px 191px',
      gridTemplateRows: '120px auto', alignItems: 'center', justifyItems: 'center',
      opacity: enter, translate: `0 ${(1 - enter) * 18}px`}}>
    <div style={{height: 105, display: 'flex', alignItems: 'center', gap: 13, padding: '0 23px',
      border: `2px solid ${theme.border}`, background: theme.surface, borderRadius: 10,
      font: `40px ${theme.mono}`}}>
      <span style={{color: theme.git}}>&lt;/&gt;</span>index.html
    </div>
    <svg width="84" height="26" viewBox="0 0 84 26" fill="none" aria-hidden="true">
      <path d="M8 13h68" stroke={theme.muted} strokeWidth="3" strokeDasharray="4 7" />
      <circle cx="8" cy="13" r="4" fill={theme.muted} />
      <circle cx="76" cy="13" r="4" fill={theme.muted} />
    </svg>
    <Board />
    <span style={{gridColumn: 3, marginTop: 10, fontSize: 36, color: theme.green}}>ESP32</span>
  </div>;
}

export function LearningGoals() {
  const frame = useCurrentFrame();

  return <AbsoluteFill style={{
    backgroundImage: 'radial-gradient(ellipse at 50% 40%, #1b242e 0%, #0d1117 78%)',
  }}>
    <Interactive.H1 name="Learning goals title" style={{position: 'absolute', left: 120, top: 141,
      margin: 0, fontSize: 92, lineHeight: 1.1, letterSpacing: '-0.055em'}}>
      What you’ll learn
    </Interactive.H1>
    <GoalRail />
    <div aria-hidden="true" style={{position: 'absolute', left: 120, right: 120, top: 666,
      height: 2, background: theme.border}} />
    <MicroprocessorProject />
    <Interactive.H2 name="Closing question" style={{position: 'absolute', left: 120, top: 763,
      margin: 0, fontSize: 101, lineHeight: 1.05, letterSpacing: '-0.064em',
      opacity: interpolate(frame, [203, 253], [0, 1], easeOut),
      translate: interpolate(frame, [203, 253], ['0px 29px', '0px 0px'], easeOut)}}>
      Ready to start<span style={{color: theme.git}}>?</span>
    </Interactive.H2>
  </AbsoluteFill>;
}
