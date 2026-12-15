import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Modern Flash (Present) | Flash Through the Ages | Docs | Modern Flash',
  description: 'Rebuilding the Flash Stage, MovieClip, and ActionScript timeline model natively in React, TypeScript, SVG, and GSAP.',
};

export default function DocsEraModernFlashPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Flash Through the Ages', href: '/docs/flash-through-the-ages' },
            { label: 'Modern Flash (Present)' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Flash Through the Ages</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Modern Flash (Present)
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash keeps the parts of Flash that made it productive (the Stage, MovieClips, deterministic timelines, and portable compiled movies) and rebuilds them entirely on open web standards.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="The Flash Model Rebuilt on Web Standards"
          headers={['Classic Flash Concept', 'Modern Flash Primitive', 'Implementation']}
          rows={[
            ['The Stage', '<Stage /> (src/Stage.tsx)', 'Zero-scroll flex-centred container with optional SVG viewBox framing.'],
            ['MovieClip Symbol', 'src/MovieClips/<Name>/', 'Lazy-loaded React & TypeScript vector component owning its SVG and state.'],
            ['ActionScript Timeline', 'src/ActionScript/ + GSAP', 'Deterministic timeline factories with FlashHandle (play, pause, restart, seek).'],
            ['Flash Sound Engine', 'src/Sound/SoundManager.ts', 'Web Audio API synthesis and cue management without external plugin audio.'],
            ['Compiled .swf', 'dist/movies/*.swf.js', 'Isolated ES/IIFE movie bundle loaded dynamically over HTTP.'],
            ['Flash Player Plugin', '<flash-player> Web Component', 'Shadow DOM W3C Custom Element (8.43 KB minified) isolating host styles.'],
          ]}
        />

        <DocSectionCard
          title="Built for React, WordPress, and Plain HTML"
          items={[
            'Inside React and Next.js, import <Flash movie="..." /> or compose scenes declaratively with parsePrompt().',
            'Outside React, embed <flash-player src="/movies/ident.swf.js"> in Astro, Svelte, Vue, WordPress, or static HTML with full Shadow DOM isolation.',
            'Zero binary plugins, zero NPAPI surface, and full TypeScript safety from Stage to Studio.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: End of Life & The Open Web', href: '/docs/flash-through-the-ages/end-of-life-and-open-web' }}
        next={{ label: 'Back to Flash Through the Ages', href: '/docs/flash-through-the-ages' }}
      />
    </>
  );
}
