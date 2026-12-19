import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, inOutE, lerp, rgba, tw} from './tokens';
import {Avatar, FileIcon, Heading, Laptop, Tag, ZipIcon} from './parts';

type RowProps = {
  y: number;
  name: string;
  author?: 'Ali' | 'Sara';
  color?: string;
  mark: number;
  shared: number;
  vis: number;
};

const Row: React.FC<RowProps> = ({y, name, author, color = C.muted, mark, shared, vis}) => (
  <div
    style={{
      position: 'absolute',
      left: 20,
      top: y,
      width: 556,
      height: 62,
      boxSizing: 'border-box',
      borderRadius: 12,
      background: author ? `linear-gradient(90deg, ${rgba(color, 0.2 * mark)}, rgba(255,255,255,0.04))` : 'rgba(255,255,255,0.04)',
      border: `3px solid ${rgba(C.amber, 0.9 * shared)}`,
      opacity: vis,
      transform: `translateX(${(1 - vis) * 20}px)`,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '0 16px',
    }}
  >
    {author && (
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 6,
          bottom: 6,
          width: 7,
          borderRadius: 4,
          background: color,
          opacity: mark,
        }}
      />
    )}
    <FileIcon w={24} color={author && mark > 0.5 ? color : C.muted} />
    <div style={{fontFamily: MONO, fontSize: 32, color: C.text, lineHeight: 1}}>{name}</div>
    <div style={{flex: 1}} />
    {author && (
      <Tag text={author} color={color} size={26} style={{opacity: mark, transform: `scale(${0.85 + 0.15 * mark})`}} />
    )}
  </div>
);

export const Scene4: React.FC = () => {
  const f = useCurrentFrame();

  const aliLap = tw(f, 0, 24);
  const saraAv = tw(f, 14, 50);
  const saraLap = tw(f, 40, 72);

  const aliRows = [tw(f, 24, 40), tw(f, 32, 48), tw(f, 40, 56)];
  const saraRows = [tw(f, 190, 206), tw(f, 198, 214), tw(f, 206, 222)];
  const contactRow = tw(f, 306, 326);

  // zip travel
  const zipAppear = tw(f, 100, 118);
  const travel = tw(f, 124, 190, 0, 1, inOutE);
  const arrive = tw(f, 190, 216);
  const zx = lerp(830, 1290, travel);
  const zy = 400 - 70 * Math.sin(Math.PI * travel);
  const zs = lerp(1, 0.4, arrive);
  const zo = zipAppear * (1 - arrive);

  const aliMarks = [tw(f, 240, 262), tw(f, 285, 307)];
  const saraMarks = [tw(f, 262, 284), tw(f, 306, 328)];
  const shared = tw(f, 380, 400);
  const note = tw(f, 350, 380);

  return (
    <>
      <Heading opacity={tw(f, 0, 14)}>Sara joins</Heading>

      {/* Ali's laptop */}
      <Laptop x={120} y={280} innerW={600} accent={C.orange} opacity={aliLap}>
        <Row y={20} name="index.html" author="Ali" color={C.orange} mark={aliMarks[1]} shared={shared} vis={aliRows[0]} />
        <Row y={94} name="styles.css" author="Ali" color={C.orange} mark={aliMarks[0]} shared={0} vis={aliRows[1]} />
        <Row y={168} name="package.json" mark={0} shared={0} vis={aliRows[2]} />
      </Laptop>
      <div style={{position: 'absolute', left: 120, top: 760}}>
        <Avatar who="ali" h={190} mood="happy" />
      </div>
      <div style={{position: 'absolute', left: 318, top: 850, fontFamily: SANS, fontWeight: 700, fontSize: 44, color: C.orange}}>
        Ali
      </div>

      {/* Sara's laptop */}
      <Laptop x={1168} y={280} innerW={600} accent={C.blue} opacity={saraLap} ty={(1 - saraLap) * 30}>
        <Row y={20} name="index.html" author="Sara" color={C.blue} mark={saraMarks[0]} shared={shared} vis={saraRows[0]} />
        <Row y={94} name="styles.css" mark={0} shared={0} vis={saraRows[1]} />
        <Row y={168} name="package.json" mark={0} shared={0} vis={saraRows[2]} />
        <Row y={242} name="contact.html" author="Sara" color={C.blue} mark={saraMarks[1]} shared={0} vis={contactRow} />
      </Laptop>
      <div
        style={{
          position: 'absolute',
          left: 1642 + (1 - saraAv) * 260,
          top: 760,
          opacity: saraAv,
        }}
      >
        <Avatar who="sara" h={190} mood="happy" />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 320,
          top: 850,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 44,
          color: C.blue,
          opacity: saraAv,
        }}
      >
        Sara
      </div>

      {/* packing files -> zip */}
      {[0, 1, 2].map((i) => {
        const p = tw(f, 80 + i * 8, 108 + i * 8, 0, 1, inOutE);
        const sx = 160 + 6;
        const sy = 320 + i * 74;
        const x = lerp(sx, 830 + 40, p);
        const y = lerp(sy, 400 + 50, p);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              opacity: p > 0 && p < 1 ? 1 : 0,
              transform: `scale(${1 - 0.3 * p})`,
            }}
          >
            <FileIcon w={34} color={C.text} />
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: zx - 50 * zs,
          top: zy - 65 * zs,
          opacity: zo,
          transform: `scale(${zs * (0.7 + 0.3 * zipAppear)})`,
          transformOrigin: '50% 50%',
        }}
      >
        <ZipIcon w={100} />
        <div
          style={{
            position: 'absolute',
            left: -30,
            top: 136,
            width: 160,
            textAlign: 'center',
            fontFamily: MONO,
            fontSize: 32,
            color: C.amber,
            whiteSpace: 'nowrap',
          }}
        >
          project.zip
        </div>
      </div>

      {/* independent copies */}
      <svg
        width={1920}
        height={1080}
        style={{position: 'absolute', left: 0, top: 0, opacity: note, pointerEvents: 'none'}}
      >
        <path d="M776 500 H900" stroke={C.muted} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" />
        <path d="M1020 500 H1144" stroke={C.muted} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" />
        <path d="M918 484 L1002 516 M1002 484 L918 516" stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 520,
          width: 880,
          top: 800,
          textAlign: 'center',
          fontFamily: SANS,
          opacity: note,
        }}
      >
        <div style={{fontSize: 50, fontWeight: 700, color: C.text}}>Independent copies</div>
        <div style={{fontSize: 38, color: C.amber, marginTop: 14, opacity: shared}}>index.html edited twice</div>
      </div>
    </>
  );
};
