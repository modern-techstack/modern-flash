import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Basics | Docs | Modern Flash',
  description: 'Top-level overview of Modern Flash: the Stage, MovieClips, ActionScript timelines, and the standalone player.',
};

const coreConcepts = [
  {
    title: 'The Stage',
    href: '/docs/basics/stage',
    summary:
      'Every animation runs inside a zero-scroll Stage container that manages dimensions, background colour, and responsive viewport framing.',
  },
  {
    title: 'MovieClips',
    href: '/docs/basics/movieclips',
    summary:
      'Self-contained React and TypeScript vector components under src/MovieClips/, each encapsulating its own SVG artwork, state, and interactive controls.',
  },
  {
    title: 'ActionScript & Timelines',
    href: '/docs/basics/actionscript-timelines',
    summary:
      'GSAP-powered timeline factories under src/ActionScript/ that drive physics, movement, and deterministic playback controls (play, pause, restart, seek).',
  },
  {
    title: 'Studio & Standalone Player',
    href: '/docs/basics/studio-and-player',
    summary:
      'Develop and inspect MovieClips live in Flash Studio, then compile them into standalone .swf.js bundles for the <flash-player> web component.',
  },
];

export default function DocsBasicsPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Basics' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Basics
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash rebuilds the classic Flash Stage, MovieClip, and timeline programming model natively in React, TypeScript, SVG, and GSAP.
      </p>

      <nav aria-label="Basics documentation">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {coreConcepts.map((concept) => (
            <li key={concept.href}>
              <Link
                href={concept.href}
                className="mpw-card"
                style={{
                  display: 'block',
                  padding: '1.25rem 1.35rem',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  borderRadius: 'var(--mpw-radius)',
                  backgroundColor: 'var(--mpw-color-blueberry-1)',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: 'var(--mpw-color-white)',
                    marginBottom: '0.4rem',
                  }}
                >
                  {concept.title} →
                </span>
                <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.86)' }}>
                  {concept.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
