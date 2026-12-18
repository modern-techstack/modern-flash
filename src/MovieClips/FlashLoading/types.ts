export type FlashLoadingMode = 'dark' | 'light';

export interface FlashLoadingProps {
  /** Loop the loading animation continuously (default: true). */
  loop?: boolean;
  /** Start playing automatically on mount (default: true). */
  autoPlay?: boolean;
  /** Playback speed multiplier (default: 1). */
  speed?: number;
  /** Colour mode for the stage background and text (default: 'dark'). */
  mode?: FlashLoadingMode;
  /** Optional theme alias mapped by Flash stage wrapper. */
  theme?: FlashLoadingMode | string;
  /** Primary Flash burst logo colour (default: '#FCFF20'). */
  color?: string;
  /** Secondary highlight colour during the energy pulse (default: '#FFFFFF'). */
  accentColor?: string;
  /** Optional status label shown beneath the animated Flash logo. */
  statusText?: string;
  /** Callback fired when a non-looping playthrough completes. */
  onComplete?: () => void;
}
