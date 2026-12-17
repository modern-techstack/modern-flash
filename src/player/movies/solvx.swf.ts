/**
 * Modern Flash solvX AI Briefing Movie (.swf.js)
 *
 * Standalone compiled Flash movie module rendering daily AI news stories
 * from https://solvx.uk/api/ai-news.json onto the 3D InfoDice stage.
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Solvx } from '../../MovieClips/Solvx';
import type { SolvxProps } from '../../MovieClips/Solvx/types';
import type {
  FlashMovieDefinition,
  FlashMovieInstance,
  FlashMovieManifest,
  FlashStageContext,
} from '../types';

export const manifest: FlashMovieManifest = {
  id: 'solvx',
  name: 'solvX AI Briefing',
  version: '1.0.0',
  description:
    'Interactive 3D InfoDice stage powered by live AI news from https://solvx.uk/api/ai-news.json.',
  author: 'Goldlabel°',
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: '16/9',
    backgroundColor: '#060A14',
    fps: 60,
  },
  defaultProps: {
    width: '100%',
    height: '100%',
    autoPlay: true,
  },
};

export function mount(context: FlashStageContext): FlashMovieInstance {
  const container = context.container;
  const root: Root = createRoot(container);

  let currentProps: SolvxProps = {
    ...(manifest.defaultProps as unknown as SolvxProps),
    ...(context.props as unknown as SolvxProps),
    onComplete: () => {
      context.onComplete?.();
      context.dispatchEvent('flash:complete', { id: manifest.id });
    },
  };

  const render = (props: SolvxProps) => {
    root.render(React.createElement(Solvx, props));
  };

  render(currentProps);

  return {
    play(): void {
      currentProps = { ...currentProps, autoPlay: true };
      render(currentProps);
    },
    pause(): void {
      currentProps = { ...currentProps, autoPlay: false };
      render(currentProps);
    },
    stop(): void {
      currentProps = { ...currentProps, autoPlay: false };
      render(currentProps);
    },
    destroy(): void {
      try {
        root.unmount();
      } catch (err) {
        console.warn('[SolvxMovie] Error during root unmount:', err);
      }
    },
    setProps(newProps: Record<string, unknown>): void {
      currentProps = {
        ...currentProps,
        ...(newProps as unknown as SolvxProps),
      };
      render(currentProps);
    },
  };
}

export const definition: FlashMovieDefinition = {
  manifest,
  mount,
};

export default definition;
