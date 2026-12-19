import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {C, MONO, SANS, clamp01, inOutE, lerp, popE, t} from './palette';
import {Canvas, CmdChip, CommitNode, Edge, Frame, HeadTag, Pill, Tag, Term, Title, Txt, headMotion, type P} from './kit';

/* ============================================================
   Scene 1 — Branch = pointer  (local 0..479, pause at 450)
   ============================================================ */
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const R = 52;
  const c1: P = [320, 700];
  const c2: P = [700, 700];
  const mainX = 560;
  const featX = 850;
  const tagY = 410;
  const headY = 300;
  const hm = headMotion(f, 150, 350, 26);
  const headX = lerp(mainX, featX, hm.slide);
  const tipX = hm.onNew ? featX : mainX;

  return (
    <Frame>
      <Title text="A branch is a pointer" />
      <Canvas>
        <Edge from={c2} to={c1} r1={R} r2={R} p={t(f, 50, 80)} color={C.green} />
        <CommitNode x={c1[0]} y={c1[1]} r={R} label="C1" p={t(f, 12, 32, popE)} />
        <CommitNode x={c2[0]} y={c2[1]} r={R} label="C2" p={t(f, 44, 64, popE)} ring={t(f, 245, 285)} ringColor={C.orange} />
        <Txt x={510} y={800} size={34} fill={C.muted} anchor="middle" opacity={t(f, 84, 104)}>
          arrows point to the parent commit
        </Txt>

        {/* main pointer */}
        <Edge from={[mainX, tagY + 30]} to={c2} r2={R} p={t(f, 112, 136)} color={C.green} head={false} w={3} gap={4} />
        <Tag x={mainX} y={tagY} text="main" color={C.green} p={t(f, 110, 128, popE)} />

        {/* new branch pointer: same commit */}
        <Edge from={[featX, tagY + 30]} to={c2} r2={R} p={t(f, 252, 276)} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={featX} y={tagY} text="feature/greeting" color={C.orange} p={t(f, 250, 268, popE)} />

        {/* HEAD */}
        <Edge from={[headX, headY + 29]} to={[tipX, tagY - 30]} p={hm.arrow} color={C.text} w={3} gap={4} />
        <HeadTag x={headX} y={headY} p={t(f, 140, 156, popE)} />

        <Txt x={860} y={684} size={46} fill={C.text} weight={700} opacity={t(f, 290, 312)}>
          One commit, two pointers
        </Txt>
        <Txt x={860} y={740} size={34} fill={C.muted} opacity={t(f, 298, 320)}>
          no files are copied
        </Txt>
      </Canvas>
      <Term f={f} appear={200} lines={[{text: 'git switch -c feature/greeting', at: 210}]} />
    </Frame>
  );
};

/* ============================================================
   Scene 2 — Independent work (local 0..479, pause at 450)
   Starts from the exact end state of Scene 1.
   ============================================================ */
