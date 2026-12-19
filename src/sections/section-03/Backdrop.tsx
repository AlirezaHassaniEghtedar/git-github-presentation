import React from 'react';
import {C} from './palette';

/** Static blueprint grid with a soft vignette. No animation. */
export const Backdrop: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <defs>
        <pattern id="s03-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke={C.surface} strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="1920" height="1080" fill="url(#s03-grid)" />
    </svg>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at 50% 45%, rgba(13,17,23,0) 35%, ${C.bg} 92%)`,
      }}
    />
  </>
);
