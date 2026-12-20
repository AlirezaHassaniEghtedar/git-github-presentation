import {memo, useState} from 'react';

const arrowPaths = {
  Left: 'M13 8H3m4.5-4.5L3 8l4.5 4.5',
  Right: 'M3 8h10M8.5 3.5L13 8l-4.5 4.5',
  Up: 'M8 13V3M3.5 7.5L8 3l4.5 4.5',
  Down: 'M8 3v10M3.5 8.5L8 13l4.5-4.5',
};

function ArrowKey({direction}: {direction: keyof typeof arrowPaths}) {
  return <kbd>
    <svg width="14" height="14" viewBox="0 0 16 16" role="img" aria-label={`${direction} arrow`}
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={arrowPaths[direction]} />
    </svg>
  </kbd>;
}

export const ShortcutGuide = memo(function ShortcutGuide() {
  const [open, setOpen] = useState(false);

  return <div className="shortcut-guide">
    <button type="button" aria-expanded={open} aria-controls="shortcut-list"
      onClick={() => setOpen(value => !value)}
      onBlur={() => setOpen(false)}
      onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
      <svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" aria-hidden="true">
        <rect x="1" y="2.5" width="16" height="11" rx="2.5" strokeWidth="1.25" />
        <path d="M4.5 5.5h9M4.5 8h9" strokeDasharray="0 3" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6.5 10.6h5" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      Shortcuts
    </button>
    <ul id="shortcut-list" aria-label="Keyboard shortcuts">
      <li><kbd>Space</kbd> Play/Pause</li>
      <li><span className="key-pair"><ArrowKey direction="Left" /><ArrowKey direction="Right" /></span> Seek</li>
      <li><span className="key-pair"><ArrowKey direction="Up" /><ArrowKey direction="Down" /></span> Chapter</li>
      <li><kbd>F</kbd> Fullscreen</li>
    </ul>
  </div>;
});
