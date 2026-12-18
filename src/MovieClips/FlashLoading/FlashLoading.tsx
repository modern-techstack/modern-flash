import { useEffect, useRef, type CSSProperties, type FC } from 'react';
import gsap from 'gsap';
import { FLASH_RAYS } from '../StarFighter/constants';
import type { FlashLoadingProps } from './types';

const BURST_ORIGIN = '256px 112px';

export const FlashLoading: FC<FlashLoadingProps> = ({
  loop = true,
  autoPlay = true,
  speed = 1,
  mode = 'dark',
  theme,
  color = '#FCFF20',
  accentColor = '#FFFFFF',
  statusText = 'Loading…',
  onComplete,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const resolvedMode = theme === 'light' || theme === 'dark' ? theme : mode;
  const isDark = resolvedMode === 'dark';

  useEffect(() => {
    const svg = logoRef.current;
    if (!svg) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const rays = svg.querySelectorAll<SVGPathElement>('[data-flash-ray]');
      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        repeatDelay: 0.18,
        paused: !autoPlay,
        onComplete: () => {
          if (!loop) {
            onComplete?.();
          }
        },
      });

      gsap.set(rays, {
        transformOrigin: BURST_ORIGIN,
        scale: 0.35,
        opacity: 0.15,
        fill: color,
      });

      tl.to(rays, {
        scale: 1,
        opacity: 1,
        duration: 0.36,
        stagger: {
          each: 0.055,
          from: 'start',
        },
        ease: 'back.out(2.1)',
      })
        .to(
          rays,
          {
            fill: accentColor,
            scale: 1.07,
            duration: 0.16,
            stagger: 0.025,
            ease: 'power2.out',
          },
          '-=0.12'
        )
        .to(rays, {
          fill: color,
          scale: 1,
          duration: 0.24,
          stagger: 0.02,
          ease: 'power2.inOut',
        })
        .to(
          svg,
          {
            rotation: 6,
            duration: 0.35,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: 1,
          },
          0.18
        );

      if (loop) {
        tl.to(rays, {
          scale: 0.35,
          opacity: 0.15,
          duration: 0.25,
          stagger: 0.03,
          ease: 'power2.in',
        });
      }

      tl.timeScale(speed);
      timelineRef.current = tl;
    }, stageRef);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [loop, autoPlay, speed, color, accentColor, onComplete]);

  const stageStyle: CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    background: isDark
      ? 'radial-gradient(circle at 50% 45%, #1b2230 0%, #111318 72%)'
      : 'radial-gradient(circle at 50% 45%, #ffffff 0%, #eef2f6 75%)',
    color: isDark ? '#a1a1aa' : '#475569',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    userSelect: 'none',
  };

  return (
    <div ref={stageRef} data-movieclip="flash-loading" style={stageStyle}>
      <svg
        ref={logoRef}
        viewBox="155 25 205 175"
        width="104"
        height="88"
        style={{ overflow: 'visible', display: 'block' }}
        role="img"
        aria-label="Flash loading animation"
      >
        {FLASH_RAYS.map((d, index) => (
          <path key={index} data-flash-ray={index} d={d} fill={color} fillRule="nonzero" />
        ))}
      </svg>
      {statusText && (
        <span
          style={{
            fontSize: 12,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            opacity: 0.85,
          }}
        >
          {statusText}
        </span>
      )}
    </div>
  );
};

export default FlashLoading;
