import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, inOutE, lerp, popE, rgba, tw} from './tokens';
import {Avatar, FolderIcon, Heading, Tag, ZipIcon} from './parts';

type Kind = 'ali' | 'sara' | 'both' | 'none';
const KC: Record<Kind, string> = {ali: C.orange, sara: C.blue, both: C.amber, none: C.muted};

const ALI_LINES: {t: string; k: Kind}[] = [
  {t: '<h1>Studio</h1>', k: 'none'},
  {t: '<p>Fast websites</p>', k: 'ali'},
  {t: '<a href="work">Projects</a>', k: 'both'},
  {t: '<a href="about">About</a>', k: 'none'},
  {t: '<footer>Hello</footer>', k: 'none'},
];
const SARA_LINES: {t: string; k: Kind}[] = [
  {t: '<h1>Studio</h1>', k: 'none'},
  {t: '<p>Websites for clients</p>', k: 'none'},
  {t: '<a href="work">Portfolio</a>', k: 'both'},
  {t: '<a href="about">About</a>', k: 'none'},
  {t: '<a href="contact">Contact</a>', k: 'sara'},
];

const ROW_TOP = 340;
const ROW_STEP = 66;
const rowCenter = (i: number) => ROW_TOP + i * ROW_STEP + 30;

const Panel: React.FC<{
  x: number;
  who: 'ali' | 'sara';
  lines: {t: string; k: Kind}[];
  tint: number[];
  lost: number[];
  vis: number;
}> = ({x, who, lines, tint, lost, vis}) => {
  const col = who === 'ali' ? C.orange : C.blue;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: 250 + (1 - vis) * 30,
        width: 780,
        height: 434,
        boxSizing: 'border-box',
        background: C.surface,
        border: `3px solid ${col}`,
        borderRadius: 26,
        opacity: vis,
        overflow: 'hidden',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 80, padding: '0 22px', borderBottom: `2px solid ${C.border}`}}>
        <div style={{width: 52, height: 62, overflow: 'hidden'}}>
          <Avatar who={who} h={62} mood="neutral" />
        </div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 42, color: col}}>{who === 'ali' ? 'Ali' : 'Sara'}</div>
        <div style={{flex: 1}} />
        <div style={{fontFamily: MONO, fontSize: 32, color: C.muted}}>index.html</div>
      </div>
      {lines.map((ln, i) => {
        const c = KC[ln.k];
        const tp = ln.k === 'none' ? 0 : tint[i];
        const lo = ln.k === 'none' ? 0 : lost[i];
        const isLost = lo > 0.5;
        const chip = ln.k === 'none' ? null : isLost ? 'lost' : ln.k === 'ali' ? 'Ali' : ln.k === 'sara' ? 'Sara' : 'Both';
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: ROW_TOP - 250 + i * ROW_STEP - 3,
              height: 60,
              background: rgba(c, 0.18 * tp),
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 7, background: c, opacity: tp}} />
            <div style={{width: 64, textAlign: 'right', fontFamily: MONO, fontSize: 30, color: C.muted}}>{i + 1}</div>
            <div
              style={{
                position: 'relative',
                marginLeft: 22,
                fontFamily: MONO,
                fontSize: 34,
                color: C.text,
                opacity: 1 - 0.55 * lo,
                whiteSpace: 'nowrap',
              }}
            >
              {ln.t}
              <div
                style={{
                  position: 'absolute',
                  left: -4,
                  top: 16,
                  width: (ln.t.length * 18.7 + 8) * lo,
                  height: 4,
                  background: C.text,
                }}
              />
            </div>
            <div style={{flex: 1}} />
            {chip && (
              <div style={{marginRight: 18, opacity: tp}}>
                <Tag text={chip} color={isLost ? C.amber : c} size={28} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const Arrow: React.FC<{p: number; dir: 1 | -1; y: number}> = ({p, dir, y}) => (
  <svg
    width={150}
    height={100}
    viewBox="0 0 150 100"
    style={{position: 'absolute', left: 885, top: y - 50, opacity: Math.min(1, p * 2)}}
  >
    <g transform={dir === -1 ? 'translate(150,0) scale(-1,1)' : undefined}>
      <path
        d="M10 50 H110"
        stroke={C.amber}
        strokeWidth={12}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
      <path d="M96 20 L136 50 L96 80" fill="none" stroke={C.amber} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
    </g>
  </svg>
);

const RING = [
  {x: 960, y: 300, who: 'other' as const},
  {x: 451, y: 372, who: 'other' as const},
  {x: 1469, y: 372, who: 'other' as const},
  {x: 451, y: 718, who: 'other' as const},
  {x: 1469, y: 718, who: 'other' as const},
  {x: 960, y: 790, who: 'other' as const},
  {x: 240, y: 545, who: 'ali' as const},
  {x: 1680, y: 545, who: 'sara' as const},
];
const EDGES: [number, number][] = [
  [6, 1], [6, 3], [6, 7], [7, 2], [7, 4], [1, 0], [0, 2], [3, 5], [5, 4],
  [1, 5], [2, 5], [0, 3], [4, 0], [6, 0], [7, 5], [1, 4],
];

const MERGE_ARROWS: [number, number][] = [
  [0, 0], [1, 0], [1, 2], [2, 2], [2, 1], [2, 3], [3, 3], [3, 2], [4, 4], [4, 3], [0, 1],
];

export const Scene5: React.FC = () => {
  const f = useCurrentFrame();

  // zip returns
  const travel = tw(f, 0, 56, 0, 1, inOutE);
  const zx = lerp(1540, 380, travel);
  const zy = 540 - 120 * Math.sin(Math.PI * travel);
  const zipO = 1 - tw(f, 60, 82);
  const bigAv = 1 - tw(f, 50, 76);

  const panels = tw(f, 66, 104);
  const tints = [0, 1, 2, 3, 4].map((i) => tw(f, 112 + i * 6, 134 + i * 6));
  const aliTint = [0, tints[1], tints[2], 0, 0];
  const saraTint = [0, 0, tints[2], 0, tints[4]];

  // overwrite scenario
  const ow = tw(f, 152, 176) * (1 - tw(f, 222, 236));
  const owArrow = tw(f, 152, 180);
  const owLost = ow;
  // keep Ali's folder scenario
  const keep = tw(f, 240, 264) * (1 - tw(f, 304, 316));
  const keepArrow = tw(f, 240, 268);

  const aliLost = [0, owLost, owLost, 0, 0];
  const saraLost = [0, 0, keep, 0, keep];

  // manual merge
  const warn = tw(f, 330, 352, 0, 1, popE);
  const merge = MERGE_ARROWS.map((_, i) => tw(f, 316 + i * 6, 336 + i * 6));

  // zoom out
  const z = tw(f, 392, 442, 0, 1, inOutE);
  const scale = lerp(1, 0.45, z);
  const ty = lerp(0, 78, z);

  const cap = (a: number, b: number, c2: number, d: number) => tw(f, a, b) * (1 - tw(f, c2, d));
  const caps = [
    {t: 'Two copies of the same project', o: cap(108, 126, 146, 158)},
    {t: 'Use Sara’s folder: Ali’s work is lost', o: cap(158, 176, 226, 238)},
    {t: 'Keep Ali’s folder: Sara’s work is lost', o: cap(244, 262, 304, 316)},
    {t: 'Merge by hand: copy line by line', o: cap(318, 336, 384, 396)},
    {t: 'More people. More copies. More merges.', o: tw(f, 430, 452)},
  ];
  const warnLabel = cap(344, 362, 384, 396);

  return (
    <>
      <Heading opacity={tw(f, 0, 14)}>The impossible merge</Heading>

      {/* zip returning */}
      <div style={{position: 'absolute', left: 160, top: 400, opacity: bigAv}}>
        <Avatar who="ali" h={220} mood="happy" />
      </div>
      <div style={{position: 'absolute', left: 1580, top: 400, opacity: bigAv}}>
        <Avatar who="sara" h={220} mood="happy" />
      </div>
      <div
        style={{
          position: 'absolute',
          left: zx - 50,
          top: zy - 65,
          opacity: zipO,
          transform: `scale(${1 + 0.25 * tw(f, 52, 62)})`,
        }}
      >
        <ZipIcon w={100} />
        <div style={{position: 'absolute', left: -30, top: 136, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 32, color: C.amber}}>
          project.zip
        </div>
      </div>

      {/* contributor web */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {EDGES.map(([a, b], i) => {
          const A = RING[a];
          const B = RING[b];
          const mx = (A.x + B.x) / 2 + (960 - (A.x + B.x) / 2) * 0.25;
          const my = (A.y + B.y) / 2 + (545 - (A.y + B.y) / 2) * 0.25 + (i % 2 ? 30 : -30);
          const p = tw(f, 410 + i * 2.5, 440 + i * 2.5);
          return (
            <path
              key={i}
              d={`M${A.x} ${A.y} Q${mx} ${my} ${B.x} ${B.y}`}
              fill="none"
              stroke={i % 3 === 0 ? C.amber : C.muted}
              strokeWidth={3}
              opacity={0.65}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - p}
            />
          );
        })}
      </svg>
      {/* compare group (zooms out) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${ty}px) scale(${scale})`,
          transformOrigin: '960px 467px',
        }}
      >
        <Panel x={120} who="ali" lines={ALI_LINES} tint={aliTint} lost={aliLost} vis={panels} />
        <Panel x={1020} who="sara" lines={SARA_LINES} tint={saraTint} lost={saraLost} vis={panels} />

        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M902 ${rowCenter(i)} H1018`}
              stroke={C.border}
              strokeWidth={3}
              strokeDasharray="6 8"
              opacity={tw(f, 90 + i * 4, 110 + i * 4) * (1 - 0.6 * tw(f, 316, 330))}
            />
          ))}
          {MERGE_ARROWS.map(([a, b], i) => {
            const y1 = rowCenter(a);
            const y2 = rowCenter(b);
            return (
              <g key={i} opacity={merge[i]}>
                <path
                  d={`M904 ${y1} C950 ${y1} 970 ${y2} 1012 ${y2}`}
                  fill="none"
                  stroke={C.amber}
                  strokeWidth={4}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - merge[i]}
                />
                <path d={`M1000 ${y2 - 8} L1014 ${y2} L1000 ${y2 + 8}`} fill="none" stroke={C.amber} strokeWidth={4} strokeLinecap="round" opacity={merge[i] > 0.95 ? 1 : 0} />
              </g>
            );
          })}
        </svg>

        <Arrow p={owArrow * (1 - tw(f, 222, 236))} dir={-1} y={467} />
        <Arrow p={keepArrow * (1 - tw(f, 304, 316))} dir={1} y={467} />

        <svg
          width={110}
          height={100}
          viewBox="0 0 110 100"
          style={{
            position: 'absolute',
            left: 905,
            top: rowCenter(2) - 50,
            transform: `scale(${warn})`,
            transformOrigin: '50% 50%',
            opacity: Math.min(1, warn * 2),
          }}
        >
          <path d="M55 6 L104 92 H6 Z" fill={C.amber} stroke={C.bg} strokeWidth={6} strokeLinejoin="round" />
          <path d="M55 36 V62" stroke={C.bg} strokeWidth={10} strokeLinecap="round" />
          <circle cx="55" cy="77" r="6" fill={C.bg} />
        </svg>
      </div>

      {/* captions */}
      {caps.map((c, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 120,
            right: 120,
            top: i === 4 ? 872 : 724,
            textAlign: 'center',
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 52,
            color: i === 4 ? C.text : i === 0 ? C.muted : C.text,
            opacity: c.o,
            whiteSpace: 'nowrap',
          }}
        >
          {c.t}
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 800,
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 44,
          color: C.amber,
          opacity: warnLabel,
        }}
      >
        Both changed this line
      </div>

      {RING.map((n, i) => {
        const p = tw(f, 396 + i * 4, 424 + i * 4);
        return (
          <div key={i} style={{position: 'absolute', left: n.x - 42, top: n.y - 50, opacity: p, transform: `scale(${0.6 + 0.4 * p})`}}>
            <Avatar who={n.who} h={100} mood="worried" />
            <div style={{position: 'absolute', left: 64, top: 56}}>
              <FolderIcon w={46} color={n.who === 'ali' ? C.orange : n.who === 'sara' ? C.blue : C.muted} fill={C.bg} />
            </div>
          </div>
        );
      })}
    </>
  );
};
