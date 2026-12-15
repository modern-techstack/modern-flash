import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Player & Compilation | Docs | Modern Flash',
  description: 'The <flash-player> Web Component, .swf.js compilation pipeline, and GSAP sproing physics.',
};

const playerTopics = [
  {
    title: 'SWF Runtime & <flash-player>',
    href: '/docs/player/swf-runtime',
    summary:
      'How the standalone <flash-player> W3C Web Component isolates vector stages in Shadow DOM and loads compiled .swf.js movie assets.',
  },
  {
    title: 'Compilation Pipeline',
    href: '/docs/player/compilation-pipeline',
    summary:
      'Live HMR authoring in Studio (:3800) and multi-target compilation of library, WordPress bundle, player runtime, and .swf.js modules.',
  },
  {
    title: 'Sproing Physics & Themes',
    href: '/docs/player/sproing-and-themes',
    summary:
      'GSAP-driven squash-and-stretch spring motion for AppleButton, calibration tokens, and prefers-reduced-motion accessibility.',
  },
];

export default function DocsPlayerIndexPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Player & Compilation' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Player &amp; Compilation
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash separates the lightweight host player (&lt;flash-player&gt;) from compiled movie assets (*.swf.js), letting any web stack embed vector timelines without React or bundler setup.
      </p>

      <nav aria-label="Player and Compilation documentation">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {playerTopics.map((topic) => (
            <li key={topic.href}>
              <Link
                href={topic.href}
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
                  {topic.title} →
                </span>
                <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.86)' }}>
                  {topic.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
