import type { CSSProperties } from 'react';
import type { ShareDialogTheme } from '../../components/ShareBtn';

export type InfoDiceMode = 'light' | 'dark';

export type InfoDiceState = 'unrolled' | 'wrapping' | 'die' | 'rolling';

export interface InfoDiceFaceConfig {
  /** Unique face identifier (e.g. 'face-1'). */
  id: string;
  /** Die face number (1 to 6). */
  face: 1 | 2 | 3 | 4 | 5 | 6;
  /** Optional custom icon URL or SVG data URI for this face. */
  icon?: string;
  /** Short category label shown in the top chip (e.g. 'ChipLabel1'). */
  chipLabel: string;
  /** Main heading shown on the info panel (e.g. 'Title1'). */
  title: string;
  /** Secondary summary line shown below the title (e.g. 'Subtitle1'). */
  subtitle: string;
  /** Main body copy shown on the info panel (e.g. 'Body1'). */
  body: string;
}

export interface InfoDiceConfig {
  /** App or product name shown in the chip badge (e.g. 'InfoDice'). */
  appName: string;
  /** Optional stage background colour override. */
  backgroundColor?: string;
  /** Six face definitions corresponding to die values 1 through 6. */
  faces: readonly InfoDiceFaceConfig[];
}

export interface InfoDiceProps {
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
   * Automatically detected from host documentElement when omitted.
   */
  mode?: InfoDiceMode;

  /**
   * Alias for mode.
   */
  theme?: InfoDiceMode;

  /**
   * Initial stage state (defaults to 'unrolled').
   */
  initialState?: 'unrolled' | 'die';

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
   * Callback fired whenever the stage state changes.
   */
  onStateChange?: (state: InfoDiceState) => void;

  /**
   * Optional callback fired when one of the 6 cards is opened.
   */
  onCardSelect?: (cardId: string) => void;

  /**
   * Optional callback fired when a roll or wrap sequence completes.
   */
  onComplete?: () => void;

  /**
   * Optional custom configuration object defining app name, colours, and 6 faces.
   */
  config?: InfoDiceConfig;

  /**
   * When true, defers rendering stage content until host fingerprint/config lookup finishes.
   */
  isLoading?: boolean;

  /**
   * Optional callback invoked when the user saves an edited InfoDice configuration.
   */
  onConfigSave?: (config: InfoDiceConfig) => Promise<boolean> | boolean;

  /**
   * Optional callback invoked when the user uploads a custom image for a die face (1-6).
   */
  onFaceIconUpload?: (face: 1 | 2 | 3 | 4 | 5 | 6, file: File) => Promise<string | null>;

  /**
   * Optional callback invoked when the user clicks Restart to delete saved state and exit.
   */
  onRestart?: () => Promise<boolean> | boolean | void;

  /**
   * Optional visitor fingerprint ID displayed at the top centre of the stage.
   */
  fingerprint?: string | null;

  /**
   * When true, hides the bottom stage control buttons (Roll / Reset).
   */
  hideControls?: boolean;

  /**
   * When true, clicking the 3D die rolls it instead of opening the front face's info card.
   */
  rollOnDieClick?: boolean;

  /**
   * When true and initialState is 'die', immediately rolls the die on mount.
   */
  rollOnMount?: boolean;

  /**
   * Optional placement of the ShareBtn ('bottom-right' default, or 'bottom-center').
   */
  sharePosition?: 'bottom-right' | 'bottom-center';

  /**
   * Optional theme for the ShareDialog opened by ShareBtn.
   */
  shareTheme?: ShareDialogTheme;

  /**
   * Optional share title passed to ShareBtn.
   */
  shareTitle?: string;

  /**
   * Optional share description passed to ShareBtn.
   */
  shareDescription?: string;

  /**
   * Optional share preview image passed to ShareBtn.
   */
  shareImage?: string;

  /**
   * Optional right offset override for the bottom-right ShareBtn (e.g. when hosted alongside a sound toggle).
   */
  shareRightOffset?: string;

  /**
   * Optional CSS class name attached to outer container.
   */
  className?: string;

  /**
   * Optional inline styles attached to outer container.
   */
  style?: CSSProperties;
}
