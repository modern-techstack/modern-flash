import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'VM Deployment | Operations & Systems | Docs | Modern Flash',
  description: 'Pre-flight verification, Next.js standalone staging, Caddy TLS, and systemd services on Google Cloud.',
};

export default function DocsSystemsVmDeploymentPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Operations & Systems', href: '/docs/systems' },
            { label: 'VM Deployment' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Operations &amp; Systems</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        VM Deployment
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Production services run on Google Cloud Compute Engine (34.16.50.74) behind Caddy 2 with automatic TLS, systemd process supervision, and pre-flight verification gates.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Production VM Topology (34.16.50.74)"
          headers={['Layer', 'Component']}
          rows={[
            ['Edge TLS & Reverse Proxy', 'Caddy 2 systemd service (ports 80 & 443).'],
            ['Node.js Runtime', 'Node.js LTS running standalone Next.js via systemd (modern-flash-nextjs on port 3830).'],
            ['PHP & Database', 'PHP 8.3 FPM (/run/php/php8.3-fpm.sock) and MariaDB 10.11 for the WordPress fleet.'],
            ['Public Flash Endpoints', 'https://modern-flash.pro and https://modern-flash.pro/studio.'],
          ]}
        />

        <DocCode
          title="Pre-Flight Test Runner"
          code={`# Verifies hygiene, TypeScript types, standalone bundle, PHP lint, and Next.js build
python3 scripts/test-flash.py`}
        />

        <DocSectionCard
          title="Standalone Next.js Deployment"
          items={[
            'Next.js builds with output: "standalone", bundling only required runtime dependencies (~40 MB RAM footprint on the VM).',
            'Deployments run scripts/sync-flash.sh upfront so Flash artifacts never ship stale, rsync standalone, .next/static, and public/ to /var/www/modern-flash-nextjs/, and cycle the systemd service.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: Docker Harness', href: '/docs/systems/docker-harness' }}
        next={{ label: 'Next: Agentic Control Surface', href: '/docs/systems/agentic-control-surface' }}
      />
    </>
  );
}
