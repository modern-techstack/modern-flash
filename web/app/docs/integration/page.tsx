import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Integration | Docs | Modern Flash',
  description: 'Embed Modern Flash in React, Next.js, WordPress, plain HTML, or run pre-built Studio images from Docker Hub.',
};

const integrationTopics = [
  {
    title: 'React & Next.js',
    href: '/docs/integration/react-and-nextjs',
    summary:
      'Install modern-flash and gsap, render prompt-driven scenes with parsePrompt(), and control playback via FlashHandle refs.',
  },
  {
    title: 'WordPress & HTML',
    href: '/docs/integration/wordpress-and-html',
    summary:
      'Use the native WordPress plugin, [modern_flash] shortcodes, declarative data-flash-stage attributes, and window.mwpFlash.mount().',
  },
  {
    title: 'Docker Distribution',
    href: '/docs/integration/docker-distribution',
    summary:
      'Run pre-compiled multi-architecture Studio and Web images from Docker Hub without Node.js or local build tooling.',
  },
];

export default function DocsIntegrationIndexPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Integration' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Integration
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash ships across three distribution tiers from one codebase: tree-shakeable React ESM, standalone WordPress and HTML bundles, and pre-built Docker Hub containers.
      </p>

      <nav aria-label="Integration documentation">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {integrationTopics.map((topic) => (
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
