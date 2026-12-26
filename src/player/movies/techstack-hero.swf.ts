/**
 * Modern Flash Techstack Hero Movie (.swf.js)
 *
 * Standalone compiled Flash movie module for the Modern Techstack homepage
 * hero stage, presenting the Modern Trilogy (WordPress, Flash, Publishing).
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { TechstackHero } from '../../MovieClips/TechstackHero';
import type { TechstackHeroProps } from '../../MovieClips/TechstackHero/types';
import type {
  FlashMovieDefinition,
  FlashMovieInstance,
  FlashMovieManifest,
  FlashStageContext,
} from '../types';

export const manifest: FlashMovieManifest = {
  id: 'techstack-hero',
  name: 'Modern Techstack Hero',
  version: '1.0.0',
  description:
    'Interactive vector homepage hero for Modern Techstack showcasing the Modern Trilogy (WordPress, Flash, Publishing).',
  author: 'Goldlabel°',
  stage: {
    width: 1200,
    height: 640,
    aspectRatio: '15/8',
    backgroundColor: 'transparent',
    fps: 60,
  },
  defaultProps: {
    autoPlay: true,
    loop: true,
    speed: 1,
    scrollTargetId: 'agentic-engineering',
  },
};

export function mount(context: FlashStageContext): FlashMovieInstance {
  const container = context.container;
  const root: Root = createRoot(container);

  let currentProps: TechstackHeroProps = {
    ...(manifest.defaultProps as unknown as TechstackHeroProps),
    ...(context.props as unknown as TechstackHeroProps),
    onComplete: () => {
      context.onComplete?.();
      context.dispatchEvent('flash:complete', { id: manifest.id });
    },
    onExplore: () => {
      context.dispatchEvent('flash:explore', { id: manifest.id });
    },
    onExit: () => {
      context.dispatchEvent('flash:exit', { id: manifest.id });
    },
  };

  const render = (props: TechstackHeroProps) => {
    root.render(React.createElement(TechstackHero, props));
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
        console.warn('[TechstackHeroMovie] Error during root unmount:', err);
      }
    },
    setProps(newProps: Record<string, unknown>): void {
      currentProps = {
        ...currentProps,
        ...(newProps as unknown as TechstackHeroProps),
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
