import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, pr, tint} from './tokens';
import {Arrow, Heading, PathLine, Svg} from './ui';

// Scene 3 (local frame 0 = global 930). Pause at local 450.
const CX = {c1: 150, c2: 720};
const CW = 470;
const CY = 320;
const CH = 200;
const BY = 660;
const BH = 150;
const BW = 350;
const BX = {a: 150, r: 560, b: 970};

const Avatar: React.FC = () => (
  <div
    style={{
      width: 40,
      height: 40,
      borderRadius: 20,
      background: C.orange,
      color: C.bg,
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 26,
      lineHeight: '40px',
      textAlign: 'center',
    }}
  >
    A
  </div>
);

const CommitCard: React.FC<{x: number; id: string; hash: string; msg: string; o: number; glow?: number}> = ({
  x,
  id,
  hash,
  msg,
  o,
  glow = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: CY + (1 - o) * 16,
      width: CW,
      height: CH,
      boxSizing: 'border-box',
      padding: '20px 24px',
      borderRadius: 18,
      border: `2px solid ${C.green}`,
      background: C.surface,
      opacity: o,
      boxShadow: `0 0 ${30 + 20 * glow}px ${tint(C.green, 0.16 + 0.2 * glow)}`,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52}}>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, color: C.green}}>{id}</div>
      <div style={{fontFamily: MONO, fontSize: 34, color: C.muted}}>{hash}</div>
    </div>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 48, marginTop: 10}}>
      <Avatar />
      <div style={{fontFamily: SANS, fontSize: 34, color: C.text}}>Ali</div>
      <div style={{fontFamily: MONO, fontSize: 30, color: C.muted, marginLeft: 8}}>YYYY-MM-DD</div>
    </div>
    <div style={{marginTop: 12, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: C.text, whiteSpace: 'nowrap'}}>{msg}</div>
  </div>
);

