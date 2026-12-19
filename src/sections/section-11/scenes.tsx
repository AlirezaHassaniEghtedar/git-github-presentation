import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Arrow, enter, Icon, label, mono, move, note, panel, Shot} from './visual';

const statuses = [
  {name: 'To do', color: theme.muted, start: 0},
  {name: 'In progress', color: theme.amber, start: 90},
  {name: 'Done', color: theme.green, start: 147},
] as const;

export function Plan() {
  const frame = useCurrentFrame();
  return <Shot id="plan" title="Plan and communicate">
    <div style={{display: 'grid', gridTemplateColumns: '1fr 91px 1.08fr 91px 1fr', alignItems: 'center'}}>
      <div style={{...panel, minHeight: 326, borderTop: `4px solid ${theme.git}`}}>
        <Icon kind="issue" color={theme.git} size={68} />
        <h2 style={{...label, fontSize: 49, marginTop: 15}}>Issues</h2>
        <p style={{...label, marginTop: 19, maxWidth: 340}}>Fix temperature reading</p>
        <p style={{...note, marginTop: 18, color: theme.git}}>Ali · Bug report</p>
      </div>
      <div style={{display: 'grid', justifyContent: 'center'}}>
        <Arrow amount={move(frame, 28, 76)} />
      </div>
      <div style={{...panel, minHeight: 326, borderTop: `4px solid ${theme.blue}`,
        ...enter(frame, 39, 77)}}>
        <Icon kind="board" color={theme.blue} size={68} />
        <h2 style={{...label, fontSize: 49, marginTop: 15}}>Projects</h2>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1.45fr 1fr', marginTop: 26}}>
          {statuses.map(({name, color, start}, index) => {
            const reached = frame >= start;
            const current = reached && (index === statuses.length - 1 || frame < statuses[index + 1].start);
            return <div key={name} style={{position: 'relative', textAlign: 'center', ...note, color: reached ? color : theme.muted}}>
              {index > 0 && <div aria-hidden="true" style={{position: 'absolute', top: 13, right: '50%',
                width: index === 1 ? '85%' : '123%', height: 2, background: reached ? color : theme.border}} />}
              <div aria-hidden="true" style={{position: 'relative', margin: '0 auto 12px', width: 26, height: 26,
                borderRadius: '50%', border: `3px solid ${reached ? color : theme.muted}`,
                background: current ? color : theme.surface}} />
              {name}
            </div>;
          })}
        </div>
      </div>
      <div style={{display: 'grid', justifyContent: 'center'}}>
        <Arrow amount={move(frame, 141, 188)} />
      </div>
      <div style={{...panel, minHeight: 326, borderTop: `4px solid ${theme.blue}`, ...enter(frame, 157, 199)}}>
        <Icon kind="discuss" color={theme.blue} size={68} />
        <h2 style={{...label, fontSize: 49, marginTop: 15}}>Discussions</h2>
        <p style={{...label, marginTop: 19}}>Share calibration notes.</p>
        <p style={{...note, marginTop: 18, color: theme.blue}}>Sara · Team notes</p>
      </div>
    </div>
    <div style={{display: 'flex', gap: 15, alignItems: 'center', borderTop: `2px solid ${theme.border}`,
      paddingTop: 22, marginTop: 42, ...enter(frame, 177, 213)}}>
      <Icon kind="file" color={theme.blue} size={47} />
      <p style={{...note, color: theme.text}}>Document the calibration steps in the README.</p>
    </div>
  </Shot>;
}

function Node({kind, title, detail, color = theme.blue}: {
  kind: Parameters<typeof Icon>[0]['kind']; title: string; detail?: string; color?: string;
}) {
  return <div style={{display: 'flex', alignItems: 'center', gap: 15}}>
    <Icon kind={kind} color={color} />
    <div>
      <p style={{...label, color: theme.text, fontWeight: 700}}>{title}</p>
      {detail && <p style={{...note, marginTop: 3, color}}>{detail}</p>}
    </div>
  </div>;
}

const lane = {
  display: 'grid', alignItems: 'center', gap: 15,
  gridTemplateColumns: '258px 96px 438px 96px 1fr', minHeight: 151,
  padding: '18px 22px',
} as const;

