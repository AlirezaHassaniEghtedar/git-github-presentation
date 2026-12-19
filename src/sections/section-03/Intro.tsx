import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, SANS, lerp, prog} from './palette';
import {Wipe} from './Wipe';

const PHOTO_W = 700;
const PHOTO_H = 480;
// The supplied 1920x1080 frame is shown as a tighter crop around the speaker:
// image drawn 853px wide (480px tall) and shifted so the face sits centred.
const IMG_W = 853;
const IMG_LEFT = -128;

/** 1991 intro: supplied photo, name card, and "Contributors" caption. */
export const Intro: React.FC<{f: number}> = ({f}) => {
  if (f > 340) return null;
  const rule = prog(f, 40, 68) * (1 - prog(f, 306, 324));
  const cap = prog(f, 120, 150) * (1 - prog(f, 300, 322));
  const zoom = lerp(1.08, 1, prog(f, 4, 80));
  return (
    <>
      <div style={{position: 'absolute', left: 120, top: 120}}>
        <Wipe f={f} inA={4} inB={40} outA={302} outB={326}>
          <div
            style={{
              position: 'relative',
              width: PHOTO_W,
              height: PHOTO_H,
              overflow: 'hidden',
              border: `2px solid ${C.border}`,
              boxSizing: 'border-box',
              background: C.surface,
            }}
          >
            <Img
              src={staticFile('section-03/linus-torvalds.jpg')}
              style={{
                position: 'absolute',
                left: IMG_LEFT,
                top: 0,
                width: IMG_W,
                height: PHOTO_H,
                transform: `scale(${zoom})`,
                transformOrigin: '62% 38%',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(to top, rgba(13,17,23,0.55) 0%, rgba(13,17,23,0) 35%)`,
              }}
            />
            <div style={{position: 'absolute', left: 0, bottom: 0, width: 160, height: 6, background: C.green}} />
          </div>
        </Wipe>
      </div>

      <div style={{position: 'absolute', left: 120, top: 630}}>
        <Wipe f={f} inA={26} inB={60} outA={302} outB={326}>
          <div style={{fontFamily: SANS, fontSize: 96, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.05, color: C.text}}>
            Linus Torvalds
          </div>
        </Wipe>
      </div>
      <div style={{position: 'absolute', left: 120, top: 748, width: 160 * rule, height: 4, background: C.green}} />
      <div style={{position: 'absolute', left: 120, top: 774}}>
        <Wipe f={f} inA={50} inB={82} outA={310} outB={332}>
          <div style={{fontFamily: SANS, fontSize: 56, lineHeight: 1.2, color: C.text}}>Linux kernel — 1991</div>
        </Wipe>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 1360,
          top: 820,
          transform: 'translateX(-50%)',
          fontFamily: SANS,
          fontSize: 36,
          color: C.muted,
          opacity: cap,
          whiteSpace: 'nowrap',
        }}
      >
        Contributors
      </div>
    </>
  );
};
