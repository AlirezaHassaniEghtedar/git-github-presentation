import React from 'react';
import {C, ramp} from './palette';
import {useT} from './shell';
import {Rise, Txt} from './parts';

type RowProps = {
  qLines: string[];
  qY: number;
  answer: string;
  color: string;
  detail: string[];
  qAt: number;
  aAt: number;
};

const Row: React.FC<RowProps> = ({qLines, qY, answer, color, detail, qAt, aAt}) => {
  const t = useT();
  const reveal = ramp(t, aAt, aAt + 26);
  return (
    <g>
      <Rise at={qAt} dur={26} dy={18}>
        {qLines.map((line, i) => (
          <Txt key={line} x={120} y={qY + i * 85} size={72} weight={700} spacing={-0.8}>
            {line}
          </Txt>
        ))}
      </Rise>
      {/* Placeholder that resolves into the answer */}
      <Txt x={1120} y={qY} size={110} weight={700} fill={C.muted} opacity={ramp(t, qAt + 14, qAt + 34) * (1 - reveal)}>
        ?
      </Txt>
      <g opacity={reveal} transform={`translate(${(1 - reveal) * -26} 0)`}>
        <Txt x={1120} y={qY} size={110} weight={700} fill={color} spacing={-1.5}>
          {answer}
        </Txt>
      </g>
      <g opacity={reveal}>
        {detail.map((line, i) => (
          <Txt key={line} x={1120} y={qY + 60 + i * 47} size={40} fill={i === 0 ? C.text : C.muted}>
            {line}
          </Txt>
        ))}
      </g>
    </g>
  );
};

export const Scene5Check: React.FC = () => {
  const t = useT();
  const startP = ramp(t, 270, 300);
  return (
    <g>
      <Rise at={0} dur={20} dy={0}>
        <rect x={1060} y={170} width={2} height={520} fill={C.border} />
        <rect x={120} y={425} width={1680} height={2} fill={C.border} />
      </Rise>

      <Row
        qLines={['Can Git work offline?']}
        qY={285}
        answer="Yes"
        color={C.green}
        detail={['History and commits work locally.', 'Push and pull need a connection.']}
        qAt={4}
        aAt={70}
      />
      <Row
        qLines={['Do you need GitHub', 'to use Git?']}
        qY={545}
        answer="No"
        color={C.amber}
        detail={['Git works on its own.', 'GitHub is one optional remote.']}
        qAt={140}
        aAt={215}
      />

      <g opacity={startP} transform={`translate(${(1 - startP) * 24} 0)`}>
        <Txt x={120} y={880} size={110} weight={700} spacing={-2}>
          Start locally
        </Txt>
        <rect x={120} y={906} width={260 * startP} height={8} rx={4} fill={C.orange} />
      </g>
    </g>
  );
};
