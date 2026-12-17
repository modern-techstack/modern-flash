import type {
  SolvxBriefingResponse,
  SolvxCardItem,
  SolvxStory,
  SolvxTone,
} from './types';

export const SOLVX_NEWS_URL = 'https://solvx.uk/api/ai-news.json';
export const SOLVX_HOMEPAGE_URL = 'https://solvx.uk/ai-news.html';

interface TonePalette {
  bg: string;
  bgEnd: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
}

const TONE_PALETTES: Record<string, TonePalette> = {
  hot: {
    bg: '#FFFFFF',
    bgEnd: '#FFE4E6',
    accent: '#E11D48',
    badgeBg: '#FFE4E6',
    badgeText: '#9F1239',
  },
  launch: {
    bg: '#FFFFFF',
    bgEnd: '#E0F2FE',
    accent: '#0284C7',
    badgeBg: '#E0F2FE',
    badgeText: '#075985',
  },
  neutral: {
    bg: '#FFFFFF',
    bgEnd: '#CCFBF1',
    accent: '#0D9488',
    badgeBg: '#CCFBF1',
    badgeText: '#115E59',
  },
  cover: {
    bg: '#FFFFFF',
    bgEnd: '#EDE9FE',
    accent: '#7C3AED',
    badgeBg: '#EDE9FE',
    badgeText: '#5B21B6',
  },
};

