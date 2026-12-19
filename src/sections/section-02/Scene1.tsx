import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, inOutE, mixC, popE, tw} from './tokens';
import {Avatar, Check, FileIcon, Heading, Laptop, Site} from './parts';

const ITEMS = ['Home page', 'Services', 'Contact'];

export const Scene1: React.FC = () => {
  const f = useCurrentFrame();

  const lapIn = tw(f, 0, 30);
  const aliIn = tw(f, 4, 30);
  const clientIn = tw(f, 0, 18);

  // Brief flies from the client to Ali's side
  const fly = tw(f, 12, 52, 0, 1, inOutE);
  const briefX = 1580 + (120 - 1580) * fly;
  const briefY = 150 + (260 - 150) * fly;
  const briefS = 0.3 + 0.7 * fly;
  const briefO = tw(f, 10, 22);

  const checks = [tw(f, 135, 152), tw(f, 205, 222), tw(f, 246, 262)];

  const caret = f >= 22 && f < 92 && Math.floor(f / 14) % 2 === 0;
  const tabIn = tw(f, 18, 34);

  const success = tw(f, 252, 290);
  const badge = tw(f, 262, 290, 0, 1, popE);
  const approve = tw(f, 290, 312, 0, 1, popE);
  const approveCheck = tw(f, 298, 326);
  const approveTxt = tw(f, 312, 332);

  const head1 = 1 - tw(f, 236, 258);
  const head2 = tw(f, 246, 272);

  return (
    <>
      <Heading opacity={head1 * tw(f, 0, 20)} dy={(1 - tw(f, 0, 20)) * 20}>
        The first client project
      </Heading>
      <Heading opacity={head2} dy={(1 - head2) * 16}>
        First delivery
      </Heading>

      {/* client */}
      <div style={{position: 'absolute', left: 1610, top: 100, opacity: clientIn}}>
        <Avatar who="client" h={150} mood={success > 0.5 ? 'happy' : 'neutral'} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1470,
          top: 115,
          width: 110,
          height: 110,
          borderRadius: 55,
          background: 'rgba(86,211,100,0.16)',
          border: `4px solid ${C.green}`,
          boxSizing: 'border-box',
          transform: `scale(${approve})`,
          opacity: Math.min(1, approve * 2),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Check size={72} p={approveCheck} />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 480,
          top: 142,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 48,
          color: C.green,
          opacity: approveTxt,
          whiteSpace: 'nowrap',
        }}
      >
        Approved
      </div>

      {/* brief */}
      <div
        style={{
          position: 'absolute',
          left: briefX,
          top: briefY,
          width: 540,
          height: 340,
          boxSizing: 'border-box',
          padding: 28,
          background: C.surface,
          border: `3px solid ${C.border}`,
          borderRadius: 26,
          opacity: briefO,
          transform: `scale(${briefS})`,
          transformOrigin: '0 0',
          fontFamily: SANS,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20}}>
          <FileIcon w={34} color={C.text} />
          <div style={{fontSize: 42, fontWeight: 700}}>Client brief</div>
        </div>
        {ITEMS.map((t, i) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, height: 62, fontSize: 38}}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                boxSizing: 'border-box',
                border: `3px solid ${mixC(checks[i], C.muted, C.green)}`,
                background: `rgba(86,211,100,${0.16 * checks[i]})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Check size={30} p={checks[i]} sw={9} />
            </div>
            <div style={{color: mixC(checks[i], C.text, C.muted)}}>{t}</div>
          </div>
        ))}
      </div>

      {/* Ali */}
      <div style={{position: 'absolute', left: 130, top: 640 + (1 - aliIn) * 40, opacity: aliIn}}>
        <Avatar who="ali" h={250} mood={success > 0.5 ? 'happy' : 'neutral'} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 130,
          width: 208,
          top: 896,
          textAlign: 'center',
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 44,
          color: C.orange,
          opacity: aliIn,
        }}
      >
        Ali
      </div>

      {/* laptop */}
      <Laptop
        x={760}
        y={270}
        innerW={968}
        accent={mixC(success, C.border, C.green)}
        glow={success}
        opacity={lapIn}
        ty={(1 - lapIn) * 40}
      >
        {f < 112 && (
          <>
            <div
              style={{
                position: 'absolute',
                left: 36,
                top: 30,
                opacity: tabIn,
                fontFamily: MONO,
                fontSize: 34,
                color: C.muted,
              }}
            >
              index.html
            </div>
            {caret && (
              <div style={{position: 'absolute', left: 36, top: 92, width: 8, height: 40, background: C.text}} />
            )}
          </>
        )}
        <Site
          scale={1.21}
          page={tw(f, 88, 108)}
          nav={tw(f, 106, 132)}
          hero={tw(f, 130, 176)}
          cards={tw(f, 176, 214)}
          contact={tw(f, 214, 244)}
          border="transparent"
        />
      </Laptop>

      {/* V1 badge */}
      <div
        style={{
          position: 'absolute',
          left: 726,
          top: 232,
          padding: '8px 34px',
          borderRadius: 24,
          background: C.green,
          color: C.bg,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 80,
          lineHeight: 1.1,
          transform: `scale(${badge})`,
          opacity: Math.min(1, badge * 2),
          transformOrigin: '30% 50%',
        }}
      >
        V1
      </div>
    </>
  );
};
