import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, SANS, ZW, ZX, easeInOut, lerp, pr, tint} from './tokens';
import {Arrow, CmdPill, FILE_W, FileCard, Heading, PathLine, Svg, Zone} from './ui';

// Scene 5 (local frame 0 = global 1830). Pause at local 480.
const ZY = 240;
const ZH = 320;
const CARD_Y = 362;
const CARD_H = 144;
const ARROW_Y = CARD_Y + CARD_H / 2; // 434
const cx = (i: number) => ZX[i] + ZW / 2;
const cardX = (i: number) => ZX[i] + (ZW - FILE_W) / 2;
const CHIP_Y = 372;
const CHIP_W = 140;
const CHIP_H = 96;
const C1X = ZX[2] + 30;
const C2X = ZX[2] + ZW - 30 - CHIP_W;

const BRACKET_Y = 604;

const bracket = (ax: number, bx: number) => `M ${ax} ${ZY + ZH + 10} V ${BRACKET_Y} H ${bx} V ${ZY + ZH + 10}`;

const Chip: React.FC<{x: number; id: string; o: number; scale?: number}> = ({x, id, o, scale = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: CHIP_Y + (1 - o) * 12,
      width: CHIP_W,
      height: CHIP_H,
      boxSizing: 'border-box',
      borderRadius: 16,
      border: `2px solid ${C.green}`,
      background: C.surface,
      textAlign: 'center',
      lineHeight: '92px',
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 44,
      color: C.green,
      opacity: o,
      transform: `scale(${scale})`,
      boxShadow: `0 0 26px ${tint(C.green, 0.16)}`,
    }}
  >
    {id}
  </div>
);

const DiffPanel: React.FC<{x: number; title: string; sign: '-' | '+'; text: string}> = ({x, title, sign, text}) => {
  const c = sign === '-' ? C.orange : C.green;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: 724,
        width: 810,
        height: 156,
        boxSizing: 'border-box',
        borderRadius: 16,
        border: `2px solid ${C.border}`,
        background: C.surface,
        overflow: 'hidden',
      }}
    >
      <div style={{height: 48, lineHeight: '46px', padding: '0 24px', fontFamily: SANS, fontSize: 32, color: C.muted, borderBottom: `2px solid ${C.border}`}}>
        {title}
      </div>
      <div
        style={{
          margin: '16px 16px 0 16px',
          height: 70,
          lineHeight: '70px',
          borderRadius: 10,
          background: tint(c, 0.16),
          borderLeft: `6px solid ${c}`,
          display: 'flex',
          fontFamily: MONO,
          fontSize: 44,
          color: C.text,
          whiteSpace: 'pre',
        }}
      >
        <span style={{width: 70, textAlign: 'center', color: C.muted, fontSize: 32}}>1</span>
        <span style={{color: c, fontWeight: 700}}>{sign} </span>
        {text}
      </div>
    </div>
  );
};

