import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FC,
} from 'react';
import { prefersReducedMotion } from '../../themes/apple/sproing';
import { ShareBtn } from '../../components/ShareBtn';
import { DieStage, type DieStageHandle } from '../InfoDice/DieStage';
import type { InfoDiceCardItem } from '../InfoDice/characters';
import type { CubeFaceId } from '../PokerDice/types';
import {
  fetchSolvxBriefing,
  getTonePalette,
  mapBriefingToCards,
  SOLVX_HOMEPAGE_URL,
  SOLVX_NEWS_URL,
} from './news';
import { SolvxLogo } from './SolvxLogo';
import type { SolvxBriefingResponse, SolvxCardItem, SolvxProps } from './types';

const FACE_ORDER: readonly CubeFaceId[] = [
  'front',
  'right',
  'top',
  'bottom',
  'left',
  'back',
];

function resolveDarkMode(mode?: 'light' | 'dark'): boolean {
  if (mode) return mode === 'dark';
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light') return false;
    if (attr === 'dark') return true;
  }
  return true;
}

export const Solvx: FC<SolvxProps> = ({
  width = '100%',
  height = '100%',
  mode,
  theme,
  autoPlay = true,
  speed = 1,
  feedUrl = SOLVX_NEWS_URL,
  onComplete,
  className = '',
  style,
}) => {
  const isDark = resolveDarkMode(mode ?? theme);
  const reducedMotion = prefersReducedMotion();
  const dieRef = useRef<DieStageHandle | null>(null);
  const didInitialRollRef = useRef(false);

  const [briefing, setBriefing] = useState<SolvxBriefingResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isRollAnimating, setIsRollAnimating] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [autoAdvanceEnabled, setAutoAdvanceEnabled] = useState<boolean>(
    () => autoPlay && !reducedMotion,
  );
  const cancelAutoAdvance = useCallback(() => {
    setAutoAdvanceEnabled(false);
  }, []);
  const [resetCount, setResetCount] = useState<number>(0);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 639px), (max-height: 700px)').matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px), (max-height: 700px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const loadFeed = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSolvxBriefing(feedUrl, signal);
        setBriefing(data);
        setActiveIndex(0);
      } catch (err) {
        if (signal?.aborted) return;
        const message =
          err instanceof Error ? err.message : 'Unable to load solvX AI Briefing.';
        setError(message);
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [feedUrl],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadFeed(controller.signal);
    return () => controller.abort();
  }, [loadFeed, resetCount]);

  const handleReset = useCallback(() => {
    didInitialRollRef.current = false;
    setIsRollAnimating(false);
    setBriefing(null);
    setActiveIndex(0);
    setError(null);
    setLoading(true);
    setResetCount((count) => count + 1);
  }, []);

  const cards = useMemo<readonly SolvxCardItem[]>(
    () => (briefing ? mapBriefingToCards(briefing) : []),
    [briefing],
  );

  const activeCard = cards[activeIndex] ?? null;

  useEffect(() => {
    if (loading || error || cards.length < 6) return;
    if (didInitialRollRef.current) return;
    didInitialRollRef.current = true;

    if (!autoPlay || reducedMotion) {
      onComplete?.();
      return;
    }

    const rafId = requestAnimationFrame(() => {
      setIsRollAnimating(true);
      dieRef.current?.rollToFace(FACE_ORDER[0], 1);
    });

    return () => cancelAnimationFrame(rafId);
  }, [autoPlay, cards.length, error, loading, onComplete, reducedMotion]);

  const triggerRoll = useCallback(() => {
    cancelAutoAdvance();
    if (isRollAnimating || cards.length < 6) return;
    setIsRollAnimating(true);
    dieRef.current?.roll();
  }, [cancelAutoAdvance, cards.length, isRollAnimating]);

  const stepToIndex = useCallback(
    (nextIndex: number, direction: 1 | -1) => {
      cancelAutoAdvance();
      if (isRollAnimating || cards.length < 6) return;
      const wrapped = (nextIndex + cards.length) % cards.length;
      const targetFace = FACE_ORDER[wrapped];
      setIsRollAnimating(true);
      dieRef.current?.rollToFace(targetFace, direction);
    },
    [cancelAutoAdvance, cards.length, isRollAnimating],
  );

  // Auto-advance to the next face after 5s of stillness until the user interacts
  useEffect(() => {
    if (
      !autoAdvanceEnabled ||
      loading ||
      Boolean(error) ||
      isRollAnimating ||
      cards.length < 6
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % cards.length;
      const targetFace = FACE_ORDER[nextIndex];
      setIsRollAnimating(true);
      dieRef.current?.rollToFace(targetFace, 1);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    autoAdvanceEnabled,
    cards.length,
    error,
    isRollAnimating,
    loading,
  ]);

  const handleRollComplete = useCallback(
    (landedCard: InfoDiceCardItem) => {
      setIsRollAnimating(false);
      const matchedIndex = cards.findIndex((c) => c.id === landedCard.id);
      if (matchedIndex >= 0) {
        setActiveIndex(matchedIndex);
      }
      onComplete?.();
    },
    [cards, onComplete],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepToIndex(activeIndex + 1, 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepToIndex(activeIndex - 1, -1);
      } else if (event.key === ' ' || event.key === 'Enter') {
        const tag = (event.target as HTMLElement | null)?.tagName;
        if (tag === 'A' || tag === 'BUTTON') return;
        event.preventDefault();
        triggerRoll();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, stepToIndex, triggerRoll]);

  const activePalette = activeCard
    ? getTonePalette(activeCard.bgTone)
    : getTonePalette('neutral');

  const surfaceBg = isDark ? '#060A14' : '#F1F5F9';
  const cardBg = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.92)';
  const textPrimary = isDark ? '#F8FAFC' : '#0F172A';
  const textMuted = isDark ? '#94A3B8' : '#475569';
  const borderCol = isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(15, 23, 42, 0.12)';

  return (
    <div
      className={className}
      onPointerDownCapture={cancelAutoAdvance}
      onKeyDownCapture={cancelAutoAdvance}
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        overscrollBehavior: 'none',
        background: isDark
          ? `radial-gradient(circle at 30% 25%, ${activePalette.accent}22, ${surfaceBg} 68%)`
          : `radial-gradient(circle at 30% 25%, ${activePalette.accent}1A, ${surfaceBg} 70%)`,
        color: textPrimary,
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: isCompact ? '10px 12px' : 'clamp(12px, 2.2vw, 24px)',
        boxSizing: 'border-box',
        transition: 'background 350ms ease',
        ...style,
      }}
    >
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: isCompact ? 6 : 12,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: isCompact ? 6 : 12, minWidth: 0 }}>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Refresh solvX AI Briefing"
            title="Refresh solvX AI Briefing"
            style={{
              appearance: 'none',
              background: 'transparent',
              border: 'none',
              padding: 0,
              margin: 0,
              color: 'inherit',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <SolvxLogo width={isCompact ? 68 : 94} height={isCompact ? 29 : 40} decorative />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: isCompact ? 6 : 8, flexShrink: 0 }}>
          <button
            type="button"
            onClick={triggerRoll}
            disabled={loading || Boolean(error) || isRollAnimating}
            style={{
              appearance: 'none',
              border: `1px solid ${activePalette.accent}`,
              background: `${activePalette.accent}22`,
              color: textPrimary,
              borderRadius: 999,
              padding: isCompact ? '5px 10px' : '7px 14px',
              fontSize: isCompact ? 11 : 12,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              cursor: loading || isRollAnimating ? 'default' : 'pointer',
              opacity: loading || isRollAnimating ? 0.6 : 1,
            }}
          >
            {isRollAnimating ? 'Rolling…' : 'Roll Die'}
          </button>
          <a
            href={briefing?.homepage || SOLVX_HOMEPAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: isCompact ? 11 : 12,
              fontWeight: 600,
              color: textMuted,
              textDecoration: 'none',
              padding: isCompact ? '5px 9px' : '7px 12px',
              borderRadius: 999,
              border: `1px solid ${borderCol}`,
              whiteSpace: 'nowrap',
            }}
          >
            solvx.uk ↗
          </a>
        </div>
      </header>

      {/* Main Stage */}
      <div
        style={
          isCompact
            ? {
                flex: 1,
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                gap: 14,
                padding: '10px 0',
              }
            : {
                flex: 1,
                minHeight: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                alignItems: 'center',
                gap: 'clamp(14px, 2.5vw, 32px)',
                padding: '8px 0',
              }
        }
      >
        {loading ? (
          <div
            style={{
              gridColumn: '1 / -1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              color: textMuted,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 700, color: textPrimary }}>
              Loading solvX AI Briefing…
            </div>
            <div style={{ fontSize: 12 }}>Fetching live stories from solvx.uk</div>
          </div>
        ) : error ? (
          <div
            style={{
              gridColumn: '1 / -1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 700, color: '#F43F5E' }}>
              Could not load AI Briefing
            </div>
            <div style={{ fontSize: 13, color: textMuted, maxWidth: 420 }}>{error}</div>
            <button
              type="button"
              onClick={() => void loadFeed()}
              style={{
                appearance: 'none',
                border: `1px solid ${borderCol}`,
                background: cardBg,
                color: textPrimary,
                borderRadius: 999,
                padding: '8px 16px',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* 3D Die Column */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isCompact ? 12 : 14,
                padding: isCompact ? '10px 0 6px' : '12px 0',
                minHeight: 0,
                flexShrink: 0,
              }}
            >
              <DieStage
                ref={dieRef}
                mode={isDark ? 'dark' : 'light'}
                autoSpin={false}
                isRolling={isRollAnimating}
                speed={speed}
                size={isCompact ? 'min(220px, 54vw, 32dvh)' : 'min(340px, 66vw, 48dvh)'}
                cards={cards}
                imagePadding={0}
                onDieClick={triggerRoll}
                onRollComplete={handleRollComplete}
              />

              {/* Face Stepper */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: isCompact ? 4 : 6,
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                }}
              >
                <button
                  type="button"
                  aria-label="Previous story"
                  onClick={() => stepToIndex(activeIndex - 1, -1)}
                  disabled={isRollAnimating}
                  style={{
                    appearance: 'none',
                    border: `1px solid ${borderCol}`,
                    background: cardBg,
                    color: textPrimary,
                    borderRadius: 999,
                    width: isCompact ? 26 : 30,
                    height: isCompact ? 26 : 30,
                    fontSize: isCompact ? 13 : 14,
                    fontWeight: 700,
                    cursor: isRollAnimating ? 'default' : 'pointer',
                  }}
                >
                  ‹
                </button>

                {cards.map((card, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() =>
                        stepToIndex(idx, idx >= activeIndex ? 1 : -1)
                      }
                      disabled={isRollAnimating}
                      style={{
                        appearance: 'none',
                        border: `1px solid ${
                          isActive ? activePalette.accent : borderCol
                        }`,
                        background: isActive ? activePalette.accent : cardBg,
                        color: isActive ? '#FFFFFF' : textMuted,
                        borderRadius: 999,
                        padding: isCompact ? '3px 8px' : '4px 10px',
                        fontSize: 11,
                        fontWeight: 800,
                        cursor: isRollAnimating ? 'default' : 'pointer',
                      }}
                    >
                      {card.isBriefingCover ? 'solvX' : `#${card.rank}`}
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-label="Next story"
                  onClick={() => stepToIndex(activeIndex + 1, 1)}
                  disabled={isRollAnimating}
                  style={{
                    appearance: 'none',
                    border: `1px solid ${borderCol}`,
                    background: cardBg,
                    color: textPrimary,
                    borderRadius: 999,
                    width: isCompact ? 26 : 30,
                    height: isCompact ? 26 : 30,
                    fontSize: isCompact ? 13 : 14,
                    fontWeight: 700,
                    cursor: isRollAnimating ? 'default' : 'pointer',
                  }}
                >
                  ›
                </button>
              </div>
            </div>

            {/* Active Story Card */}
            {activeCard && (
              <section
                aria-live="polite"
                style={{
                  background: cardBg,
                  border: `1px solid ${borderCol}`,
                  borderLeft: `4px solid ${activePalette.accent}`,
                  borderRadius: isCompact ? 14 : 16,
                  padding: isCompact ? '12px 14px' : 'clamp(16px, 2.2vw, 24px)',
                  backdropFilter: 'blur(12px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  gap: isCompact ? 7 : 12,
                  minHeight: 0,
                  maxHeight: '100%',
                  overflowY: isCompact ? 'auto' : 'hidden',
                  boxShadow: isDark
                    ? '0 20px 45px rgba(0, 0, 0, 0.45)'
                    : '0 14px 32px rgba(15, 23, 42, 0.08)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontSize: isCompact ? 10 : 11,
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: isCompact ? '2px 8px' : '3px 9px',
                        borderRadius: 999,
                        background: activePalette.badgeBg,
                        color: activePalette.badgeText,
                      }}
                    >
                      {activeCard.isBriefingCover
                        ? 'BRIEFING'
                        : `#${activeCard.rank} · ${activeCard.storyType}`}
                    </span>
                    <span style={{ fontSize: isCompact ? 11 : 12, fontWeight: 600, color: textMuted }}>
                      {activeCard.source}
                    </span>
                  </div>
                </div>

                <h2
                  style={{
                    margin: 0,
                    fontSize: isCompact ? 16 : 'clamp(18px, 2.1vw, 24px)',
                    lineHeight: 1.2,
                    fontWeight: 800,
                    color: textPrimary,
                  }}
                >
                  {activeCard.title}
                </h2>

                {activeCard.beats.length > 0 && (
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 16,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: isCompact ? 3 : 5,
                      fontSize: isCompact ? 12.5 : 13.5,
                      lineHeight: 1.35,
                      color: isDark ? '#E2E8F0' : '#334155',
                    }}
                  >
                    {activeCard.beats.slice(0, isCompact ? 2 : 3).map((beat, idx) => (
                      <li key={idx}>{beat}</li>
                    ))}
                  </ul>
                )}

                {activeCard.soWhat && (
                  <p
                    style={{
                      margin: 0,
                      padding: isCompact ? '7px 10px' : '10px 12px',
                      borderRadius: 10,
                      background: isDark
                        ? 'rgba(255, 255, 255, 0.04)'
                        : 'rgba(15, 23, 42, 0.04)',
                      fontSize: isCompact ? 12 : 13,
                      lineHeight: 1.38,
                      color: textMuted,
                    }}
                  >
                    <strong style={{ color: textPrimary }}>So what? </strong>
                    {activeCard.soWhat}
                  </p>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginTop: isCompact ? 2 : 4,
                    flexShrink: 0,
                  }}
                >
                  <a
                    href={activeCard.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: isCompact ? '7px 12px' : '8px 14px',
                      borderRadius: 999,
                      background: activePalette.accent,
                      color: '#FFFFFF',
                      fontSize: isCompact ? 12 : 12.5,
                      fontWeight: 800,
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {activeCard.isBriefingCover ? 'Open solvX Briefing ↗' : 'Read story ↗'}
                  </a>
                  {!isCompact && (
                    <span style={{ fontSize: 11, color: textMuted }}>
                      Click die or press Space to roll
                    </span>
                  )}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: 12,
          flexShrink: 0,
        }}
      >
        <ShareBtn
          size={isCompact ? 'sm' : 'md'}
          tone={isDark ? 'light' : 'dark'}
          dialogTheme={isDark ? 'solvx' : 'light'}
          image="/solvx-og.png"
          title="solvX AI Briefing"
          description="Interactive 3D InfoDice for daily AI news from solvx.uk on Modern Flash."
        />
      </footer>
    </div>
  );
};