export const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const R = 52;
  const c1: P = [320, 700];
  const c2: P = [700, 700];
  const F: P = [1060, 520];
  const mainX = 560;
  const tagY = 410;
  const headY = 300;

  const featProg = t(f, 150, 185, inOutE);
  const featX = lerp(850, 1060, featProg);
  const featTarget: P = [lerp(c2[0], F[0], featProg), lerp(c2[1], F[1], featProg)];

  const move = 225;
  const hm = headMotion(f, -100, move, 26);
  const headX = hm.onNew ? lerp(1060, mainX, hm.slide) : featX;
  const tipX = hm.onNew ? mainX : featX;

  // working file text: base "Hello, Git" + inserted "Hub" + "!"
  const nIns =
    f < 245
      ? Math.min(3, Math.floor(clamp01((f - 90) / 20) * 3.0001))
      : 3 - Math.min(3, Math.floor(clamp01((f - 245) / 17) * 3.0001));
  const editing = (f >= 90 && f < 114) || (f >= 245 && f < 266);
  const caret = editing && Math.floor(f / 8) % 2 === 0;
  const ins = 'Hub'.slice(0, nIns);
  const border = interpolateColors(f, [245, 270], [C.orange, C.green]);
  const onMain = f >= 258;
  const panelP = t(f, 24, 50);
  const early = 1 - t(f, 14, 30);

  return (
    <Frame enter={false}>
      <Title text="Independent work" delay={0} />
      <Canvas>
        <Edge from={c2} to={c1} r1={R} r2={R} color={C.green} />
        <CommitNode x={c1[0]} y={c1[1]} r={R} label="C1" />
        <CommitNode x={c2[0]} y={c2[1]} r={R} label="C2" />
        <Txt x={510} y={800} size={34} fill={C.muted} anchor="middle" opacity={early}>
          arrows point to the parent commit
        </Txt>
        <Txt x={860} y={684} size={46} fill={C.text} weight={700} opacity={early}>
          One commit, two pointers
        </Txt>
        <Txt x={860} y={740} size={34} fill={C.muted} opacity={early}>
          no files are copied
        </Txt>

        {/* commit F on the feature branch */}
        <Edge from={F} to={c2} r1={R} r2={R} p={t(f, 134, 160)} color={C.orange} />
        <CommitNode x={F[0]} y={F[1]} r={R} label="F" kind="orange" p={t(f, 130, 150, popE)} />

        {/* captions: what each commit contains */}
        <Txt x={c2[0]} y={792} size={32} mono fill={C.text} anchor="middle" opacity={t(f, 50, 70)}>
          Hello, Git!
        </Txt>
        <Txt x={F[0]} y={612} size={32} mono fill={C.text} anchor="middle" opacity={t(f, 150, 170)}>
          Hello, GitHub!
        </Txt>

        {/* pointers */}
        <Edge from={[mainX, tagY + 30]} to={c2} r2={R} color={C.green} head={false} w={3} gap={4} />
        <Tag x={mainX} y={tagY} text="main" color={C.green} />
        <Edge from={[featX, tagY + 30]} to={featTarget} r2={R} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={featX} y={tagY} text="feature/greeting" color={C.orange} />
        <Edge from={[headX, headY + 29]} to={[tipX, tagY - 30]} p={hm.arrow} color={C.text} w={3} gap={4} />
        <HeadTag x={headX} y={headY} />
      </Canvas>

      {/* working file */}
      <div
        style={{
          position: 'absolute',
          left: 1320,
          top: 250,
          width: 480,
          height: 190,
          boxSizing: 'border-box',
          background: C.surface,
          border: `3px solid ${border}`,
          borderRadius: 18,
          opacity: panelP,
          transform: `translateY(${(1 - panelP) * 14}px)`,
          padding: '20px 32px',
        }}
      >
        <div style={{fontFamily: SANS, fontSize: 30, color: C.muted}}>index.html</div>
        <div style={{fontFamily: MONO, fontSize: 44, color: C.text, marginTop: 22, whiteSpace: 'pre', height: 56}}>
          {'Hello, Git'}
          <span style={{color: C.orange}}>{ins}</span>
          {'!'}
          <span style={{position: 'relative', display: 'inline-block', width: 0}}>
            <span style={{position: 'absolute', left: -2, top: -34, width: 3, height: 44, background: C.amber, opacity: caret ? 1 : 0}} />
          </span>
        </div>
        <div style={{fontFamily: SANS, fontSize: 28, color: onMain ? C.green : C.orange, marginTop: 4}}>
          {onMain ? 'on main' : 'on feature/greeting'}
        </div>
      </div>

      <Term f={f} appear={-100} out={20} lines={[{text: 'git switch -c feature/greeting', at: -100}]} />
      <Term f={f} appear={195} out={288} lines={[{text: 'git switch main', at: 205}]} />
      <CmdChip x={120} cmd="git branch" note="list branches" p={t(f, 300, 318)} />
      <CmdChip x={780} cmd="git switch" note="move HEAD" p={t(f, 312, 330)} />
      <Pill text="Live demo: branches" color={C.amber} p={t(f, 340, 356)} />
    </Frame>
  );
};

