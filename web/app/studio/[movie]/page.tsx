import type { Metadata } from 'next';
import { StudioWorkbench } from '@/components/studio/StudioWorkbench';
import { findStudioMovie } from '@/lib/studio-movies';

interface StudioMoviePageProps {
  params: Promise<{ movie: string }>;
}

export async function generateMetadata({ params }: StudioMoviePageProps): Promise<Metadata> {
  const { movie } = await params;
  const entry = findStudioMovie(movie);
  return {
    title: `${entry.title} | Flash Studio`,
    description: entry.description,
    openGraph: {
      title: `${entry.title} | Flash Studio`,
      description: entry.description,
      images: [{ url: '/flash-studio-og.png', width: 1200, height: 630, alt: `${entry.title} | Flash Studio` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${entry.title} | Flash Studio`,
      description: entry.description,
      images: ['/flash-studio-og.png'],
    },
  };
}

export default async function StudioMoviePage({ params }: StudioMoviePageProps) {
  const { movie } = await params;
  return <StudioWorkbench initialMovie={movie} />;
}
