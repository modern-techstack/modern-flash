import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Studio & Standalone Player | Basics | Docs | Modern Flash',
  description: 'Live authoring in Flash Studio and compiling standalone .swf.js bundles for the <flash-player> W3C Web Component.',
};

const studioSections = [
  {
    title: 'Authoring in Flash Studio',
    items: [
      'Flash Studio runs locally in Docker Vite Studio (http://localhost:3800/) and is also hosted at /studio on the flagship web application.',
      'Edits made to MovieClips under src/MovieClips/ appear live in Studio via hot module replacement so artwork, timelines, and props can be inspected immediately.',
    ],
  },
  {
    title: 'Compiling Standalone .swf.js Bundles',
    items: [
      'Running pnpm --dir modern-flash run compile (or compile <movie> for a single target) builds the library, the <flash-player> runtime, and each src/player/movies/*.swf.ts module.',
      'Each compiled movie outputs an isolated .swf.js ES module and .swf.iife.js bundle with SHA-256 verification.',
      'Compiled assets publish cleanly to modern-flash/public/ and downstream targets such as WordPress plugins without requiring React in the host page.',
    ],
  },
  {
    title: 'The <flash-player> Web Component',
    items: [
      'The standalone player registers <flash-player> via customElements.define with Shadow DOM encapsulation so host CSS cannot leak into the movie stage.',
      'Additional attributes on <flash-player> pass straight through as props to the mounted FlashMovieInstance.',
    ],
  },
];

export default function DocsBasicsStudioPlayerPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Basics', href: '/docs/basics' },
            { label: 'Studio & Standalone Player' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Basics</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Studio &amp; Standalone Player
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Author and inspect MovieClips live in Flash Studio, then compile them into self-contained .swf.js modules for the &lt;flash-player&gt; W3C Web Component.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {studioSections.map((section) => (
          <DocSectionCard key={section.title} title={section.title} items={section.items} />
        ))}

        <DocTable
          title="Quick <flash-player> Attributes"
          headers={['Attribute', 'Default', 'Description']}
          rows={[
            ['src', 'undefined', 'URL to a compiled .swf.js movie module.'],
            ['movie', 'undefined', 'Pre-registered movie ID in window.FlashPlayer.registry.'],
            ['aspect-ratio', "'16/9'", 'Default aspect ratio applied to the stage canvas.'],
            ['scale-mode', "'showAll'", 'Viewport scaling: showAll, exactFit, or noScale.'],
            ['autoplay', 'true', 'Starts playback immediately upon asset load.'],
            ['loop', 'true', 'Loops the timeline on completion.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: ActionScript & Timelines', href: '/docs/basics/actionscript-timelines' }}
        next={{ label: 'Next: Player & Compilation', href: '/docs/player' }}
      />
    </>
  );
}
