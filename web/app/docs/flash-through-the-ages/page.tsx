import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';

export const metadata: Metadata = {
  title: 'Flash Through the Ages | Docs | Modern Flash',
  description: 'A brief history of Flash from FutureSplash Animator to Modern Flash on React and TypeScript.',
};

const eraSections = [
  {
    title: 'FutureSplash & Early Macromedia (1996–2005)',
    summary: 'Placeholder: Vector animation for dial-up bandwidth, timeline-first authoring, and the rise of ActionScript 1 and 2.',
  },
  {
    title: 'The Adobe Era & ActionScript 3 (2005–2015)',
    summary: 'Placeholder: Display lists, AVM2 performance, rich internet applications, and the mobile browser turning point.',
  },
  {
    title: 'End of Life & The Open Web (2015–2020)',
    summary: 'Placeholder: Plugin deprecation, WebGL and Canvas adoption, and what disappeared when the Flash Player vanished.',
  },
  {
    title: 'Modern Flash (Present)',
    summary: 'Placeholder: Rebuilding the Stage, MovieClip, and timeline programming model natively in React and TypeScript.',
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
        Placeholder content: tracing how the Flash programming model evolved from 1990s vector timelines to Modern Flash.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {eraSections.map((era) => (
          <section
            key={era.title}
            style={{
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 'var(--mpw-radius)',
              backgroundColor: 'var(--mpw-color-blueberry-1)',
            }}
          >
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 600, color: 'var(--mpw-color-white)' }}>
              {era.title}
            </h2>
            <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.55, color: 'rgba(255, 255, 255, 0.86)' }}>
              {era.summary}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
