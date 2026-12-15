import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Sproing Physics & Themes | Player & Compilation | Docs | Modern Flash',
  description: 'GSAP-driven squash-and-stretch spring motion for AppleButton, calibration tokens, and reduced-motion accessibility.',
};

export default function DocsPlayerSproingPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Player & Compilation', href: '/docs/player' },
            { label: 'Sproing Physics & Themes' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Player &amp; Compilation</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Sproing Physics &amp; Themes
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        AppleButton (src/themes/apple/Button.tsx) uses a GSAP-driven squash-and-stretch spring animation (&ldquo;sproing&rdquo;) in src/themes/apple/sproing.ts. CSS transform transitions are excluded so GSAP retains sole ownership of the transform matrix.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Motion Phases"
          headers={['Phase', 'Trigger', 'Function', 'Motion Profile']}
          rows={[
            ['Rollover / Select', 'onMouseEnter, or selected false -> true', 'playSproingHover(el)', '0.06s anticipation squash (scaleX: 1.045, scaleY: 0.96, y: -1, power2.out) followed by 0.42s elastic overshoot settling at scaleX: 1.025, scaleY: 1.025, y: -2.'],
            ['Press', 'onMouseDown, or Enter / Space keydown', 'playSproingPress(el)', '0.07s compression squash (scaleX: 1.04, scaleY: 0.92, y: 1, power2.out).'],
            ['Activate', 'onClick', 'playSproingActivate(el, settleHovered)', '0.055s snap squash followed by 0.48s elastic rebound (elastic.out(1.4, 0.35)) settling to hover scale if hovered/selected, or neutral (1, 1, 0).'],
            ['Rest', 'onMouseLeave (when unselected), or selected true -> false', 'playSproingRest(el)', '0.26s return to neutral (scaleX: 1, scaleY: 1, y: 0, power3.out).'],
          ]}
        />

        <DocCode
          title="Calibration Tokens (modern-flash/themes)"
          code={`import {
  AppleButton,
  SPROING_CONFIG,
  playSproingHover,
  playSproingPress,
  playSproingActivate,
  playSproingRest,
} from 'modern-flash/themes';`}
        />

        <DocSectionCard
          title="Accessibility & Lifecycle Safety"
          items={[
            'Each transition calls gsap.killTweensOf(element) before starting so rapid pointer sweeps never stack or jitter.',
            'Every sproing helper checks window.matchMedia("(prefers-reduced-motion: reduce)").matches. When active, elastic overshoot is bypassed and the element snaps cleanly to neutral.',
            'Disabled buttons (disabled={true}) suppress all sproing triggers.',
            'On unmount, gsap.killTweensOf(element) cleans up active tweens, and willChange: "transform" keeps transforms on the GPU compositor.',
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: Compilation Pipeline', href: '/docs/player/compilation-pipeline' }}
        next={{ label: 'Back to Player & Compilation', href: '/docs/player' }}
      />
    </>
  );
}
