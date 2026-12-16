import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Hybrid Packaging | Web App & Architecture | Docs | Modern Flash',
  description: 'Single-repository dual distribution as an NPM/TypeScript package and a PSR-4 WordPress plugin.',
};

export default function DocsArchitectureHybridPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Web App & Architecture', href: '/docs/architecture' },
            { label: 'Hybrid Packaging' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Web App &amp; Architecture</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Hybrid Packaging
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash operates as a unified hybrid repository: JavaScript engineers get package.json, TypeScript types, and ESM bundles, whilst WordPress engineers get PSR-4 PHP classes and plugin hooks without repo drift.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Repository Boundary Contracts"
          headers={['Path', 'Ecosystem', 'Role']}
          rows={[
            ['package.json & src/', 'NPM / React', 'TypeScript Flash engine, MovieClips, ActionScript timelines, and PromptEngine.'],
            ['vite.lib.config.ts', 'NPM / React', 'Builds dist/index.js (ESM) and dist/index.d.ts declarations.'],
            ['vite.bundle.config.ts', 'WordPress / Browser', 'Builds dist/flash-bundle.min.js attaching to window.mwpFlash.'],
            ['modern-flash.php & composer.json', 'WordPress / PHP', 'Plugin entry point and PSR-4 autoload contract ("ModernFlash\\": "php/").'],
            ['php/Plugin.php & php/Shortcode.php', 'WordPress / PHP', 'Enqueues compiled scripts/styles and renders [modern_flash] declarative stages.'],
            ['php/Admin/SettingsController.php', 'WordPress / PHP', 'Admin settings screen with runtime telemetry.'],
          ]}
        />

        <DocSectionCard
          title="Dual Developer Workflows"
          items={[
            'JavaScript workflow: run pnpm install, iterate live with pnpm dev (or pnpm studio) at http://localhost:3800, and compile ESM + types + IIFE bundle via pnpm run build.',
            'WordPress workflow: run the containerised Docker harness or symlink modern-flash into wp-content/plugins/modern-flash and activate it in wp-admin.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: Firebase Auth', href: '/docs/architecture/firebase-auth' }}
        next={{ label: 'Back to Web App & Architecture', href: '/docs/architecture' }}
      />
    </>
  );
}
