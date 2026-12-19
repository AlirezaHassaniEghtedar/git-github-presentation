import React from 'react';
import {C, MONO, SANS, mixC, rgba} from './tokens';

/* ------------------------------------------------------------------ */
/* Avatars                                                             */
/* ------------------------------------------------------------------ */
export type Who = 'ali' | 'sara' | 'client' | 'other';
export type Mood = 'happy' | 'neutral' | 'worried';

const LOOK: Record<Who, {body: string; hair: string}> = {
  ali: {body: C.orange, hair: '#8f2f1c'},
  sara: {body: C.blue, hair: '#2a5f9e'},
  client: {body: '#6e7681', hair: '#4d555e'},
  other: {body: '#57606a', hair: '#3d444d'},
};

export const Avatar: React.FC<{
  who: Who;
  h: number;
  mood?: Mood;
  style?: React.CSSProperties;
}> = ({who, h, mood = 'neutral', style}) => {
  const {body, hair} = LOOK[who];
  const mouth =
    mood === 'happy'
      ? 'M80 118 Q100 138 120 118'
      : mood === 'worried'
        ? 'M84 128 Q100 112 116 128'
        : 'M86 122 L114 122';
  return (
    <svg
      viewBox="0 0 200 240"
      width={(h * 200) / 240}
      height={h}
      style={{display: 'block', ...style}}
    >
      {who === 'sara' && (
        <path d="M58 86 C26 112 34 176 72 184 C60 150 62 120 72 98 Z" fill={hair} />
      )}
      <path d="M14 240 C14 178 52 154 100 154 C148 154 186 178 186 240 Z" fill={body} />
      {who === 'client' ? (
        <>
          <path d="M70 156 L100 204 L130 156 Z" fill="#f0f6fc" />
          <path d="M94 176 L106 176 L110 226 L100 236 L90 226 Z" fill={C.amber} />
        </>
      ) : (
        <path d="M72 158 L100 192 L128 158 Z" fill="#0d1117" opacity={0.28} />
      )}
      <rect x="86" y="128" width="28" height="32" rx="10" fill="#c9d1d9" />
      <ellipse cx="100" cy="92" rx="44" ry="48" fill="#e6edf3" />
      {who === 'ali' && (
        <path
          d="M54 88 C48 42 88 32 112 38 C142 40 152 68 146 92 C132 72 112 62 90 64 C72 66 60 74 54 88 Z"
          fill={hair}
        />
      )}
      {who === 'sara' && (
        <>
          <path
            d="M54 90 C48 40 90 32 114 38 C144 42 152 70 146 92 C130 70 108 62 88 64 C70 66 58 76 54 90 Z"
            fill={hair}
          />
          <circle cx="116" cy="30" r="20" fill={hair} />
        </>
      )}
      {(who === 'client' || who === 'other') && (
        <path d="M58 82 C58 46 92 40 112 44 C136 46 146 66 142 84 C124 68 84 66 58 82 Z" fill={hair} />
      )}
      <circle cx="84" cy="96" r="5.5" fill="#0d1117" />
      <circle cx="116" cy="96" r="5.5" fill="#0d1117" />
      {mood === 'worried' && (
        <>
          <path d="M72 80 L92 86" stroke="#0d1117" strokeWidth={4.5} strokeLinecap="round" />
          <path d="M128 80 L108 86" stroke="#0d1117" strokeWidth={4.5} strokeLinecap="round" />
        </>
      )}
      <path d={mouth} stroke="#0d1117" strokeWidth={5} strokeLinecap="round" fill="none" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Laptop                                                              */
/* ------------------------------------------------------------------ */
export const laptopInnerH = (innerW: number) => (innerW * 500) / 800;

export const Laptop: React.FC<{
  x: number;
  y: number;
  innerW: number;
  accent?: string;
  glow?: number;
  opacity?: number;
  ty?: number;
  children?: React.ReactNode;
}> = ({x, y, innerW, accent = C.border, glow = 0, opacity = 1, ty = 0, children}) => {
  const innerH = laptopInnerH(innerW);
  return (
    <div style={{position: 'absolute', left: x, top: y + ty, opacity}}>
      <div
        style={{
          width: innerW + 32,
          height: innerH + 32,
          boxSizing: 'border-box',
          padding: 16,
          background: C.surface,
          border: `3px solid ${accent}`,
          borderRadius: 24,
          boxShadow: glow > 0 ? `0 0 ${70 * glow}px ${rgba(C.green, 0.35 * glow)}` : undefined,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: innerW - 6,
            height: innerH - 6,
            background: C.bg,
            borderRadius: 10,
            overflow: 'hidden',
          }}
        >
          {children}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: -26,
          top: innerH + 32,
          width: innerW + 32 + 52,
          height: 22,
          background: '#21262d',
          borderRadius: '0 0 22px 22px',
          borderTop: `2px solid ${C.border}`,
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Mini website mock-up (design size 800 x 500)                         */
/* ------------------------------------------------------------------ */
export type SiteProps = {
  scale?: number;
  look?: number; // 0 = V1 look, 1 = V2 look
  page?: number; // page background reveal
  nav?: number;
  hero?: number;
  cards?: number;
  gallery?: number;
  contact?: number;
  marks?: {nav?: number; hero?: number; cards?: number; gallery?: number; contact?: number};
  cross?: number; // amber strike over cards
  border?: string;
};

const Mark: React.FC<{p?: number}> = ({p = 0}) =>
  p > 0.01 ? (
    <div
      style={{
        position: 'absolute',
        inset: -4,
        border: `4px solid ${rgba(C.amber, p)}`,
        borderRadius: 14,
        pointerEvents: 'none',
      }}
    />
  ) : null;

export const Site: React.FC<SiteProps> = ({
  scale = 1,
  look = 0,
  page = 1,
  nav = 1,
  hero = 1,
  cards = 1,
  gallery = 0,
  contact = 1,
  marks = {},
  cross = 0,
  border = C.border,
}) => {
  const bg = mixC(look, '#f6f8fa', '#1c2230');
  const ink = mixC(look, '#24292f', '#f0f6fc');
  const accent = mixC(look, '#58a6ff', '#e3b341');
  const block = mixC(look, '#d0d7de', '#2f3747');
  const soft = mixC(look, '#e6ebf0', '#262d3d');
  const radius = 10 + look * 26;
  const sect = (h: number, p: number): React.CSSProperties => ({
    position: 'relative',
    height: h * p,
    opacity: p,
    flexShrink: 0,
    overflow: 'visible',
  });
  return (
    <div
      style={{
        position: 'relative',
        width: 800,
        height: 500,
        transform: `scale(${scale})`,
        transformOrigin: '0 0',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: bg,
          opacity: page,
          borderRadius: 18,
          border: `4px solid ${border}`,
          boxSizing: 'border-box',
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          overflow: 'hidden',
        }}
      >
        <div style={sect(48, nav)}>
          <div style={{display: 'flex', alignItems: 'center', height: 48, gap: 18}}>
            <div style={{width: 96, height: 24, background: accent, borderRadius: radius / 2}} />
            <div style={{flex: 1}} />
            {[70, 60, 76].map((w, i) => (
              <div key={i} style={{width: w, height: 12, background: block, borderRadius: 6}} />
            ))}
          </div>
          <Mark p={marks.nav} />
        </div>
        <div style={sect(176, hero)}>
          <div style={{display: 'flex', gap: 24, height: 176, alignItems: 'center'}}>
            <div style={{flex: 1}}>
              <div style={{width: 360, height: 34, background: ink, borderRadius: 8, marginBottom: 16}} />
              <div style={{width: 300, height: 14, background: block, borderRadius: 7, marginBottom: 10}} />
              <div style={{width: 250, height: 14, background: block, borderRadius: 7, marginBottom: 22}} />
              <div style={{width: 150, height: 42, background: accent, borderRadius: radius}} />
            </div>
            <div
              style={{
                width: 220,
                height: 150,
                background: soft,
                borderRadius: radius,
                border: `3px solid ${block}`,
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 58,
                  top: 38,
                  width: 74,
                  height: 74,
                  background: accent,
                  opacity: 0.75,
                  borderRadius: look > 0.5 ? 12 : 37,
                }}
              />
            </div>
          </div>
          <Mark p={marks.hero} />
        </div>
        <div style={sect(124, cards)}>
          <div style={{display: 'flex', gap: 16, height: 124}}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: soft,
                  borderRadius: radius,
                  padding: 14,
                  boxSizing: 'border-box',
                }}
              >
                <div style={{width: 36, height: 36, background: accent, borderRadius: radius / 2, marginBottom: 12}} />
                <div style={{width: '80%', height: 12, background: ink, borderRadius: 6, marginBottom: 8, opacity: 0.8}} />
                <div style={{width: '55%', height: 10, background: block, borderRadius: 5}} />
              </div>
            ))}
          </div>
          {cross > 0.01 && (
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 700 124"
              preserveAspectRatio="none"
              style={{position: 'absolute', left: 0, top: 0, opacity: cross}}
            >
              <path d="M10 8 L690 116 M690 8 L10 116" stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
            </svg>
          )}
          <Mark p={marks.cards} />
        </div>
        <div style={sect(100, gallery)}>
          <div style={{display: 'flex', gap: 12, height: 100}}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: i % 2 ? accent : block,
                  opacity: i % 2 ? 0.8 : 1,
                  borderRadius: radius,
                }}
              />
            ))}
          </div>
          <Mark p={marks.gallery} />
        </div>
        <div style={sect(56, contact)}>
          <div
            style={{
              height: 56,
              borderRadius: radius,
              background: soft,
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              gap: 16,
            }}
          >
            <div style={{width: 160, height: 14, background: ink, borderRadius: 7, opacity: 0.8}} />
            <div style={{flex: 1}} />
            <div style={{width: 110, height: 30, background: accent, borderRadius: radius / 1.5}} />
          </div>
          <Mark p={marks.contact} />
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Small icons / chips                                                  */
/* ------------------------------------------------------------------ */
export const FolderIcon: React.FC<{w: number; color?: string; fill?: string}> = ({
  w,
  color = C.muted,
  fill = 'none',
}) => (
  <svg viewBox="0 0 64 52" width={w} height={(w * 52) / 64} style={{display: 'block'}}>
    <path
      d="M4 10 a6 6 0 0 1 6-6 h16 l8 8 h20 a6 6 0 0 1 6 6 v26 a6 6 0 0 1 -6 6 H10 a6 6 0 0 1 -6-6z"
      fill={fill}
      stroke={color}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </svg>
);