export const DiffScene: React.FC = () => {
  const f = useCurrentFrame();

  const zO = (i: number) => pr(f, 6 + i * 12, 24);
  const cardO = pr(f, 30, 26);

  // phases
  const added = f >= 225;
  const committed = f >= 385;
  const b1 = pr(f, 70, 34);
  const b1Dim = pr(f, 230, 16);
  const b2 = pr(f, 238, 30);
  const phase2 = pr(f, 242, 16); // swap panel header to --staged
  const diffO = pr(f, 120, 26) * (1 - pr(f, 352, 18));
  const resultO = pr(f, 366, 26);
  const logO = pr(f, 410, 24);

  const glowAdd = pr(f, 190, 10) * (1 - pr(f, 245, 16));
  const glowCommit = pr(f, 340, 10) * (1 - pr(f, 395, 16));
  const flyAdd = pr(f, 198, 34, easeInOut);
  const flyAddO = pr(f, 198, 5) * (1 - pr(f, 228, 8));
  const flyCommit = pr(f, 346, 38, easeInOut);
  const flyCommitO = pr(f, 346, 5) * (1 - pr(f, 380, 8));

  const stageText = added ? 'Hello, Git!' : 'Hello, friend!';
  const stageColor = committed ? tint(C.muted, 0.7) : added ? C.orange : tint(C.muted, 0.7);
  const wdColor = committed ? C.green : C.amber;
  const headX = committed ? lerp(C1X, C2X, pr(f, 388, 26, easeInOut)) : C1X;

  const arrowColor = (g: number) => (g > 0.05 ? C.orange : C.muted);

  return (
    <>
      <Heading text="Diff and staging" f={f} start={0} />

      <Zone x={ZX[0]} y={ZY} w={ZW} h={ZH} title="Working Directory" sub="working tree" o={zO(0)} />
      <Zone x={ZX[1]} y={ZY} w={ZW} h={ZH} title="Staging Area" sub="(Index)" o={zO(1)} glow={glowAdd * 0.7} />
      <Zone x={ZX[2]} y={ZY} w={ZW} h={ZH} title="Local Repository" sub=".git" subMono subColor={C.orange} o={zO(2)} glow={glowCommit * 0.7} />

      <Svg>
        <Arrow x1={ZX[0] + ZW + 14} y1={ARROW_Y} x2={ZX[1] - 14} y2={ARROW_Y} t={zO(1)} color={arrowColor(glowAdd)} width={4 + 3 * glowAdd} />
        <Arrow x1={ZX[1] + ZW + 14} y1={ARROW_Y} x2={ZX[2] - 14} y2={ARROW_Y} t={zO(2)} color={arrowColor(glowCommit)} width={4 + 3 * glowCommit} />
        {/* chain C2 -> C1 inside the repository zone */}
        <Arrow x1={C2X - 4} y1={CHIP_Y + CHIP_H / 2} x2={C1X + CHIP_W + 6} y2={CHIP_Y + CHIP_H / 2} t={pr(f, 392, 20)} color={C.green} width={4} />
        {/* diff brackets */}
        <PathLine d={bracket(cx(0), cx(1) - 20)} t={b1} color={C.amber} width={4} o={(1 - 0.65 * b1Dim) * (1 - pr(f, 352, 22))} />
        <PathLine d={bracket(cx(1) + 20, cx(2))} t={b2} color={C.orange} width={4} o={1 - pr(f, 352, 22)} />
        {/* HEAD connector */}
        <PathLine d={`M ${headX + CHIP_W / 2} ${CHIP_Y + CHIP_H + 26} V ${CHIP_Y + CHIP_H + 4}`} t={pr(f, 40, 20)} color={C.amber} width={4} />
      </Svg>

      <FileCard x={cardX(0)} y={CARD_Y} text="Hello, Git!" color={wdColor} compact o={cardO} />
      <FileCard x={cardX(1)} y={CARD_Y} text={stageText} color={stageColor} compact o={cardO} scale={added ? 1 + 0.05 * Math.sin(Math.PI * pr(f, 225, 14, (t) => t)) : 1} />
      <Chip x={C1X} id="C1" o={cardO} />
      <Chip x={C2X} id="C2" o={pr(f, 385, 22)} scale={1 + 0.06 * Math.sin(Math.PI * pr(f, 385, 16, (t) => t))} />

      {/* HEAD tag */}
      <div
        style={{
          position: 'absolute',
          left: headX + CHIP_W / 2 - 62,
          top: CHIP_Y + CHIP_H + 26,
          width: 124,
          height: 44,
          boxSizing: 'border-box',
          lineHeight: '40px',
          textAlign: 'center',
          borderRadius: 22,
          border: `2px solid ${C.amber}`,
          background: tint(C.amber, 0.14),
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 32,
          color: C.text,
          opacity: pr(f, 40, 20),
        }}
      >
        HEAD
      </div>

      {/* flying copies */}
      <FileCard x={lerp(cardX(0), cardX(1), flyAdd)} y={CARD_Y} text="Hello, Git!" color={C.orange} compact o={flyAddO * 0.92} scale={0.96} />
      <FileCard x={lerp(cardX(1), C2X - 110, flyCommit)} y={lerp(CARD_Y, CHIP_Y - 24, flyCommit)} text="Hello, Git!" color={C.green} compact o={flyCommitO * 0.9} scale={lerp(0.96, 0.5, flyCommit)} />

      <CmdPill cx={(ZX[0] + ZW + ZX[1]) / 2} cy={ARROW_Y - 62} text="git add" o={zO(1)} glow={glowAdd} />
      <CmdPill cx={(ZX[1] + ZW + ZX[2]) / 2} cy={ARROW_Y - 62} text="git commit" o={zO(2)} glow={glowCommit} />

      {/* bracket labels */}
      <CmdPill cx={(cx(0) + cx(1) - 20) / 2} cy={BRACKET_Y} text="git diff" color={C.amber} o={b1 * (1 - 0.5 * b1Dim) * (1 - pr(f, 352, 22))} />
      <CmdPill cx={(cx(1) + 20 + cx(2)) / 2} cy={BRACKET_Y} text="git diff --staged" color={C.orange} o={b2 * (1 - pr(f, 352, 22))} />
      <div
        style={{
          position: 'absolute',
          left: cx(0),
          width: cx(1) - 20 - cx(0),
          top: BRACKET_Y + 40,
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 32,
          color: C.muted,
          opacity: b1Dim * (1 - pr(f, 352, 22)),
        }}
      >
        same content
      </div>

      {/* diff region */}
      <div style={{opacity: diffO}}>
        <div
          style={{
            position: 'absolute',
            left: 120,
            top: 650,
            width: 1680,
            height: 56,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{position: 'relative', height: 56, width: 640}}>
            <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontWeight: 700, fontSize: 44, lineHeight: '56px', color: C.text, opacity: 1 - phase2, whiteSpace: 'nowrap'}}>
              git diff
            </div>
            <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontWeight: 700, fontSize: 44, lineHeight: '56px', color: C.text, opacity: phase2, whiteSpace: 'nowrap'}}>
              git diff --staged
            </div>
          </div>
          <div style={{position: 'relative', height: 56, width: 640}}>
            <div style={{position: 'absolute', right: 0, top: 0, fontFamily: SANS, fontSize: 36, lineHeight: '56px', color: C.muted, opacity: 1 - phase2, whiteSpace: 'nowrap'}}>
              working tree vs index
            </div>
            <div style={{position: 'absolute', right: 0, top: 0, fontFamily: SANS, fontSize: 36, lineHeight: '56px', color: C.muted, opacity: phase2, whiteSpace: 'nowrap'}}>
              index vs HEAD
            </div>
          </div>
        </div>
        <div style={{opacity: 1 - phase2}}>
          <DiffPanel x={120} title="old: Index" sign="-" text="Hello, friend!" />
          <DiffPanel x={990} title="new: Working Directory" sign="+" text="Hello, Git!" />
        </div>
        <div style={{opacity: phase2}}>
          <DiffPanel x={120} title="old: HEAD (C1)" sign="-" text="Hello, friend!" />
          <DiffPanel x={990} title="new: Index" sign="+" text="Hello, Git!" />
        </div>
      </div>

      {/* result: the change moves into the next commit */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 650 + (1 - resultO) * 14,
          width: 980,
          height: 230,
          boxSizing: 'border-box',
          padding: '18px 28px',
          borderRadius: 18,
          border: `2px solid ${C.green}`,
          background: C.surface,
          opacity: resultO,
        }}
      >
        <div style={{fontFamily: MONO, fontSize: 34, lineHeight: '44px', color: C.text, whiteSpace: 'pre'}}>
          <span style={{color: C.green, fontWeight: 700}}>{'$ '}</span>git commit -m "Update greeting to Git"
        </div>
        <div style={{marginTop: 10, borderRadius: 10, overflow: 'hidden'}}>
          <div style={{height: 56, lineHeight: '56px', padding: '0 18px', background: tint(C.orange, 0.16), fontFamily: MONO, fontSize: 38, color: C.text}}>
            <span style={{color: C.orange, fontWeight: 700}}>- </span>Hello, friend!
          </div>
          <div style={{height: 56, lineHeight: '56px', padding: '0 18px', background: tint(C.green, 0.16), fontFamily: MONO, fontSize: 38, color: C.text}}>
            <span style={{color: C.green, fontWeight: 700}}>+ </span>Hello, Git!
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1180,
          top: 650 + (1 - logO) * 14,
          width: 620,
          height: 230,
          boxSizing: 'border-box',
          padding: '18px 28px',
          borderRadius: 18,
          border: `2px solid ${C.border}`,
          background: C.surface,
          opacity: logO,
        }}
      >
        <div style={{fontFamily: SANS, fontSize: 32, lineHeight: '44px', color: C.muted}}>Inspect the result</div>
        <div style={{marginTop: 18, fontFamily: MONO, fontWeight: 700, fontSize: 38, lineHeight: '56px', color: C.text}}>git log --oneline</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 38, lineHeight: '56px', color: C.text}}>git show HEAD</div>
      </div>
    </>
  );
};
