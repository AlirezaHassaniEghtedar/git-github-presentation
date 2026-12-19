import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {theme} from '../../shared/contract';

const easeOut = {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  easing: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

export function move(frame: number, start: number, end: number) {
  return interpolate(frame, [start, end], [0, 1], easeOut);
}

export function enter(frame: number, start: number, end: number): CSSProperties {
  const amount = move(frame, start, end);
  return {opacity: amount, translate: `0px ${(1 - amount) * 20}px`};
}

export function Shot({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return <AbsoluteFill data-shot={id} style={{padding: theme.safe, boxSizing: 'border-box',
    backgroundImage: 'radial-gradient(ellipse at 54% 55%, #172635 0%, #0d1117 73%)'}}>
    <h1 style={{margin: 0, fontSize: 94, lineHeight: 1.14, letterSpacing: '-0.055em'}}>{title}</h1>
    <div style={{flex: 1, marginTop: 49}}>{children}</div>
  </AbsoluteFill>;
}

export const label: CSSProperties = {fontSize: 42, lineHeight: 1.22, margin: 0};
export const note: CSSProperties = {...label, fontSize: 37, color: theme.muted};
export const mono: CSSProperties = {font: `37px/1.26 ${theme.mono}`};
export const panel: CSSProperties = {
  background: theme.surface, border: `2px solid ${theme.border}`,
  boxSizing: 'border-box', borderRadius: 18, padding: '25px 26px',
};

const icons = {
  issue: 'M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48Zm0 12v15m0 6v3',
  board: 'M8 13h48v38H8zM24 13v38m16-38v38M13 22h6m10 0h6m10 0h6m-38 8h6m10 0h6',
  discuss: 'M10 12h44v30H30l-14 9v-9h-6zM20 23h24m-24 9h17',
  code: 'm22 20-14 12 14 12m20-24 14 12-14 12m-6-29-8 34',
  workflow: 'M10 9h14v14H10zm30 31h14v14H40zM17 23v24h23m-7-7 7 7-7 7',
  deploy: 'M32 9v30m-11-19L32 9l11 11M12 39v12h40V39',
  tag: 'M10 12h20l23 23-19 19-24-24zM21 21h2v2h-2z',
  release: 'm10 22 22-11 22 11v23L32 56 10 45zM10 22l22 11 22-11M32 33v23',
  file: 'M16 8h22l12 12v36H16zM38 8v13h12M24 34h18m-18 9h18',
  repo: 'M12 11h35a4 4 0 0 1 4 4v33H18a6 6 0 0 0 0 12h33M12 11v43M23 22h18m-18 8h18',
  commit: 'M9 32h13m20 0h13m-23-10a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
  shield: 'm32 8 20 9v15c0 12-8 19-20 24-12-5-20-12-20-24V17zM22 32l7 7 13-14',
} as const;

export function Icon({kind, color, size = 52}: {kind: keyof typeof icons; color: string; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true"
    style={{display: 'block', flexShrink: 0}}>
    <path d={icons[kind]} stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function Arrow({color = theme.blue, amount = 1, dashed = false}: {
  color?: string; amount?: number; dashed?: boolean;
}) {
  return <svg width="82" height="42" viewBox="0 0 82 42" fill="none" aria-hidden="true"
    style={{display: 'block', opacity: amount > 0 ? 1 : 0}}>
    <path d="M6 21h62" stroke={color} strokeWidth="3" strokeLinecap="round"
      strokeDasharray={dashed ? '5 8' : undefined} />
    <path d="m61 11 14 10-14 10" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {amount > 0 && amount < 1 && <circle cx={7 + amount * 61} cy="21" r="7" fill={color} />}
  </svg>;
}
