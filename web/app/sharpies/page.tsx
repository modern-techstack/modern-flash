import type { Metadata, Viewport } from 'next';
import { SharpiesStage } from '@/components/SharpiesStage';

export const dynamic = 'force-static';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F4F6F9',
};

const TITLE = 'Sharpies Top Trumps | Modern Flash';
const DESCRIPTION = 'Interactive 3D Sharpies Top Trumps built with Modern Flash.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  manifest: '/pwa/sharpies/manifest.json',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: '/pwa/sharpies/icon-192.png',
    apple: '/pwa/sharpies/apple-touch-icon.png',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/sharpies',
    type: 'website',
    images: [{ url: '/sharpies-og.png', width: 1200, height: 630, alt: 'Sharpies Top Trumps' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/sharpies-og.png'],
  },
};

export default function SharpiesPage() {
  return <SharpiesStage />;
}
