import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'WordPress & HTML | Integration | Docs | Modern Flash',
  description: 'Embed Modern Flash in WordPress with [modern_flash] shortcodes, data-flash-stage containers, or <flash-player>.',
};

export default function DocsIntegrationWordPressPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Integration', href: '/docs/integration' },
            { label: 'WordPress & HTML' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Integration</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        WordPress &amp; HTML
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Modern Flash works as a native WordPress plugin and as a standalone browser bundle (window.mwpFlash) or &lt;flash-player&gt; element in plain HTML.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="Native WordPress Plugin"
          items={[
            'Clone or symlink modern-flash into wp-content/plugins/modern-flash and run pnpm run build:bundle.',
            'Activate "Modern Flash" in wp-admin/plugins.php to register the runtime script, styles, and [modern_flash] shortcodes.',
            'In the Modern fleet, compiled assets also publish automatically to themes-plugins/plugins/mwp-flash/dist/.',
          ]}
        />

        <DocCode
          title="Declarative Stage HTML & Shortcode Output"
          code={`<!-- Rendered via shortcode [modern_flash prompt="Deal King of Hearts" loop="true"] -->
<div
  class="mwp-flash-stage"
  data-flash-stage="true"
  data-prompt="Deal King of Hearts with 3D flip on dark stage"
  data-loop="true"
  data-autoplay="true"
  data-speed="1.0"
  style="width: 100%; min-height: 380px;"
></div>`}
        />

        <DocCode
          title="Programmatic Mounting (window.mwpFlash)"
          code={`window.mwpFlash.mount(document.getElementById('my-container'), {
  prompt: 'Electric lightning surge with glowing title',
  loop: true,
  speed: 1.2,
});`}
        />

        <DocCode
          title="Standalone <flash-player> Embed"
          code={`<script type="module" src="/flash-player.js"></script>
<flash-player
  src="/movies/ident.swf.js"
  aspect-ratio="16/9"
  scale-mode="showAll"
  autoplay
  loop
></flash-player>`}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: React & Next.js', href: '/docs/integration/react-and-nextjs' }}
        next={{ label: 'Next: Docker Distribution', href: '/docs/integration/docker-distribution' }}
      />
    </>
  );
}
