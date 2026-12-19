import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';

export const easeOut = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  easing: Easing.bezier(0.22, 1, 0.36, 1)} as const;

function Status({broken}: {broken: boolean}) {
  const color = broken ? theme.amber : theme.green;
  return <div style={{display: 'flex', alignItems: 'center', gap: 14, color, fontSize: 36}}>
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="17" cy="17" r="15" stroke={color} strokeWidth="3" />
      <path d={broken ? 'M17 9v10m0 4v2' : 'm9 17 5 5 11-11'} stroke={color}
        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {broken ? 'Project broken' : 'Project working'}
  </div>;
}

const beforeBody = ['<!doctype html>', '<html>'];
const afterBody = ['  Hello, friend!', '</body>', '</html>'];

function ColdLayout({frame}: {frame: number}) {
  const edit = interpolate(frame, [92, 121], [0, 1], easeOut);
  const changed = frame >= 121;
  const question = frame >= 143;
  const revealQuestion = interpolate(frame, [143, 179], [0, 1], easeOut);

  return <AbsoluteFill style={{
    padding: theme.safe,
    boxSizing: 'border-box',
    backgroundImage: 'radial-gradient(ellipse at 32% 52%, #1a242d 0%, #0d1117 69%)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 88,
  }}>
    <div style={{width: 874, flexShrink: 0, background: theme.surface, border: `2px solid ${theme.border}`,
      borderRadius: 22, overflow: 'hidden', boxShadow: '0 32px 80px #0005'}}>
      <div style={{height: 98, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px', borderBottom: `2px solid ${theme.border}`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, font: `40px ${theme.mono}`}}>
          <span aria-hidden="true" style={{color: theme.git}}>&lt;/&gt;</span>index.html
        </div>
        <Status broken={changed} />
      </div>
      <div style={{padding: '26px 0', font: `39px/1.2 ${theme.mono}`, whiteSpace: 'pre'}}>
        {beforeBody.map((line, index) => <CodeLine key={line} number={index + 1}>{line}</CodeLine>)}
        <CodeLine number={3} highlight={edit}>
          {'<body'}{frame >= 99 && <span style={{color: theme.amber}}>
            {' hidden'.slice(0, Math.min(7, 1 + Math.floor((frame - 99) / 3)))}
          </span>}{'>'}
        </CodeLine>
        {afterBody.map((line, index) => <CodeLine key={line} number={index + 4}>{line}</CodeLine>)}
      </div>
      <div style={{borderTop: `2px solid ${theme.border}`, padding: '24px 32px',
        background: theme.bg, display: 'flex', alignItems: 'center', gap: 28, height: 114}}>
        <span style={{fontSize: 36, color: theme.muted}}>Page sketch</span>
        {changed
          ? <span style={{fontSize: 36, color: theme.amber, borderLeft: `2px solid ${theme.border}`, paddingLeft: 28}}>Blank page</span>
          : <span style={{fontSize: 40, borderLeft: `2px solid ${theme.border}`, paddingLeft: 28}}>Hello, friend!</span>}
      </div>
    </div>
    <div style={{width: 690, paddingTop: 12}}>
      <div aria-hidden="true" style={{width: 88, height: 6, marginBottom: 38,
        background: changed ? theme.amber : theme.green}} />
      <h1 style={{margin: 0, fontSize: 100, lineHeight: 1.15, letterSpacing: '-0.065em',
        opacity: question ? revealQuestion : interpolate(frame, [125, 142], [1, 0], easeOut),
        translate: question ? `0 ${(1 - revealQuestion) * 22}px` : '0'}}>
        {question ? <>How do you<br />get back?</> : <>It worked<br />yesterday.</>}
      </h1>
    </div>
  </AbsoluteFill>;
}

function CodeLine({number, highlight = 0, children}: {
  readonly number: number;
  readonly highlight?: number;
  readonly children: React.ReactNode;
}) {
  return <div style={{display: 'flex', padding: '0 28px',
    backgroundColor: `rgba(227, 179, 65, ${highlight * 0.12})`}}>
    <span aria-hidden="true" style={{display: 'inline-block', width: 52, color: theme.muted}}>{number}</span>
    <code style={{fontFamily: 'inherit'}}>{children}</code>
  </div>;
}

export function ColdOpen() {
  return <ColdLayout frame={useCurrentFrame()} />;
}

function History() {
  const frame = useCurrentFrame();
  const rewind = interpolate(frame, [3, 43], [1200, 28], easeOut);
  const sweep = interpolate(frame, [5, 65], [0, 1], easeOut);
  const pulse = interpolate(frame, [3, 13, 37, 56], [0, 1, 1, 0], easeOut);
  const remote = interpolate(frame, [69, 149], [0, 1], easeOut);
  const remoteLabel = interpolate(frame, [120, 164], [0, 1], easeOut);
  const localLabel = interpolate(frame, [42, 76], [0, 1], easeOut);

  return <div role="img" aria-label="An orange local commit history and a parallel blue history on the shared remote."
    style={{position: 'absolute', left: theme.safe, top: 621, width: 1680, height: 318}}>
    <svg width="1680" height="318" viewBox="0 0 1680 318" fill="none" aria-hidden="true" style={{display: 'block'}}>
      <path d="M28 110H1200" pathLength="1" stroke={theme.git} strokeWidth="5" strokeLinecap="round"
        strokeDasharray="1" strokeDashoffset={sweep - 1} opacity={sweep === 0 ? 0 : 1} />
      {[28, 321, 614, 907, 1200].map((x, index) => {
        const show = interpolate(frame, [8 + (4 - index) * 8, 24 + (4 - index) * 8], [0, 1], easeOut);
        return <circle key={x} cx={x} cy="110" r={13 + show * 5} stroke={theme.git} strokeWidth="5"
          fill={theme.bg} opacity={show} />;
      })}
      <circle cx={rewind} cy="110" r="31" fill="none" stroke={theme.amber} strokeWidth="3" opacity={pulse * 0.75} />
      <path d="m-3 103-8 7 8 7m13-14-8 7 8 7"
        transform={`translate(${rewind} 0)`} stroke={theme.amber}
        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity={pulse} />
      <path d="M321 110v118m293-118v118m293-118v118m293-118v118" stroke={theme.blue}
        strokeWidth="2" strokeDasharray="5 9" opacity={remoteLabel * 0.42} />
      <path d="M321 228H1200" pathLength="1" stroke={theme.blue} strokeWidth="5" strokeLinecap="round"
        strokeDasharray="1" strokeDashoffset={1 - remote} opacity={remote === 0 ? 0 : 1} />
      {[321, 614, 907, 1200].map((x, index) => <circle key={x} cx={x} cy="228" r="16" stroke={theme.blue}
        strokeWidth="5" fill={theme.bg}
        opacity={interpolate(frame, [74 + index * 17, 94 + index * 17], [0, 1], easeOut)} />)}
    </svg>
    <span style={{position: 'absolute', top: 87, left: 1270, fontSize: 40, color: theme.git, opacity: localLabel}}>
      Local history
    </span>
    <span style={{position: 'absolute', top: 205, left: 1270, fontSize: 40, color: theme.blue, opacity: remoteLabel}}>
      Shared remote
    </span>
  </div>;
}

export function Reveal() {
  const frame = useCurrentFrame();
  const outgoing = interpolate(frame, [0, 31], [0, 1], easeOut);

  return <AbsoluteFill style={{backgroundImage: 'radial-gradient(ellipse at 40% 68%, #1c232d 0%, #0d1117 70%)'}}>
    <History />
    {frame < 31 && <AbsoluteFill aria-hidden="true" style={{opacity: 1 - outgoing,
      scale: `${1 - outgoing * 0.39} ${1 - outgoing * 0.72}`,
      translate: `${-170 * outgoing}px ${152 * outgoing}px`, transformOrigin: '36% 69%'}}>
      <ColdLayout frame={269} />
    </AbsoluteFill>}
    <Interactive.H1 name="Course title" style={{position: 'absolute', left: 120, top: 265,
      margin: 0, fontSize: 110, lineHeight: 1, letterSpacing: '-0.064em',
      opacity: interpolate(frame, [54, 108], [0, 1], easeOut),
      translate: interpolate(frame, [54, 108], ['0px 34px', '0px 0px'], easeOut)}}>
      Git <span style={{color: theme.git}}>&amp;</span> GitHub
    </Interactive.H1>
    <Interactive.P name="Course subtitle" style={{position: 'absolute', left: 127, top: 412,
      margin: 0, fontSize: 52, lineHeight: 1.2, color: theme.text,
      opacity: interpolate(frame, [93, 141], [0, 1], easeOut),
      translate: interpolate(frame, [93, 141], ['0px 24px', '0px 0px'], easeOut)}}>
      From Zero to Professional Collaboration
    </Interactive.P>
  </AbsoluteFill>;
}
