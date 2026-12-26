import { useEffect, useRef, type CSSProperties, type FC } from 'react';
import gsap from 'gsap';
import { LightningBolt } from '../LightningBolt';
import type { FlashLoadingProps } from './types';

export const FlashLoading: FC<FlashLoadingProps> = ({
  loop = true,
  autoPlay = true,
  speed = 1,
  color = 'var(--mpw-color-blueberry-1, #3858e9)',
  accentColor = 'var(--mpw-color-deep-blueberry, #213fd4)',
  statusText = 'Flash',
  onComplete,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const boltWrapRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const boltWrap = boltWrapRef.current;
    if (!boltWrap) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: loop ? -1 : 0,
        paused: !autoPlay,
        onComplete: () => {
          if (!loop) {
            onComplete?.();
          }
        },
      });

      tl.fromTo(
        boltWrap,
        { scale: 0.94, opacity: 0.78 },
        {
          scale: 1.06,
          opacity: 1,
          duration: 0.55,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
      );

      tl.timeScale(speed);
      timelineRef.current = tl;
    }, stageRef);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [loop, autoPlay, speed, onComplete]);

  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    tl.timeScale(speed);
    if (autoPlay) {
      tl.play();
    } else {
      tl.pause();
    }
  }, [autoPlay, speed]);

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
    background: '#ffffff',
    color: 'var(--mpw-color-blueberry-1, #3858e9)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    userSelect: 'none',
  };

  return (
    <div ref={stageRef} style={stageStyle} role="status" aria-live="polite">
      <div
        ref={boltWrapRef}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <LightningBolt
          width="52px"
          height="96px"
          fillColor={color}
          strokeColor={accentColor}
          frontColor="var(--mpw-color-blueberry-3, #c7d1ff)"
          backColor="rgba(56, 88, 233, 0.18)"
          aria-hidden="true"
        />
      </div>
      {statusText ? (
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color,
          }}
        >
          {statusText}
        </span>
      ) : null}
    </div>
  );
};

export default FlashLoading;
