# section-09 — Undo & Recovery

- Duration: 2430 frames (81 s @ 30 fps), 1920×1080
- Pause cues: 360, 840, 1320, 1740, 2070 (end pause is automatic)
- Scenes (global frames): 0–389 states · 390–869 restore/unstage · 870–1349 revert/reset · 1350–1769 reset modes · 1770–2099 detached HEAD · 2100–2429 other tools
- Live-demo cue pills: frame 840 (restore / unstage), frame 1320 (safe local revert); each fades out ~12 frames after the pause
- Optional assets: none (no public/section-09 folder needed; vector/CSS only)
- Imports only `type Section` from ../../shared/contract; palette lives in theme.ts (contract hex values + red #f85149 for destructive actions only)
