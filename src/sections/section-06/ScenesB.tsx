import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {C, MONO, clamp01, inOutE, lerp, popE, t} from './palette';
import {Canvas, CommitNode, Edge, Frame, HEAD_W, HeadTag, Pill, Tag, Term, Title, Txt, headMotion, tagW, type P} from './kit';

/* ============================================================
   Scene 4 — Real conflict setup (local 0..479, pause at 450)
   ============================================================ */
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const R = 48;
  const c1: P = [260, 700];
  const c2: P = [500, 700];
  const F: P = [740, 500];
  const M1: P = [740, 700];
  const G: P = [990, 700];
  const mainTagY = 815;
  const mainTagX = 740;
  const headX = mainTagX - tagW('main') / 2 - 44 - HEAD_W / 2;

  const rows = [
    {label: 'base  C2', color: C.muted, text: 'Hello, Git!', at: 130},
    {label: 'current  main', color: C.green, text: 'Hello, team!', at: 148},
    {label: 'incoming  feature/greeting', color: C.orange, text: 'Hello, GitHub!', at: 166},
  ];
  const hl = t(f, 185, 205);
  const panelBorder = interpolateColors(hl, [0, 1], [C.border, C.amber]);
  const pill = t(f, 350, 370);

  return (
    <Frame>
      <Title text="Same line, two edits" />
      <Canvas>
        {/* graph */}
        <Edge from={c2} to={c1} r1={R} r2={R} p={t(f, 28, 52)} color={C.green} />
        <Edge from={F} to={c2} r1={R} r2={R} p={t(f, 66, 92)} color={C.orange} />
        <Edge from={M1} to={c2} r1={R} r2={R} p={t(f, 66, 92)} color={C.green} />
        <CommitNode x={c1[0]} y={c1[1]} r={R} label="C1" p={t(f, 15, 35, popE)} />
        <CommitNode x={c2[0]} y={c2[1]} r={R} label="C2" p={t(f, 28, 48, popE)} ring={t(f, 190, 225)} outline={hl} outlineColor={C.amber} />
        <CommitNode x={F[0]} y={F[1]} r={R} label="F" kind="orange" p={t(f, 62, 84, popE)} />
        <CommitNode x={M1[0]} y={M1[1]} r={R} label="M1" p={t(f, 66, 88, popE)} />
        <Txt x={c2[0] - 40} y={612} size={32} fill={C.amber} anchor="middle" opacity={t(f, 195, 215)}>
          common base
        </Txt>

        {/* pointers */}
        <Edge from={[740, 415]} to={F} r2={R} p={t(f, 102, 120)} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={740} y={385} text="feature/greeting" color={C.orange} p={t(f, 100, 118, popE)} />
        <Edge from={[mainTagX, mainTagY - 30]} to={M1} r2={R} p={t(f, 94, 112)} color={C.green} head={false} w={3} gap={4} />
        <Tag x={mainTagX} y={mainTagY} text="main" color={C.green} p={t(f, 90, 108, popE)} />
        <Edge from={[headX + HEAD_W / 2, mainTagY]} to={[mainTagX - tagW('main') / 2, mainTagY]} p={t(f, 118, 134)} color={C.text} w={3} gap={3} />
        <HeadTag x={headX} y={mainTagY} p={t(f, 108, 124, popE)} />

        {/* attempted merge */}
        <Edge from={G} to={M1} r1={R} r2={R} p={t(f, 325, 350)} color={C.amber} dashed />
        <Edge from={G} to={F} r1={R} r2={R} p={t(f, 328, 354)} color={C.amber} dashed />
        <CommitNode x={G[0]} y={G[1]} r={R} label="M" pending={1} p={t(f, 320, 342, popE)} />
        <g opacity={pill} transform={`translate(0 ${(1 - pill) * 8})`}>
          <rect x={990} y={557} width={220} height={56} rx={28} fill={C.surface} stroke={C.amber} strokeWidth={3} />
          <circle cx={1021} cy={585} r={15} fill={C.amber} />
          <Txt x={1021} y={585} size={22} fill={C.bg} anchor="middle" weight={700}>!</Txt>
          <Txt x={1048} y={585} size={36} fill={C.amber} weight={700}>conflict</Txt>
        </g>
        <Txt x={1040} y={792} size={32} fill={C.muted} anchor="middle" opacity={t(f, 355, 375)}>
          no merge commit yet
        </Txt>

        {/* same-line panel */}
        <Txt x={1240} y={296} size={36} fill={C.amber} weight={700} opacity={hl}>
          same line, same base
        </Txt>
        <rect x={1240} y={340} width={560} height={312} rx={16} fill={C.surface} stroke={panelBorder} strokeWidth={3} opacity={t(f, 126, 146)} />
        {rows.map((r, i) => {
          const p = t(f, r.at, r.at + 16);
          const y0 = 340 + i * 104;
          return (
            <g key={r.label} opacity={p} transform={`translate(${(1 - p) * 24} 0)`}>
              <rect x={1240} y={y0 + 14} width={7} height={76} fill={r.color} />
              <Txt x={1272} y={y0 + 27} size={28} fill={r.color}>{r.label}</Txt>
              <Txt x={1272} y={y0 + 68} size={44} mono fill={C.text}>{r.text}</Txt>
              {i < 2 && <line x1={1240} y1={y0 + 104} x2={1800} y2={y0 + 104} stroke={C.border} strokeWidth={1.5} />}
            </g>
          );
        })}
      </Canvas>
      <Term f={f} appear={260} lines={[{text: 'git merge feature/greeting', at: 270}]} />
    </Frame>
  );
};

