import type { InfoDiceCardItem } from '../InfoDice/characters';

import mikeImg from './assets/family/Mike.png';
import colzImg from './assets/family/colz.png';
import laniImg from './assets/family/lani.jpg';
import maryImg from './assets/family/mary.png';
import sharpieImg from './assets/family/sharpie.png';
import xanderImg from './assets/family/xander.png';

const imgSrc = (asset: string | { src: string }): string =>
  typeof asset === 'string' ? asset : asset.src;

export interface TopTrumpStat {
  label: string;
  value: number;
}

export interface SharpiesProductCard extends InfoDiceCardItem {
  superpower: string;
  stats: readonly TopTrumpStat[];
}

export const SHARPIES_PRODUCTS: readonly SharpiesProductCard[] = [
  {
    id: 'full-spectrum-clouds',
    title: 'Mike',
    wLabel: '',
    question: 'Mike',
    product: 'Sharpies',
    subheader: 'Backyard Legend',
    body: '',
    superpower: 'BBQ & dad jokes',
    stats: [
      { label: 'Banter', value: 84 },
      { label: 'Chaos', value: 49 },
      { label: 'Patience', value: 78 },
      { label: 'Luck', value: 63 },
      { label: 'Charm', value: 79 },
      { label: 'Stamina', value: 72 },
    ],
    image: imgSrc(mikeImg),
    bgHex: '#2D1936',
  },
  {
    id: 'nebula-mist',
    title: 'Colz',
    wLabel: '',
    question: 'Colz: Punk Auntie',
    product: 'Sharpies',
    subheader: 'Punk Auntie',
    body: '',
    superpower: 'Smoking bongs',
    stats: [
      { label: 'Banter', value: 87 },
      { label: 'Chaos', value: 91 },
      { label: 'Patience', value: 66 },
      { label: 'Luck', value: 58 },
      { label: 'Charm', value: 83 },
      { label: 'Stamina', value: 69 },
    ],
    image: imgSrc(colzImg),
    bgHex: '#2D1936',
  },
  {
    id: 'gelato',
    title: 'Lani',
    wLabel: '',
    question: 'Lani',
    product: 'Sharpies',
    subheader: 'Sunseeker',
    body: '',
    superpower: 'Instant playlist curation',
    stats: [
      { label: 'Banter', value: 92 },
      { label: 'Chaos', value: 54 },
      { label: 'Patience', value: 81 },
      { label: 'Luck', value: 76 },
      { label: 'Charm', value: 91 },
      { label: 'Stamina', value: 84 },
    ],
    image: imgSrc(laniImg),
    bgHex: '#2D1936',
  },
  {
    id: 'bottle-rocketz',
    title: 'Mary',
    wLabel: '',
    question: 'Mary',
    product: 'Sharpies',
    subheader: 'Boss Mum',
    body: '',
    superpower: 'Finding lost keys in 3 seconds',
    stats: [
      { label: 'Banter', value: 79 },
      { label: 'Chaos', value: 38 },
      { label: 'Patience', value: 95 },
      { label: 'Luck', value: 88 },
      { label: 'Charm', value: 86 },
      { label: 'Stamina', value: 93 },
    ],
    image: imgSrc(maryImg),
    bgHex: '#2D1936',
  },
  {
    id: 'cherry-pie',
    title: 'Sharpie',
    wLabel: '',
    question: 'Sharpie',
    product: 'Sharpies',
    subheader: 'Original Sharpie',
    body: '',
    superpower: 'Turning up unannounced',
    stats: [
      { label: 'Banter', value: 94 },
      { label: 'Chaos', value: 83 },
      { label: 'Patience', value: 52 },
      { label: 'Luck', value: 71 },
      { label: 'Charm', value: 89 },
      { label: 'Stamina', value: 64 },
    ],
    image: imgSrc(sharpieImg),
    bgHex: '#2D1936',
  },
  {
    id: 'liquid-high',
    title: 'Xander',
    wLabel: '',
    question: 'Xander',
    product: 'Sharpies',
    subheader: 'Wildcard',
    body: '',
    superpower: 'Zero-filter commentary',
    stats: [
      { label: 'Banter', value: 73 },
      { label: 'Chaos', value: 96 },
      { label: 'Patience', value: 41 },
      { label: 'Luck', value: 85 },
      { label: 'Charm', value: 77 },
      { label: 'Stamina', value: 90 },
    ],
    image: imgSrc(xanderImg),
    bgHex: '#2D1936',
  },
];
