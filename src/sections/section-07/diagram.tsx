import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {theme} from '../../shared/contract';

export const sampleUrl = 'https://github.com/YOUR-USERNAME/hello-friend.git';

export function progress(frame: number, start: number, end: number) {
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
}

export function enter(frame: number, start: number, end: number): CSSProperties {
  const amount = progress(frame, start, end);
  return {opacity: amount, translate: `0px ${(1 - amount) * 22}px`};
}

export function Shot({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return <AbsoluteFill data-shot={id} style={{padding: theme.safe, boxSizing: 'border-box',
    backgroundImage: 'radial-gradient(ellipse at 74% 50%, #182535 0%, #0d1117 78%)'}}>
    <h1 style={{margin: 0, fontSize: 90, lineHeight: 1.12, letterSpacing: '-0.055em'}}>{title}</h1>
    <div style={{position: 'relative', flex: 1, marginTop: 36}}>{children}</div>
  </AbsoluteFill>;
}

export const panel: CSSProperties = {
  border: `2px solid ${theme.border}`,
  borderRadius: 18,
  backgroundColor: theme.surface,
  padding: '23px 30px',
};

export const label: CSSProperties = {fontSize: 40, lineHeight: 1.2, margin: 0};
export const mono: CSSProperties = {fontFamily: theme.mono, fontSize: 36, lineHeight: 1.24};

const paths = {
  laptop: 'M12 13h40v29H12zM5 48h54l-5 7H10z',
  server: 'M11 10h42v20H11zM11 34h42v20H11zM18 20h3m-3 24h3m8-24h17m-17 24h17',
  file: 'M16 8h22l12 12v36H16zM38 8v13h12M24 34h18m-18 9h18',
  lock: 'M16 29h32v27H16zM22 29V19a10 10 0 0 1 20 0v10M32 40v7',
  key: 'M27 36a12 12 0 1 1 9-9l19 19-7 7-6-6-5 5-7-7 3-3z',
} as const;

export function Icon({kind, color}: {kind: keyof typeof paths; color: string}) {
  return <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true"
    style={{display: 'block', flexShrink: 0}}>
    <path d={paths[kind]} stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function Machine({kind, color, children}: {kind: 'laptop' | 'server'; color: string; children: ReactNode}) {
  return <div style={{display: 'flex', alignItems: 'center', gap: 16, ...label, color}}>
    <Icon kind={kind} color={color} />
    <strong>{children}</strong>
  </div>;
}

export function Commits({nodes, color}: {nodes: readonly string[]; color: string}) {
  return <div style={{display: 'flex', alignItems: 'center', color, margin: '18px 0', minHeight: 43}}>
    {nodes.map((node, index) => <div key={node} style={{display: 'flex', alignItems: 'center'}}>
      {index > 0 && <span aria-hidden="true" style={{display: 'block', width: 33, height: 3, background: color}} />}
      <span style={{...mono, width: 45, height: 45, display: 'grid', placeItems: 'center',
        border: `2px solid ${color}`, borderRadius: '50%', background: theme.bg, fontSize: 32}}>{node}</span>
    </div>)}
  </div>;
}

export function Arrow({direction, color, amount = 1, width = 176, packet = false}: {
  direction: 'left' | 'right'; color: string; amount?: number; width?: number; packet?: boolean;
}) {
  return <svg width={width} height="54" viewBox="0 0 176 54" fill="none" aria-hidden="true">
    <g transform={direction === 'left' ? 'translate(176 0) scale(-1 1)' : undefined}>
      <path d="M9 27h155m-15-13 15 13-15 13" stroke={color} strokeWidth="3.5" strokeLinecap="round"
        strokeLinejoin="round" opacity={amount > 0 ? 1 : 0} />
      {packet && amount > 0 && amount < 1 && <circle cx={12 + 146 * amount} cy="27" r="10"
        fill={color} stroke={theme.bg} strokeWidth="3" />}
    </g>
  </svg>;
}
