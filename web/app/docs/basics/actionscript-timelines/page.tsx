import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'ActionScript & Timelines | Basics | Docs | Modern Flash',
  description: 'GSAP-powered ActionScript timeline factories under src/ActionScript/ and deterministic FlashHandle playback controls.',
};

const timelineSections = [
  {
    title: 'Timeline Factories',
    items: [
      'ActionScript modules under src/ActionScript/ export factory functions matching ActionScriptFactory: (options: ActionScriptOptions) => GSAPTimeline.',
      'Each factory receives the target HTML or SVG element, loop flag, optional speed multiplier, onComplete callback, and custom params.',
      'Built-in timelines (such as logo, pingpong, deal, lightning, starFighter, corkscrew, twist, and flipInX) are registered in builtinRegistry in src/ActionScript/index.ts.',
    ],
  },
  {
    title: 'Imperative Playback via FlashHandle',
    items: [
      'The <Flash> component exposes an imperative FlashHandle through a React ref with play(), pause(), restart(), and seek(position) methods.',
      'Helper methods such as corkScrew(direction, options) allow programmatic transitions directly against the mounted MovieClip target.',
      'Because animations run on GSAP timelines rather than ad-hoc CSS keyframes, playback can be scrubbed, reversed, or paused at any frame.',
    ],
  },
  {
    title: 'Custom Registration',
    items: [
      'New timeline factories can be registered dynamically at runtime via registerActionScript(name, factory) and resolved with getActionScript(movieName).',
      'Built-in names are checked first before falling back to the custom registry map.',
    ],
  },
];

export default function DocsBasicsActionScriptPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Basics', href: '/docs/basics' },
            { label: 'ActionScript & Timelines' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Basics</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        ActionScript &amp; Timelines
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Instead of ad-hoc CSS keyframes, Modern Flash drives motion through GSAP timeline factories under src/ActionScript/ with deterministic playback controls.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {timelineSections.map((section) => (
          <DocSectionCard key={section.title} title={section.title} items={section.items} />
        ))}

        <DocTable
          title="ActionScriptOptions Reference (src/types.ts)"
          headers={['Property', 'Type', 'Description']}
          rows={[
            ['target', 'HTMLElement | SVGElement', 'Host DOM or SVG element containing the MovieClip visual nodes.'],
            ['loop', 'boolean', 'Whether the GSAP timeline loops continuously.'],
            ['onComplete', '() => void', 'Callback fired when a non-looping timeline finishes.'],
            ['speed', 'number', 'Playback speed multiplier applied to the GSAP timeline (default: 1).'],
            ['params', 'Record<string, unknown>', 'Optional custom parameters passed to the timeline factory.'],
          ]}
        />

        <DocTable
          title="FlashHandle Ref Methods (src/types.ts)"
          headers={['Method', 'Signature', 'Description']}
          rows={[
            ['play', '() => void', 'Resumes or starts timeline playback.'],
            ['pause', '() => void', 'Pauses the active GSAP timeline at its current position.'],
            ['restart', '() => void', 'Resets the timeline to frame 0 and plays.'],
            ['seek', '(position: number) => void', 'Jumps directly to a time offset or progress position.'],
            ['corkScrew', '(direction?, options?) => GSAPTimeline | null', 'Runs an animated corkscrew transition on the mounted target.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: MovieClips', href: '/docs/basics/movieclips' }}
        next={{ label: 'Next: Studio & Standalone Player', href: '/docs/basics/studio-and-player' }}
      />
    </>
  );
}
