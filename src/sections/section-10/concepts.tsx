import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Icon, LineArrow, mono, note, panel, reveal, Shot, text} from './layout';

export function Visibility() {
  const frame = useCurrentFrame();
  return <Shot id="visibility" title="Public ≠ open source">
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 34}}>
      <div style={{...panel, minHeight: 319, borderTop: `4px solid ${theme.blue}`}}>
        <Icon kind="eye" color={theme.blue} size={86} />
        <h2 style={{...text, marginTop: 18, fontSize: 53}}>Public repository</h2>
        <p style={{...text, color: theme.blue, marginTop: 12}}>Visibility</p>
        <p style={{...note, marginTop: 13}}>GitHub’s terms allow viewing and forking on its service.</p>
      </div>
      <div style={{...panel, minHeight: 319, borderTop: `4px solid ${theme.green}`, ...reveal(frame, 33, 93)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Icon kind="lock" color={theme.muted} size={86} />
          <Icon kind="key" color={theme.green} size={86} />
        </div>
        <h2 style={{...text, marginTop: 18, fontSize: 53}}>Open source</h2>
        <p style={{...text, color: theme.green, marginTop: 12}}>Permission through a license</p>
        <p style={{...note, marginTop: 13}}>Use, modify and distribute under its terms.</p>
      </div>
    </div>
    <div style={{borderTop: `2px solid ${theme.border}`, marginTop: 56, paddingTop: 31,
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 50,
      ...reveal(frame, 108, 162)}}>
      <div>
        <p style={{...text, fontWeight: 700}}>Without a license, default copyright rules apply.</p>
        <p style={{...note, marginTop: 15}}>On-platform access grants limited rights.</p>
      </div>
      <strong style={{...mono, color: theme.amber, flexShrink: 0}}>Check the license</strong>
    </div>
  </Shot>;
}

const flow = [
  {title: 'Project', icon: 'file'},
  {title: 'Derivative', icon: 'branch'},
  {title: 'Distributor', icon: 'box'},
] as const;

function FamilyLine({name, color, condition, frame, start}: {
  name: string; color: string; condition: string; frame: number; start: number;
}) {
  return <div style={{...panel, padding: '23px 29px', borderLeft: `5px solid ${color}`,
    ...reveal(frame, start, start + 44)}}>
    <div style={{display: 'grid', alignItems: 'center', columnGap: 19,
      gridTemplateColumns: '330px 1fr 75px 1fr 75px 1fr'}}>
      <h2 style={{...text, color, fontSize: 50}}>{name}</h2>
      {flow.map(({title, icon}, index) => <div key={title} style={{display: 'contents'}}>
        {index > 0 && <div style={reveal(frame, start + index * 18, start + index * 18 + 37)}>
          <LineArrow color={color} />
        </div>}
        <div style={{display: 'flex', alignItems: 'center', gap: 11, ...text, fontSize: 38}}>
          <Icon kind={icon} color={color} size={51} />
          {title}
        </div>
      </div>)}
    </div>
    <p style={{...note, marginTop: 22}}>{condition}</p>
  </div>;
}

export function Families() {
  const frame = useCurrentFrame();
  return <Shot id="families" title="Two license families">
    <div style={{display: 'grid', gap: 28}}>
      <FamilyLine name="Permissive" color={theme.green}
        condition="Broad reuse subject to notices and other license conditions." frame={frame} start={0} />
      <FamilyLine name="Copyleft" color={theme.git}
        condition="Source and license-sharing duties can apply on distribution or network use."
        frame={frame} start={75} />
    </div>
    <p style={{...text, marginTop: 51, paddingTop: 31, borderTop: `2px solid ${theme.border}`,
      ...reveal(frame, 146, 199)}}>
      Commercial use can be allowed by either. <strong style={{color: theme.amber}}>Obligations differ.</strong>
    </p>
  </Shot>;
}
