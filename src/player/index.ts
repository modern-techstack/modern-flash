/**
 * Modern Flash Player Runtime Engine Entry Point.
 *
 * Distributable standalone player module exposing the <flash-player> Web Component
 * and the window.FlashPlayer runtime API.
 */

import * as React from 'react';
import * as ReactJSXRuntime from 'react/jsx-runtime';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
import { gsap } from 'gsap';
import { FlashPlayerElement } from './FlashPlayerElement';
import { FlashPlayerAPI, FlashRegistry } from './registry';

export * from './types';
export { FlashPlayerElement, FlashPlayerAPI, FlashRegistry };

// Expose shared runtime libraries once for compiled .swf.js movies to reuse
if (typeof globalThis !== 'undefined') {
  (globalThis as Record<string, unknown>).__MODERN_FLASH_RUNTIME__ = {
    React,
    ReactJSXRuntime,
    ReactDOM,
    ReactDOMClient,
    gsap,
  };
}

// Ensure custom element is registered
if (typeof window !== 'undefined' && !customElements.get('flash-player')) {
  customElements.define('flash-player', FlashPlayerElement);
}

export default FlashPlayerAPI;
