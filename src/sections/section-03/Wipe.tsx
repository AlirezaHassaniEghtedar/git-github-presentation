import React from 'react';
import {eInOut, eOut, prog} from './palette';

type Props = {
  f: number;
  inA: number;
  inB: number;
  outA?: number;
  outB?: number;
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/** Frame-driven horizontal wipe reveal (and optional wipe-out). */
export const Wipe: React.FC<Props> = ({f, inA, inB, outA, outB, align = 'left', style, children}) => {
  const pin = prog(f, inA, inB, eOut);
  const pout = outA !== undefined && outB !== undefined ? prog(f, outA, outB, eInOut) : 0;
  const visible = pin > 0 && pout < 1;
  const margin = align === 'center' ? '0 auto' : align === 'right' ? '0 0 0 auto' : '0';
  return (
    <div
      style={{
        width: 'max-content',
        margin,
        opacity: visible ? 1 : 0,
        clipPath: `inset(-20px ${(1 - pin) * 100}% -20px ${pout * 100}%)`,
        transform: `translateX(${(pin - 1) * 28 + pout * 28}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
