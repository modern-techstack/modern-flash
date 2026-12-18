/**
 * Modern Flash Loading Movie (.swf.js)
 *
 * Standalone compiled Flash movie module rendering an animated Flash burst
 * logo preloader stage.
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { FlashLoading } from '../../MovieClips/FlashLoading';
import type { FlashLoadingProps } from '../../MovieClips/FlashLoading/types';
import type {
  FlashMovieDefinition,
  FlashMovieInstance,
  FlashMovieManifest,
  FlashStageContext,
} from '../types';

export const manifest: FlashMovieManifest = {
  id: 'flash-loading',
  name: 'Flash Loading',
  version: '1.0.0',
  description: 'Animated Flash burst logo loading stage.',
  author: 'Goldlabel°',
  stage: {
    width: 800,
    height: 450,
    aspectRatio: '16/9',
    backgroundColor: '#111318',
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

  let currentProps: FlashLoadingProps = {
    ...(manifest.defaultProps as unknown as FlashLoadingProps),
    ...(context.props as unknown as FlashLoadingProps),
    onComplete: () => {
      context.onComplete?.();
      context.dispatchEvent('flash:complete', { id: manifest.id });
    },
  };

  const render = (props: FlashLoadingProps) => {
    root.render(React.createElement(FlashLoading, props));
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
        console.warn('[FlashLoadingMovie] Error during root unmount:', err);
      }
    },
    setProps(newProps: Record<string, unknown>): void {
      currentProps = {
        ...currentProps,
        ...(newProps as unknown as FlashLoadingProps),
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
