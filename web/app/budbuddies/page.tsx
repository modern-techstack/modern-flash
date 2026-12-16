import type { Metadata, Viewport } from 'next';
import { BudBuddiesStage } from '@/components/BudBuddiesStage';

export const dynamic = 'force-static';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#130819',
};

const TITLE = 'BudBuddies | Modern Flash';
const DESCRIPTION =
  'BudBuddies Christmas greeting and autoplaying 3D Info Dice showcasing products and affiliate CTAs.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  manifest: '/pwa/budbuddies/manifest.json',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: '/pwa/budbuddies/icon-192.png',
    apple: '/pwa/budbuddies/apple-touch-icon.png',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/budbuddies',
    type: 'website',
    images: [{ url: '/budbuddies-og.png', width: 1200, height: 630, alt: 'BudBuddies Christmas Card' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/budbuddies-og.png'],
  },
};

export default function BudBuddiesPage() {
  return <BudBuddiesStage />;
}
