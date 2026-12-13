import type { Metadata } from 'next';
import { StudioWorkbench } from '@/components/studio/StudioWorkbench';
import { DEFAULT_STUDIO_MOVIE } from '@/lib/studio-movies';

export const metadata: Metadata = {
  title: 'Studio | Modern Flash',
  description: 'Interactive Flash Studio workbench for developing, testing, and inspecting MovieClips.',
  openGraph: {
    title: 'Flash Studio | Modern Flash',
    description: 'Interactive Flash Studio workbench for developing, testing, and inspecting MovieClips.',
    images: [{ url: '/flash-studio-og.png', width: 1200, height: 630, alt: 'Flash Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flash Studio | Modern Flash',
    description: 'Interactive Flash Studio workbench for developing, testing, and inspecting MovieClips.',
    images: ['/flash-studio-og.png'],
  },
};

export default function StudioPage() {
  return <StudioWorkbench initialMovie={DEFAULT_STUDIO_MOVIE} />;
}
