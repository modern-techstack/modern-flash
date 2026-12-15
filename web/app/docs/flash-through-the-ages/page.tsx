import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Flash Through the Ages | Docs | Modern Flash',
  description: 'A history of Flash from FutureSplash Animator in 1996 to Modern Flash on React, TypeScript, SVG, and GSAP.',
};

const eraSections = [
  {
    title: 'FutureSplash & Early Macromedia (1996–2005)',
    href: '/docs/flash-through-the-ages/futuresplash-and-macromedia',
    summary:
      'Vector animation built for dial-up bandwidth, timeline-first authoring, and the rise of ActionScript 1 and 2.',
  },
  {
    title: 'The Adobe Era & ActionScript 3 (2005–2015)',
    href: '/docs/flash-through-the-ages/adobe-and-actionscript-3',
    summary:
      'Typed display lists, AVM2 JIT performance, rich internet applications, and the mobile browser turning point.',
  },
  {
    title: 'End of Life & The Open Web (2015–2020)',
    href: '/docs/flash-through-the-ages/end-of-life-and-open-web',
    summary:
      'NPAPI plugin deprecation, HTML5 Canvas and CSS keyframes, and the authoring model that disappeared when the player vanished.',
  },
  {
    title: 'Modern Flash (Present)',
    href: '/docs/flash-through-the-ages/modern-flash',
    summary:
      'Rebuilding the Stage, MovieClip, and ActionScript timeline programming model natively in React, TypeScript, SVG, and GSAP.',
  },
];

export default function DocsFlashThroughTheAgesPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Flash Through the Ages' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Flash Through the Ages
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Tracing how the Flash programming model evolved from 1990s vector timelines to Modern Flash on open web standards.
      </p>

      <nav aria-label="Flash Through the Ages eras">
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
          {eraSections.map((era) => (
            <li key={era.href}>
              <Link
                href={era.href}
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
                  {era.title} →
                </span>
                <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.86)' }}>
                  {era.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
