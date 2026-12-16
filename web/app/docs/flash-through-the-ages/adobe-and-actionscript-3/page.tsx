import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'The Adobe Era & ActionScript 3 (2005–2015) | Flash Through the Ages | Docs | Modern Flash',
  description: 'Adobe acquisition, AVM2 JIT performance, the DisplayObject tree, and the mobile browser turning point.',
};

export default function DocsEraAdobeAs3Page() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Flash Through the Ages', href: '/docs/flash-through-the-ages' },
            { label: 'The Adobe Era & ActionScript 3' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Flash Through the Ages</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        The Adobe Era &amp; ActionScript 3 (2005–2015)
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Adobe acquired Macromedia in 2005 and rebuilt the Flash runtime around ActionScript 3 and the AVM2 virtual machine, turning a timeline animator into a full application platform.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocSectionCard
          title="1. AVM2 & Strict Display Lists"
          items={[
            'Flash Player 9 (2006) introduced ActionScript 3.0 running on ActionScript Virtual Machine 2 (AVM2) with just-in-time (JIT) compilation.',
            'Execution speed jumped by an order of magnitude, paired with strict static typing, ECMAScript 4-style classes, and a formal DisplayObject tree (Stage -> DisplayObjectContainer -> Sprite / MovieClip).',
            'Instead of scattering scripts across keyframes, engineers structured clean OOP codebases with deterministic event bubbling.',
          ]}
        />

        <DocSectionCard
          title="2. Rich Internet Applications & Web Video"
          items={[
            'For several years, Flash was the default delivery layer for web video, interactive data visualisations, browser games, and Flex enterprise dashboards.',
            'Stage3D (Molehill) later exposed GPU-accelerated rendering inside the plugin, pushing browser graphics far beyond what HTML and CSS could then achieve.',
          ]}
        />

        <DocSectionCard
          title="3. The Mobile Turning Point"
          items={[
            'In 2010, mobile browsers rejected proprietary NPAPI plugins in favour of open web standards, citing battery draw, touch ergonomics, and security patching.',
            'HTML5 <video>, <canvas>, WebGL, and SVG matured rapidly, removing the need for a third-party runtime just to play media or draw shapes.',
          ]}
        />

        <DocTable
          title="Architecture Comparison: AS2 vs AS3"
          headers={['Dimension', 'ActionScript 1 / 2', 'ActionScript 3 (AVM2)']}
          rows={[
            ['Type System', 'Dynamic / optional compile-time hints', 'Strict runtime and compile-time types.'],
            ['Scene Graph', 'Implicit depth integers and _root paths', 'Explicit DisplayObject tree with addChild/removeChild.'],
            ['Event Model', 'Callback properties (onRelease, onEnterFrame)', 'DOM-style EventDispatcher with capture and bubble phases.'],
          ]}
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: FutureSplash & Macromedia', href: '/docs/flash-through-the-ages/futuresplash-and-macromedia' }}
        next={{ label: 'Next: End of Life & The Open Web', href: '/docs/flash-through-the-ages/end-of-life-and-open-web' }}
      />
    </>
  );
}
