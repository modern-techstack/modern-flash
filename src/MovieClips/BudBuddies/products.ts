import type { InfoDiceCardItem } from '../InfoDice/characters';

import fullSpectrumCloudsImg from './assets/products/D620004.webp';
import nebulaMistImg from './assets/products/nebula-mist-thc-mouth-spray-10ml-1000mg-trio-upright.webp';
import gelatoImg from './assets/products/D620038.webp';
import bottleRocketzImg from './assets/products/bottle-rocketz-cola-bottle-thc-gummies-1.webp';
import cherryPieImg from './assets/products/budbuddies-cherry-pie-flower-main.webp';
import liquidHighImg from './assets/products/D629912.webp';

const imgSrc = (asset: string | { src: string }): string =>
  typeof asset === 'string' ? asset : asset.src;

export interface BudBuddiesProductCard extends InfoDiceCardItem {
  ctaUrl: string;
  ctaLabel: string;
}

export const BUDBUDDIES_PRODUCTS: readonly BudBuddiesProductCard[] = [
  {
    id: 'full-spectrum-clouds',
    title: 'THC Vape',
    wLabel: 'From £45.49, save up to 43%',
    question: 'Full Spectrum Clouds: Ultra Smooth Pulls (Mellow High)',
    product: 'BudBuddies',
    subheader: 'Ultra Smooth Pulls (Mellow High)',
    body: 'Fruit-first vape with ultra-smooth pulls for long, easy nights in.',
    image: imgSrc(fullSpectrumCloudsImg),
    bgHex: '#2D1936',
    ctaUrl: 'https://budbuddies.cc/product/fullspectrum-clouds/bud/listingslab/',
    ctaLabel: 'Buy now',
  },
  {
    id: 'nebula-mist',
    title: 'THC Mouth Spray (10ml, 1000mg)',
    wLabel: 'From £59.99, save up to 40%',
    question: 'Nebula Mist THC Mouth Spray (10ml, 1000mg)',
    product: 'BudBuddies',
    subheader: '10ml · 1000mg Full-Spectrum RSO',
    body: 'Full-spectrum RSO spray · ~70 sprays · ~15mg per spray · zero faff dosing.',
    image: imgSrc(nebulaMistImg),
    bgHex: '#2D1936',
    ctaUrl: 'https://budbuddies.cc/product/nebula-mist/bud/listingslab/',
    ctaLabel: 'Buy now',
  },
  {
    id: 'gelato',
    title: 'Gelato Flower',
    wLabel: 'From £42.49, save up to 15%',
    question: 'Gelato: Premium Strain, Sweet, Fruity & Potent',
    product: 'BudBuddies',
    subheader: "UK's 2nd Favourite",
    body: "UK's 2nd Favourite. Sweet, fruity and potent premium strain.",
    image: imgSrc(gelatoImg),
    bgHex: '#2D1936',
    ctaUrl: 'https://budbuddies.cc/product/gelato-2/bud/listingslab/',
    ctaLabel: 'Buy now',
  },
  {
    id: 'bottle-rocketz',
    title: 'Cola & Cherry Bottle THC Gummies',
    wLabel: 'From £35.99, save up to 28%',
    question: 'Bottle Rocketz: Cola & Cherry Bottle THC Gummies (5 x 90mg, 450mg)',
    product: 'BudBuddies',
    subheader: '5 x 90mg · 450mg Total',
    body: 'Classic cherry-cola bottle sweets with a heavier BudBuddies dose, 5 glossy gummies, 90mg each, 450mg total.',
    image: imgSrc(bottleRocketzImg),
    bgHex: '#2D1936',
    ctaUrl: 'https://budbuddies.cc/product/bottle-rocketz/bud/listingslab/',
    ctaLabel: 'Buy now',
  },
  {
    id: 'cherry-pie',
    title: 'Cali Cherry Pie',
    wLabel: 'From £44.99, save up to 15%',
    question: 'Cherry Pie: Cali Cherry Royalty, Dark Berry Glaze, Sweet Spice Finish',
    product: 'BudBuddies',
    subheader: 'Granddaddy Purple x F1 Durban',
    body: 'A California heritage hybrid with Granddaddy Purple x F1 Durban roots',
    image: imgSrc(cherryPieImg),
    bgHex: '#2D1936',
    ctaUrl: 'https://budbuddies.cc/product/cherry-pie/bud/listingslab/',
    ctaLabel: 'Buy now',
  },
  {
    id: 'liquid-high',
    title: 'Rick Simpson Oil',
    wLabel: 'From £44.99, save up to 72%',
    question: 'Liquid High RSO: Big Calm, Tiny Drops',
    product: 'BudBuddies',
    subheader: 'RSO Oil 900mg (1ml)',
    body: 'RSO Oil 900mg (1ml). Big calm in tiny drops.',
    image: imgSrc(liquidHighImg),
    bgHex: '#2D1936',
    ctaUrl: 'https://budbuddies.cc/product/liquid-high/bud/listingslab/',
    ctaLabel: 'Buy now',
  },
];
