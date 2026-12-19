import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Icon, mono, note, panel, reveal, Shot, text} from './layout';

export function Quiz() {
  const frame = useCurrentFrame();
  return <Shot id="quiz" title="Public repo, no license?">
    <div style={{display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 46, alignItems: 'start'}}>
      <div>
        <p style={{...text, fontSize: 57, fontWeight: 700}}>Can you freely reuse it?</p>
        <div style={{marginTop: 30, ...reveal(frame, 145, 185)}}>
          <p style={{...text, color: theme.amber, fontSize: 56, fontWeight: 700}}>Not automatically.</p>
          <div style={{display: 'grid', gap: 19, marginTop: 34}}>
            <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
              <Icon kind="eye" color={theme.blue} size={52} />
              <p style={{...note, color: theme.text}}>Platform visibility enables access.</p>
            </div>
            <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
              <Icon kind="lock" color={theme.amber} size={52} />
              <p style={{...note, color: theme.text}}>Default copyright still applies.</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{...panel, borderTop: `4px solid ${theme.green}`, ...reveal(frame, 22, 74)}}>
        <Icon kind="key" color={theme.green} />
        <h2 style={{...mono, margin: '17px 0', fontSize: 52}}>The Unlicense</h2>
        <p style={{...text, fontSize: 39}}>Public-domain dedication with a broad permission fallback.</p>
        <p style={{...note, marginTop: 23}}>Effectiveness varies by jurisdiction.</p>
      </div>
    </div>
  </Shot>;
}

const checks = [
  'Who owns the code?',
  'Which freedoms and conditions?',
  'What do the dependencies allow?',
];

export function Choose() {
  const frame = useCurrentFrame();
  return <Shot id="choose" title="Choose and add a LICENSE">
    <div style={{display: 'grid', gridTemplateColumns: '1fr .86fr', gap: 59, alignItems: 'start'}}>
      <div>
        <ol style={{listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 24}}>
          {checks.map((check, index) => <li key={check} style={{...text, minHeight: 67, display: 'flex',
            alignItems: 'center', gap: 20, ...reveal(frame, index * 22, index * 22 + 37)}}>
            <span aria-hidden="true" style={{width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
              border: `3px solid ${theme.green}`}} />
            {check}
          </li>)}
        </ol>
        <p style={{...mono, color: theme.blue, margin: '21px 0 0', ...reveal(frame, 72, 108)}}>
          choosealicense.com
        </p>
      </div>
      <div style={{...panel, ...reveal(frame, 27, 76)}}>
        <h2 style={{...text, fontSize: 45, color: theme.blue}}>Repository root</h2>
        <ul style={{listStyle: 'none', margin: '20px 0 0', padding: 0, display: 'grid', gap: 8}}>
          {['README.md', 'index.html', 'LICENSE'].map(file => {
            const isLicense = file === 'LICENSE';
            const color = isLicense ? theme.green : theme.muted;
            return <li key={file} style={{...mono, display: 'flex', alignItems: 'center', gap: 13,
              color: isLicense ? theme.green : theme.text,
              ...(isLicense ? reveal(frame, 81, 129) : {})}}>
              <Icon kind="file" color={color} size={45} />
              <span>{file}</span>
              {isLicense && <span style={{...note, color: theme.muted, marginLeft: 'auto'}}>Standard text</span>}
            </li>;
          })}
        </ul>
      </div>
    </div>
    <div style={{marginTop: 52, borderTop: `2px solid ${theme.border}`, paddingTop: 28,
      ...reveal(frame, 147, 195)}}>
      <p style={{...text, fontSize: 50, fontWeight: 700, color: theme.text}}>
        Read the actual license; obtain permission when needed.
      </p>
      <p style={{...note, color: theme.amber, marginTop: 17}}>Live demo · Add a license template</p>
    </div>
  </Shot>;
}
