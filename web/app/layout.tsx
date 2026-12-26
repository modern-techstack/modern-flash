import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { EB_Garamond, IBM_Plex_Mono, Inter } from 'next/font/google';
import '@modern-techstack/theme-mpw/styles.css';
import './globals.css';
import { WebThemeShell } from '@/components/WebThemeShell';

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-eb-garamond',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://modern-flash.pro'),
  title: 'Modern Flash',
  description: 'Modern Flash web application.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'Modern Flash',
    statusBarStyle: 'black',
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Modern Flash',
    description: 'Interactive vector graphics, physics, and retro audio built with Modern Flash.',
    images: [{ url: '/modern-flash-og.png', alt: 'Modern Flash' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Modern Flash',
    description: 'Interactive vector graphics, physics, and retro audio built with Modern Flash.',
    images: ['/modern-flash-og.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${ebGaramond.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <WebThemeShell>{children}</WebThemeShell>
        <Script
          src="/telemetry.min.js"
          data-property="modern-flash"
          data-ingest-url={
            process.env.NEXT_PUBLIC_TELEMETRY_INGEST_URL ||
            'https://us-central1-goldlabel-pr0.cloudfunctions.net/ingestTelemetry'
          }
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