/* ============================================================
   Scene 5 — Resolve (local 0..509, pause at 480)
   ============================================================ */
export const Scene5: React.FC = () => {
  const f = useCurrentFrame();
  const ROW = 62;
  const top = 300;
  const R = 44;

  // --- editor lines ---
  const h0 = ROW * (1 - t(f, 116, 130, inOutE));
  const h2 = ROW * (1 - t(f, 124, 138, inOutE));
  const h4 = ROW * (1 - t(f, 132, 146, inOutE));
  const h3 = ROW * (1 - t(f, 174, 190, inOutE));
  const h1 = ROW;
  const hs = [h0, h1, h2, h3, h4];
  const ys: number[] = [];
  hs.reduce((acc, h, i) => {
    ys[i] = acc;
    return acc + h;
  }, top);
  const cy = (i: number) => ys[i] + hs[i] / 2;
  const lineCount = hs.reduce((a, b) => a + b, 0) / ROW;

  const oldA = 'Hello, team!';
  const oldB = 'Hello, GitHub!';
  const newText = 'Hello, Git and GitHub!';
  const erase = clamp01((f - 150) / 16);
  const l1Text =
    f < 150
      ? oldA
      : f < 178
        ? oldA.slice(0, Math.ceil(oldA.length * (1 - erase)))
        : newText.slice(0, Math.max(0, Math.min(newText.length, Math.floor((f - 178) * 0.55))));
  const l3Text = f < 150 ? oldB : oldB.slice(0, Math.ceil(oldB.length * (1 - erase)));
  const caretOn = f >= 150 && f < 228 && Math.floor(f / 8) % 2 === 0;
  const markerOp = (s: number) => 1 - t(f, s, s + 8);

  const stCond = 1 - t(f, 98, 108);
  const stEdit = t(f, 104, 114) * (1 - t(f, 226, 234));
  const stDone = t(f, 230, 240);
  const roleOp = t(f, 30, 50) * (1 - t(f, 106, 116));

  // --- graph ---
  const c1: P = [1130, 630];
  const c2: P = [1300, 630];
  const F: P = [1480, 450];
  const M1: P = [1480, 630];
  const M: P = [1660, 630];
  const pending = 1 - t(f, 350, 372);
  const mainTagX = lerp(1480, 1660, t(f, 380, 414, inOutE));
  const mainTagY = 735;
  const headX = mainTagX - tagW('main') / 2 - 44 - HEAD_W / 2;

  return (
    <Frame>
      <Title text="Resolve it by hand" />
      <Canvas>
        {/* editor */}
        <rect x={120} y={240} width={900} height={390} rx={18} fill={C.surface} stroke={C.border} strokeWidth={2} />
        <line x1={120} y1={300} x2={1020} y2={300} stroke={C.border} strokeWidth={2} />
        <Txt x={150} y={270} size={30} fill={C.muted}>index.html</Txt>
        <Txt x={990} y={270} size={30} fill={C.amber} anchor="end" opacity={stCond}>conflict</Txt>
        <Txt x={990} y={270} size={30} fill={C.amber} anchor="end" opacity={stEdit}>edit by hand</Txt>
        <Txt x={990} y={270} size={30} fill={C.green} anchor="end" opacity={stDone}>resolved</Txt>

        {/* bands */}
        <rect x={122} y={ys[0]} width={896} height={Math.max(0, h0)} fill={C.green} opacity={0.12} />
        <rect x={122} y={ys[1]} width={896} height={h1} fill={C.green} opacity={0.12 * (1 - t(f, 170, 190))} />
        <rect x={122} y={ys[3]} width={896} height={Math.max(0, h3)} fill={C.orange} opacity={0.14} />
        <rect x={122} y={ys[4]} width={896} height={Math.max(0, h4)} fill={C.orange} opacity={0.14} />
        <rect x={120} y={ys[1]} width={7} height={h1} fill={C.green} opacity={t(f, 222, 236)} />

        {[1, 2, 3, 4, 5].map((k) => (
          <Txt key={k} x={176} y={top + (k - 1) * ROW + ROW / 2} size={28} fill={C.muted} anchor="end" mono opacity={clamp01(lineCount - (k - 1)) * 0.8}>
            {String(k)}
          </Txt>
        ))}

        <Txt x={215} y={cy(0)} size={40} mono fill={C.amber} opacity={markerOp(110)}>{'<<<<<<< HEAD'}</Txt>
        <Txt x={215} y={cy(1)} size={40} mono fill={C.text}>
          {l1Text}
          {caretOn && <tspan fill={C.amber}>|</tspan>}
        </Txt>
        <Txt x={215} y={cy(2)} size={40} mono fill={C.amber} opacity={markerOp(118)}>{'======='}</Txt>
        <Txt x={215} y={cy(3)} size={40} mono fill={C.text} opacity={h3 > 4 ? 1 : 0}>{l3Text}</Txt>
        <Txt x={215} y={cy(4)} size={40} mono fill={C.amber} opacity={markerOp(126)}>{'>>>>>>> feature/greeting'}</Txt>
        <Txt x={990} y={cy(1)} size={28} fill={C.green} anchor="end" opacity={roleOp}>current</Txt>
        <Txt x={990} y={cy(3)} size={28} fill={C.orange} anchor="end" opacity={roleOp}>incoming</Txt>

        {/* graph */}
        <Edge from={c2} to={c1} r1={R} r2={R} color={C.green} />
        <Edge from={F} to={c2} r1={R} r2={R} color={C.orange} />
        <Edge from={M1} to={c2} r1={R} r2={R} color={C.green} />
        <Edge from={M} to={M1} r1={R} r2={R} color={C.amber} dashed opacity={pending} />
        <Edge from={M} to={F} r1={R} r2={R} color={C.amber} dashed opacity={pending} />
        <Edge from={M} to={M1} r1={R} r2={R} color={C.green} opacity={1 - pending} />
        <Edge from={M} to={F} r1={R} r2={R} color={C.orange} opacity={1 - pending} />
        <CommitNode x={c1[0]} y={c1[1]} r={R} label="C1" />
        <CommitNode x={c2[0]} y={c2[1]} r={R} label="C2" />
        <CommitNode x={F[0]} y={F[1]} r={R} label="F" kind="orange" />
        <CommitNode x={M1[0]} y={M1[1]} r={R} label="M1" />
        <CommitNode x={M[0]} y={M[1]} r={R} label="M" pending={pending} ring={t(f, 372, 400)} ringColor={C.green} />

        <Edge from={[F[0], 375]} to={F} r2={R} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={F[0]} y={345} text="feature/greeting" color={C.orange} />
        <Edge from={[mainTagX, mainTagY - 30]} to={[mainTagX, M1[1]]} r2={R} color={C.green} head={false} w={3} gap={4} />
        <Tag x={mainTagX} y={mainTagY} text="main" color={C.green} />
        <Edge from={[headX + HEAD_W / 2, mainTagY]} to={[mainTagX - tagW('main') / 2, mainTagY]} color={C.text} w={3} gap={3} />
        <HeadTag x={headX} y={mainTagY} />

        <Txt x={120} y={700} size={44} weight={700} opacity={t(f, 422, 442)}>M joins M1 and F</Txt>
        <Txt x={120} y={752} size={34} fill={C.muted} opacity={t(f, 430, 450)}>both contributions are in the history</Txt>
      </Canvas>
      <Term
        f={f}
        appear={238}
        y={820}
        lines={[
          {text: 'git add index.html', at: 246},
          {text: 'git commit -m "Merge greeting changes"', at: 306, cps: 0.85},
        ]}
      />
    </Frame>
  );
};

