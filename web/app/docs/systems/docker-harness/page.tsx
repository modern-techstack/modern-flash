import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Docker Harness | Operations & Systems | Docs | Modern Flash',
  description: 'Multi-container local development environment bridging Vite Studio, Next.js, and WordPress.',
};

export default function DocsSystemsDockerHarnessPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Operations & Systems', href: '/docs/systems' },
            { label: 'Docker Harness' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Operations &amp; Systems</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Docker Harness
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        The local Docker harness bridges the React/Next.js world and the PHP/WordPress world so both ecosystems consume identical SVG assets and GSAP timelines without local version conflicts.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Local Harness Services & Ports"
          headers={['Service', 'Port', 'Runtime', 'Purpose']}
          rows={[
            ['vite', '3800', 'Vite Dev Server', 'Interactive Flash Animation Studio with live HMR on src/MovieClips/.'],
            ['nextjs / web', '3830', 'Next.js 15 Dev', 'Flagship web application and Docs site.'],
            ['wordpress', '3880', 'PHP 8.2 Apache', 'Containerised WordPress environment testing [modern_flash] and mwp-flash.'],
          ]}
        />

        <DocSectionCard
          title="Volume Mounting & Isolation"
          items={[
            'The workspace root (.:/app) mounts directly into the container so source edits trigger instant hot reloads.',
            'Anonymous container volumes (/app/node_modules and .next) prevent host/container binary mismatches across macOS and Linux.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Operations & Systems', href: '/docs/systems' }}
        next={{ label: 'Next: VM Deployment', href: '/docs/systems/vm-deployment' }}
      />
    </>
  );
}
