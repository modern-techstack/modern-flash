import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Docker Distribution | Integration | Docs | Modern Flash',
  description: 'Run pre-compiled multi-architecture Studio and Web images from Docker Hub without local Node.js tooling.',
};

export default function DocsIntegrationDockerDistributionPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Integration', href: '/docs/integration' },
            { label: 'Docker Distribution' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Integration</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Docker Distribution
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Run pre-compiled multi-architecture container images from Docker Hub (goldlabel2027) on macOS, Linux, or Windows without installing Node.js or pnpm.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Public Registry Coordinates"
          headers={['Image', 'Registry URI', 'Default Port', 'Description']}
          rows={[
            ['Animation Studio', 'goldlabel2027/modern-flash-studio:latest', '3800', 'Interactive prompt-driven vector studio and canvas debugger.'],
            ['Web Flagship', 'goldlabel2027/modern-flash-web:latest', '3830', 'Next.js 15 App Router showcase application.'],
          ]}
        />

        <DocCode
          title="Run Standalone Animation Studio"
          code={`docker run -d \\
  --name modern-flash-studio \\
  -p 3800:3800 \\
  goldlabel2027/modern-flash-studio:latest`}
        />

        <DocCode
          title="Multi-Architecture Build & Publish Script"
          code={`# Publish both studio and web images (linux/amd64 and linux/arm64)
./scripts/publish-docker.sh all 1.0.0

# Or target a single image
./scripts/publish-docker.sh studio 1.0.0
./scripts/publish-docker.sh web 1.0.0`}
        />

        <DocSectionCard
          title="Security & Supply Chain Baselines"
          items={[
            'Zero secret ingestion: container images never bundle .env files or private keys.',
            'Execution stays isolated inside /app without host filesystem leakage.',
            'Every release pushes both a semantic version tag (for example 1.0.0) and latest with linux/amd64 and linux/arm64 manifests.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: WordPress & HTML', href: '/docs/integration/wordpress-and-html' }}
        next={{ label: 'Back to Integration', href: '/docs/integration' }}
      />
    </>
  );
}