/* ============================================================
   Scene 6 — Live demo checklist (local 0..359, pause at 330)
   ============================================================ */
const STEPS: {text: string; mono: boolean}[] = [
  {text: 'feature commit', mono: false},
  {text: 'git switch main', mono: true},
  {text: 'main commit', mono: false},
  {text: 'git merge feature/greeting', mono: true},
  {text: 'resolve conflict', mono: false},
  {text: 'git add, git commit', mono: true},
  {text: 'git branch -d feature/greeting', mono: true},
];

export const Scene6: React.FC = () => {
  const f = useCurrentFrame();
  const R = 42;
  const c1: P = [1130, 500];
  const c2: P = [1290, 500];
  const M1: P = [1490, 500];
  const F: P = [1490, 720];
  const M: P = [1680, 500];
  const mainTagY = 385;
  const featTagY = 845;

  const fP = t(f, 44, 66, inOutE);
  const featX = lerp(c2[0], F[0], fP);
  const featTarget: P = [lerp(c2[0], F[0], fP), lerp(c2[1], F[1], fP)];
  const mainA = t(f, 118, 140, inOutE);
  const mainB = t(f, 232, 252, inOutE);
  const mainX = c2[0] + (M1[0] - c2[0]) * mainA + (M[0] - M1[0]) * mainB;

  const hm = headMotion(f, -100, 72, 26);
  const featHeadX = featX - tagW('feature/greeting') / 2 - 44 - HEAD_W / 2;
  const mainHeadX = mainX - tagW('main') / 2 - 44 - HEAD_W / 2;
  const s = hm.slide;
  const headPos: P = hm.onNew
    ? [lerp(featHeadX, mainHeadX, s) - 130 * Math.sin(Math.PI * s), lerp(featTagY, mainTagY, s)]
    : [featHeadX, featTagY];
  const headTipX = hm.onNew ? mainX - tagW('main') / 2 : featX - tagW('feature/greeting') / 2;
  const headTipY = hm.onNew ? mainTagY : featTagY;
  const headStart: P = [headPos[0] + HEAD_W / 2, headPos[1]];

  const pending = 1 - t(f, 222, 240);
  const tagFade = 1 - t(f, 254, 272);
  const pillOp = t(f, 165, 178) * (1 - t(f, 224, 238));
  const pillBorder = interpolateColors(f, [182, 198], [C.amber, C.green]);

  return (
    <Frame>
      <Title text="Live demo checklist" />
      <Canvas>
        {/* checklist */}
        {STEPS.map((st, i) => {
          const s0 = 30 + 37 * i;
          const rowY = 262 + i * 76;
          const act = clamp01(t(f, s0, s0 + 6) - t(f, s0 + 31, s0 + 37));
          const done = t(f, s0 + 31, s0 + 37);
          const started = t(f, s0 - 4, s0 + 4);
          const stroke = done > 0.5 ? C.green : act > 0.5 ? C.amber : C.border;
          return (
            <g key={i}>
              <rect x={120} y={rowY - 32} width={770} height={64} rx={14} fill={C.surface} stroke={C.amber} strokeWidth={2.5} opacity={act} />
              <circle cx={156} cy={rowY} r={22} fill={C.green} stroke={stroke} strokeWidth={3} fillOpacity={done} />
              <Txt x={156} y={rowY} size={26} mono weight={700} anchor="middle" fill={act > 0.5 ? C.amber : C.muted} opacity={1 - done}>
                {String(i + 1)}
              </Txt>
              <polyline points={`${156 - 9},${rowY} ${156 - 3},${rowY + 7} ${156 + 10},${rowY - 8}`} fill="none" stroke={C.bg} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={done} />
              <Txt x={200} y={rowY} size={st.mono ? 36 : 38} mono={st.mono} fill={interpolateColors(started, [0, 1], [C.muted, C.text])}>
                {st.text}
              </Txt>
            </g>
          );
        })}

        {/* graph */}
        <Edge from={c2} to={c1} r1={R} r2={R} color={C.green} />
        <Edge from={F} to={c2} r1={R} r2={R} p={t(f, 40, 62)} color={C.orange} />
        <Edge from={M1} to={c2} r1={R} r2={R} p={t(f, 110, 132)} color={C.green} />
        <Edge from={M} to={M1} r1={R} r2={R} p={t(f, 150, 172)} color={C.amber} dashed opacity={pending} />
        <Edge from={M} to={F} r1={R} r2={R} p={t(f, 150, 172)} color={C.amber} dashed opacity={pending} />
        <Edge from={M} to={M1} r1={R} r2={R} color={C.green} opacity={1 - pending} />
        <Edge from={M} to={F} r1={R} r2={R} color={C.orange} opacity={1 - pending} />
        <CommitNode x={c1[0]} y={c1[1]} r={R} label="C1" />
        <CommitNode x={c2[0]} y={c2[1]} r={R} label="C2" />
        <CommitNode x={F[0]} y={F[1]} r={R} label="F" kind="orange" p={t(f, 36, 56, popE)} />
        <CommitNode x={M1[0]} y={M1[1]} r={R} label="M1" p={t(f, 108, 128, popE)} />
        <CommitNode x={M[0]} y={M[1]} r={R} label="M" pending={pending} p={t(f, 145, 165, popE)} ring={t(f, 222, 250)} ringColor={C.green} />

        {/* conflict / resolved status */}
        <g opacity={pillOp}>
          <rect x={1612} y={584} width={176} height={52} rx={26} fill={C.surface} stroke={pillBorder} strokeWidth={3} />
          <Txt x={1700} y={610} size={32} weight={700} fill={C.amber} anchor="middle" opacity={1 - t(f, 182, 194)}>conflict</Txt>
          <Txt x={1700} y={610} size={32} weight={700} fill={C.green} anchor="middle" opacity={t(f, 186, 198)}>resolved</Txt>
        </g>

        {/* pointers */}
        <Edge from={[mainX, mainTagY + 30]} to={[mainX, c2[1]]} r2={R} color={C.green} head={false} w={3} gap={4} />
        <Tag x={mainX} y={mainTagY} text="main" color={C.green} />
        <Edge from={[featX, featTagY - 30]} to={featTarget} r2={R} color={C.orange} head={false} w={3} gap={4} opacity={tagFade} />
        <Tag x={featX} y={featTagY} text="feature/greeting" color={C.orange} opacity={tagFade} />
        <Edge from={headStart} to={[headTipX, headTipY]} p={hm.arrow} color={C.text} w={3} gap={3} />
        <HeadTag x={headPos[0]} y={headPos[1]} />

        <Txt x={F[0]} y={featTagY} size={32} fill={C.muted} anchor="middle" opacity={t(f, 272, 290)}>
          F stays in history
        </Txt>
      </Canvas>
      <Pill text="Live demo: conflict" color={C.amber} p={t(f, 292, 310)} />
    </Frame>
  );
};

