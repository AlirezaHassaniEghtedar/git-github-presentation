# section-06 — Branches, Merge & Conflict

- Duration: 3180 frames (106 s @ 30 fps), 1920x1080
- pauseFrames: 450, 930, 1440, 1920, 2430, 2790 (end pause is automatic)
- Scenes (global frames): 0-479 branch pointer | 480-959 independent work | 960-1469 fast-forward vs merge | 1470-1949 conflict setup | 1950-2459 resolve | 2460-2819 live demo checklist | 2820-3179 rebase preview
- Every pause sits 30 frames before a scene boundary; diagrams are settled ~40+ frames before it and held.
- Cue cards: frame 930 "Live demo: branches", frame 2790 "Live demo: conflict".
- Assets: none. No public/section-06 folder is needed; everything is code/SVG/CSS geometry.
- Imports only `Section` (type) from ../../shared/contract and `remotion`. Palette hex values are
  local constants in palette.ts (taken from the brief), so no dependence on theme key names.
- Files: index.tsx (descriptor), ScenesA.tsx (1-3), ScenesB.tsx (4-7), kit.tsx (primitives), palette.ts.
- Arrows always point child -> parent. Rebase scene shows F' as a new commit; nothing is executed.
