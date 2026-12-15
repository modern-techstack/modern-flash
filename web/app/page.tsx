import {
  Button,
  CtaBand,
  Hero,
  SectionBand,
} from '@modern-techstack/theme-mpw';
import { HomeSpriteSection } from '@/components/HomeSpriteSection';

const BOOK_URL =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:8083/books/modern-flash/'
    : 'https://modern-publishing.pro/books/modern-flash/';

export default function HomePage() {
  return (
    <>
      <HomeSpriteSection />

      <SectionBand id="docs" className="mpw-section--reversed">
        <div className="mpw-hero-grid" style={{ alignItems: 'center' }}>
          <div>
            <span className="mpw-section-eyebrow">Documentation &amp; Book</span>
            <h2 className="mpw-section-title">Well documented. Properly explained.</h2>
            <p className="mpw-section-lead">
              Every part of Modern Flash is documented in full: the Stage, MovieClips, ActionScript timelines, the &lt;flash-player&gt; Web Component, Docker and VM operations, and Government Standard conformance. If you want the complete architectural story and 25 years of hands-on experience in one place, pick up the Modern Flash book.
            </p>
            <div className="mpw-hero-actions" style={{ marginTop: '1.75rem' }}>
              <Button href="/docs" variant="primary">
                <span>Read the Docs</span>
              </Button>
              <Button href={BOOK_URL} variant="outline-dark">
                <span>Get the Book (£25)</span>
              </Button>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <a
              href={BOOK_URL}
              target="_self"
              className="mpw-studio-card"
              style={{ maxWidth: '240px', width: '100%' }}
              aria-label="Buy The Book: Modern Flash"
            >
              <img
                src="/modern-flash-cover.jpg"
                alt="Modern Flash book cover"
                width={240}
                height={320}
              />
            </a>
          </div>
        </div>
      </SectionBand>

      <Hero
        eyebrow="Open Source"
        title="Code is free. Knowing how to use it is the craft."
        subtitle="Modern Flash is open-source vector animation and timeline engineering for the web."
        primaryAction={{
          label: (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>Download Free</span>
            </span>
          ) as unknown as string,
          href: 'https://github.com/modern-techstack/modern-flash',
          target: '_blank',
        }}
      />

      <CtaBand
        className="mpw-cta-band--reversed"
        title="Follow the white rabbit"
        href="/docs"
        subtitle="Learn how Modern Flash works, how the stage and timelines are built, and how to use it in production."
      />
    </>
  );
}