export function getTonePalette(tone: SolvxTone): TonePalette {
  return TONE_PALETTES[tone] ?? TONE_PALETTES.neutral;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncateLabel(value: string, maxLen: number): string {
  const clean = value.trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

function createStoryFaceSvgUri(
  rank: number,
  storyType: string,
  word: string,
  source: string,
  palette: TonePalette,
): string {
  const safeRank = escapeXml(`#${rank}`);
  const safeType = escapeXml(truncateLabel(storyType.toUpperCase(), 12));
  const safeWord = escapeXml(truncateLabel(word, 15));
  const safeSource = escapeXml(truncateLabel(source, 20));
  const wordFontSize = safeWord.length > 10 ? 22 : 27;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="34" cy="34" r="16" fill="${palette.accent}"/>
  <text x="34" y="39" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">${safeRank}</text>
  <rect x="62" y="21" width="118" height="26" rx="13" fill="${palette.badgeBg}"/>
  <text x="121" y="38" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="11" font-weight="700" letter-spacing="0.8" fill="${palette.badgeText}">${safeType}</text>
  <text x="100" y="112" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="${wordFontSize}" font-weight="800" fill="#0F172A">${safeWord}</text>
  <line x1="36" y1="142" x2="164" y2="142" stroke="${palette.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
  <text x="100" y="168" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="600" fill="#475569">${safeSource}</text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function createBriefingCoverSvgUri(count: number): string {
  const palette = TONE_PALETTES.cover;
  const safeCount = escapeXml(`TOP ${count} AI STORIES`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <rect x="40" y="24" width="120" height="24" rx="12" fill="${palette.badgeBg}"/>
  <text x="100" y="40" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.9" fill="${palette.badgeText}">${safeCount}</text>
  <text x="100" y="112" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="36" font-weight="900" letter-spacing="-0.5" fill="#0F172A">solv<tspan fill="${palette.accent}">X</tspan></text>
  <text x="100" y="138" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="700" letter-spacing="1.4" fill="#475569">AI BRIEFING</text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function storyToCard(story: SolvxStory, index: number): SolvxCardItem {
  const rank = Number.isFinite(story.rank) ? story.rank : index + 1;
  const storyType = story.story_type || story.category || 'BRIEFING';
  const bgTone = story.bg_tone || 'neutral';
  const bgWord = story.bg_word || story.entities?.[0] || story.source || `#${rank}`;
  const palette = getTonePalette(bgTone);

  return {
    id: `solvx-story-${rank}`,
    title: story.headline || story.title,
    wLabel: storyType,
    question: story.headline || story.title,
    product: 'solvX',
    subheader: story.source || 'AI Briefing',
    body: story.so_what || story.takeaway || story.summary || '',
    image: createStoryFaceSvgUri(rank, storyType, bgWord, story.source || '', palette),
    bgHex: palette.bg,
    rank,
    storyType,
    bgTone,
    bgWord,
    source: story.source || 'Unknown source',
    url: story.url || SOLVX_HOMEPAGE_URL,
    publishedAt: story.publishedAt || '',
    beats: Array.isArray(story.beats) ? story.beats : [],
    takeaway: story.takeaway || '',
    soWhat: story.so_what || story.explainer || story.summary || '',
    explainer: story.explainer || story.summary || '',
    tags: Array.isArray(story.tags) ? story.tags : [],
    isBriefingCover: false,
  };
}

function createBriefingCoverCard(briefing: SolvxBriefingResponse): SolvxCardItem {
  const palette = TONE_PALETTES.cover;
  const count = briefing.stories.length || briefing.count || 5;

  return {
    id: 'solvx-briefing-cover',
    title: briefing.service || 'solvX AI Briefing',
    wLabel: briefing.date || 'DAILY',
    question: briefing.service || 'solvX AI Briefing',
    product: 'solvX',
    subheader: `${count} curated AI stories for business`,
    body: briefing.description || 'Daily top 5 AI stories for business, curated from 70+ sources.',
    image: createBriefingCoverSvgUri(count),
    bgHex: palette.bg,
    rank: 6,
    storyType: 'BRIEFING',
    bgTone: 'cover',
    bgWord: 'solvX',
    source: briefing.attribution || 'Curated by solvX (https://solvx.uk)',
    url: briefing.homepage || SOLVX_HOMEPAGE_URL,
    publishedAt: briefing.date || '',
    beats: [
      `${count} top stories curated from 70+ sources`,
      'Roll the die or step through faces 1 to 5',
    ],
    takeaway: briefing.description || 'Daily top 5 AI stories for business.',
    soWhat: briefing.attribution || 'Curated by solvX. Summaries from source publications.',
    explainer: briefing.license || '',
    tags: ['solvx', 'ai-news', 'briefing'],
    isBriefingCover: true,
  };
}

export function mapBriefingToCards(
  briefing: SolvxBriefingResponse,
): readonly SolvxCardItem[] {
  const storyCards = briefing.stories.slice(0, 5).map(storyToCard);
  const coverCard = createBriefingCoverCard(briefing);
  const cards: SolvxCardItem[] = [coverCard, ...storyCards];

  // Guarantee 6 faces for DieStage even if an upstream feed returns fewer than 5 stories
  while (cards.length < 6) {
    const idx = cards.length;
    cards.push({
      ...coverCard,
      id: `solvx-briefing-slot-${idx}`,
      rank: idx,
    });
  }

  return cards;
}

export async function fetchSolvxBriefing(
  feedUrl: string = SOLVX_NEWS_URL,
  signal?: AbortSignal,
): Promise<SolvxBriefingResponse> {
  const response = await fetch(feedUrl, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`solvX feed returned HTTP ${response.status}`);
  }

  const data = (await response.json()) as Partial<SolvxBriefingResponse>;
  if (!data || !Array.isArray(data.stories)) {
    throw new Error('Invalid solvX feed payload: missing stories array');
  }

  return {
    service: data.service ?? 'solvX AI Briefing',
    description:
      data.description ?? 'Daily top 5 AI stories for business, curated from 70+ sources.',
    homepage: data.homepage ?? SOLVX_HOMEPAGE_URL,
    attribution: data.attribution,
    license: data.license,
    date: data.date ?? '',
    generatedAt: data.generatedAt,
    count: typeof data.count === 'number' ? data.count : data.stories.length,
    stories: data.stories,
  };
}