const Blob: React.FC<{x: number; name: string; text: string; o: number; color?: string; glow?: number; dim?: boolean}> = ({
  x,
  name,
  text,
  o,
  color = C.muted,
  glow = 0,
  dim,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: BY + (1 - o) * 14,
      width: BW,
      height: BH,
      boxSizing: 'border-box',
      padding: '18px 20px',
      borderRadius: 16,
      border: `2px solid ${color}`,
      background: C.surface,
      opacity: o,
      boxShadow: glow > 0.01 ? `0 0 ${40 * glow}px ${tint(C.amber, 0.4 * glow)}` : 'none',
    }}
  >
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text, height: 40}}>{name}</div>
    <div
      style={{
        marginTop: 12,
        height: 56,
        lineHeight: '56px',
        padding: '0 14px',
        boxSizing: 'border-box',
        borderRadius: 10,
        background: C.bg,
        fontFamily: MONO,
        fontSize: 32,
        color: dim ? C.muted : C.text,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  </div>
);

const Ref: React.FC<{x: number; y: number; w: number; text: string; color: string; o: number}> = ({x, y, w, text, color, o}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y + (1 - o) * 10,
      width: w,
      height: 60,
      boxSizing: 'border-box',
      lineHeight: '56px',
      textAlign: 'center',
      borderRadius: 30,
      border: `2px solid ${color}`,
      background: tint(color, 0.14),
      fontFamily: MONO,
      fontWeight: 700,
      fontSize: 40,
      color: C.text,
      opacity: o,
    }}
  >
    {text}
  </div>
);

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const ym = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${ym}, ${x2} ${ym}, ${x2} ${y2}`;
};

export const SnapshotScene: React.FC = () => {
  const f = useCurrentFrame();

  const boxO = pr(f, 6, 24);
  const c1O = pr(f, 30, 30);
  const aO = pr(f, 60, 26);
  const rO = pr(f, 70, 26);
  const l1a = pr(f, 72, 26);
  const l1r = pr(f, 82, 26);
  const c2O = pr(f, 130, 30);
  const parent = pr(f, 150, 26);
  const bO = pr(f, 185, 26);
  const l2b = pr(f, 200, 26);
  const l2r = pr(f, 215, 30);
  const shared = pr(f, 245, 20) * (1 - pr(f, 285, 25) * 0.55);
  const sharedLbl = pr(f, 255, 22);
  const rightTxt = pr(f, 300, 30);
  const mainO = pr(f, 345, 22);
  const mainArrow = pr(f, 350, 22);
  const headO = pr(f, 385, 22);
  const headArrow = pr(f, 390, 20);

  return (
    <>
      <Heading text="Snapshots and HEAD" f={f} start={0} />

      {/* .git container */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 240,
          width: 1680,
          height: 660,
          boxSizing: 'border-box',
          borderRadius: 24,
          border: `2px solid ${tint(C.orange, 0.55)}`,
          background: 'rgba(22,27,34,0.45)',
          opacity: boxO,
        }}
      >
        <div style={{position: 'absolute', left: 30, top: 18, fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.orange}}>
          .git
          <span style={{fontFamily: SANS, fontWeight: 400, color: C.muted, marginLeft: 18, fontSize: 32}}>objects + history</span>
        </div>
        <div style={{position: 'absolute', right: 30, bottom: 18, fontFamily: SANS, fontSize: 30, color: C.muted}}>sample values</div>
      </div>

      <Svg>
        {/* commit -> objects */}
        <PathLine d={curve(330, CY + CH, BX.a + BW / 2, BY)} t={l1a} color={C.muted} width={3} head={{x: BX.a + BW / 2, y: BY, ang: 90}} />
        <PathLine d={curve(450, CY + CH, 650, BY)} t={l1r} color={C.muted} width={3} head={{x: 650, y: BY, ang: 90}} />
        <PathLine d={curve(870, CY + CH, 820, BY)} t={l2r} color={shared > 0.3 ? C.amber : C.muted} width={3 + 2 * shared} head={{x: 820, y: BY, ang: 90}} />
        <PathLine d={curve(1020, CY + CH, BX.b + BW / 2, BY)} t={l2b} color={C.muted} width={3} head={{x: BX.b + BW / 2, y: BY, ang: 90}} />
        {/* C2 -> C1 (parent) */}
        <Arrow x1={CX.c2} y1={CY + CH / 2} x2={CX.c1 + CW + 6} y2={CY + CH / 2} t={parent} color={C.green} width={5} />
        {/* main -> C2, HEAD -> main */}
        <Arrow x1={1300} y1={CY + CH / 2} x2={CX.c2 + CW + 6} y2={CY + CH / 2} t={mainArrow} color={C.green} width={5} />
        <Arrow x1={1400} y1={336} x2={1400} y2={CY + CH / 2 - 36} t={headArrow} color={C.amber} width={5} />
      </Svg>

      <CommitCard x={CX.c1} id="C1" hash="a1b2c3d" msg="Add greeting page" o={c1O} />
      <CommitCard x={CX.c2} id="C2" hash="e4f5a6b" msg="Update greeting to Git" o={c2O} />

      <Blob x={BX.a} name="index.html" text="Hello, friend!" o={aO} />
      <Blob x={BX.r} name="README.md" text="(unchanged)" o={rO} color={shared > 0.3 ? C.amber : C.muted} glow={shared} dim />
      <Blob x={BX.b} name="index.html" text="Hello, Git!" o={bO} />

      <div
        style={{
          position: 'absolute',
          left: BX.r - 60,
          top: BY + BH + 18,
          width: BW + 120,
          textAlign: 'center',
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 34,
          color: C.amber,
          opacity: sharedLbl,
          whiteSpace: 'nowrap',
        }}
      >
        shared by C1 and C2
      </div>

      <div
        style={{
          position: 'absolute',
          left: 1380,
          top: 640,
          width: 390,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 40,
          lineHeight: '52px',
          color: C.text,
          opacity: rightTxt,
          transform: `translateY(${(1 - rightTxt) * 12}px)`,
        }}
      >
        Each commit points to a full snapshot.
      </div>

      {/* refs */}
      <Ref x={1300} y={CY + CH / 2 - 30} w={200} text="main" color={C.green} o={mainO} />
      <Ref x={1300} y={276} w={200} text="HEAD" color={C.amber} o={headO} />
      <div
        style={{
          position: 'absolute',
          left: 1520,
          top: 286,
          fontFamily: SANS,
          fontSize: 32,
          color: C.muted,
          opacity: headO,
          whiteSpace: 'nowrap',
        }}
      >
        you are here
      </div>
    </>
  );
};
