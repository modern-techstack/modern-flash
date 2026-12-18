export type MyEffectMode = 'light' | 'dark';

export type MyEffectPreset = 'pulse' | 'float' | 'pop' | 'wave';

export interface MyEffectProps {
  /** Whether the animation loops continuously. */
  loop?: boolean;
  /** Whether the timeline starts playing automatically. */
  autoPlay?: boolean;
  /** Playback speed multiplier. */
  speed?: number;
  /** Optional colour mode override. */
  mode?: MyEffectMode;
  /** Optional theme alias for stage integration. */
  theme?: MyEffectMode | string;
  /** Initial text shown in the effect and input field. */
  headline?: string;
  /** Optional subtitle override (unused when mini-studio is active). */
  tagline?: string;
  /** Initial effect preset. */
  effect?: MyEffectPreset;
  /** Fired when a non-looping timeline completes. */
  onComplete?: () => void;
}
