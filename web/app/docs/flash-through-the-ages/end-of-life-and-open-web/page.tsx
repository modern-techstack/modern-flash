import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'End of Life & The Open Web (2015–2020) | Flash Through the Ages | Docs | Modern Flash',
  description: 'Plugin deprecation, HTML5 Canvas and CSS keyframes, and what disappeared when the Flash Player vanished.',
};

export default function DocsEraEndOfLifePage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Flash Through the Ages', href: '/docs/flash-through-the-ages' },
            { label: 'End of Life & The Open Web' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Flash Through the Ages</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        End of Life &amp; The Open Web (2015–2020)
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Adobe announced Flash Player End of Life in 2017 and retired it on 31 December 2020. The open web replaced the plugin, yet left a gap in how interactive vector scenes were authored.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="1. Plugin Deprecation & Browser Sandboxing"
          items={[
            'Modern browsers phased out NPAPI plugins in favour of sandboxed JavaScript, WebAssembly, SVG, Canvas, and WebGL.',
            'Killing the binary plugin eliminated a major security surface and unified desktop and mobile web rendering.',
          ]}
        />

        <DocSectionCard
          title="2. What Replaced Flash, and What Was Lost"
          items={[
            'Video moved cleanly to HTML5 <video>, and raw 3D games moved to WebGL.',
            'UI motion, however, fragmented into ad-hoc CSS @keyframes, imperative requestAnimationFrame loops, and disconnected SVG files.',
            'What disappeared was the cohesive authoring contract: a self-contained Stage with predictable scaling, nested MovieClips owning their own artwork and audio, and scrubbable timelines.',
          ]}
        />

        <DocTable
          title="The Post-Flash Fragmentation Gap"
          headers={['Capability', 'Classic Flash', 'Ad-Hoc Open Web Workarounds']}
          rows={[
            ['Vector Packaging', 'Single .swf symbol library', 'Scattered SVGs mixed into global CSS and DOM.'],
            ['Motion Control', 'Scrubbable timeline (play, stop, gotoAndPlay)', 'Fire-and-forget CSS keyframes with no seek or reverse.'],
            ['Style Isolation', 'Self-contained plugin viewport', 'Host CSS bleeding into embedded animation markup.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: Adobe & ActionScript 3', href: '/docs/flash-through-the-ages/adobe-and-actionscript-3' }}
        next={{ label: 'Next: Modern Flash (Present)', href: '/docs/flash-through-the-ages/modern-flash' }}
      />
    </>
  );
}
