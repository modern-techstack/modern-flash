import type { CSSProperties, FC } from 'react';

export interface SolvxLogoProps {
  width?: number | string;
  height?: number | string;
  decorative?: boolean;
  animated?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const SolvxLogo: FC<SolvxLogoProps> = ({
  width = 112,
  height = 44,
  decorative = false,
  className = '',
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 120 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden={decorative || undefined}
    className={className}
    style={style}
  >
    <text
      x="0"
      y="31"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
      fontSize="28"
      fontWeight="900"
      letterSpacing="-0.8"
      fill="currentColor"
    >
      solv<tspan fill="#38BDF8">X</tspan>
    </text>
    <text
      x="1"
      y="45"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
      fontSize="9.5"
      fontWeight="700"
      letterSpacing="2.2"
      fill="#94A3B8"
    >
      AI BRIEFING
    </text>
  </svg>
);
