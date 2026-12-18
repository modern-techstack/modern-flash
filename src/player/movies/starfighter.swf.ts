/**
 * Modern Flash Starfighter Movie (.swf.js)
 *
 * Standalone compiled Flash movie module containing the first-person Starfighter
 * Earth Invasion HUD, comic-inked invader MovieClips, converging laser cannons,
 * and multi-stage starburst explosions.
 */

import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { StarFighter, type StarFighterProps } from '../../MovieClips/StarFighter';
import type {
  FlashMovieDefinition,
  FlashMovieInstance,
  FlashMovieManifest,
  FlashStageContext,
} from '../types';

export const manifest: FlashMovieManifest = {
  id: 'starfighter',
  name: 'Starfighter Flash Movie',
  version: '1.0.0',
  description:
    'First-person Earth Invasion Starfighter HUD with parallax KI tower backdrop, incoming comic-inked enemy craft, lock-on targeting, and starburst explosions.',
  author: 'Goldlabel°',
  stage: {
    width: 640,
    height: 360,
    aspectRatio: '16/9',
    backgroundColor: '#19615E',
    fps: 60,
  },
  defaultProps: {
    width: '100%',
    height: '100%',
    color: '#99F6E4',
    showLogo: false,
  },
};

export function mount(context: FlashStageContext): FlashMovieInstance {
  const container = context.container;
  const root: Root = createRoot(container);

  let currentProps: StarFighterProps = {
    ...(manifest.defaultProps as unknown as StarFighterProps),
    ...(context.props as unknown as StarFighterProps),
  };

  const render = (props: StarFighterProps) => {
    root.render(React.createElement(StarFighter, props));
  };

  render(currentProps);

  return {
    play(): void {
      render(currentProps);
    },
    pause(): void {
      render(currentProps);
    },
    stop(): void {
      render(currentProps);
    },
    destroy(): void {
      try {
        root.unmount();
      } catch (err) {
        console.warn('[StarfighterMovie] Error during root unmount:', err);
      }
    },
    setProps(newProps: Record<string, unknown>): void {
      currentProps = {
        ...currentProps,
        ...(newProps as unknown as StarFighterProps),
      };
      render(currentProps);
    },
  };
}

export const definition: FlashMovieDefinition = {
  manifest,
  mount,
};

// Auto-register in global FlashPlayer registry if loaded via traditional <script>
if (typeof window !== 'undefined') {
  const win = window as unknown as {
    FlashPlayer?: { registerMovie: (def: FlashMovieDefinition) => void };
  };
  win.FlashPlayer?.registerMovie(definition);
}

export default definition;
