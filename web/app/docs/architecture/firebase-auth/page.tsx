import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Firebase Auth | Web App & Architecture | Docs | Modern Flash',
  description: 'Stateless Bearer ID token authentication between AuthProvider and Next.js Route Handlers.',
};

export default function DocsArchitectureAuthPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Web App & Architecture', href: '/docs/architecture' },
            { label: 'Firebase Auth' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Web App &amp; Architecture</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Firebase Auth
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Client-to-API authentication uses stateless Authorization: Bearer &lt;idToken&gt; headers rather than HTTP-only session cookies.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="Why Stateless Bearer ID Tokens"
          items={[
            'Direct alignment with the API boundary: the client talks to Next.js Route Handlers (web/app/api/**), which validate tokens via firebase-admin.',
            'Automatic token refresh: AuthProvider calls user.getIdToken(), which the Firebase client SDK refreshes transparently when expired.',
            'Zero session state: no session-cookie minting endpoint, CSRF plumbing, or revocation store is needed while protected actions are API-driven.',
            'Clean upgrade path: if Server Components ever need pre-hydration auth gates, an /api/auth/session endpoint using adminAuth.createSessionCookie() can be added alongside requireAuth().',
          ]}
        />

        <DocTable
          title="Auth Architecture Components"
          headers={['Module', 'Responsibility']}
          rows={[
            ['web/lib/firebase-client.ts', 'Initialises clientApp, clientAuth, and googleProvider.'],
            ['web/components/AuthProvider.tsx', 'Exposes user, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, signOut, getIdToken, and fetchWithAuth.'],
            ['web/lib/auth-server.ts', 'Exports requireAuth(request), verifying the Bearer token with adminAuth.verifyIdToken() and returning { ok: true, user } or a 401 JSON error.'],
            ['web/app/api/me/route.ts', 'Protected example endpoint (GET /api/me) demonstrating server-side token verification.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: SSG & Revalidation', href: '/docs/architecture/ssg-and-revalidation' }}
        next={{ label: 'Next: Hybrid Packaging', href: '/docs/architecture/hybrid-packaging' }}
      />
    </>
  );
}
