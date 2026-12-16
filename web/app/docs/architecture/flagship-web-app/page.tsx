import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Flagship Web App | Web App & Architecture | Docs | Modern Flash',
  description: 'Next.js 15 App Router showcase architecture, Google Cloud and Firebase services, and client boundary isolation.',
};

export default function DocsArchitectureFlagshipPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Web App & Architecture', href: '/docs/architecture' },
            { label: 'Flagship Web App' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Web App &amp; Architecture</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Flagship Web App
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash ships two JavaScript environments from one repository: the Vite Studio (:3800) for rapid canvas iteration, and the Next.js 15 App Router showcase (:3830) for public hosting and cloud persistence.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Google Cloud & Firebase Services"
          headers={['Service', 'Role in Modern Flash']}
          rows={[
            ['Cloud Firestore', 'Stores prompt-generated scenes, timeline parameters, and CMS routes with real-time snapshot support.'],
            ['Firebase Authentication', 'Supports instant anonymous sessions, Google Sign-In linking, and server-side token checks via firebase-admin/auth.'],
            ['Cloud Storage', 'Hosts uploaded images, exported SVG vectors, audio stems, and rendered clips off the VM disk.'],
            ['Firebase Cloud Messaging', 'Delivers web push notifications when background renders or prompt syntheses finish.'],
            ['Gemini API', 'Powers the natural language Prompt Engine (src/PromptEngine/), turning plain text into typed JSON scene choreography.'],
          ]}
        />

        <DocSectionCard
          title="Client Boundary Isolation"
          items={[
            'GSAP timelines and Web Audio APIs require a browser window and cause hydration mismatches if evaluated during Node.js pre-rendering.',
            'Client wrappers isolate interactive stages with next/dynamic ({ ssr: false }) and a mounted state guard.',
            'Next.js statically renders page scaffolding and semantic landmarks immediately while vector bundles hydrate in the browser.',
          ]}
        />

        <DocSectionCard
          title="Anti-Scrolling Stage Contract"
          body="Unlike vertical feed layouts, Modern Flash stages enforce bounded, intentional viewports (100vw x 100dvh in full-screen mode) where progression occurs through timelines and frames rather than page scrolling."
        />
      </div>

      <DocPagination
        prev={{ label: 'Web App & Architecture', href: '/docs/architecture' }}
        next={{ label: 'Next: SSG & On-Demand Revalidation', href: '/docs/architecture/ssg-and-revalidation' }}
      />
    </>
  );
}
