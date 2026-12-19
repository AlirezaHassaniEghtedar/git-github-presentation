import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Arrow, enter, Icon, label, Machine, mono, panel, progress, sampleUrl, Shot} from './diagram';

export function Authentication() {
  const frame = useCurrentFrame();
  return <Shot id="authentication" title="HTTPS or SSH">
    <div style={{display: 'grid', gridTemplateColumns: '1.28fr 190px 1fr', rowGap: 35, alignItems: 'center'}}>
      <div style={{...panel, minHeight: 238, borderLeft: `5px solid ${theme.blue}`, ...enter(frame, 0, 42)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Icon kind="lock" color={theme.blue} />
          <strong style={{...label, fontSize: 47}}>HTTPS</strong>
        </div>
        <p style={{...label, marginTop: 14}}>Credential manager or browser sign-in</p>
        <p style={{...label, fontSize: 36, color: theme.muted, marginTop: 10}}>Or a personal access token (PAT)</p>
      </div>
      <div style={{display: 'grid', justifyContent: 'center'}}>
        <Arrow direction="right" color={theme.blue} amount={progress(frame, 29, 90)} packet />
      </div>
      <div style={{...panel, borderTopColor: theme.blue, ...enter(frame, 54, 94)}}>
        <Machine kind="server" color={theme.blue}>GitHub</Machine>
        <p style={{...label, color: theme.muted, marginTop: 14}}>HTTPS authentication</p>
      </div>
      <div style={{...panel, minHeight: 238, borderLeft: `5px solid ${theme.git}`, ...enter(frame, 98, 151)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Icon kind="key" color={theme.git} />
          <strong style={{...label, fontSize: 47}}>SSH</strong>
        </div>
        <p style={{...label, marginTop: 14}}>Private key stays on this machine</p>
        <p style={{...label, fontSize: 36, color: theme.muted, marginTop: 10}}>The client proves possession of it</p>
      </div>
      <div style={{display: 'grid', justifyContent: 'center'}}>
        <Arrow direction="right" color={theme.blue} amount={progress(frame, 145, 221)} />
      </div>
      <div style={{...panel, borderTopColor: theme.blue, ...enter(frame, 175, 230)}}>
        <Machine kind="server" color={theme.blue}>GitHub</Machine>
        <p style={{...label, color: theme.muted, marginTop: 14}}>Public key registered here</p>
      </div>
    </div>
    <p style={{...label, fontSize: 36, color: theme.amber, marginTop: 37, ...enter(frame, 223, 257)}}>
      For Git over HTTPS, use a credential manager or token instead of your account password.
    </p>
  </Shot>;
}

export function Clone() {
  const frame = useCurrentFrame();
  const split = progress(frame, 30, 90);
  return <Shot id="clone" title="Clone or download ZIP">
    <div style={{display: 'grid', justifyContent: 'center'}}>
      <Machine kind="server" color={theme.blue}>GitHub · hello-friend</Machine>
    </div>
    <svg viewBox="0 0 1680 92" width="1680" height="92" fill="none" aria-hidden="true"
      style={{display: 'block', opacity: split}}>
      <path d="M840 4v30H411v44m429-44h429v44m-870-11 12 12 12-12m834 0 12 12 12-12"
        stroke={theme.blue} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36}}>
      <div style={{...panel, borderTopColor: theme.blue, minHeight: 259, ...enter(frame, 80, 133)}}>
        <Machine kind="laptop" color={theme.blue}>Sara’s clone</Machine>
        <p style={{...label, marginTop: 16}}>Working files + commit history</p>
        <p style={{...label, fontSize: 36, color: theme.muted, marginTop: 14}}>
          Remote information saved as <code style={mono}>origin</code>
        </p>
      </div>
      <div style={{...panel, borderTopColor: theme.muted, minHeight: 259, ...enter(frame, 117, 174)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 15}}>
          <Icon kind="file" color={theme.muted} />
          <strong style={label}>Download ZIP</strong>
        </div>
        <p style={{...label, marginTop: 16}}>Files from the selected snapshot</p>
        <p style={{...label, fontSize: 36, color: theme.muted, marginTop: 14}}>No Git history</p>
      </div>
    </div>
    <div style={{...panel, borderLeft: `5px solid ${theme.blue}`, marginTop: 35, ...enter(frame, 185, 241)}}>
      <code style={{...mono, display: 'block', whiteSpace: 'pre-wrap'}}>
        <span style={{display: 'inline-block'}}>git clone {sampleUrl}</span>{' '}
        <span style={{display: 'block', paddingLeft: 70, color: theme.blue}}>hello-friend-colleague</span>
      </code>
    </div>
  </Shot>;
}
