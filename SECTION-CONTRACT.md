# Shared section contract — v1
Give this file to every AI producing a section, along with its own task prompt and src/shared/contract.ts.

- Stack: Remotion 4.0.550, React 19.1.1, TypeScript; do not install anything or change root files.
- Composition: 1920×1080, 30 FPS, use the shared theme from ../../shared/contract.
- Each section is self-contained in src/sections/section-XX. Entry point index.tsx MUST default-export an object satisfying Section:
```tsx
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {type Section, theme} from '../../shared/contract';

function Scene() {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{background:theme.bg, color:theme.text, fontFamily:theme.font, padding:120, justifyContent:'center'}}>
    <h1 style={{fontSize:96, opacity:interpolate(frame,[0,20],[0,1],{extrapolateRight:'clamp'})}}>Git</h1>
  </AbsoluteFill>;
}
export default {
  id: 'section-XX', title: 'Title', durationInFrames: 300,
  Component: Scene, pauseFrames: [150]
} satisfies Section;
```
- Keep your assigned id unchanged, title meaningful, duration positive integer >= 2; pauseFrames are optional local integer frames strictly inside the scene (not start/end). Player automatically pauses at section end.
- useCurrentFrame is local to the section; mark pause points after diagrams settle. Animations must be deterministic, seekable in reverse and frame-driven; no setTimeout, CSS animations/transitions, network or real-time state.
- Dark neutral (#0d1117), cards (#161b22), Git orange (#f05033), success green (#56d364), remote blue (#58a6ff), warning amber (#e3b341), readable text #f0f6fc. Safe padding at least 120 px. Use 72–110px headlines, 36–56px labels, 32–44px code, generous contrast.
- Visual emphasis: tell the story with diagrams and animation; avoid paragraphs, tiny text and repetitive motion. Use local assets only; place them in public/section-XX and load via staticFile('section-XX/file.ext'). Do not import external libraries without asking.
- Persian narration is delivered live. English on-screen labels/code are the default; if using Persian, set direction rtl and avoid splitting connected letters. No generated voice or background music unless requested.
- Use the same simple demo file index.html containing Hello, friend! when a coding example is needed. Avoid complicated application code.
- Provide the complete folder as files (not a standalone app) plus asset folder if needed. Don't modify timeline, App, shared files, or any other section. Include exact duration and cue descriptions in a short note. Verify types and seeking in the integrated player.

