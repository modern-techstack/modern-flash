import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'FutureSplash & Early Macromedia (1996–2005) | Flash Through the Ages | Docs | Modern Flash',
  description: 'How FutureSplash Animator solved dial-up bandwidth with vectors, and how Macromedia turned it into an interactive platform.',
};

export default function DocsEraFutureSplashPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Flash Through the Ages', href: '/docs/flash-through-the-ages' },
            { label: 'FutureSplash & Early Macromedia' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Flash Through the Ages</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        FutureSplash &amp; Early Macromedia (1996–2005)
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Before broadband, shipping rich motion over a 28.8 kbps modem meant abandoning bitmaps for compact vector maths, keyframes, and a single self-contained stage.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="1. Vector Animation for Dial-Up Bandwidth"
          items={[
            'FutureWave Software released FutureSplash Animator in 1996 so designers could draw Bezier curves and tween them across frames instead of downloading heavy animated GIFs or Java applets.',
            'Macromedia acquired FutureSplash later in 1996 and renamed it Macromedia Flash 1.0, pairing a compact .swf binary format with a lightweight browser plugin.',
            'Because artwork was stored as vector paths and reusable symbols, full-screen interactive intros often weighed less than a single photograph.',
          ]}
        />

        <DocSectionCard
          title="2. The Symbol, MovieClip, and Timeline Model"
          items={[
            'Flash introduced a clear mental model: a fixed-aspect Stage, reusable Library symbols, and nested MovieClips, each with its own independent timeline.',
            'Designers could scrub frame-by-frame in the IDE, preview motion immediately, and attach short scripts directly to frames or button states.',
            'This separation of reusable visual symbol from timeline orchestration is the exact foundation Modern Flash preserves today.',
          ]}
        />

        <DocSectionCard
          title="3. ActionScript 1 and 2"
          items={[
            'Flash 4 and 5 turned simple frame navigation (gotoAndPlay, stop) into ActionScript 1, an ECMAScript-inspired scripting language.',
            'Flash MX 2004 introduced ActionScript 2 with class syntax and compile-time type annotations, enabling early web games, interactive portfolios, and custom UI components.',
          ]}
        />

        <DocTable
          title="Key Milestones (1996–2005)"
          headers={['Year', 'Release', 'Core Shift']}
          rows={[
            ['1996', 'FutureSplash Animator / Flash 1.0', 'Streaming vector animation and compact .swf delivery.'],
            ['1999–2000', 'Flash 4 & Flash 5', 'ActionScript 1, MP3 audio streaming, and programmable MovieClips.'],
            ['2002–2004', 'Flash MX & MX 2004', 'Video playback (FLV), components, and ActionScript 2 classes.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Back to Flash Through the Ages', href: '/docs/flash-through-the-ages' }}
        next={{ label: 'Next: Adobe & ActionScript 3', href: '/docs/flash-through-the-ages/adobe-and-actionscript-3' }}
      />
    </>
  );
}
