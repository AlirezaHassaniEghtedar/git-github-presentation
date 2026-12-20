# section-03 — The Birth of Git

- Duration: 1080 frames @ 30 fps (36 s), 1920x1080
- Pause cues: 270 (1991 intro + kernel network complete), 660 (Git + DVCS branching + goals complete), 870 (TED cue card). End pause automatic (final frame 1079 = "Git ≠ GitHub").
- With Auto-pause enabled, playback stops at frame 870. In the Player or presenter window, choose **Play Video** to open the [TED interview](https://www.youtube.com/watch?v=o8NPllzkFhE&t=512s) in a new tab at 08:32. Return and press Space or Play to resume. Only the external clip needs an internet connection.
- The Player supplies the interactive link via `src/player/InterviewLink.tsx`. Studio and rendered video show the title card only.
- Local asset used in Intro and Interview: public/section-03/linus-torvalds.jpg (1920x1080), loaded with staticFile('section-03/linus-torvalds.jpg'). Supplied by the instructor from the TED 2016 embed image. The instructor is responsible for confirming usage rights.
- Dependencies: remotion + react only. Only import outside this folder: type `Section` from ../../shared/contract.
- All motion is a pure function of useCurrentFrame (seeded layout, no Math.random/timers/CSS animation).
