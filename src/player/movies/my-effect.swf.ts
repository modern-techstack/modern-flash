/**
 * Modern Flash MyEffect Movie (.swf.js)
 *
 * Standalone compiled Flash movie module for MyEffect.
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MyEffect } from '../../MovieClips/MyEffect';
import type { MyEffectProps } from '../../MovieClips/MyEffect/types';
import type {
  FlashMovieDefinition,
  FlashMovieInstance,
  FlashMovieManifest,
  FlashStageContext,
} from '../types';

export const manifest: FlashMovieManifest = {
  id: 'my-effect',
  name: 'MyEffect',
  version: '1.0.0',
  description: 'MyEffect stage placeholder.',
  author: 'Goldlabel°',
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: '16/9',
    backgroundColor: 'transparent',
    fps: 60,
  },
  defaultProps: {
    width: '100%',
    height: '100%',
    autoPlay: true,
    loop: true,
  },
};

export function mount(context: FlashStageContext): FlashMovieInstance {
  const container = context.container;
  const root: Root = createRoot(container);

  let currentProps: MyEffectProps = {
    ...(manifest.defaultProps as unknown as MyEffectProps),
    ...(context.props as unknown as MyEffectProps),
    onComplete: () => {
      context.onComplete?.();
      context.dispatchEvent('flash:complete', { id: manifest.id });
    },
  };

  const render = (props: MyEffectProps) => {
    root.render(React.createElement(MyEffect, props));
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
        console.warn('[MyEffectMovie] Error during root unmount:', err);
      }
    },
    setProps(newProps: Record<string, unknown>): void {
      currentProps = {
        ...currentProps,
        ...(newProps as unknown as MyEffectProps),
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
