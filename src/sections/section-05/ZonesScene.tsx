import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SANS, ZW, ZX, easeInOut, lerp, lin, pop, pr, tint} from './tokens';
import {Arrow, CmdPill, FILE_H, FILE_W, FileCard, Heading, Placeholder, STATE_COLOR, Svg, Zone} from './ui';
import type {FileState} from './ui';

// Scenes 1 + 2 share one persistent set of zones (frames 0-929), so the architecture never jumps.
const ZY = 240;
const ZH = 600;
const CARD_Y = 450;
const ARROW_Y = CARD_Y + FILE_H / 2; // 548
const cardX = (i: number) => ZX[i] + (ZW - FILE_W) / 2;
const GAP_1 = {x1: ZX[0] + ZW + 14, x2: ZX[1] - 14};
const GAP_2 = {x1: ZX[1] + ZW + 14, x2: ZX[2] - 14};

const FULL = 'Hello, friend!';
const NEXT = 'Hello, Git!';

const STEPS: {label: string; color: string}[] = [
  {label: 'Untracked', color: C.muted},
  {label: 'Staged', color: C.orange},
  {label: 'Committed (clean)', color: C.green},
  {label: 'Modified', color: C.amber},
];

const Lifecycle: React.FC<{active: number; o: number}> = ({active, o}) => (
  <div
    style={{
      position: 'absolute',
      left: 120,
      top: 880,
      width: 1680,
      height: 72,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      opacity: o,
    }}
  >
    {STEPS.map((s, i) => {
      const lit = i === active;
      return (
        <React.Fragment key={s.label}>
          <div
            style={{
              boxSizing: 'border-box',
              height: 64,
              lineHeight: '60px',
              padding: '0 28px',
              borderRadius: 32,
              border: `2px ${i === 0 && lit ? 'dashed' : 'solid'} ${lit ? s.color : C.border}`,
              background: lit ? tint(s.color, 0.16) : 'transparent',
              color: lit ? C.text : C.muted,
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 36,
              whiteSpace: 'nowrap',
            }}
          >
            {s.label}
          </div>
          {i < STEPS.length - 1 ? (
            <svg width={72} height={24} viewBox="0 0 72 24">
              <path d="M2 12 H62 M52 3 L64 12 L52 21" fill="none" stroke={C.border} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : null}
        </React.Fragment>
      );
    })}
  </div>
);

export const ZonesScene: React.FC = () => {
  const f = useCurrentFrame();

  const zoneO = (i: number) => pr(f, 8 + i * 14, 26);

  /* --- working directory file text (typed / erased / retyped) --- */
  let wdText = '';
  let caret = false;
  if (f < 490) wdText = '';
  else if (f < 540) {
    wdText = FULL.slice(0, Math.floor(lin(f, 490, 50) * FULL.length));
    caret = true;
  } else if (f < 790) wdText = FULL;
  else if (f < 815) {
    wdText = FULL.slice(0, FULL.length - Math.floor(lin(f, 790, 25) * FULL.length));
    caret = true;
  } else if (f < 840) {
    wdText = NEXT.slice(0, Math.floor(lin(f, 815, 25) * NEXT.length));
    caret = true;
  } else wdText = NEXT;

  /* --- state machine for the working-directory file --- */
  let wdState: FileState | null = null;
  let wdSince = 545;
  if (f >= 840) {
    wdState = 'modified';
    wdSince = 840;
  } else if (f >= 750) {
    wdState = 'committed';
    wdSince = 750;
  } else if (f >= 640) {
    wdState = 'staged';
    wdSince = 640;
  } else if (f >= 545) {
    wdState = 'untracked';
    wdSince = 545;
  }
  const wdColor = wdState ? STATE_COLOR[wdState] : tint(C.muted, 0.6);
  const wdBadgeScale = pop(f, wdSince, 12, 0.12);

  const activeStep = f >= 840 ? 3 : f >= 750 ? 2 : f >= 640 ? 1 : f >= 545 ? 0 : -1;

  /* --- arrows & labels --- */
  const a1 = pr(f, 150, 40);
  const a2 = pr(f, 200, 40);
  const glow1 = pr(f, 590, 10) * (1 - pr(f, 650, 16));
  const glow2 = pr(f, 700, 10) * (1 - pr(f, 760, 16));
  const arrow1Color = glow1 > 0.05 ? C.orange : C.muted;
  const arrow2Color = glow2 > 0.05 ? C.orange : C.muted;
  const pillX1 = (GAP_1.x1 + GAP_1.x2) / 2;
  const pillX2 = (GAP_2.x1 + GAP_2.x2) / 2;

  /* --- scene-1 pulses along the arrows --- */
  const d1t = pr(f, 290, 45, easeInOut);
  const d1o = pr(f, 290, 4) * (1 - pr(f, 336, 6));
  const d2t = pr(f, 345, 45, easeInOut);
  const d2o = pr(f, 345, 4) * (1 - pr(f, 386, 6));

  /* --- flying copies (git add / git commit) --- */
  const fly1 = pr(f, 598, 42, easeInOut);
  const fly1o = pr(f, 598, 6) * (1 - pr(f, 636, 8));
  const fly2 = pr(f, 708, 42, easeInOut);
  const fly2o = pr(f, 708, 6) * (1 - pr(f, 746, 8));

  const stageO = pr(f, 628, 12);
  const repoO = pr(f, 750, 10);
  const stageSame = f >= 750;

  return (
    <>
      <Heading text="Three core areas" f={f} start={0} end={430} />
      <Heading text="File lifecycle" f={f} start={440} />

      <Zone x={ZX[0]} y={ZY} w={ZW} h={ZH} title="Working Directory" sub="working tree" o={zoneO(0)} />
      <Zone x={ZX[1]} y={ZY} w={ZW} h={ZH} title="Staging Area" sub="(Index)" o={zoneO(1)} glow={glow1 * 0.7} />
      <Zone
        x={ZX[2]}
        y={ZY}
        w={ZW}
        h={ZH}
        title="Local Repository"
        sub=".git"
        subMono
        subColor={C.orange}
        o={zoneO(2)}
        glow={glow2 * 0.7}
      />

      <Placeholder x={cardX(1)} y={CARD_Y} w={FILE_W} h={FILE_H} o={zoneO(1) * (1 - pr(f, 628, 10))} />
      <Placeholder x={cardX(2)} y={CARD_Y} w={FILE_W} h={FILE_H} o={zoneO(2) * (1 - pr(f, 750, 8))} />

      <Svg>
        <Arrow x1={GAP_1.x1} y1={ARROW_Y} x2={GAP_1.x2} y2={ARROW_Y} t={a1} color={arrow1Color} width={4 + 3 * glow1} />
        <Arrow x1={GAP_2.x1} y1={ARROW_Y} x2={GAP_2.x2} y2={ARROW_Y} t={a2} color={arrow2Color} width={4 + 3 * glow2} />
        <circle cx={lerp(GAP_1.x1, GAP_1.x2, d1t)} cy={ARROW_Y} r={11} fill={C.orange} opacity={d1o} />
        <circle cx={lerp(GAP_2.x1, GAP_2.x2, d2t)} cy={ARROW_Y} r={11} fill={C.orange} opacity={d2o} />
      </Svg>

      {/* Working directory file */}
      <FileCard
        x={cardX(0)}
        y={CARD_Y}
        text={wdText}
        caret={caret}
        color={wdColor}
        state={wdState}
        badgeLabel={wdState === 'committed' ? 'Committed (clean)' : undefined}
        badgeScale={wdBadgeScale}
        o={pr(f, 90, 24)}
      />

      {/* Staging area copy */}
      <FileCard
        x={cardX(1)}
        y={CARD_Y}
        text={FULL}
        color={stageSame ? tint(C.muted, 0.7) : C.orange}
        state={stageSame ? 'same' : 'staged'}
        badgeScale={pop(f, stageSame ? 750 : 640, 12, 0.12)}
        o={stageO}
      />

      {/* Repository commit C1 */}
      <FileCard
        x={cardX(2)}
        y={CARD_Y}
        text={FULL}
        color={C.green}
        state="committed"
        tag="C1"
        badgeScale={pop(f, 750, 12, 0.12)}
        o={repoO}
        scale={pop(f, 750, 16, 0.05)}
      />

      {/* flying copies */}
      <FileCard
        x={lerp(cardX(0), cardX(1), fly1)}
        y={CARD_Y}
        text={FULL}
        color={C.orange}
        compact
        o={fly1o * 0.92}
        scale={0.96}
      />
      <FileCard
        x={lerp(cardX(1), cardX(2), fly2)}
        y={CARD_Y}
        text={FULL}
        color={C.green}
        compact
        o={fly2o * 0.92}
        scale={0.96}
      />

      <CmdPill cx={pillX1} cy={ARROW_Y - 62} text="git add" o={pr(f, 160, 16)} glow={glow1} />
      <CmdPill cx={pillX2} cy={ARROW_Y - 62} text="git commit" o={pr(f, 210, 16)} glow={glow2} />

      {/* C1 unchanged */}
      <div
        style={{
          position: 'absolute',
          left: cardX(2),
          top: CARD_Y + FILE_H + 40,
          width: FILE_W,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 38,
          color: C.green,
          opacity: pr(f, 850, 20),
          transform: `translateY(${(1 - pr(f, 850, 20)) * 10}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        <svg width={34} height={34} viewBox="0 0 34 34">
          <circle cx={17} cy={17} r={15} fill="none" stroke={C.green} strokeWidth={3} />
          <path d="M9 17.5 L15 23 L25 11.5" fill="none" stroke={C.green} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        C1 unchanged
      </div>

      <Lifecycle active={activeStep} o={pr(f, 470, 24)} />
    </>
  );
};
