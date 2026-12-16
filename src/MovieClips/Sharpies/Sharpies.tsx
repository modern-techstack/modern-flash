import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FC,
} from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../../themes/apple/sproing';
import { ShareBtn } from '../../components/ShareBtn';
import { DieStage, type DieStageHandle } from '../InfoDice/DieStage';
import type { InfoDiceCardItem } from '../InfoDice/characters';
import type { CubeFaceId } from '../PokerDice/types';

const PRODUCT_FACE_ORDER: readonly CubeFaceId[] = [
  'front',
  'right',
  'top',
  'bottom',
  'left',
  'back',
];
import { SHARPIES_PRODUCTS, type SharpiesProductCard } from './products';
import type { SharpiesProps } from './types';

const SHARPIES_LETTERS = ['S', 'h', 'a', 'r', 'p', 'i', 'e', 's'] as const;

interface SharpiesInnerProps extends SharpiesProps {
  onReplay: () => void;
}

const SharpiesInner: FC<SharpiesInnerProps> = ({
  width = '100%',
  height = '100%',
  speed = 1,
  className = '',
  style,
  onReplay,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const logoContainerRef = useRef<HTMLDivElement | null>(null);
  const diceContainerRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const hollyRef = useRef<SVGSVGElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const dieRef = useRef<DieStageHandle | null>(null);
  const reducedMotion = prefersReducedMotion();
  const [isRollAnimating, setIsRollAnimating] = useState(!reducedMotion);
  const [activeProduct, setActiveProduct] = useState<SharpiesProductCard>(
    SHARPIES_PRODUCTS[0],
  );

  const triggerRoll = useCallback(() => {
    if (isRollAnimating) return;
    setIsRollAnimating(true);
    dieRef.current?.roll();
  }, [isRollAnimating]);

  const stepProduct = useCallback(
    (direction: 1 | -1) => {
      if (isRollAnimating) return;
      const currentIndex = SHARPIES_PRODUCTS.findIndex(
        (p) => p.id === activeProduct.id,
      );
      const baseIndex = currentIndex >= 0 ? currentIndex : 0;
      const nextIndex =
        (baseIndex + direction + SHARPIES_PRODUCTS.length) %
        SHARPIES_PRODUCTS.length;
      const targetFace = PRODUCT_FACE_ORDER[nextIndex];
      setIsRollAnimating(true);
      dieRef.current?.rollToFace(targetFace, direction);
    },
    [activeProduct.id, isRollAnimating],
  );

  const handleRollComplete = useCallback((landedCard: InfoDiceCardItem) => {
    setIsRollAnimating(false);
    const matched = SHARPIES_PRODUCTS.find((p) => p.id === landedCard.id);
    if (matched) {
      setActiveProduct(matched);
    }
  }, []);

  // Roll the 3D die immediately on mount
  useEffect(() => {
    if (reducedMotion) return;
    const rafId = requestAnimationFrame(() => {
      dieRef.current?.roll();
    });
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  // Intro choreography: staggered elastic letter reveal + rolling dice entrance
  useEffect(() => {
    const logoContainerEl = logoContainerRef.current;
    const letters = letterRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null,
    );
    const auraEl = auraRef.current;
    const subtitleEl = subtitleRef.current;
    const hollyEl = hollyRef.current;
    const diceEl = diceContainerRef.current;
    const cardEl = cardRef.current;

    const s = Math.max(0.25, speed);

    if (reducedMotion || !logoContainerEl) return;

    const tl = gsap.timeline();

    if (auraEl) {
      tl.fromTo(
        auraEl,
        { opacity: 0, scale: 0.72 },
        { opacity: 1, scale: 1, duration: 1.4 / s, ease: 'power2.out' },
        0,
      );
    }

    if (letters.length > 0) {
      letters.forEach((el, idx) => {
        const tilt = idx % 2 === 0 ? -12 : 12;
        tl.fromTo(
          el,
          {
            opacity: 0,
            y: -26,
            scale: 0.45,
            rotation: tilt,
            transformOrigin: '50% 65%',
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.85 / s,
            ease: 'elastic.out(1, 0.55)',
          },
          (0.1 + idx * 0.065) / s,
        );
      });

      // Gentle attention-grabbing wave after the entrance lands
      tl.to(
        letters,
        {
          y: -5,
          duration: 0.36 / s,
          ease: 'sine.inOut',
          stagger: {
            each: 0.055 / s,
            yoyo: true,
            repeat: 1,
          },
        },
        (0.95 + letters.length * 0.04) / s,
      );
    }

    if (hollyEl) {
      tl.fromTo(
        hollyEl,
        {
          opacity: 0,
          scale: 0.35,
          rotation: -65,
          transformOrigin: '50% 50%',
        },
        {
          opacity: 1,
          scale: 1,
          rotation: -85,
          duration: 0.8 / s,
          ease: 'back.out(1.9)',
        },
        0.75 / s,
      );
    }

    if (subtitleEl) {
      tl.fromTo(
        subtitleEl,
        { opacity: 0, y: 8, letterSpacing: '0.32em' },
        {
          opacity: 1,
          y: 0,
          letterSpacing: '0.22em',
          duration: 0.65 / s,
          ease: 'power2.out',
        },
        0.78 / s,
      );
    }

    if (diceEl) {
      tl.fromTo(
        diceEl,
        {
          opacity: 0,
          scale: 0.16,
          y: 24,
          transformOrigin: 'center center',
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.35 / s,
          ease: 'power3.out',
        },
        0,
      );
    }

    if (cardEl) {
      tl.fromTo(
        cardEl,
        { opacity: 0, y: 18, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85 / s,
          ease: 'power3.out',
        },
        0.55 / s,
      );
    }

    return () => {
      tl.kill();
    };
  }, [speed, reducedMotion]);

  // Subtle card refresh animation when activeProduct changes after a roll
  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.55, y: 6 },
      { opacity: 1, y: 0, duration: 0.35 / Math.max(0.25, speed), ease: 'power2.out' },
    );
  }, [activeProduct.id, speed, reducedMotion]);

  return (
    <div
      ref={stageRef}
      className={`flash-sharpies ${className}`.trim()}
      data-movieclip="sharpies"
      role="region"
      aria-label="Sharpies Christmas Card"
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse at 50% 34%, #FFFFFF 0%, #F4F6F9 58%, #E6ECF4 100%)',
        color: '#0F172A',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'clamp(8px, 1.8vh, 18px)',
        boxSizing: 'border-box',
        padding:
          'clamp(22px, 4.5vh, 48px) clamp(14px, 3vw, 28px) clamp(12px, 2vh, 22px)',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
        ...style,
      }}
    >
      <style>{`
        @keyframes sharpies-aura-breathe {
          0%, 100% { opacity: 0.72; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.06); }
        }
        .sharpies-aura {
          animation: sharpies-aura-breathe 5.5s ease-in-out infinite;
        }
        .sharpies-panel-btn,
        .sharpies-nav-btn {
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 180ms ease,
            border-color 180ms ease,
            background 180ms ease;
        }
        @media (hover: hover) and (pointer: fine) {
          .sharpies-panel-btn:hover {
            transform: translateY(-2px);
            border-color: rgba(217, 119, 6, 0.4) !important;
            background: #FFFFFF !important;
            box-shadow: 0 20px 44px rgba(15, 23, 42, 0.14), 0 0 0 1px rgba(217, 119, 6, 0.16) !important;
          }
          .sharpies-nav-btn:hover {
            transform: scale(1.07);
            border-color: rgba(217, 119, 6, 0.45) !important;
            background: #FFFFFF !important;
            box-shadow: 0 10px 24px rgba(15, 23, 42, 0.14) !important;
          }
        }
        .sharpies-panel-btn:active {
          transform: translateY(0) scale(0.99);
        }
        .sharpies-nav-btn:active {
          transform: scale(0.96);
        }
      `}</style>

      {/* Warm radial glow behind the logo */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className={reducedMotion ? undefined : 'sharpies-aura'}
        style={{
          position: 'absolute',
          left: '50%',
          top: '48%',
          transform: 'translate(-50%, -50%)',
          width: 'min(620px, 95vw)',
          height: 'min(340px, 55vh)',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(148, 163, 184, 0.22) 0%, rgba(148, 163, 184, 0.1) 45%, rgba(255, 255, 255, 0) 74%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Centered Sharpies staggered wordmark (click to replay) */}
      <div
        ref={logoContainerRef}
        role="button"
        tabIndex={0}
        aria-label="Replay Sharpies intro animation"
        title="Replay animation"
        onClick={onReplay}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onReplay();
          }
        }}
        style={{
          position: 'relative',
          zIndex: 2,
          flexShrink: 0,
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          cursor: 'pointer',
          padding: '4px 8px',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'baseline',
            justifyContent: 'center',
            gap: '0.01em',
          }}
        >
        {SHARPIES_LETTERS.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            style={{
              display: 'inline-block',
              fontSize: 'clamp(38px, 8.5vw, 66px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: '#0F172A',
              textShadow: '0 8px 22px rgba(15, 23, 42, 0.12)',
              willChange: 'transform, opacity',
            }}
          >
            {char}
          </span>
        ))}
        <svg
          ref={hollyRef}
          viewBox="0 0 120 110"
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 'clamp(-44px, -7vw, -28px)',
            top: 'clamp(-18px, -2.8vw, -8px)',
            width: 'clamp(48px, 10vw, 70px)',
            height: 'auto',
            zIndex: 4,
            pointerEvents: 'none',
            transform: 'rotate(-85deg)',
            filter: 'drop-shadow(0 8px 14px rgba(15, 23, 42, 0.22))',
          }}
        >
          <defs>
            <linearGradient id="holly-leaf-dark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2D8B4E" />
              <stop offset="55%" stopColor="#185C32" />
              <stop offset="100%" stopColor="#0D381E" />
            </linearGradient>
            <linearGradient id="holly-leaf-bright" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#3DA662" />
              <stop offset="60%" stopColor="#1E6E3C" />
              <stop offset="100%" stopColor="#104224" />
            </linearGradient>
            <radialGradient id="holly-berry" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FF6B6B" />
              <stop offset="35%" stopColor="#D91E2A" />
              <stop offset="85%" stopColor="#8F0E18" />
              <stop offset="100%" stopColor="#5C060D" />
            </radialGradient>
          </defs>

          {/* Back holly leaf (sweeping right/up) */}
          <path
            d="M54 56 C52 38, 60 22, 74 14 C72 24, 78 30, 88 26 C84 36, 90 42, 102 40 C92 48, 94 56, 104 62 C90 64, 84 70, 86 80 C74 72, 64 68, 54 56 Z"
            fill="url(#holly-leaf-dark)"
            stroke="#092915"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M56 54 Q73 42 94 34"
            fill="none"
            stroke="#5CD184"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Front holly leaf (sweeping left/down) */}
          <path
            d="M58 58 C42 46, 26 44, 12 52 C22 58, 22 66, 14 74 C26 76, 28 84, 22 94 C34 90, 42 94, 46 104 C52 92, 60 88, 68 92 C64 78, 62 68, 58 58 Z"
            fill="url(#holly-leaf-bright)"
            stroke="#092915"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M56 60 Q39 68 20 78"
            fill="none"
            stroke="#6BE092"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* Third smaller top-left accent leaf */}
          <path
            d="M52 52 C40 38, 36 22, 42 8 C48 18, 56 18, 64 12 C62 24, 68 30, 76 32 C66 38, 60 44, 52 52 Z"
            fill="url(#holly-leaf-bright)"
            stroke="#092915"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M53 48 Q51 31 48 16"
            fill="none"
            stroke="#6BE092"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Glossy crimson berry cluster */}
          <circle cx="48" cy="58" r="9.5" fill="url(#holly-berry)" stroke="#4A040A" strokeWidth="1" />
          <circle cx="62" cy="59" r="9" fill="url(#holly-berry)" stroke="#4A040A" strokeWidth="1" />
          <circle cx="55" cy="48" r="9.8" fill="url(#holly-berry)" stroke="#4A040A" strokeWidth="1" />

          {/* Specular highlights on berries */}
          <ellipse cx="45" cy="54.5" rx="2.6" ry="1.6" transform="rotate(-25 45 54.5)" fill="#FFFFFF" opacity="0.72" />
          <ellipse cx="59" cy="55.5" rx="2.4" ry="1.5" transform="rotate(-25 59 55.5)" fill="#FFFFFF" opacity="0.7" />
          <ellipse cx="52" cy="44.2" rx="2.8" ry="1.7" transform="rotate(-25 52 44.2)" fill="#FFFFFF" opacity="0.82" />
        </svg>
        </div>
        <div
          ref={subtitleRef}
          style={{
            fontSize: 'clamp(11px, 2vw, 14px)',
            fontWeight: 800,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#475569',
            lineHeight: 1.1,
            willChange: 'transform, opacity, letter-spacing',
          }}
        >
          Top Trumps
        </div>
      </div>

      {/* 3D Die */}
      <div
        ref={diceContainerRef}
        style={{
          position: 'relative',
          zIndex: 2,
          flex: '1 1 auto',
          minHeight: 0,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(10px, 3vw, 24px)',
          paddingTop: 'clamp(22px, 4.5vh, 48px)',
        }}
      >
        {!isRollAnimating && (
          <button
            type="button"
            className="sharpies-nav-btn"
            aria-label="Previous product"
            title="Previous product"
            onClick={() => stepProduct(-1)}
            style={{
              flexShrink: 0,
              width: 'clamp(36px, 5vw, 44px)',
              height: 'clamp(36px, 5vw, 44px)',
              borderRadius: '999px',
              border: '1px solid rgba(15, 23, 42, 0.14)',
              background: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: '#0F172A',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.1)',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}
        <DieStage
          ref={dieRef}
          mode="light"
          autoSpin={false}
          draggable={false}
          isRolling={isRollAnimating}
          speed={speed}
          size="clamp(185px, 32dvh, 290px)"
          cards={SHARPIES_PRODUCTS}
          imagePadding={0}
          onDieClick={triggerRoll}
          onRollComplete={handleRollComplete}
        />
        {!isRollAnimating && (
          <button
            type="button"
            className="sharpies-nav-btn"
            aria-label="Next product"
            title="Next product"
            onClick={() => stepProduct(1)}
            style={{
              flexShrink: 0,
              width: 'clamp(36px, 5vw, 44px)',
              height: 'clamp(36px, 5vw, 44px)',
              borderRadius: '999px',
              border: '1px solid rgba(15, 23, 42, 0.14)',
              background: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: '#0F172A',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.1)',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        )}
      </div>

      {/* Festive Product Card + Centered CTA Slot */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          flexShrink: 0,
          width: '100%',
          maxWidth: 'min(320px, 82vw)',
          height: 'clamp(260px, 36dvh, 320px)',
          marginTop: 'clamp(-44px, -5.5vh, -22px)',
          marginBottom: 'clamp(14px, 2.4vh, 24px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(10px, 1.8vh, 16px)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            flex: 1,
            minHeight: 0,
            width: '100%',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          <div
            ref={cardRef}
            className={isRollAnimating ? undefined : 'sharpies-panel-btn'}
            style={{
              width: '100%',
              minHeight: isRollAnimating ? 0 : 'clamp(210px, 29dvh, 268px)',
              maxHeight: '100%',
              overflow: 'hidden',
              background: isRollAnimating
                ? 'transparent'
                : 'linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 250, 252, 0.94) 100%)',
              backdropFilter: isRollAnimating ? 'none' : 'blur(12px)',
              WebkitBackdropFilter: isRollAnimating ? 'none' : 'blur(12px)',
              border: isRollAnimating
                ? '1px solid transparent'
                : '1px solid rgba(15, 23, 42, 0.1)',
              borderRadius: '18px',
              padding: 0,
              boxShadow: isRollAnimating ? 'none' : '0 16px 36px rgba(15, 23, 42, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
          {!isRollAnimating && (
            <div
              style={{
                width: '100%',
                minHeight: 'clamp(210px, 29dvh, 268px)',
                minWidth: 0,
                padding: 'clamp(14px, 2.2vh, 20px) clamp(14px, 3vw, 20px)',
                boxSizing: 'border-box',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                justifyContent: 'space-between',
                gap: 'clamp(8px, 1.4vh, 12px)',
                color: 'inherit',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '8px',
                  borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
                  paddingBottom: '6px',
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(16px, 2.4vw, 20px)',
                    fontWeight: 800,
                    color: '#0F172A',
                    lineHeight: 1.15,
                  }}
                >
                  {activeProduct.title}
                </div>
                <div
                  style={{
                    fontSize: 'clamp(11px, 1.5vw, 13px)',
                    fontWeight: 600,
                    color: '#475569',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {activeProduct.subheader}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  background: 'rgba(15, 23, 42, 0.04)',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  borderRadius: '10px',
                  padding: '6px 10px',
                  fontSize: 'clamp(11px, 1.45vw, 12.5px)',
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    fontSize: '10px',
                    color: '#64748B',
                    flexShrink: 0,
                  }}
                >
                  Superpower
                </span>
                <span
                  style={{
                    fontWeight: 700,
                    color: '#0F172A',
                    textAlign: 'right',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {activeProduct.superpower}
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '8px 14px',
                }}
              >
                {activeProduct.stats.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '3px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        fontSize: '11px',
                      }}
                    >
                      <span style={{ fontWeight: 600, color: '#475569' }}>
                        {stat.label}
                      </span>
                      <span style={{ fontWeight: 800, color: '#0F172A' }}>
                        {stat.value}/100
                      </span>
                    </div>
                    <div
                      style={{
                        height: '4px',
                        borderRadius: '999px',
                        background: 'rgba(15, 23, 42, 0.06)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.max(0, Math.min(100, stat.value))}%`,
                          height: '100%',
                          borderRadius: '999px',
                          background: 'rgba(100, 116, 139, 0.35)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Bottom-center Share Button */}
      <div
        style={{
          position: 'relative',
          zIndex: 36,
          flexShrink: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <ShareBtn
          size="fat"
          tone="dark"
          title="Sharpies Top Trumps"
          description="Interactive 3D Sharpies Top Trumps built with Modern Flash."
          image="/sharpies-og.png"
          dialogTheme="light"
        />
      </div>
    </div>
  );
};

export const Sharpies: FC<SharpiesProps> = (props) => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <SharpiesInner
      key={replayKey}
      {...props}
      onReplay={() => setReplayKey((prev) => prev + 1)}
    />
  );
};

export default Sharpies;
