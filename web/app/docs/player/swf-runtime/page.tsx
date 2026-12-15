import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'SWF Runtime & <flash-player> | Player & Compilation | Docs | Modern Flash',
  description: 'Architecture of the <flash-player> Web Component, Shadow DOM isolation, scale modes, and the FlashMovieDefinition contract.',
};

export default function DocsPlayerSwfRuntimePage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Player & Compilation', href: '/docs/player' },
            { label: 'SWF Runtime & <flash-player>' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Player &amp; Compilation</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        SWF Runtime &amp; &lt;flash-player&gt;
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Instead of proprietary browser plugins, Modern Flash splits playback into two lightweight web primitives: the &lt;flash-player&gt; Web Component and compiled *.swf.js movie modules.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="Two-Part Web Standard Architecture"
          items={[
            'The Flash Player Engine (<flash-player>) is a standalone W3C Web Component (8.43 KB minified / 3.06 KB gzipped) distributed as dist/flash-player.min.js (IIFE) and dist/flash-player.js (ESM).',
            'It registers <flash-player> globally via customElements.define with a Shadow DOM boundary so host page CSS cannot pollute movie elements and movie styles never leak out.',
            'Compiled Movie Assets (*.swf.js) are isolated ES module bundles containing vector glyphs, GSAP ActionScript timelines, and Web Audio cues loaded dynamically over HTTP.',
            'Any stack (Next.js, Astro, Svelte, Vue, Rails, WordPress, or plain HTML) can embed movies without React dependencies or bundler configuration.',
          ]}
        />

        <DocTable
          title="Classic Flash vs Modern Flash"
          headers={['Classic Flash (1996–2010)', 'Modern Flash Standard', 'Role']}
          rows={[
            ['<object> / <embed>', '<flash-player>', 'Host stage container with Shadow DOM, Web Audio context, and lifecycle hooks.'],
            ['Compiled *.swf binary', 'dist/movies/*.swf.js', 'Self-contained ES module bundle with vector assets and GSAP timelines.'],
            ['loadMovie(url, target)', '<flash-player src="...">', 'Dynamic asset loading over HTTP or CDN without consumer build setup.'],
            ['Stage.scaleMode', 'scale-mode attribute', 'Viewport framing: showAll (contain), exactFit (stretch), or noScale (1:1 centred).'],
          ]}
        />

        <DocTable
          title="<flash-player> HTML Attributes"
          headers={['Attribute', 'Type', 'Default', 'Description']}
          rows={[
            ['src', 'string', 'undefined', 'URL to the compiled movie asset (e.g. /movies/ident.swf.js).'],
            ['movie', 'string', 'undefined', 'Registered movie ID in window.FlashPlayer.registry for pre-bundled assets.'],
            ['width', 'string', "'100%'", 'Stage container width constraint.'],
            ['height', 'string', "'100%'", 'Stage container height constraint.'],
            ['aspect-ratio', 'string', "'16/9'", 'Default aspect ratio applied to the stage canvas when unspecified.'],
            ['scale-mode', 'enum', "'showAll'", 'Viewport scale mode: showAll, exactFit, or noScale.'],
            ['background', 'string', "'#070709'", 'Stage background colour fill. Overrides the movie manifest default.'],
            ['autoplay', 'boolean', 'true', 'Starts playback immediately upon asset load.'],
            ['loop', 'boolean', 'true', 'Loops the timeline on completion.'],
            ['speed', 'number', '1', 'Playback speed multiplier passed to GSAP timelines.'],
          ]}
        />

        <DocSectionCard
          title="Dynamic Property Passthrough"
          body="Any extra HTML attributes placed on <flash-player> pass straight through to the mounted movie instance props. Setting headline='Goldlabel' or cta-label='Enter Studio' updates the movie without recompiling the .swf.js bundle."
        />

        <DocCode
          title="The FlashMovieDefinition Contract (src/player/types.ts)"
          code={`export interface FlashMovieManifest {
  id: string;
  name: string;
  version: string;
  stage: {
    width: number | string;
    height: number | string;
    aspectRatio?: string;
    backgroundColor?: string;
    fps?: number;
  };
  defaultProps?: Record<string, unknown>;
}

export interface FlashMovieInstance {
  play(): void;
  pause(): void;
  stop(): void;
  destroy(): void;
  setProps(props: Record<string, unknown>): void;
}

export interface FlashMovieDefinition {
  manifest: FlashMovieManifest;
  mount: (context: FlashStageContext) => FlashMovieInstance;
}`}
        />
      </div>

      <DocPagination
        prev={{ label: 'Player & Compilation', href: '/docs/player' }}
        next={{ label: 'Next: Compilation Pipeline', href: '/docs/player/compilation-pipeline' }}
      />
    </>
  );
}
