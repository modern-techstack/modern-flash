import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'The Stage | Basics | Docs | Modern Flash',
  description: 'How the zero-scroll Stage container frames vector artwork, manages dimensions, and isolates timelines.',
};

const stageSections = [
  {
    title: 'Zero-Scroll Viewport Contract',
    items: [
      'Every Modern Flash movie mounts inside Stage (src/Stage.tsx), a flex-centred container with overflow: hidden and userSelect: none.',
      'Scrollbars are strictly suppressed inside the stage boundary. Progression happens through timelines, frames, and interactive state transitions rather than vertical page scrolling.',
      'The root element carries data-stage="true", class flash-stage, role="region", and aria-label="Flash SVG Animation Stage".',
    ],
  },
  {
    title: 'Dimensions & Background Colour',
    items: [
      'width and height default to 100%, with a minimum height of 120px so embedded stages never collapse to zero.',
      'color sets the stage background fill (defaulting to transparent), matching the classic Flash document background property.',
      'Custom className, inline style, and onClick handlers pass straight through to the stage container.',
    ],
  },
  {
    title: 'SVG ViewBox Framing',
    items: [
      'Passing a viewBox string (for example "0 0 800 500") wraps children in a full-bleed <svg className="flash-stage-svg"> positioned with inset: 0.',
      'Omitting viewBox lets MovieClips manage their own internal SVG canvases or layered HTML and SVG nodes directly inside the flex-centred Stage.',
    ],
  },
];

export default function DocsBasicsStagePage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Basics', href: '/docs/basics' },
            { label: 'The Stage' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Basics</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        The Stage
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        The Stage is the root coordinate space and viewport boundary for every Modern Flash movie. It enforces zero-scroll geometry, background colour, and responsive SVG framing.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {stageSections.map((section) => (
          <DocSectionCard key={section.title} title={section.title} items={section.items} />
        ))}

        <DocTable
          title="StageProps Reference (src/types.ts)"
          headers={['Prop', 'Type', 'Default', 'Description']}
          rows={[
            ['width', "CSSProperties['width']", "'100%'", 'Stage container width constraint.'],
            ['height', "CSSProperties['height']", "'100%'", 'Stage container height constraint (minHeight: 120).'],
            ['color', 'string', "'transparent'", 'Background colour of the Stage surface.'],
            ['viewBox', 'string', 'undefined', 'Optional SVG viewBox bounds (e.g. "0 0 800 500") for responsive vector scaling.'],
            ['className', 'string', 'undefined', 'Additional CSS classes appended after flash-stage.'],
            ['style', 'CSSProperties', 'undefined', 'Inline style overrides merged onto the root Stage div.'],
            ['onClick', '() => void', 'undefined', 'Optional click or tap handler on the Stage container.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Back to Basics', href: '/docs/basics' }}
        next={{ label: 'Next: MovieClips', href: '/docs/basics/movieclips' }}
      />
    </>
  );
}
