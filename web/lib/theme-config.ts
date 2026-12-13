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
  footerBrandLogo: createElement(
    'svg',
    {
      width: 30,
      height: 30,
      viewBox: '0 0 512 512',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      className: 'mpw-brand-logo',
      'aria-hidden': true,
    },
    createElement(
      'g',
      { transform: 'translate(157.4094, 52.4107)', fill: '#FFFFFF' },
      createElement('polygon', {
        points:
          '79.4148391 0 0 192.091471 75.2351105 192.091471 33.437827 392.534744 183.908049 146.156554 108.672937 146.156554 154.64995 0',
      }),
    ),
  ),
  navItems: [
    { label: 'Examples', href: '/examples' },
    { label: 'Studio', href: '/studio' },
    { label: 'Docs', href: '/docs' },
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
      heading: 'Docs',
      links: [
        { label: 'Table of Contents', href: '/docs' },
        { label: 'Basics', href: '/docs/basics' },
        { label: 'Flash Through the Ages', href: '/docs/flash-through-the-ages' },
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
      heading: 'Examples',
      links: [
        { label: 'Womblator', href: '/womblator' },
        { label: 'Poker Dice', href: '/poker-dice' },
        { label: 'Time Machine', href: '/timemachine' },
      ],
    },
  ],
  footerTagline: 'Code is Free.',
  conformanceHref: '/docs/standards',
  conformanceLabel: createElement('img', {
    src: '/government-standard-badge.svg',
    alt: 'Government Standard: Compliant',
    width: 215,
    height: 20,
    style: { display: 'block' },
  }),
};
