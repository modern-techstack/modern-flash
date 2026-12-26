import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FC,
} from 'react';
import gsap from 'gsap';
import { PokerDice, PokerDiceLogo, type PokerDiceHandle } from '../PokerDice';
import type { TechstackHeroProps } from './types';

const STAGE_STYLE: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 0,
  padding: '1.5rem 1rem 4.75rem',
  background: 'transparent',
  boxSizing: 'border-box',
  userSelect: 'none',
};

export const TechstackHero: FC<TechstackHeroProps> = ({
  autoPlay = true,
  loop = true,
  speed = 1,
  scrollTargetId = 'agentic-engineering',
  onComplete,
  onExplore,
  onExit,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const diceRef = useRef<PokerDiceHandle>(null);
  const diceWrapRef = useRef<HTMLDivElement>(null);
  const exitMenuRef = useRef<HTMLDivElement>(null);
  const exploreBtnRef = useRef<HTMLButtonElement>(null);
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
  const [hovered, setHovered] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'prompt' | 'exit-menu'>('idle');
  const [isExiting, setIsExiting] = useState(false);

  const pokerDiceUrl =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.endsWith('.local'))
      ? 'http://localhost:3830/poker-dice'
      : 'https://modern-flash.pro/poker-dice';

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const explore = stage.querySelector('[data-hero-explore]');
      const chevron = stage.querySelector('[data-hero-chevron]');

      if (explore) {
        gsap.fromTo(
          explore,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => {
              onComplete?.();
            },
          },
        );
      } else {
        onComplete?.();
      }

      if (chevron) {
        const ambient = gsap.timeline({
          repeat: loop ? -1 : 0,
          paused: !autoPlay,
        });
        ambient.timeScale(speed > 0 ? speed : 1);
        ambient.to(chevron, {
          y: 5,
          duration: 0.9,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        });
        ambientTlRef.current = ambient;
      }
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [autoPlay, loop, speed, onComplete]);

  useEffect(() => {
    const tScale = speed > 0 ? speed : 1;
    ambientTlRef.current?.timeScale(tScale);
    if (autoPlay) {
      ambientTlRef.current?.play();
    } else {
      ambientTlRef.current?.pause();
    }
  }, [autoPlay, speed]);

  const handleExploreClick = useCallback(() => {
    onExplore?.();
    if (typeof document !== 'undefined' && scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollBy({
        top: Math.max(320, window.innerHeight - 64),
        behavior: 'smooth',
      });
    }
  }, [onExplore, scrollTargetId]);

  const handleDiceRoll = useCallback(() => {
    if (isExiting) return;
    setPhase('idle');
    diceRef.current?.roll();
  }, [isExiting]);

  const handleRollComplete = useCallback(() => {
    setPhase('prompt');
  }, []);

  const handleExitClick = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onExit?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onExit?.();
      },
    });

    if (exitMenuRef.current) {
      tl.to(
        exitMenuRef.current,
        {
          opacity: 0,
          scale: 0.84,
          y: 12,
          duration: 0.25,
          ease: 'power2.in',
        },
        0,
      );
    }

    if (exploreBtnRef.current) {
      tl.to(
        exploreBtnRef.current,
        {
          opacity: 0,
          y: 16,
          duration: 0.22,
          ease: 'power2.in',
        },
        0,
      );
    }

    if (diceWrapRef.current) {
      tl.to(
        diceWrapRef.current,
        {
          scale: 0.03,
          y: -140,
          opacity: 0,
          duration: 0.52,
          ease: 'power3.in',
        },
        0.08,
      );
    }
  }, [isExiting, onExit]);

  return (
    <div ref={stageRef} style={STAGE_STYLE}>
      <div
        ref={diceWrapRef}
        role="button"
        tabIndex={0}
        aria-label="Roll dice"
        onPointerDown={handleDiceRoll}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleDiceRoll();
          }
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          touchAction: 'manipulation',
          maxWidth: '82vw',
          maxHeight: '44vh',
          flexShrink: 1,
        }}
      >
        <PokerDice
          ref={diceRef}
          showControls={false}
          interactive={false}
          autoSpin={autoPlay}
          size={384}
          onRollComplete={handleRollComplete}
          style={{
            maxWidth: '82vw',
            maxHeight: '44vh',
          }}
        />
      </div>

      {phase === 'prompt' ? (
        <div
          role="dialog"
          aria-label="Play Poker Dice?"
          style={{
            position: 'relative',
            zIndex: 2,
            marginTop: '-2.75rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.25rem 1.6rem',
            borderRadius: '14px',
            backgroundColor: 'rgba(11, 17, 32, 0.92)',
            border: '1px solid rgba(199, 209, 255, 0.25)',
            boxShadow: '0 18px 48px rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(10px)',
            color: '#ffffff',
            textAlign: 'center',
            flexShrink: 0,
          }}
        >
          <PokerDiceLogo
            width="min(320px, 72vw)"
            interactiveDice={false}
            decorative
          />
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <a
              href={pokerDiceUrl}
              target="_self"
              onClick={() => setPhase('idle')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.55rem 1.35rem',
                borderRadius: '8px',
                backgroundColor: 'var(--mpw-color-blueberry-1, #3858e9)',
                color: 'var(--mpw-color-white, #ffffff)',
                fontWeight: 600,
                fontSize: '0.9rem',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              Play?
            </a>
            <button
              type="button"
              onClick={() => setPhase('exit-menu')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.55rem 1.35rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              No
            </button>
          </div>
        </div>
      ) : null}

      {phase === 'exit-menu' ? (
        <div
          ref={exitMenuRef}
          role="menu"
          aria-label="Menu"
          style={{
            position: 'relative',
            zIndex: 2,
            marginTop: '-2.75rem',
            display: 'flex',
            flexDirection: 'column',
            minWidth: '180px',
            padding: '0.5rem',
            borderRadius: '12px',
            backgroundColor: 'rgba(11, 17, 32, 0.94)',
            border: '1px solid rgba(199, 209, 255, 0.25)',
            boxShadow: '0 18px 48px rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(10px)',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleExitClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              width: '100%',
              padding: '0.65rem 0.9rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: 'transparent',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.92rem',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Skip Intro</span>
          </button>
        </div>
      ) : null}

      <button
        ref={exploreBtnRef}
        type="button"
        data-hero-explore
        onClick={handleExploreClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Scroll to Agentic Engineering section"
        title="Scroll to explore"
        style={{
          position: 'absolute',
          bottom: 'clamp(0.85rem, 2.2vw, 1.5rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '44px',
          height: '44px',
          padding: 0,
          borderRadius: '999px',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          backgroundColor: hovered
            ? 'var(--mpw-color-deep-blueberry, #213fd4)'
            : 'var(--mpw-color-blueberry-1, #3858e9)',
          color: 'var(--mpw-color-white, #ffffff)',
          boxShadow: hovered
            ? '0 10px 24px rgba(33, 63, 212, 0.45)'
            : '0 6px 18px rgba(56, 88, 233, 0.35)',
          cursor: 'pointer',
          transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
        }}
      >
        <svg
          data-hero-chevron
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    </div>
  );
};
