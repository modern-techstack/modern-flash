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

  return (
    <SectionBand
      id="routes"
      variant="light"
      eyebrow="Examples"
    >
      {publishedRoutes.length === 0 ? (
        <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.86)' }}>
          No published routes yet.
        </p>
      ) : (
        <CardGrid columns={3}>
          {publishedRoutes.map((route) => {
            const cardImageSrc = resolveRouteFeaturedImage(route, 'dark');
            return (
              <Card
                key={route.id}
                title={route.title}
                href={`/${route.slug}`}
                excerpt={route.excerpt || undefined}
                badge={route.category || undefined}
                imageSrc={isRenderableImageSrc(cardImageSrc) ? cardImageSrc : undefined}
                imageAlt={route.featuredImageAlt || route.title}
              />
            );
          })}
        </CardGrid>
      )}
    </SectionBand>
  );
}