export const FileIcon: React.FC<{w: number; color?: string}> = ({w, color = C.muted}) => (
  <svg viewBox="0 0 44 54" width={w} height={(w * 54) / 44} style={{display: 'block'}}>
    <path
      d="M6 4 H26 L38 16 V48 a2 2 0 0 1 -2 2 H8 a2 2 0 0 1 -2 -2z"
      fill="none"
      stroke={color}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <path d="M26 4 V16 H38" fill="none" stroke={color} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

export const ZipIcon: React.FC<{w: number}> = ({w}) => (
  <svg viewBox="0 0 100 130" width={w} height={(w * 130) / 100} style={{display: 'block'}}>
    <path
      d="M8 6 H64 L92 34 V118 a6 6 0 0 1 -6 6 H14 a6 6 0 0 1 -6 -6z"
      fill={C.surface}
      stroke={C.amber}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path d="M64 6 V34 H92" fill="none" stroke={C.amber} strokeWidth={5} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} x={i % 2 ? 44 : 52} y={16 + i * 12} width={14} height={8} rx={2} fill={C.amber} />
    ))}
    <rect x={44} y={100} width={22} height={16} rx={4} fill="none" stroke={C.amber} strokeWidth={4} />
  </svg>
);

export const Tag: React.FC<{
  text: string;
  color: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({text, color, size = 32, style}) => (
  <div
    style={{
      display: 'inline-block',
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      padding: `${size * 0.3}px ${size * 0.5}px`,
      color,
      background: rgba(color, 0.16),
      border: `2px solid ${rgba(color, 0.7)}`,
      borderRadius: size,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {text}
  </div>
);

export const Heading: React.FC<{
  children: React.ReactNode;
  opacity?: number;
  dy?: number;
  color?: string;
}> = ({children, opacity = 1, dy = 0, color = C.text}) => (
  <div
    style={{
      position: 'absolute',
      left: 120,
      top: 104 + dy,
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 76,
      letterSpacing: -1.5,
      lineHeight: 1.1,
      color,
      opacity,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

export const Check: React.FC<{size: number; p: number; color?: string; sw?: number}> = ({
  size,
  p,
  color = C.green,
  sw = 7,
}) => (
  <svg viewBox="0 0 64 64" width={size} height={size} style={{display: 'block'}}>
    <path
      d="M14 34 L27 47 L51 17"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - p}
    />
  </svg>
);

export const Bubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  size: number;
  border?: string;
  opacity?: number;
  dx?: number;
  weight?: number;
}> = ({x, y, w, h, text, size, border = C.border, opacity = 1, dx = 0, weight = 400}) => (
  <div
    style={{
      position: 'absolute',
      left: x + dx,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '0 26px',
      background: C.surface,
      border: `3px solid ${border}`,
      borderRadius: 30,
      opacity,
      fontFamily: SANS,
      fontSize: size,
      fontWeight: weight,
      color: C.text,
      whiteSpace: 'nowrap',
    }}
  >
    <div style={{width: 38, height: 38, borderRadius: 19, background: '#6e7681', flexShrink: 0 }} />
    {text}
  </div>
);

export const MonoText: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({children, size = 32, color = C.text, style}) => (
  <div
    style={{
      fontFamily: MONO,
      fontSize: size,
      color,
      whiteSpace: 'nowrap',
      lineHeight: 1,
      ...style,
    }}
  >
    {children}
  </div>
);
