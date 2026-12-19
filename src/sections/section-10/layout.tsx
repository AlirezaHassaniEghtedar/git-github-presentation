import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {theme} from '../../shared/contract';

export function reveal(frame: number, start: number, end: number): CSSProperties {
  const amount = interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  return {opacity: amount, translate: `0px ${(1 - amount) * 22}px`};
}

export function Shot({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return <AbsoluteFill data-shot={id} style={{padding: theme.safe, boxSizing: 'border-box',
    backgroundImage: 'radial-gradient(ellipse at 61% 56%, #17232e 0%, #0d1117 77%)'}}>
    <h1 style={{margin: 0, fontSize: 92, lineHeight: 1.15, letterSpacing: '-0.055em'}}>{title}</h1>
    <div style={{flex: 1, marginTop: 44}}>{children}</div>
  </AbsoluteFill>;
}

export const panel: CSSProperties = {
  background: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 19,
  padding: '29px 34px', boxSizing: 'border-box',
};
export const text: CSSProperties = {fontSize: 42, lineHeight: 1.28, margin: 0};
export const note: CSSProperties = {...text, fontSize: 37, color: theme.muted};
export const mono: CSSProperties = {fontFamily: theme.mono, fontSize: 37, lineHeight: 1.22};

const icons = {
  eye: 'M7 32s10-15 25-15 25 15 25 15-10 15-25 15S7 32 7 32Zm25-8a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z',
  lock: 'M16 29h32v25H16zM22 29V18a10 10 0 0 1 20 0v11M32 38v8',
  key: 'M23 34a11 11 0 1 1 10-10l22 22-7 7-5-5-5 5-7-7 3-3z',
  file: 'M16 8h22l12 12v36H16zM38 8v13h12M24 34h18m-18 9h18',
  branch: 'M20 25v16m0 0c0-6 6-9 12-9h3c6 0 10-4 10-10v-1M20 12a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 30a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm25-33a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z',
  box: 'm12 21 20-11 20 11v23L32 55 12 44zM12 21l20 12 20-12M32 33v22M22 15l20 12',
} as const;

export function Icon({kind, color, size = 63}: {kind: keyof typeof icons; color: string; size?: number}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" fill="none"
    style={{display: 'block', flexShrink: 0}}>
    <path d={icons[kind]} stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function LineArrow({color}: {color: string}) {
  return <svg width="65" height="42" viewBox="0 0 65 42" fill="none" aria-hidden="true">
    <path d="M5 21h51m-12-11 12 11-12 11" stroke={color} strokeWidth="3"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}
