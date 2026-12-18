import type { Metadata, Viewport } from 'next';
import { StarfighterStage } from '@/components/StarfighterStage';

export const dynamic = 'force-static';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
};

const TITLE = 'Starfighter | Modern Flash';
const DESCRIPTION =
  'First-person Earth Invasion Starfighter HUD with parallax KI tower backdrop, incoming comic-inked enemy craft, and starburst explosions.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/starfighter',
    type: 'website',
    images: [{ url: '/starfighter-og.png', width: 1200, height: 630, alt: 'Starfighter Earth Invasion' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/starfighter-og.png'],
  },
};

export default function StarfighterPage() {
  return <StarfighterStage />;
}
