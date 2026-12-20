import {Interactive, useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {appear, Canvas, heading, progress, QuestionGraph} from './graphics';

const quiz = [
  {question: 'Can Git work offline?', answer: 'Yes, for local operations.'},
  {question: 'Commit vs Push?', answer: 'Commit locally. Push to a remote.'},
  {question: 'Public repo = free reuse?', answer: 'Not automatically. Check the license.'},
];

// The two sequences share positions so the questions stay still as answers appear.
function Prompts({frame, answering}: {frame: number; answering: boolean}) {
  return <>
    <div style={heading}>Quick quiz</div>
    <div style={{position: 'absolute', top: 167, width: '100%'}}>
      {quiz.map(({question, answer}, index) => {
        const answerAt = 19 + index * 43;
        const answered = answering && frame >= answerAt;
        const entrance = answering ? undefined : appear(frame, index * 67 - 22, 22);
        return <div key={question} style={{
          height: 142, display: 'grid', gridTemplateColumns: '110px 690px 1fr',
          alignItems: 'center', position: 'relative', ...entrance,
        }}>
          {index !== 0 && <div aria-hidden="true" style={{
            position: 'absolute', left: 36, bottom: 109, width: 4, height: 66, background: theme.border,
          }} />}
          <div style={{display: 'grid', placeItems: 'center',
            width: 76, height: 76, borderRadius: '50%', boxSizing: 'border-box', background: theme.bg,
            border: `4px solid ${answered ? theme.green : theme.blue}`, font: `42px ${theme.mono}`}}>
            {index + 1}
          </div>
          <div style={{fontSize: 54, fontWeight: 700, letterSpacing: -1.7}}>{question}</div>
          {answered && <div style={{fontSize: 45, lineHeight: 1.2, display: 'flex', alignItems: 'center',
            gap: 21, letterSpacing: -0.7, ...appear(frame, answerAt)}}>
            <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true">
              <path d="M4 19L18 33 44 6" stroke={theme.green} strokeWidth="6" fill="none"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {answer}
          </div>}
        </div>;
      })}
    </div>
    {(!answering || frame < 16) && <div style={{
      position: 'absolute', left: 1046, top: 152, opacity: answering ? 1 - progress(frame, 0, 16) : 1,
    }}>
      <QuestionGraph frame={answering ? 80 : frame - 6} />
    </div>}
  </>;
}

export function Questions() {
  const frame = useCurrentFrame();
  return <Canvas shot="questions"><Prompts frame={frame} answering={false} /></Canvas>;
}

export function Answers() {
  const frame = useCurrentFrame();
  return <Canvas shot="answers">
    <Prompts frame={frame} answering />
    <div style={{position: 'absolute', top: 635, width: '100%', borderTop: `2px solid ${theme.border}`,
      paddingTop: 34, ...appear(frame, 150, 27)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 63, fontSize: 47}}>
        <strong style={{color: theme.green}}>Practice</strong>
        <div style={{fontWeight: 700, wordSpacing: 9}}>3 commits → branch → merge → push → PR</div>
      </div>
      <div style={{marginTop: 20, color: theme.muted, fontSize: 37, ...appear(frame, 179, 28)}}>
        Commit on your branch. Merge updates from main, then push your branch.
      </div>
    </div>
  </Canvas>;
}

const references = [
  {name: 'Pro Git', address: 'git-scm.com/book'},
  {name: 'GitHub Docs', address: 'docs.github.com'},
  {name: 'Learn Git Branching', address: 'learngitbranching.js.org'},
];

export function Closing() {
  const frame = useCurrentFrame();
  return <Canvas shot="closing">
    <div style={{position: 'absolute', top: 143, left: 0}}>
      <Interactive.Div name="Thank you" style={{
        fontSize: 108, lineHeight: 1.13, fontWeight: 700, letterSpacing: -5,
      }}>Thank you</Interactive.Div>
      <Interactive.Div name="Questions" style={{
        fontSize: 108, lineHeight: 1.13, fontWeight: 700, letterSpacing: -5,
        color: theme.blue, ...appear(frame, 15, 30),
      }}>Questions?</Interactive.Div>
    </div>
    <div style={{position: 'absolute', top: 49, left: 1046}}>
      <QuestionGraph frame={frame} />
    </div>
    <div style={{position: 'absolute', top: 609, borderTop: `2px solid ${theme.border}`,
      paddingTop: 44, width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr 1.1fr', ...appear(frame, 53)}}>
      {references.map(({name, address}, index) => <div key={address} style={appear(frame, 59 + index * 13)}>
        <div style={{fontSize: 42, fontWeight: 700, letterSpacing: -1}}>{name}</div>
        <div style={{font: `39px/1.3 ${theme.mono}`, color: theme.blue, marginTop: 15}}>{address}</div>
      </div>)}
    </div>
  </Canvas>;
}
