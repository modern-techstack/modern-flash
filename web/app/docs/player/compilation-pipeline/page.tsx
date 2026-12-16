import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Compilation Pipeline | Player & Compilation | Docs | Modern Flash',
  description: 'Studio HMR authoring loop, compile <movie> triggers, build stages, and SHA-256 verified publish destinations.',
};

export default function DocsPlayerCompilationPipelinePage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Player & Compilation', href: '/docs/player' },
            { label: 'Compilation Pipeline' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Player &amp; Compilation</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Compilation Pipeline
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Iterate on MovieClips live in Flash Studio with Hot Module Replacement, then run a single compile command to build and verify outputs across React, WordPress, and standalone .swf.js targets.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="1. Immediate Authoring Loop in Studio"
          items={[
            'Local Docker Studio runs Vite on http://localhost:3800/ (pnpm studio) with the workspace mounted at /app.',
            'Saving edits in src/MovieClips/<Movie>/ updates the browser immediately via Vite HMR without manual build steps.',
            'Route directly to any movie by slug, such as /goldlabel, /ident, or /battletank.',
            'Production Studio builds to dist-studio/ and serves at https://studio.modern-flash.pro/.',
          ]}
        />

        <DocTable
          title="2. Compilation Commands"
          headers={['Trigger', 'CLI Equivalent', 'Behaviour']}
          rows={[
            ['compile <movie>', 'pnpm run compile <movie>', 'Compiles the targeted src/player/movies/<movie>.swf.ts (case-insensitive), core library, WordPress bundle, and <flash-player> runtime, then publishes everywhere.'],
            ['compile all', 'pnpm run compile all', 'Discovers and compiles every *.swf.ts movie in src/player/movies/, builds the runtime and bundles, and publishes everywhere.'],
            ['compile', 'pnpm run compile', 'Default alias for compile all.'],
            ['deploy studio', 'bash scripts/deploy.sh studio', 'Runs compilation, builds dist-studio/, rsyncs to /var/www/modern-flash-studio/, and verifies https://studio.modern-flash.pro/.'],
          ]}
        />

        <DocSectionCard
          title="3. Four Build Stages (scripts/sync-flash.sh)"
          items={[
            'Core Library (pnpm run build:lib): emits dist/index.js and TypeScript declarations (dist/*.d.ts) for Next.js and React/NPM consumers.',
            'WordPress Standalone Bundle (pnpm run build:bundle): emits dist/flash-bundle.min.js for [modern_flash] shortcodes and vanilla HTML stages.',
            'Flash Player Runtime (pnpm run build:player): emits dist/flash-player.js and dist/flash-player.min.js.',
            'SWF Movie Modules (scripts/build-movies.mjs): emits isolated ES (dist/movies/<id>.swf.js) and IIFE (dist/movies/<id>.swf.iife.js) bundles.',
          ]}
        />

        <DocTable
          title="4. SHA-256 Verified Publish Destinations"
          headers={['Destination', 'Contents', 'Consumers']}
          rows={[
            ['dist/', 'index.js, *.d.ts, flash-bundle.min.js, flash-player*.js, movies/*.swf.*', 'Local NPM consumers and Next.js (:3830).'],
            ['public/', 'flash-player*.js, movies/*.swf.*', 'Vite Studio (:3800), dist-studio/, test-player.html, and Next.js public/.'],
            ['../themes-plugins/plugins/mwp-flash/dist/', 'flash-bundle.min.js, flash-player*.js, movies/*.swf.*', 'WordPress themes and local containers (:3880, :8080–:8083).'],
            ['../nx-private/apps/goldlabel/public/flash/', 'flash-player*.js, movies/*.swf.*', 'Sibling Goldlabel web app (published automatically when present on disk).'],
          ]}
        />

        <DocSectionCard
          title="5. Adding a New Compilable Movie"
          items={[
            'Create the MovieClip component under src/MovieClips/<Name>/ and export it from src/MovieClips/index.ts.',
            'Add a <name>.swf.ts entry in src/player/movies/ implementing FlashMovieDefinition (manifest + mount).',
            'Run pnpm run compile <name> to build <name>.swf.js and <name>.swf.iife.js and publish across all targets.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: SWF Runtime & <flash-player>', href: '/docs/player/swf-runtime' }}
        next={{ label: 'Next: Sproing Physics & Themes', href: '/docs/player/sproing-and-themes' }}
      />
    </>
  );
}
