import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'SSG & Revalidation | Web App & Architecture | Docs | Modern Flash',
  description: 'Static Site Generation from Cloud Firestore with on-demand revalidatePath() updates in Next.js 15.',
};

export default function DocsArchitectureSsgPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Web App & Architecture', href: '/docs/architecture' },
            { label: 'SSG & On-Demand Revalidation' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Web App &amp; Architecture</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        SSG &amp; On-Demand Revalidation
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        The web app serves Cloud Firestore route content at static HTML speed with zero database queries per visitor, regenerating only the paths that change when an editor saves in /admin.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="1. Build-Time Discovery & Pre-Rendering"
          items={[
            'During next build, generateStaticParams() in web/app/[...slug]/page.tsx calls listRoutes({ status: "published" }) from web/lib/routes.ts.',
            'Next.js pre-renders HTML and React Server Component (RSC) payloads for every published slug and the homepage into .next/server/app/.',
            'Once running under output: "standalone", normal visitor requests are served straight from cached static output with zero Firestore reads.',
          ]}
        />

        <DocSectionCard
          title="2. On-Demand Revalidation via /admin"
          items={[
            'Saving or deleting a route via POST /api/admin/routes or PUT/DELETE /api/admin/routes/[id] verifies the Firebase ID token with requireAuth().',
            'After writing to Firestore, the handler calls revalidatePath("/") and revalidatePath("/" + route.slug).',
            'No full site rebuild runs: on the next visit to that single route, Next.js fetches the fresh document once, renders it, and caches the new static HTML.',
            'Because dynamicParams defaults to true, newly published routes work immediately after deployment without rebuilding.',
          ]}
        />

        <DocTable
          title="3. Optimised Image Pipeline (sharp + Firebase Storage)"
          headers={['Variant', 'Max Dimensions', 'Quality', 'Purpose']}
          rows={[
            ['main.webp', '1600 x 1600', '82', 'Hero and featured views stored under cms-images/<id>/ with immutable Cache-Control headers.'],
            ['thumb.webp', '480 x 480', '78', 'Admin lists and index cards, auto-oriented from EXIF metadata without upscaling.'],
          ]}
        />

        <DocSectionCard
          title="4. Operational Rules"
          items={[
            'Always edit content through /admin so revalidatePath() fires; direct edits in the Firebase Console leave production serving stale cache.',
            'On-demand revalidation requires the standalone Node.js server (output: "standalone" in web/next.config.ts), not static-only output: "export".',
            'Home routes (slug: "") map to document ID @home in web/lib/routes.ts.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: Flagship Web App', href: '/docs/architecture/flagship-web-app' }}
        next={{ label: 'Next: Firebase Auth', href: '/docs/architecture/firebase-auth' }}
      />
    </>
  );
}
