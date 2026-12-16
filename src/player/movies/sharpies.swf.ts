/**
 * Modern Flash Sharpies Movie (.swf.js)
 *
 * Standalone compiled Flash movie module cloned from BudBuddies.
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Sharpies } from '../../MovieClips/Sharpies';
import type { SharpiesProps } from '../../MovieClips/Sharpies/types';
import type {
  FlashMovieDefinition,
  FlashMovieInstance,
  FlashMovieManifest,
  FlashStageContext,
} from '../types';

export const manifest: FlashMovieManifest = {
  id: 'sharpies',
  name: 'Sharpies',
  version: '1.0.0',
  description:
    'Sharpies stage experience cloned from BudBuddies.',
  author: 'Goldlabel°',
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: '16/9',
    backgroundColor: '#F4F6F9',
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

  let currentProps: SharpiesProps = {
    ...(manifest.defaultProps as unknown as SharpiesProps),
    ...(context.props as unknown as SharpiesProps),
    onComplete: () => {
      context.onComplete?.();
      context.dispatchEvent('flash:complete', { id: manifest.id });
    },
  };

  const render = (props: SharpiesProps) => {
    root.render(React.createElement(Sharpies, props));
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
        console.warn('[SharpiesMovie] Error during root unmount:', err);
      }
    },
    setProps(newProps: Record<string, unknown>): void {
      currentProps = {
        ...currentProps,
        ...(newProps as unknown as SharpiesProps),
      };
      render(currentProps);
    },
  };
}

export const definition: FlashMovieDefinition = {
  manifest,
  mount,
};

if (typeof window !== 'undefined') {
  const win = window as unknown as {
    FlashPlayer?: { registerMovie: (def: FlashMovieDefinition) => void };
  };
  win.FlashPlayer?.registerMovie(definition);
}
