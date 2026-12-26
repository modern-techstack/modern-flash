export interface TechstackHeroProps {
  /** Start playing automatically on mount (default: true). */
  autoPlay?: boolean;
  /** Loop ambient timeline animations continuously (default: true). */
  loop?: boolean;
  /** Playback speed multiplier (default: 1). */
  speed?: number;
  /** Optional target element ID to scroll to when clicking the explore cue. */
  scrollTargetId?: string;
  /** Callback fired when the entrance sequence completes. */
  onComplete?: () => void;
  /** Callback fired when the user clicks the explore scroll cue. */
  onExplore?: () => void;
  /** Callback fired after the user clicks Exit and the exit animation finishes. */
  onExit?: () => void;
}