export function Automate() {
  const frame = useCurrentFrame();
  return <Shot id="automate" title="Automate and release">
    <div style={{display: 'grid', gap: 24}}>
      <div style={{...panel, ...lane, borderLeft: `4px solid ${theme.blue}`}}>
        <Node kind="code" title="Code" />
        <Arrow amount={move(frame, 12, 52)} />
        <div style={enter(frame, 25, 64)}><Node kind="workflow" title="GitHub Actions" detail="Tests · Build" /></div>
        <Arrow amount={move(frame, 61, 106)} dashed />
        <div style={enter(frame, 72, 118)}><Node kind="deploy" title="Deploy" detail="Optional workflow step" /></div>
      </div>
      <div style={{...panel, ...lane, borderLeft: `4px solid ${theme.git}`, ...enter(frame, 93, 135)}}>
        <Node kind="tag" title="Git tag" detail="v1.0.0" color={theme.git} />
        <Arrow color={theme.git} amount={move(frame, 115, 155)} />
        <div style={enter(frame, 128, 167)}><Node kind="release" title="GitHub Releases" /></div>
        <Arrow color={theme.git} amount={move(frame, 161, 200)} />
        <div style={enter(frame, 170, 215)}><Node kind="file" title="firmware.bin" detail="Example release asset" color={theme.git} /></div>
      </div>
    </div>
    <div style={{marginTop: 36, paddingTop: 28, borderTop: `2px solid ${theme.border}`,
      display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26, ...enter(frame, 205, 245)}}>
      <p style={{...label, color: theme.muted}}>Optional publishing</p>
      <div style={{borderLeft: `2px solid ${theme.border}`, paddingLeft: 26}}>
        <p style={label}>GitHub Pages</p>
        <p style={{...note, marginTop: 7}}>Static website hosting</p>
      </div>
      <div style={{borderLeft: `2px solid ${theme.border}`, paddingLeft: 26}}>
        <p style={label}>Vercel</p>
        <p style={{...note, marginTop: 7}}>External hosting service</p>
      </div>
    </div>
  </Shot>;
}

const contents = [
  {kind: 'file', item: 'README', detail: 'How to open the example'},
  {kind: 'commit', item: 'Meaningful commits', detail: 'Add greeting page'},
  {kind: 'code', item: 'Code', detail: 'index.html'},
] as const;

export function Portfolio() {
  const frame = useCurrentFrame();
  return <Shot id="portfolio" title="Build your portfolio">
    <div style={{display: 'grid', gridTemplateColumns: '1.46fr 1fr', gap: 40, alignItems: 'center'}}>
      <div style={{...panel, borderTop: `4px solid ${theme.blue}`, padding: '26px 33px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Icon kind="repo" color={theme.blue} size={67} />
          <h2 style={{...mono, fontSize: 52, margin: 0}}>hello-friend</h2>
        </div>
        <div style={{marginTop: 18}}>
          {contents.map(({kind, item, detail}, index) => <div key={item} style={{
            display: 'grid', alignItems: 'center', gridTemplateColumns: '1fr 1fr', gap: 20,
            borderTop: `2px solid ${theme.border}`, padding: '14px 0',
            ...enter(frame, index * 20, index * 20 + 31),
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: 13, ...label, fontSize: 39}}>
              <Icon kind={kind} color={kind === 'commit' ? theme.git : theme.blue} size={46} />
              {item}
            </div>
            <span style={{...note, ...(kind === 'code' ? mono : {})}}>{detail}</span>
          </div>)}
        </div>
      </div>
      <div style={{borderLeft: `3px solid ${theme.border}`, paddingLeft: 33, ...enter(frame, 49, 90)}}>
        <Icon kind="shield" color={theme.green} size={72} />
        <p style={{...label, fontSize: 45, marginTop: 16, fontWeight: 700}}>Dependabot</p>
        <p style={{...label, marginTop: 10}}>Security checks where available</p>
        <p style={{...note, marginTop: 13}}>Review findings. Risk remains.</p>
      </div>
    </div>
    <p style={{...label, fontSize: 71, fontWeight: 700, letterSpacing: '-0.055em',
      marginTop: 54, paddingTop: 29, borderTop: `2px solid ${theme.border}`,
      ...enter(frame, 106, 159)}}>
      Build. Collaborate. <span style={{color: theme.blue}}>Share responsibly.</span>
    </p>
  </Shot>;
}
