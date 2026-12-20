import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {theme} from '../../shared/contract';

const easing = Easing.bezier(0.35, 0, 0.2, 1);

export function progress(frame: number, start: number, end: number) {
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function appear(frame: number, start: number, length = 22): CSSProperties {
  const p = progress(frame, start, start + length);
  return {opacity: p, translate: `0px ${16 * (1 - p)}px`};
}

export function Canvas({shot, children}: {shot: string; children: ReactNode}) {
  return <AbsoluteFill data-shot={shot} style={{
    background: `radial-gradient(ellipse at 75% 40%, ${theme.blue}0b, transparent 68%)`,
  }}>
    <div style={{position: 'absolute', inset: theme.safe}}>{children}</div>
  </AbsoluteFill>;
}

export const heading: CSSProperties = {
  margin: 0, fontWeight: 700, fontSize: 86, lineHeight: 1.18, letterSpacing: -3.4,
};

export function Trace({d, color, amount, width = 7}: {
  d: string;
  color: string;
  amount: number;
  width?: number;
}) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round"
    pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - amount} opacity={amount === 0 ? 0 : 1} />;
}

export function Commit({x, y, color, amount, radius = 17}: {
  x: number;
  y: number;
  color: string;
  amount: number;
  radius?: number;
}) {
  return <circle cx={x} cy={y} r={amount * radius} fill={color} stroke={theme.bg}
    strokeWidth={5} opacity={amount} />;
}

// Both views use the same history: a shared base, two lines of work and one merge.
export function MergeGraph({frame, review = false}: {frame: number; review?: boolean}) {
  const main = progress(frame, 0, 52);
  const branch = progress(frame, 10, 53);
  const merge = progress(frame, 60, 86);
  const joined = progress(frame, 80, 94);
  return <svg width="720" height="198" viewBox="0 0 720 198" style={{display: 'block'}}
    role="img" aria-label="The feature branch and main branch meet in a merge commit.">
    <g fontSize="36" fontWeight="bold" textAnchor="middle">
      <text x="107" y="32" fill={theme.text} opacity={main}>{review ? 'Branch' : 'main'}</text>
      <text x="363" y="191" fill={theme.text} opacity={progress(frame, 34, 59)}>
        {review ? 'PR review' : 'feature'}
      </text>
      <text x="629" y="32" fill={theme.text} opacity={joined}>Merge</text>
    </g>
    <Trace d="M28 76H484" color={theme.green} amount={main} />
    <Trace d="M108 76C176 76 162 132 244 132H470" color={theme.git} amount={branch} />
    <Trace d="M484 76H690" color={theme.green} amount={merge} />
    <Trace d="M470 132C565 132 550 76 629 76" color={theme.git} amount={merge} />
    <Commit x={108} y={76} color={theme.green} amount={progress(frame, 7, 19)} />
    <Commit x={359} y={76} color={theme.green} amount={progress(frame, 28, 41)} />
    <Commit x={244} y={132} color={theme.git} amount={progress(frame, 24, 36)} />
    <Commit x={470} y={132} color={theme.git} amount={progress(frame, 45, 57)} />
    <circle cx="629" cy="76" r={30 * joined} fill="none" stroke={theme.green} strokeWidth="3" opacity={joined * 0.6} />
    <Commit x={629} y={76} color={theme.green} amount={joined} radius={22} />
  </svg>;
}

export function QuestionGraph({frame}: {frame: number}) {
  const tip = progress(frame, 63, 80);
  return <svg width="520" height="480" viewBox="0 0 520 480" aria-hidden="true" style={{display: 'block'}}>
    <Trace d="M89 158C89 78 154 32 248 32C345 32 407 75 407 151C407 259 248 234 248 336"
      color={theme.green} amount={progress(frame, 0, 64)} width={12} />
    <Trace d="M248 32C340 32 470 45 470 171C470 276 315 271 248 336"
      color={theme.git} amount={progress(frame, 19, 68)} width={10} />
    <Commit x={89} y={158} color={theme.green} radius={24} amount={progress(frame, 0, 12)} />
    <Commit x={248} y={32} color={theme.green} radius={24} amount={progress(frame, 21, 33)} />
    <Commit x={407} y={151} color={theme.green} radius={24} amount={progress(frame, 32, 44)} />
    <Commit x={470} y={171} color={theme.git} radius={23} amount={progress(frame, 41, 53)} />
    <Commit x={248} y={336} color={theme.green} radius={24} amount={progress(frame, 60, 70)} />
    <circle cx="248" cy="429" r={44 * tip} stroke={theme.blue} strokeWidth="3" fill={theme.blue} fillOpacity=".1" />
    <Commit x={248} y={429} color={theme.blue} radius={28} amount={tip} />
  </svg>;
}
