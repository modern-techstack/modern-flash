import type { Metadata, Viewport } from 'next';
import { SolvxStage } from '@/components/SolvxStage';

export const dynamic = 'force-static';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
};

const TITLE = 'solvX AI Briefing | Modern Flash';
const DESCRIPTION =
  'Interactive 3D InfoDice stage powered by live AI news from solvx.uk.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  manifest: '/pwa/solvx/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black',
    title: 'solvX',
  },
  icons: {
    icon: '/pwa/solvx/icon-192.png',
    apple: '/pwa/solvx/apple-touch-icon.png',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/solvx',
    type: 'website',
    images: [{ url: '/solvx-og.png', width: 1200, height: 630, alt: 'solvX AI Briefing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/solvx-og.png'],
  },
};

export default function SolvxPage() {
  return <SolvxStage />;
}
