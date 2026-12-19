import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, inOutE, lerp, mixC, popE, rgba, tw} from './tokens';
import {Avatar, FolderIcon, Heading} from './parts';

const NAMES = [
  'project-v1',
  'project-v2',
  'project-v3',
  'project-final',
  'project-final-new',
  'project-really-final',
];
const NAME_COLORS = [C.text, C.text, C.text, C.amber, C.amber, C.orange];
const START = [30, 95, 160, 225, 290, 355];
const COL_X = [120, 690, 1260];
const ROW_Y = [250, 510];
const slot = (i: number) => ({x: COL_X[i % 3], y: ROW_Y[Math.floor(i / 3)]});

const Pill: React.FC<{text: string; top: number; p: number}> = ({text, top, p}) => (
  <div
    style={{
      position: 'absolute',
      left: 1100,
      top,
      height: 56,
      padding: '0 26px',
      display: 'flex',
      alignItems: 'center',
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 40,
      color: C.amber,
      background: rgba(C.amber, 0.14),
      border: `2px solid ${rgba(C.amber, 0.75)}`,
      borderRadius: 26,
      opacity: Math.min(1, p * 2),
      transform: `translateX(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`,
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);

export const Scene3: React.FC = () => {
  const f = useCurrentFrame();

  const ring = tw(f, 175, 200);
  const q = [tw(f, 330, 348, 0, 1, popE), tw(f, 338, 356, 0, 1, popE), tw(f, 346, 364, 0, 1, popE)];
  const neq = [tw(f, 400, 418, 0, 1, popE), tw(f, 408, 426, 0, 1, popE)];
  const pill = [tw(f, 175, 200), tw(f, 330, 356), tw(f, 400, 426)];

  const filled = START.reduce((s, t) => s + tw(f, t + 16, t + 46), 0) / 6;
  const meter = filled * 0.94;
  const meterCol =
    meter < 0.56 ? mixC(meter / 0.56, C.green, C.amber) : mixC((meter - 0.56) / 0.38, C.amber, C.orange);

  return (
    <>
      <Heading opacity={tw(f, 0, 16)}>Folder hell</Heading>
      <div style={{position: 'absolute', left: 1660, top: 92}}>
        <Avatar who="ali" h={150} mood={f > 200 ? 'worried' : 'neutral'} />
      </div>

      {NAMES.map((name, i) => {
        const t0 = START[i];
        const p = tw(f, t0, t0 + 24, 0, 1, inOutE);
        const to = slot(i);
        const from = i === 0 ? {x: to.x, y: to.y + 40} : slot(i - 1);
        const x = lerp(from.x, to.x, p);
        const y = lerp(from.y, to.y, p);
        const bp = tw(f, t0 + 16, t0 + 46, 0, 12, (t) => t);
        const last = i >= 3;
        return (
          <div key={name}>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 540,
                height: 240,
                boxSizing: 'border-box',
                background: C.surface,
                border: `3px solid ${last ? rgba(NAME_COLORS[i], 0.7) : C.border}`,
                borderRadius: 24,
                opacity: Math.min(1, p * 2.2),
                transform: `scale(${1 + 0.06 * (1 - p)})`,
              }}
            >
              <div style={{position: 'absolute', left: 26, top: 24, display: 'flex', alignItems: 'center', gap: 14}}>
                <FolderIcon w={46} color={NAME_COLORS[i]} />
                <div style={{fontFamily: MONO, fontSize: 34, color: NAME_COLORS[i], lineHeight: 1}}>{name}</div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 18,
                  top: 94,
                  width: 438,
                  height: 82,
                  borderRadius: 12,
                  border: `3px solid ${rgba(C.amber, 0.75 * ring)}`,
                  boxSizing: 'border-box',
                }}
              />
              <div style={{position: 'absolute', left: 34, top: 102, display: 'flex', flexWrap: 'wrap', width: 410, gap: 10}}>
                {Array.from({length: 12}).map((_, b) => {
                  const bpp = Math.min(1, Math.max(0, bp - b));
                  return (
                    <div
                      key={b}
                      style={{
                        width: 60,
                        height: 30,
                        borderRadius: 6,
                        background: '#3b4452',
                        border: `2px solid ${C.muted}`,
                        boxSizing: 'border-box',
                        opacity: bpp,
                        transform: `scale(${0.6 + 0.4 * bpp})`,
                      }}
                    />
                  );
                })}
              </div>
              <div style={{position: 'absolute', left: 28, top: 192, fontFamily: MONO, fontSize: 32, color: C.muted, lineHeight: 1}}>
                node_modules
              </div>
              {i >= 3 && (
                <div
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: 94,
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    background: C.amber,
                    color: C.bg,
                    fontFamily: SANS,
                    fontWeight: 700,
                    fontSize: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${q[i - 3]})`,
                    opacity: Math.min(1, q[i - 3] * 2),
                  }}
                >
                  ?
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* "not equal" seams between the last three copies */}
      {[0, 1].map((k) => (
        <div
          key={k}
          style={{
            position: 'absolute',
            left: (k === 0 ? 675 : 1245) - 36,
            top: 510 + 120 - 36,
            width: 72,
            height: 72,
            borderRadius: 36,
            background: C.bg,
            border: `4px solid ${C.amber}`,
            boxSizing: 'border-box',
            color: C.amber,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${neq[k]})`,
            opacity: Math.min(1, neq[k] * 2),
          }}
        >
          ≠
        </div>
      ))}

      {/* storage meter */}
      <div style={{position: 'absolute', left: 120, top: 790, fontFamily: SANS, fontSize: 38, color: C.muted}}>
        Storage (illustrative)
      </div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 850,
          width: 700,
          height: 46,
          borderRadius: 23,
          border: `3px solid ${C.border}`,
          boxSizing: 'border-box',
          background: C.surface,
          overflow: 'hidden',
        }}
      >
        <div style={{width: `${meter * 100}%`, height: '100%', background: meterCol, borderRadius: 23}} />
      </div>

      <Pill text="Duplicated files" top={776} p={pill[0]} />
      <Pill text="Which version?" top={840} p={pill[1]} />
      <Pill text="What changed?" top={904} p={pill[2]} />
    </>
  );
};
