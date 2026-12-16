import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Operations & Systems | Docs | Modern Flash',
  description: 'Local multi-container Docker harness, Google Cloud VM deployment, and the agentic control surface.',
};

const systemsTopics = [
  {
    title: 'Docker Harness',
    href: '/docs/systems/docker-harness',
    summary:
      'Multi-container local development harness bridging Vite Studio (:3800), Next.js (:3830), and WordPress (:3880).',
  },
  {
    title: 'VM Deployment',
    href: '/docs/systems/vm-deployment',
    summary:
      'Pre-flight verification, standalone Next.js artifact staging, Caddy TLS routing, and systemd management on 34.16.50.74.',
  },
  {
    title: 'Agentic Control Surface',
    href: '/docs/systems/agentic-control-surface',
    summary:
      'AGENTS.md directives, llms.txt discovery, verify-hygiene.py security gates, and isolated .agents/scratch/ workspaces.',
  },
];

export default function DocsSystemsIndexPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Operations & Systems' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Operations &amp; Systems
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Infrastructure, container orchestration, production deployment on Google Cloud, and the automated quality gates governing the repository.
      </p>

      <nav aria-label="Operations and Systems documentation">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {systemsTopics.map((topic) => (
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
