import { createElement } from 'react';
import type { ThemeSiteConfig } from '@modern-techstack/theme-mpw';

export const siteConfig: ThemeSiteConfig = {
  siteName: 'Modern Flash',
  homeHref: '/',
  brandLogo: createElement('img', {
    src: '/favicon.svg',
    alt: '',
    width: 30,
    height: 30,
    className: 'mpw-brand-logo',
    'aria-hidden': true,
  }),
  navItems: [
    { label: 'Home', href: '/' },
  ],
  footerColumns: [
    {
      heading: 'Ecosystem',
      links: [
        { label: 'Modern WordPress', href: 'https://modern-wordpress.pro/' },
        { label: 'Modern Publishing', href: 'https://modern-publishing.pro/' },
        { label: 'Modern Techstack', href: 'https://modern-techstack.pro/' },
      ],
    },
    {
      heading: 'Platform',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Modern Flash Book (£25)', href: 'https://modern-publishing.pro/books/modern-flash/', external: true },
      ],
    },
    {
      heading: 'Open Source',
      links: [
        { label: 'Government Standard', href: 'https://github.com/modern-techstack/government-standard', external: true },
        { label: 'GitHub Repository', href: 'https://github.com/modern-techstack/modern-flash', external: true },
      ],
    },
    {
      heading: 'Packages',
      links: [
        { label: '@modern-techstack/theme-mpw', href: '/' },
      ],
    },
  ],
  footerTagline: 'Code is Free.',
  conformanceHref: '/government-standard-audit',
  conformanceLabel: createElement('img', {
    src: '/government-standard-badge.svg',
    alt: 'Government Standard: Compliant',
    width: 215,
    height: 20,
    style: { display: 'block' },
  }),
};
