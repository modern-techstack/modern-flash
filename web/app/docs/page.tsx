import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Docs | Modern Flash',
  description: 'Documentation for Modern Flash: stage architecture, MovieClips, timelines, and production deployment.',
};

const docSections = [
  {
    title: 'Basics',
    href: '/docs/basics',
    description: 'Top-level overview of the Stage, MovieClips, timelines, and Studio.',
  },
  {
    title: 'Flash Through the Ages',
    href: '/docs/flash-through-the-ages',
    description: 'From FutureSplash Animator to Modern Flash on React and TypeScript.',
  },
  {
    title: 'Standards',
    href: '/docs/standards',
    description: 'Government Standard conformance, accessibility, and engineering guardrails.',
  },
];

export default function DocsPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs' },
          ]}
        />
      </div>
      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '2rem' }}>
        Table of Contents
      </h1>
      <nav aria-label="Documentation table of contents">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {docSections.map((section) => (
            <li key={section.href}>
              <Link
                href={section.href}
                className="mpw-card"
                style={{
                  display: 'block',
                  padding: '1.125rem 1.25rem',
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
                    marginBottom: '0.35rem',
                  }}
                >
                  {section.title} →
                </span>
                <p style={{ margin: 0, fontSize: '0.9375rem', color: 'rgba(255, 255, 255, 0.86)' }}>
                  {section.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
