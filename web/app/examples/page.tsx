import type { Metadata } from 'next';
import { Card, CardGrid, SectionBand } from '@modern-techstack/theme-mpw';
import { resolveRouteFeaturedImage } from '@/lib/route-types';
import { listRoutes } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Examples | Modern Flash',
  description: 'Interactive Modern Flash examples and published MovieClip routes.',
};

function isRenderableImageSrc(src: string): boolean {
  const trimmed = src.trim();
  return trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/');
}

export default async function ExamplesPage() {
  let publishedRoutes: Awaited<ReturnType<typeof listRoutes>> = [];

  try {
    const routes = await listRoutes({ status: 'published' });
    publishedRoutes = routes.filter((route) => route.slug.length > 0);
  } catch (err) {
    console.error('[ExamplesPage] failed to load routes:', err);
    publishedRoutes = [];
  }

  const pokerDiceRoute = publishedRoutes.find((route) => route.slug === 'poker-dice');

  const routesToRender = publishedRoutes.filter(
    (route) =>
      route.slug !== 'poker-dice' &&
      route.slug !== 'starfighter' &&
      route.slug !== 'sharpies' &&
      route.slug !== 'solvx' &&
      route.slug !== 'my-effect',
  );

  return (
    <SectionBand
      id="routes"
      variant="light"
      eyebrow="Examples"
    >
      <CardGrid columns={3}>
        {pokerDiceRoute && (() => {
          const cardImageSrc = resolveRouteFeaturedImage(pokerDiceRoute, 'dark');
          return (
            <Card
              key={pokerDiceRoute.id}
              title={pokerDiceRoute.title}
              href={`/${pokerDiceRoute.slug}`}
              excerpt={pokerDiceRoute.excerpt || undefined}
              badge={pokerDiceRoute.category || undefined}
              imageSrc={isRenderableImageSrc(cardImageSrc) ? cardImageSrc : '/modern-flash-og.png'}
              imageAlt={pokerDiceRoute.featuredImageAlt || pokerDiceRoute.title}
            />
          );
        })()}
        <Card
          key="my-effect"
          title="MyEffect"
          href="/studio/my-effect"
          excerpt="Interactive text effect mini-studio with live font, weight, size, spacing, colour, and GSAP animation controls."
          badge="MovieClip"
          imageSrc="/my-effect-og.png"
          imageAlt="MyEffect Text Effect Studio"
        />
        <Card
          key="solvx"
          title="solvX AI Briefing"
          href="/solvx"
          excerpt="Interactive 3D InfoDice stage powered by live AI news from solvx.uk."
          badge="MovieClip"
          imageSrc="/solvx-og.png"
          imageAlt="solvX AI Briefing"
        />
        <Card
          key="sharpies"
          title="Sharpies Top Trumps"
          href="/sharpies"
          excerpt="Interactive 3D Sharpies Top Trumps built with Modern Flash."
          badge="MovieClip"
          imageSrc="/sharpies-og.png"
          imageAlt="Sharpies Top Trumps"
        />
        {routesToRender.map((route) => {
          const cardImageSrc = resolveRouteFeaturedImage(route, 'dark');
          return (
            <Card
              key={route.id}
              title={route.title}
              href={`/${route.slug}`}
              excerpt={route.excerpt || undefined}
              badge={route.category || undefined}
              imageSrc={isRenderableImageSrc(cardImageSrc) ? cardImageSrc : '/modern-flash-og.png'}
              imageAlt={route.featuredImageAlt || route.title}
            />
          );
        })}
        <Card
          key="starfighter"
          title="Starfighter"
          href="/starfighter"
          excerpt="First-person Earth Invasion HUD with incoming comic-inked enemy craft and starburst explosions."
          badge="Game"
          imageSrc="/starfighter-og.png"
          imageAlt="Starfighter Earth Invasion"
        />
      </CardGrid>
    </SectionBand>
  );
}