/* ============================================================
   Scene 7 — Rebase preview (local 0..359; end pause automatic)
   ============================================================ */
export const Scene7: React.FC = () => {
  const f = useCurrentFrame();
  const R = 42;

  // merge (left)
  const L1: P = [210, 680];
  const L2: P = [390, 680];
  const LM1: P = [570, 680];
  const LF: P = [570, 520];
  const LM: P = [750, 680];

  // rebase (right)
  const B1: P = [1070, 680];
  const B2: P = [1240, 680];
  const BM1: P = [1410, 680];
  const BF: P = [1580, 680]; // new F'
  const OF: P = [1240, 500]; // old F

  const oldP = t(f, 235, 255);
  const reapply = t(f, 200, 236);

  return (
    <Frame>
      <Title text="Rebase preview" />
      <Canvas>
        <line x1={960} y1={250} x2={960} y2={850} stroke={C.border} strokeWidth={2} opacity={t(f, 5, 25)} />
        <Txt x={120} y={262} size={56} weight={700} opacity={t(f, 6, 24)}>Merge</Txt>
        <Txt x={1020} y={262} size={56} weight={700} opacity={t(f, 10, 28)}>Rebase</Txt>
        <Txt x={120} y={332} size={36} fill={C.muted} opacity={t(f, 120, 140)}>Keeps the divergent history</Txt>
        <Txt x={1020} y={332} size={36} fill={C.muted} opacity={t(f, 205, 225)}>Reapplies commits onto a new base</Txt>

        {/* merge graph */}
        <Edge from={L2} to={L1} r1={R} r2={R} p={t(f, 34, 56)} color={C.green} />
        <Edge from={LM1} to={L2} r1={R} r2={R} p={t(f, 48, 70)} color={C.green} />
        <Edge from={LF} to={L2} r1={R} r2={R} p={t(f, 60, 82)} color={C.orange} />
        <Edge from={LM} to={LM1} r1={R} r2={R} p={t(f, 88, 110)} color={C.green} />
        <Edge from={LM} to={LF} r1={R} r2={R} p={t(f, 88, 110)} color={C.orange} />
        <CommitNode x={L1[0]} y={L1[1]} r={R} label="C1" p={t(f, 20, 40, popE)} />
        <CommitNode x={L2[0]} y={L2[1]} r={R} label="C2" p={t(f, 34, 54, popE)} />
        <CommitNode x={LM1[0]} y={LM1[1]} r={R} label="M1" p={t(f, 48, 68, popE)} />
        <CommitNode x={LF[0]} y={LF[1]} r={R} label="F" kind="orange" p={t(f, 60, 80, popE)} />
        <CommitNode x={LM[0]} y={LM[1]} r={R} label="M" p={t(f, 84, 106, popE)} />
        <Edge from={[LF[0], 445]} to={LF} r2={R} p={t(f, 100, 118)} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={LF[0]} y={415} text="feature/greeting" color={C.orange} p={t(f, 98, 116, popE)} />
        <Edge from={[LM[0], 785]} to={LM} r2={R} p={t(f, 100, 118)} color={C.green} head={false} w={3} gap={4} />
        <Tag x={LM[0]} y={815} text="main" color={C.green} p={t(f, 98, 116, popE)} />

        {/* rebase graph */}
        <Edge from={B2} to={B1} r1={R} r2={R} p={t(f, 104, 126)} color={C.green} />
        <Edge from={BM1} to={B2} r1={R} r2={R} p={t(f, 116, 138)} color={C.green} />
        <Edge from={OF} to={B2} r1={R} r2={R} p={t(f, 128, 150)} color={C.orange} opacity={1 - oldP} />
        <Edge from={OF} to={B2} r1={R} r2={R} color={C.muted} dashed opacity={oldP} />
        <CommitNode x={B1[0]} y={B1[1]} r={R} label="C1" p={t(f, 100, 120, popE)} />
        <CommitNode x={B2[0]} y={B2[1]} r={R} label="C2" p={t(f, 108, 128, popE)} />
        <CommitNode x={BM1[0]} y={BM1[1]} r={R} label="M1" p={t(f, 118, 138, popE)} />
        <CommitNode x={OF[0]} y={OF[1]} r={R} label="F" kind="orange" p={t(f, 130, 150, popE)} old={oldP} />
        <Txt x={OF[0] - 70} y={OF[1]} size={32} fill={C.muted} anchor="end" opacity={t(f, 255, 272)}>old</Txt>

        <Edge from={[BM1[0], 600]} to={BM1} r2={R} p={t(f, 150, 168)} color={C.green} head={false} w={3} gap={4} />
        <Tag x={BM1[0]} y={570} text="main" color={C.green} p={t(f, 148, 166, popE)} />
        <Edge from={[OF[0], 425]} to={OF} r2={R} p={t(f, 160, 178)} color={C.orange} head={false} w={3} gap={4} opacity={1 - t(f, 235, 250)} />
        <Tag x={OF[0]} y={395} text="feature/greeting" color={C.orange} p={t(f, 158, 176, popE)} opacity={1 - t(f, 235, 250)} />

        {/* reapply arrow (curved) */}
        {reapply > 0.01 && (
          <g opacity={1}>
            <path
              d="M 1284 490 C 1420 400 1570 430 1580 626"
              fill="none"
              stroke={C.amber}
              strokeWidth={4}
              strokeDasharray="12 10"
              strokeLinecap="round"
              pathLength={1000}
              style={{strokeDashoffset: 0}}
              opacity={reapply}
            />
            <polygon points="0,0 -20,-11 -20,11" fill={C.amber} transform="translate(1580 634) rotate(90)" opacity={t(f, 226, 238)} />
            <Txt x={1470} y={398} size={32} fill={C.amber} anchor="middle" opacity={t(f, 214, 230)}>reapply</Txt>
          </g>
        )}

        <Edge from={BF} to={BM1} r1={R} r2={R} p={t(f, 228, 248)} color={C.orange} />
        <CommitNode x={BF[0]} y={BF[1]} r={R} label={'F\u2032'} kind="orange" p={t(f, 224, 244, popE)} ring={t(f, 240, 270)} ringColor={C.orange} />
        <Txt x={BF[0] + 62} y={BF[1]} size={32} fill={C.orange} opacity={t(f, 258, 274)}>new</Txt>
        <Edge from={[BF[0], 760]} to={BF} r2={R} p={t(f, 246, 262)} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={BF[0]} y={790} text="feature/greeting" color={C.orange} p={t(f, 244, 262, popE)} />

        {/* warning bar */}
        <g opacity={t(f, 285, 310)} transform={`translate(0 ${(1 - t(f, 285, 310)) * 10})`}>
          <rect x={120} y={882} width={1680} height={78} rx={16} fill={C.surface} stroke={C.border} strokeWidth={2} />
          <rect x={120} y={882} width={8} height={78} fill={C.amber} />
          <Txt x={156} y={921} size={38} fill={C.text}>
            <tspan fill={C.amber} fontWeight={700}>New commit IDs</tspan>
            <tspan fill={C.muted}>{' / '}</tspan>
            <tspan>avoid rewriting shared history without coordination</tspan>
          </Txt>
        </g>
      </Canvas>
      <Pill text="concept only, not in the demo" color={C.muted} p={t(f, 20, 40)} />
    </Frame>
  );
};
