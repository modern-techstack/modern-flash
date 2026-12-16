import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Web App & Architecture | Docs | Modern Flash',
  description: 'Next.js 15 App Router showcase, SSG with on-demand revalidation, Firebase Auth, and hybrid NPM + WordPress packaging.',
};

const architectureTopics = [
  {
    title: 'Flagship Web App',
    href: '/docs/architecture/flagship-web-app',
    summary:
      'How the Next.js 15 App Router web application pairs with Google Cloud and Firebase services while isolating client-only GSAP stages.',
  },
  {
    title: 'SSG & On-Demand Revalidation',
    href: '/docs/architecture/ssg-and-revalidation',
    summary:
      'Serve Firestore-backed routes at static HTML speed using generateStaticParams and revalidatePath() from /admin.',
  },
  {
    title: 'Firebase Auth',
    href: '/docs/architecture/firebase-auth',
    summary:
      'Stateless Bearer ID token authentication between AuthProvider and Next.js Route Handlers via firebase-admin.',
  },
  {
    title: 'Hybrid Packaging',
    href: '/docs/architecture/hybrid-packaging',
    summary:
      'Single-repository architecture shipping both an ESM/TypeScript NPM package and a PSR-4 WordPress plugin.',
  },
];

export default function DocsArchitectureIndexPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Web App & Architecture' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Web App &amp; Architecture
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Explore how the Modern Flash flagship web application, Cloud Firestore persistence, authentication, and dual NPM/WordPress packaging fit together.
      </p>

      <nav aria-label="Web App and Architecture documentation">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {architectureTopics.map((topic) => (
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
