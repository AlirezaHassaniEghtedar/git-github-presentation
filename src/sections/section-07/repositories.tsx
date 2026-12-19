import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Arrow, Commits, enter, Icon, label, Machine, mono, panel, progress, sampleUrl, Shot} from './diagram';

export function Repository() {
  const frame = useCurrentFrame();
  return <Shot id="repository" title="Remote repositories">
    <div style={{display: 'grid', gridTemplateColumns: '1fr 116px 1fr', alignItems: 'stretch'}}>
      <div style={{...panel, borderTopColor: theme.git, minHeight: 272}}>
        <Machine kind="laptop" color={theme.git}>Ali’s laptop</Machine>
        <Commits nodes={['A', 'B', 'C']} color={theme.text} />
        <p style={{...mono, margin: 0, color: theme.green}}>main</p>
      </div>
      <div aria-hidden="true" style={{alignSelf: 'center', margin: '0 22px', height: 3,
        background: 'repeating-linear-gradient(90deg, #526070 0 7px, transparent 7px 14px)',
        opacity: progress(frame, 43, 88)}} />
      <div style={{...panel, borderTopColor: theme.blue, ...enter(frame, 43, 94)}}>
        <Machine kind="server" color={theme.blue}>GitHub remote</Machine>
        <p style={{...mono, fontSize: 42, margin: '18px 0 14px'}}>hello-friend</p>
        <p style={{...label, color: theme.muted}}>Empty · no commits</p>
      </div>
    </div>
    <div style={{marginTop: 45, ...enter(frame, 105, 158)}}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28}}>
        <div style={{...panel, background: '#132030'}}>
          <strong style={{...label, color: theme.blue}}>Public</strong>
          <p style={{...label, marginTop: 8}}>Anyone can view it</p>
        </div>
        <div style={{...panel, background: '#132030'}}>
          <strong style={{...label, color: theme.blue}}>Private</strong>
          <p style={{...label, marginTop: 8}}>Only people with access can view it</p>
        </div>
      </div>
      <p style={{...label, fontSize: 36, color: theme.amber, marginTop: 23}}>
        Visibility controls access. The license governs reuse.
      </p>
      <div style={{display: 'flex', alignItems: 'center', gap: 15, marginTop: 20}}>
        <Icon kind="file" color={theme.muted} />
        <span style={{...mono, color: theme.text}}>README</span>
        <span style={{...label, fontSize: 36, color: theme.muted}}>describes the project when added</span>
      </div>
    </div>
  </Shot>;
}

export function Connect() {
  const frame = useCurrentFrame();
  const transfer = progress(frame, 142, 235);
  const done = frame >= 235;
  return <Shot id="connect" title="Connect and push">
    <div style={{...panel, borderLeft: `5px solid ${theme.git}`}}>
      {[
        `git remote add origin ${sampleUrl}`,
        'git remote -v',
        'git push -u origin main',
      ].map((command, index) => <code key={command} style={{...mono, display: 'block', whiteSpace: 'nowrap',
        color: index === 2 ? theme.green : theme.text, margin: index === 1 ? '8px 0' : 0,
        ...enter(frame, index * 22, index * 22 + 28)}}>{command}</code>)}
    </div>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 205px 1fr', alignItems: 'center', marginTop: 45}}>
      <div style={{...panel, minHeight: 299, borderTopColor: theme.git}}>
        <Machine kind="laptop" color={theme.git}>Ali’s laptop</Machine>
        <Commits nodes={['A', 'B', 'C']} color={theme.text} />
        <div style={{...mono, display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{color: theme.green}}>main</span>
          <span style={{color: theme.muted, opacity: done ? 1 : 0}}>↔</span>
          <span style={{color: theme.blue, opacity: done ? 1 : 0}}>origin/main</span>
        </div>
        <p style={{...label, fontSize: 36, marginTop: 11, color: theme.muted, opacity: done ? 1 : 0}}>
          Local branch and its upstream
        </p>
      </div>
      <div style={{display: 'grid', justifyItems: 'center', gap: 8}} aria-label="Push sends commits to the remote">
        <span style={{...mono, color: theme.blue, opacity: transfer > 0 ? 1 : 0}}>push</span>
        <Arrow direction="right" color={theme.blue} amount={transfer} packet />
      </div>
      <div style={{...panel, minHeight: 299, borderTopColor: theme.blue}}>
        <Machine kind="server" color={theme.blue}>GitHub remote</Machine>
        {done ? <>
          <Commits nodes={['A', 'B', 'C']} color={theme.blue} />
          <span style={{...mono, color: theme.blue}}>main</span>
        </> : <p style={{...label, color: theme.muted, marginTop: 22}}>Empty · no commits</p>}
      </div>
    </div>
    <p style={{...label, marginTop: 40, ...enter(frame, 237, 270)}}>
      <strong style={{color: theme.git}}>Commit</strong> records changes locally.
      {' '}<strong style={{color: theme.blue}}>Push</strong> sends recorded commits.
    </p>
  </Shot>;
}
