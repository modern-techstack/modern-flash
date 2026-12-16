import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'React & Next.js | Integration | Docs | Modern Flash',
  description: 'Install modern-flash in React or Next.js, parse prompt scenes, and control playback with FlashHandle refs.',
};

export default function DocsIntegrationReactPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Integration', href: '/docs/integration' },
            { label: 'React & Next.js' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Integration</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        React &amp; Next.js
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        In React and Next.js applications, import the tree-shakeable ESM package directly alongside GSAP.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocCode
          title="Installation"
          code="pnpm add modern-flash gsap"
        />

        <DocCode
          title="Prompt-Driven Scene Usage"
          code={`'use client';

import { Flash, parsePrompt } from 'modern-flash';

export default function HeroBanner() {
  const scene = parsePrompt('Deal Ace of Spades with a 3D flip on dark slate stage');

  return (
    <div style={{ width: '100%', maxWidth: 800, margin: '0 auto' }}>
      <Flash
        scene={scene}
        speed={1}
        loop={true}
        autoPlay={true}
      />
    </div>
  );
}`}
        />

        <DocCode
          title="Ref-Based Playback Controls"
          code={`'use client';

import { useRef } from 'react';
import { Flash, type FlashHandle } from 'modern-flash';

export default function InteractivePlayer() {
  const flashRef = useRef<FlashHandle>(null);

  return (
    <div>
      <Flash ref={flashRef} movie="logo" autoPlay={false} />
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={() => flashRef.current?.play()}>Play</button>
        <button onClick={() => flashRef.current?.pause()}>Pause</button>
        <button onClick={() => flashRef.current?.restart()}>Restart</button>
      </div>
    </div>
  );
}`}
        />

        <DocSectionCard
          title="Client Component Boundary"
          body="Because <Flash> mounts GSAP timelines and interactive SVG DOM refs, always mark host components in Next.js App Router with 'use client'."
        />
      </div>

      <DocPagination
        prev={{ label: 'Integration', href: '/docs/integration' }}
        next={{ label: 'Next: WordPress & HTML', href: '/docs/integration/wordpress-and-html' }}
      />
    </>
  );
}
