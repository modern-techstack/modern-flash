import type { CSSProperties } from 'react';
import type { InfoDiceCardItem } from '../InfoDice/characters';

export type SolvxMode = 'light' | 'dark';

export type SolvxTone = 'hot' | 'launch' | 'neutral' | string;

export interface SolvxStory {
  rank: number;
  title: string;
  url: string;
  source: string;
  story_type?: string;
  category?: string;
  tags?: readonly string[];
  summary?: string;
  publishedAt?: string;
  headline: string;
  beats?: readonly string[];
  takeaway?: string;
  voiceover?: string;
  explainer?: string;
  entities?: readonly string[];
  image_keywords?: readonly string[];
  bg_word?: string;
  bg_tone?: SolvxTone;
  so_what?: string;
  detail?: string;
}

export interface SolvxBriefingResponse {
  service: string;
  description: string;
  homepage: string;
  attribution?: string;
  license?: string;
  date: string;
  generatedAt?: string;
  count: number;
  stories: readonly SolvxStory[];
}

export interface SolvxCardItem extends InfoDiceCardItem {
  rank: number;
  storyType: string;
  bgTone: SolvxTone;
  bgWord: string;
  source: string;
  url: string;
  publishedAt: string;
  beats: readonly string[];
  takeaway: string;
  soWhat: string;
  explainer: string;
  tags: readonly string[];
  isBriefingCover?: boolean;
}

export interface SolvxProps {
  /**
   * Stage presentation width (defaults to '100%').
   */
  width?: number | string;

  /**
   * Stage presentation height (defaults to '100%').
   */
  height?: number | string;

  /**
   * Colour mode: 'dark' or 'light'.
   */
  mode?: SolvxMode;

  /**
   * Alias for mode.
   */
  theme?: SolvxMode;

  /**
   * Whether movie automatically begins playback on mount (defaults to true).
   */
  autoPlay?: boolean;

  /**
   * Whether animations loop continuously (defaults to true).
   */
  loop?: boolean;

  /**
   * Timeline playback speed multiplier (defaults to 1).
   */
  speed?: number;

  /**
   * Optional JSON feed URL override (defaults to https://solvx.uk/api/ai-news.json).
   */
  feedUrl?: string;

  /**
   * Optional callback fired when the initial roll settles.
   */
  onComplete?: () => void;

  /**
   * Optional CSS class name attached to outer container.
   */
  className?: string;

  /**
   * Optional inline styles attached to outer container.
   */
  style?: CSSProperties;
}
