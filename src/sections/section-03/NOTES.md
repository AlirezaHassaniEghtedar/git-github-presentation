# section-03 — The Birth of Git

- Duration: 1080 frames @ 30 fps (36 s), 1920x1080
- Pause cues: 270 (1991 intro + kernel network complete), 660 (Git + DVCS branching + goals complete), 870 (TED cue card). End pause automatic (final frame 1079 = "Git ≠ GitHub").
- External cue: at 870 the instructor plays the TED clip (https://www.youtube.com/watch?v=o8NPllzkFhE&t=512s, ~08:32–09:20). Nothing is embedded or downloaded.
- Optional asset (used in 0-326): public/section-03/linus-torvalds.jpg (1920x1080), loaded with staticFile('section-03/linus-torvalds.jpg'). Supplied by the instructor from the TED 2016 embed image; instructor is responsible for confirming usage rights. To remove it, delete the photo block at the top of Intro.tsx.
- Dependencies: remotion + react only. Only import outside this folder: type `Section` from ../../shared/contract.
- All motion is a pure function of useCurrentFrame (seeded layout, no Math.random/timers/CSS animation).
