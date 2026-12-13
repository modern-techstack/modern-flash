import type { Metadata } from 'next';
import { Badge, Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Standards | Docs | Modern Flash',
  description: 'Government Standard conformance audit, security headers, accessibility, and CI verification for Modern Flash.',
};

const auditSections = [
  {
    title: 'Defensive Security & Headers',
    status: 'Conforming',
    items: [
      'poweredByHeader: false and output: "standalone" configured in web/next.config.ts.',
      'Strict HTTP security headers enforced on all routes: Content-Security-Policy, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, and Permissions-Policy.',
      'Next.js remote image optimisation restricted to firebasestorage.googleapis.com and localhost.',
    ],
  },
  {
    title: 'Server Isolation & Data',
    status: 'Conforming',
    items: [
      'Server-only modules (firebase-admin.ts, routes.ts) enforce import "server-only" to prevent accidental client bundling.',
      'Admin credentials and service account keys are loaded exclusively from environment variables and gitignored (.env.local).',
      'Public health telemetry avoids exposing internal project identifiers or raw exception stack traces.',
    ],
  },
  {
    title: 'Accessibility & Resilience',
    status: 'Conforming',
    items: [
      'Document root declares lang="en-GB" with semantic landmarks, skip link styling (.mpw-skip-link), and :focus-visible outlines.',
      'App Router error boundaries (error.tsx, global-error.tsx, and not-found.tsx) are present under web/app/.',
      'Responsive layouts collapse cleanly below 860px without horizontal overflow.',
    ],
  },
  {
    title: 'CI & Supply Chain',
    status: 'Conforming',
    items: [
      '.github/workflows/ci.yml uses commit-SHA-pinned GitHub Actions with read-only contents permissions.',
      'Automated checks run pnpm install --frozen-lockfile, theme-mpw build, TypeScript type-check, Next.js production build, and pnpm audit --audit-level=high.',
      'Governance and review cadence documented in docs/governance.md (Government Standard v1.1.0).',
    ],
  },
  {
    title: 'Remaining Hardening',
    status: 'Tracked',
    items: [
      'Content-Security-Policy in web/next.config.ts currently allows "unsafe-inline" and "unsafe-eval" for script-src to support Next.js and Firebase client SDKs; migrating to nonce-based CSP is tracked for future hardening.',
    ],
  },
];

export default function DocsStandardsPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Standards' },
          ]}
        />
      </div>

      <div
        className="mpw-hero-showcase"
        style={{ marginBottom: '2rem' }}
      >
        <div>
          <a
            href="https://github.com/modern-techstack/government-standard"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-block', lineHeight: 0 }}
            aria-label="Government Standard: Compliant (opens in a new tab)"
          >
            <img
              src="/government-standard-badge.svg"
              alt="Government Standard: Compliant"
              width={215}
              height={20}
              style={{ display: 'block', height: '24px', width: 'auto' }}
            />
          </a>
        </div>
        <p style={{ margin: 0, fontSize: '0.9375rem', color: 'rgba(255, 255, 255, 0.86)' }}>
          Modern Flash is audited against Government Standard v1.1.0 for defensive security, accessibility, server isolation, and supply-chain integrity.
        </p>
      </div>

      <span className="mpw-section-eyebrow">Standards Audit</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Government Standard Conformance
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Summary of verified controls and tracked hardening items across the Modern Flash web application and workspace.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {auditSections.map((section) => (
          <section
            key={section.title}
            style={{
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'var(--mpw-radius)',
              backgroundColor: 'var(--mpw-color-blueberry-1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.875rem', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600, color: 'var(--mpw-color-white)' }}>
                {section.title}
              </h2>
              {section.status === 'Conforming' ? (
                <span
                  title="Conforming"
                  aria-label="Conforming"
                  style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}
                >
                  <svg
                    width="20"
                    height="21"
                    viewBox="0 0 14 15"
                    role="img"
                    aria-hidden="true"
                  >
                    <path
                      d="M7,0.5 L12.5,2.2 L12.5,6.8 C12.5,10.2 10.1,13.0 7,14.2 C3.9,13.0 1.5,10.2 1.5,6.8 L1.5,2.2 Z"
                      fill="#10b981"
                    />
                    <path
                      d="M4.2,7.1 L5.1,6.2 L6.3,7.4 L9.3,4.4 L10.2,5.3 L6.3,9.2 Z"
                      fill="#ffffff"
                    />
                  </svg>
                </span>
              ) : (
                <Badge variant="neutral">{section.status}</Badge>
              )}
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.5rem', color: 'rgba(255, 255, 255, 0.86)', fontSize: '0.9375rem', lineHeight: 1.55 }}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
