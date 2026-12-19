import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, inOutE, mixC, popE, tw} from './tokens';
import {Avatar, Bubble, Heading, Site} from './parts';

const CHIPS = [
  {name: 'index.html', x: 950, bars: [100, 106, 160]},
  {name: 'styles.css', x: 1210, bars: [45, 52, 58]},
  {name: 'script.js', x: 1470, bars: [100, 108]},
];

const Magnifier: React.FC = () => (
  <svg viewBox="0 0 110 110" width={110} height={110}>
    <circle cx="44" cy="44" r="30" fill="rgba(13,17,23,0.55)" stroke={C.text} strokeWidth={8} />
    <path d="M66 66 L98 98" stroke={C.text} strokeWidth={12} strokeLinecap="round" />
  </svg>
);

export const Scene2: React.FC = () => {
  const f = useCurrentFrame();

  const bubbleDefs = [
    {t: 'Change colors', a: 15, y: 250},
    {t: 'Add a feature', a: 70, y: 370},
    {t: 'Remove this section', a: 125, y: 490},
  ];
  const dim = 1 - 0.55 * tw(f, 246, 262);

  const look = tw(f, 40, 90, 0, 1, inOutE);
  const gallery = tw(f, 95, 128);
  const cross = tw(f, 150, 162) * (1 - tw(f, 178, 190));
  const cards = 1 - tw(f, 164, 194, 0, 1, inOutE);
  const marks = {
    nav: tw(f, 40, 52) * (1 - tw(f, 92, 112)),
    hero: tw(f, 44, 56) * (1 - tw(f, 92, 112)),
    gallery: tw(f, 96, 108) * (1 - tw(f, 128, 148)),
    cards: tw(f, 150, 160) * (1 - tw(f, 176, 192)),
  };

  // Site moves into the "V2 current" slot once the dilemma starts
  const shrink = tw(f, 352, 388, 0, 1, inOutE);
  const siteL = 950 + (1390 - 950) * shrink;
  const siteT = 250 + (330 - 250) * shrink;
  const sc = 1 - 0.5 * shrink;
  const siteW = 800 * sc;

  const v2 = tw(f, 205, 235);
  const badgeLeft = siteL + siteW - 150;
  const badgeTop = siteT - 52;

  const ghost = tw(f, 358, 392);
  const mag = (() => {
    const sweep = tw(f, 285, 345, 0, 1, inOutE);
    const rise = tw(f, 345, 378, 0, 1, inOutE);
    const x = 960 + (1640 - 960) * sweep;
    const y = 815;
    const gx = 1232;
    const gy = 338;
    return {
      x: x + (gx - x) * rise,
      y: y + (gy - y) * rise,
      o: tw(f, 283, 295),
    };
  })();

  const actually = tw(f, 250, 284);
  const thought = tw(f, 300, 324, 0, 1, popE);

  return (
    <>
      <Heading opacity={tw(f, 0, 14)}>Change requests</Heading>

      {bubbleDefs.map((b) => {
        const p = tw(f, b.a, b.a + 24);
        return (
          <Bubble
            key={b.t}
            x={120}
            y={b.y}
            w={640}
            h={96}
            text={b.t}
            size={44}
            opacity={p * dim}
            dx={-60 * (1 - p)}
          />
        );
      })}
      <Bubble
        x={120}
        y={612}
        w={744}
        h={112}
        text="Actually… bring back V1."
        size={46}
        weight={700}
        border={C.amber}
        opacity={actually}
        dx={-60 * (1 - actually)}
      />

      {/* Ali */}
      <div style={{position: 'absolute', left: 120, top: 756}}>
        <Avatar who="ali" h={190} mood={f > 265 ? 'worried' : 'neutral'} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 318,
          top: 872,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 44,
          color: C.orange,
        }}
      >
        Ali
      </div>
      <div
        style={{
          position: 'absolute',
          left: 330,
          top: 758,
          width: 96,
          height: 96,
          borderRadius: 48,
          background: C.surface,
          border: `3px solid ${C.amber}`,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 64,
          color: C.amber,
          transform: `scale(${thought})`,
          opacity: Math.min(1, thought * 2),
        }}
      >
        ?
      </div>

      {/* ghost V1 slot */}
      <div
        style={{
          position: 'absolute',
          left: 930,
          top: 330,
          width: 400,
          height: 250,
          boxSizing: 'border-box',
          border: `5px dashed ${C.muted}`,
          borderRadius: 26,
          opacity: ghost,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 104,
          color: C.muted,
        }}
      >
        V1
      </div>
      <div
        style={{
          position: 'absolute',
          left: 930,
          top: 604,
          width: 420,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 40,
          color: C.amber,
          opacity: ghost,
          whiteSpace: 'nowrap',
        }}
      >
        V1 was overwritten
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1390,
          top: 604,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 40,
          color: C.text,
          opacity: ghost,
          whiteSpace: 'nowrap',
        }}
      >
        V2 is current
      </div>

      {/* site */}
      <div style={{position: 'absolute', left: siteL, top: siteT}}>
        <Site
          scale={sc}
          look={look}
          cards={cards}
          gallery={gallery}
          marks={marks}
          cross={cross}
          border={mixC(v2, C.green, C.amber)}
        />
      </div>

      {/* version badge */}
      <div
        style={{
          position: 'absolute',
          left: badgeLeft,
          top: badgeTop,
          width: 130,
          height: 84,
          borderRadius: 22,
          background: C.green,
          color: C.bg,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 66,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 1 - v2,
        }}
      >
        V1
      </div>
      <div
        style={{
          position: 'absolute',
          left: badgeLeft,
          top: badgeTop,
          width: 130,
          height: 84,
          borderRadius: 22,
          background: C.amber,
          color: C.bg,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 66,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: v2,
          transform: `scale(${0.8 + 0.2 * v2})`,
        }}
      >
        V2
      </div>

      {/* changed files */}
      {CHIPS.map((c, ci) => (
        <div
          key={c.name}
          style={{
            position: 'absolute',
            left: c.x,
            top: 790,
            width: 250,
            height: 86,
            boxSizing: 'border-box',
            background: C.surface,
            border: `3px solid ${C.border}`,
            borderRadius: 18,
            padding: '12px 18px',
            opacity: tw(f, 20 + ci * 8, 40 + ci * 8),
          }}
        >
          <div style={{fontFamily: MONO, fontSize: 32, color: C.text, lineHeight: 1}}>{c.name}</div>
          <div style={{display: 'flex', gap: 8, marginTop: 14}}>
            {c.bars.map((b, i) => (
              <div
                key={i}
                style={{
                  width: [58, 84, 46][i % 3],
                  height: 10,
                  borderRadius: 5,
                  background: C.amber,
                  opacity: tw(f, b, b + 10),
                }}
              />
            ))}
          </div>
        </div>
      ))}

      {/* magnifier */}
      <div style={{position: 'absolute', left: mag.x, top: mag.y, opacity: mag.o}}>
        <Magnifier />
      </div>
    </>
  );
};
