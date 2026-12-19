import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Arrow, Commits, enter, label, Machine, mono, panel, progress, Shot} from './diagram';

const columns = '332px 510px 150px 1fr';

function Pointer({name, value, remote = false}: {name: string; value: string; remote?: boolean}) {
  const color = remote ? theme.blue : theme.green;
  return <div style={{...mono, fontSize: 34, display: 'flex', alignItems: 'baseline', gap: 14}}>
    <code style={{color, font: 'inherit', minWidth: 239}}>{name}</code>
    <span style={{color: theme.text}}>{value}</span>
  </div>;
}

const operations = [
  {command: 'git fetch', note: 'Working files stay', start: 10, left: true,
    beforeMain: 'A', afterMain: 'A', beforeOrigin: 'A', afterOrigin: 'A → B',
    beforeRemote: ['A', 'B'], afterRemote: ['A', 'B'], remoteChange: 'B'},
  {command: 'git pull', note: 'Integrate into main', start: 105, left: true,
    beforeMain: 'A', afterMain: 'A → B', beforeOrigin: 'B', afterOrigin: 'B',
    beforeRemote: ['A', 'B'], afterRemote: ['A', 'B'], remoteChange: 'B'},
  {command: 'git push', note: 'After local commit C', start: 205, left: false,
    beforeMain: 'C', afterMain: 'C', beforeOrigin: 'B', afterOrigin: 'B → C',
    beforeRemote: ['A', 'B'], afterRemote: ['A', 'B', 'C'], remoteChange: 'B → C'},
] as const;

export function Exchange() {
  const frame = useCurrentFrame();

  return <Shot id="exchange" title="Fetch, pull and push">
    <div style={{display: 'grid', gridTemplateColumns: columns, gap: 15, marginBottom: 15}}>
      <span />
      <Machine kind="laptop" color={theme.git}>Ali’s laptop</Machine>
      <span />
      <Machine kind="server" color={theme.blue}>Remote gains commit B</Machine>
    </div>
    <div style={{display: 'grid', rowGap: 15}}>
      {operations.map(operation => {
        const flow = progress(frame, operation.start + 20, operation.start + 73);
        const arrived = frame >= operation.start + 73;
        return <div key={operation.command} style={{display: 'grid', alignItems: 'center',
          gridTemplateColumns: columns, gap: 15, minHeight: 162, padding: '12px 0',
          borderTop: `2px solid ${theme.border}`, ...enter(frame, operation.start, operation.start + 27)}}>
          <div>
            <code style={{...mono, fontSize: 43, color: operation.left ? theme.blue : theme.git}}>{operation.command}</code>
            <p style={{...label, fontSize: 36, marginTop: 9, color: theme.muted}}>{operation.note}</p>
          </div>
          <div style={{display: 'grid', gap: 11}}>
            <Pointer name="main" value={arrived ? operation.afterMain : operation.beforeMain} />
            <Pointer name="origin/main" remote value={arrived ? operation.afterOrigin : operation.beforeOrigin} />
          </div>
          <Arrow direction={operation.left ? 'left' : 'right'} width={140}
            color={operation.left ? theme.blue : theme.git} amount={flow}
            packet={operation.command !== 'git pull'} />
          <div>
            <Commits nodes={arrived ? operation.afterRemote : operation.beforeRemote} color={theme.blue} />
            <Pointer name="main" remote value={arrived ? operation.remoteChange : 'B'} />
          </div>
        </div>;
      })}
    </div>
    <p style={{...label, fontSize: 36, marginTop: 27, color: theme.muted, ...enter(frame, 280, 317)}}>
      Pull here fast-forwards. Each exchange runs on your command.
    </p>
  </Shot>;
}

const steps = ['Create empty repository', 'Connect', 'Push', 'Clone'];

export function Checkpoint() {
  const frame = useCurrentFrame();
  return <Shot id="checkpoint" title="Local ≠ Remote">
    <p style={{...label, color: theme.blue}}>Live demo checkpoint</p>
    <div style={{display: 'grid', gridTemplateColumns: '1.6fr 65px 1fr 65px 1fr 65px 1fr',
      alignItems: 'center', marginTop: 26}}>
      {steps.map((step, index) => <div key={step} style={{display: 'contents'}}>
        {index > 0 && <div style={{textAlign: 'center', color: theme.blue, fontSize: 49,
          ...enter(frame, index * 14, index * 14 + 22)}} aria-hidden="true">→</div>}
        <div style={{...panel, ...label, minHeight: 121, display: 'grid', placeItems: 'center',
          textAlign: 'center', borderTopColor: theme.blue, ...enter(frame, index * 14, index * 14 + 28)}}>
          {step}
        </div>
      </div>)}
    </div>
    <p style={{...label, fontSize: 36, marginTop: 23, color: theme.amber, ...enter(frame, 55, 91)}}>
      Leave README and license initialization unchecked for this workflow.
    </p>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 220px 1.15fr 220px 1fr',
      alignItems: 'center', marginTop: 70, ...enter(frame, 86, 138)}}>
      <div style={{...panel, borderTopColor: theme.git}}>
        <Machine kind="laptop" color={theme.git}>Ali</Machine>
        <p style={{...label, margin: '14px 0 0', color: theme.muted}}>Local</p>
      </div>
      <div style={{display: 'grid', justifyItems: 'center', color: theme.blue, ...mono}}>
        push<Arrow direction="right" color={theme.blue} />
      </div>
      <div style={{...panel, borderTopColor: theme.blue}}>
        <Machine kind="server" color={theme.blue}>GitHub</Machine>
        <p style={{...mono, margin: '14px 0 0'}}>hello-friend</p>
      </div>
      <div style={{display: 'grid', justifyItems: 'center', color: theme.blue, ...mono}}>
        clone<Arrow direction="right" color={theme.blue} />
      </div>
      <div style={{...panel, borderTopColor: theme.blue}}>
        <Machine kind="laptop" color={theme.blue}>Sara</Machine>
        <p style={{...label, margin: '14px 0 0', color: theme.muted}}>Local</p>
      </div>
    </div>
  </Shot>;
}
