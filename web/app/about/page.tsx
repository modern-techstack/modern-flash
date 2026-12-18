import type { Metadata } from 'next';
import { Button, Hero, SectionBand } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'About | Modern Flash',
  description:
    'About Modern Flash: open-source vector animation, MovieClips, and timeline engineering for React and the modern web.',
};

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About"
        title="The Flash programming model, rebuilt for the modern web."
        subtitle="Modern Flash brings the Stage, MovieClips, and deterministic ActionScript timelines into React, TypeScript, and Web Components."
        primaryAction={{
          label: 'Explore Examples',
          href: '/examples',
        }}
        secondaryAction={{
          label: 'Read the Docs',
          href: '/docs',
        }}
      />

      <SectionBand id="architecture" variant="light" eyebrow="Philosophy">
        <h2 className="mpw-section-title">Why Modern Flash exists</h2>
        <p className="mpw-section-lead">
          Flash gave web engineers a coherent mental model: a fixed-aspect Stage, composable
          MovieClips with independent timelines, and imperative frame scripts. Modern Flash
          preserves that architecture using standard DOM, SVG, WebGL, and GSAP timelines, with
          zero proprietary browser plugins.
        </p>
        <div className="mpw-hero-actions" style={{ marginTop: '1.75rem' }}>
          <Button href="/docs/basics" variant="primary">
            <span>Get Started</span>
          </Button>
          <Button
            href="https://github.com/modern-techstack/modern-flash"
            target="_blank"
            variant="outline-dark"
          >
            <span>View on GitHub</span>
          </Button>
        </div>
      </SectionBand>
    </>
  );
}
