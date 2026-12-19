import type {ComponentType} from 'react';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export type Section = {
  id: string;
  title: string;
  durationInFrames: number;
  Component: ComponentType;
  // Local cue frames, strictly between 0 and durationInFrames - 1.
  pauseFrames?: readonly number[];
};

export const theme = {
  bg: '#0d1117', surface: '#161b22', border: '#30363d',
  text: '#f0f6fc', muted: '#8b949e', git: '#f05033',
  green: '#56d364', blue: '#58a6ff', amber: '#e3b341',
  font: 'Arial, sans-serif', mono: 'Consolas, monospace',
  safe: 120,
} as const;
