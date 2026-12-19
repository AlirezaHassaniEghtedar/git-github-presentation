import {useCurrentFrame} from 'remotion';
import {theme} from '../../shared/contract';
import {Icon, mono, note, panel, reveal, Shot, text} from './layout';

type Example = {name: string; trigger: string; conditions: readonly string[]};

const permissive: readonly Example[] = [
  {name: 'MIT', trigger: 'Copies or substantial portions',
    conditions: ['Keep copyright and license notices.']},
  {name: 'Apache-2.0', trigger: 'Explicit patent grant',
    conditions: ['Retain applicable notices.', 'Mark changed files and carry over NOTICE attributions when required.']},
  {name: 'BSD 2/3-Clause', trigger: 'Source or binary redistribution',
    conditions: ['Retain notices, terms and disclaimer.', '3-Clause adds a non-endorsement condition.']},
];

const copyleft: readonly Example[] = [
  {name: 'GPLv3', trigger: 'Distributing covered works',
    conditions: ['Pass on GPL rights.', 'Provide corresponding source as required.']},
  {name: 'LGPLv3', trigger: 'Library-focused',
    conditions: ['Follow the terms for library modifications.', 'Allow relinking or replacement as applicable.']},
  {name: 'AGPLv3', trigger: 'Modified program used over a network',
    conditions: ['Offer corresponding source to users interacting with it remotely.']},
];

function Examples({examples, color, frame}: {examples: readonly Example[]; color: string; frame: number}) {
  return <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 26}}>
    {examples.map(({name, trigger, conditions}, index) => <article key={name}
      style={{...panel, borderTop: `4px solid ${color}`, minHeight: 500, ...reveal(frame, index * 32, index * 32 + 48)}}>
      <Icon kind="file" color={color} />
      <h2 style={{...mono, fontSize: 49, margin: '18px 0 12px', letterSpacing: '-0.055em'}}>{name}</h2>
      <p style={{...note, color, minHeight: 98}}>{trigger}</p>
      <div aria-hidden="true" style={{height: 2, background: theme.border, margin: '17px 0 20px'}} />
      <ul style={{margin: 0, paddingLeft: 35, display: 'grid', gap: 15}}>
        {conditions.map(condition => <li key={condition} style={{...text, fontSize: 37}}>{condition}</li>)}
      </ul>
    </article>)}
  </div>;
}

export function Permissive() {
  const frame = useCurrentFrame();
  return <Shot id="permissive" title="Permissive licenses">
    <Examples examples={permissive} color={theme.green} frame={frame} />
  </Shot>;
}

export function Copyleft() {
  const frame = useCurrentFrame();
  return <Shot id="copyleft" title="Copyleft licenses">
    <Examples examples={copyleft} color={theme.git} frame={frame} />
    <p style={{...note, marginTop: 24, ...reveal(frame, 108, 147)}}>
      Exact obligations depend on the use and the license text.
    </p>
  </Shot>;
}
