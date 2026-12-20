import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {appear, Canvas, heading, MergeGraph, progress, Trace} from './graphics';

const steps = [
  {title: 'Working Directory', color: theme.text, icon: 'M-32-21h21l9 9h34v37h-64Z'},
  {title: 'Stage', color: theme.amber, icon: 'M-24-30h48v60h-48ZM-12 0l8 8 16-18'},
  {title: 'Local Repo', color: theme.green, icon: 'M-32 0h18m28 0h18M0-14a14 14 0 1 0 0 28 14 14 0 0 0 0-28Z'},
  {title: 'Remote Repo', color: theme.blue, icon: 'M-18 22h38a16 16 0 0 0 3-32 24 24 0 0 0-46-2 18 18 0 0 0 5 34Z'},
];

function Command({x, y, name, back = false, frame}: {
  x: number; y: number; name: string; back?: boolean; frame: number;
}) {
  const amount = progress(frame, 0, 28);
  const color = back ? theme.blue : theme.text;
  return <g transform={`translate(${x} ${y})`}>
    <text y="-28" textAnchor="middle" fill={color} fontSize="38" fontFamily={theme.mono}
      opacity={progress(frame, 0, 16)}>{name}</text>
    <g transform={back ? 'scale(-1 1)' : undefined}>
      <Trace d="M-124 0H124" width={4} amount={amount} color={color} />
      <path d="M108-12L124 0 108 12" fill="none" stroke={color} strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round" opacity={progress(frame, 21, 28)} />
    </g>
  </g>;
}

export function Workflow() {
  const frame = useCurrentFrame();
  return <Canvas shot="workflow">
    <div style={heading}>The Git workflow</div>
    <svg width="1680" height="700" style={{position: 'absolute', top: 0, left: 0}}
      role="img" aria-label="Stage changes, commit locally, then push. Fetch updates remote-tracking branches. Pull also integrates changes.">
      {steps.map(({title, color, icon}, index) => <g key={title}
        transform={`translate(${195 + index * 430} 268)`}
        opacity={progress(frame, index * 37 - 18, index * 37)}>
        <text textAnchor="middle" y="-96" fill={theme.text} fontSize="41" fontWeight="bold">{title}</text>
        <circle r="64" stroke={color} strokeWidth="4" fill={theme.surface} />
        <path d={icon} fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>)}
      <Command frame={frame - 4} name="git add" x={410} y={268} />
      <Command frame={frame - 41} name="git commit" x={840} y={268} />
      <Command frame={frame - 78} name="git push" x={1270} y={268} />

      <g opacity={progress(frame, 118, 143)}>
        <path d="M1055 342V588M1485 342V588" fill="none" stroke={theme.border} strokeWidth="4" />
        {[438, 588].map(y => <g key={y}>
          <path d={`M1055 ${y}h92m246 0h92`} stroke={theme.border} strokeWidth="4" />
          <circle cx="1055" cy={y} r="8" fill={theme.green} />
          <circle cx="1485" cy={y} r="8" fill={theme.blue} />
        </g>)}
      </g>
      <Command frame={frame - 121} name="git fetch" x={1270} y={438} back />
      <Command frame={frame - 160} name="git pull" x={1270} y={588} back />
      <g fontSize="36" textAnchor="middle" fill={theme.text}>
        <text x="1270" y="488" opacity={progress(frame, 140, 158)}>Update origin/main</text>
        <text x="1270" y="638" opacity={progress(frame, 179, 197)}>Fetch and integrate</text>
      </g>
    </svg>
    <div style={{position: 'absolute', left: 28, top: 412}}>
      <MergeGraph frame={frame - 171} />
    </div>
    <div style={{position: 'absolute', top: 710, width: '100%', paddingTop: 31,
      borderTop: `2px solid ${theme.border}`, fontSize: 54, lineHeight: 1.15, letterSpacing: -1.6,
      ...appear(frame, 257, 32)}}>
      <strong>Understand the flow,</strong> don't memorize everything.
    </div>
  </Canvas>;
}
