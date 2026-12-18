import type { Metadata } from 'next';
import { SectionBand } from '@modern-techstack/theme-mpw';
import { AboutFlashMovie } from '@/components/AboutFlashMovie';

export const metadata: Metadata = {
  title: 'About | Modern Flash',
  description:
    'About Modern Flash: open-source vector animation, MovieClips, and timeline engineering for React and the modern web.',
};

export default function AboutPage() {
  return (
    <SectionBand id="about" className="mpw-section--reversed">
      <div className="about-flash-flow">
        <span className="mpw-section-eyebrow">About</span>
        <AboutFlashMovie />
        <h1 className="mpw-section-title">
          The Flash programming model, rebuilt for the modern web.
        </h1>
        <p className="mpw-section-lead">
          Modern Flash brings the Stage, MovieClips, and deterministic ActionScript timelines into
          React, TypeScript, and Web Components. It preserves a fixed-aspect Stage, composable
          MovieClips with independent timelines, and imperative frame scripts using standard DOM,
          SVG, WebGL, and GSAP timelines, with zero proprietary browser plugins.
        </p>
        <p className="mpw-section-lead" style={{ marginTop: '1.25rem' }}>
          In classic Flash, every visual element lived inside a predictable display list. A
          MovieClip could own its own timeline, respond to frame labels, and nest cleanly inside
          another MovieClip without leaking layout state or fighting CSS cascade rules. That
          separation of concerns made interactive graphics feel immediate and dependable.
        </p>
        <p className="mpw-section-lead" style={{ marginTop: '1.25rem' }}>
          Modern Flash restores that discipline for today&apos;s stack. Each Stage enforces
          bounded geometry and crisp vector scaling, whilst ActionScript modules drive GSAP
          timelines and interactive state transitions with full TypeScript safety. Whether
          embedded via React or dropped into any HTML page as a standalone{' '}
          <code>&lt;flash-player&gt;</code> Web Component, every movie runs identically across
          browsers without relying on fragile CSS keyframe hacks.
        </p>
      </div>
    </SectionBand>
  );
}