/* ============================================================
   Scene 3 — Fast-forward vs merge (local 0..509, pause at 480)
   ============================================================ */
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const R = 44;
  const rowY = 700;
  const tagMainY = 815;

  // left: fast-forward
  const L1: P = [270, rowY];
  const L2: P = [480, rowY];
  const LF: P = [690, rowY];
  // right: divergent
  const R1: P = [1030, rowY];
  const R2: P = [1240, rowY];
  const RF: P = [1450, 520];
  const RM1: P = [1450, rowY];
  const RM: P = [1660, rowY];

  const moveL = t(f, 225, 268, inOutE);
  const moveR = t(f, 250, 288, inOutE);
  const lMainX = lerp(L2[0], LF[0], moveL);
  const rMainX = lerp(RM1[0], RM[0], moveR);
  const lTarget: P = [lMainX, rowY];
  const rTarget: P = [rMainX, rowY];

  const premise = t(f, 110, 130) * (1 - t(f, 282, 296));
  const result = t(f, 292, 310);

  return (
    <Frame>
      <Title text="Two ways to merge" />
      <Canvas>
        <line x1={960} y1={250} x2={960} y2={850} stroke={C.border} strokeWidth={2} opacity={t(f, 5, 25)} />

        <Txt x={120} y={262} size={56} weight={700} opacity={t(f, 6, 24)}>
          Fast-forward
        </Txt>
        <Txt x={1020} y={262} size={56} weight={700} opacity={t(f, 10, 28)}>
          Merge commit
        </Txt>
        <Txt x={120} y={332} size={36} fill={C.muted} opacity={premise}>
          main is behind feature
        </Txt>
        <Txt x={1020} y={332} size={36} fill={C.muted} opacity={premise}>
          both branches have new commits
        </Txt>
        <Txt x={120} y={332} size={36} fill={C.green} opacity={result}>
          main moves to F. No merge commit.
        </Txt>
        <Txt x={1020} y={332} size={36} fill={C.green} opacity={result}>
          M has two parents: M1 and F
        </Txt>

        {/* ---- left graph ---- */}
        <Edge from={L2} to={L1} r1={R} r2={R} p={t(f, 34, 60)} color={C.green} />
        <Edge from={LF} to={L2} r1={R} r2={R} p={t(f, 66, 92)} color={C.orange} />
        <CommitNode x={L1[0]} y={L1[1]} r={R} label="C1" p={t(f, 20, 40, popE)} />
        <CommitNode x={L2[0]} y={L2[1]} r={R} label="C2" p={t(f, 34, 54, popE)} />
        <CommitNode x={LF[0]} y={LF[1]} r={R} label="F" kind="orange" p={t(f, 60, 80, popE)} outline={t(f, 268, 284)} />
        <Edge from={[LF[0], 590]} to={LF} r2={R} p={t(f, 104, 122)} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={LF[0]} y={560} text="feature/greeting" color={C.orange} p={t(f, 100, 118, popE)} />
        <Edge from={[lMainX, tagMainY - 30]} to={lTarget} r2={R} p={t(f, 94, 112)} color={C.green} head={false} w={3} gap={4} />
        <Tag x={lMainX} y={tagMainY} text="main" color={C.green} p={t(f, 90, 108, popE)} />

        {/* ---- right graph ---- */}
        <Edge from={R2} to={R1} r1={R} r2={R} p={t(f, 44, 70)} color={C.green} />
        <Edge from={RF} to={R2} r1={R} r2={R} p={t(f, 74, 100)} color={C.orange} />
        <Edge from={RM1} to={R2} r1={R} r2={R} p={t(f, 74, 100)} color={C.green} />
        <CommitNode x={R1[0]} y={R1[1]} r={R} label="C1" p={t(f, 30, 50, popE)} />
        <CommitNode x={R2[0]} y={R2[1]} r={R} label="C2" p={t(f, 44, 64, popE)} />
        <CommitNode x={RF[0]} y={RF[1]} r={R} label="F" kind="orange" p={t(f, 70, 90, popE)} />
        <CommitNode x={RM1[0]} y={RM1[1]} r={R} label="M1" p={t(f, 70, 90, popE)} />
        <Edge from={RM} to={RM1} r1={R} r2={R} p={t(f, 240, 272)} color={C.green} />
        <Edge from={RM} to={RF} r1={R} r2={R} p={t(f, 240, 272)} color={C.orange} />
        <CommitNode x={RM[0]} y={RM[1]} r={R} label="M" p={t(f, 235, 258, popE)} />
        <Edge from={[RF[0], 450]} to={RF} r2={R} p={t(f, 104, 122)} color={C.orange} head={false} w={3} gap={4} />
        <Tag x={RF[0]} y={420} text="feature/greeting" color={C.orange} p={t(f, 100, 118, popE)} />
        <Edge from={[rMainX, tagMainY - 30]} to={rTarget} r2={R} p={t(f, 94, 112)} color={C.green} head={false} w={3} gap={4} />
        <Tag x={rMainX} y={tagMainY} text="main" color={C.green} p={t(f, 90, 108, popE)} />

        <Txt x={1010} y={920} size={36} fill={C.muted} opacity={t(f, 322, 342)}>
          same command, different history
        </Txt>
      </Canvas>
      <Term f={f} appear={170} lines={[{text: 'git merge feature/greeting', at: 178}]} />
    </Frame>
  );
};
