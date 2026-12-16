import {
  useCallback,
  useEffect,
  useMemo,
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
import logoSvgUrl from './assets/logo-footer-optimised.svg';

const PRODUCT_FACE_ORDER: readonly CubeFaceId[] = [
  'front',
  'right',
  'top',
  'bottom',
  'left',
  'back',
];
import { BUDBUDDIES_PRODUCTS, type BudBuddiesProductCard } from './products';
import type { BudBuddiesProps } from './types';

interface Star {
  id: number;
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  duration: number;
  delay: number;
  gold: boolean;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  layer: 0 | 1 | 2;
  wobbleAmp: number;
  wobbleFreq: number;
  wobblePhase: number;
}

interface Sparkle {
  u: number;
  life: number;
  maxLife: number;
  size: number;
}

const PILE_BINS = 160;

const WORDMARK_SLICES: ReadonlyArray<{ id: string; x: number; width: number }> = [
  { id: 'b1', x: 55, width: 19 },
  { id: 'u1', x: 74, width: 14 },
  { id: 'd1', x: 88, width: 14 },
  { id: 'b2', x: 102, width: 15.5 },
  { id: 'u2', x: 117.5, width: 13.5 },
  { id: 'd2', x: 131, width: 14 },
  { id: 'd3', x: 145, width: 14 },
  { id: 'i', x: 159, width: 9 },
  { id: 'e', x: 168, width: 13.5 },
  { id: 's', x: 181.5, width: 13.5 },
];

/**
 * Returns the normalised top-edge Y coordinate (0..1 of logo height) for a given
 * normalised X coordinate u (0..1 of logo width) on the 195x55 BudBuddies SVG,
 * or null in the gap between the circular emblem and the wordmark.
 */
function getLogoSurfaceV(u: number): number | null {
  // Left circular emblem: cx=25.98/195=0.1332, cy=26.85/55=0.4882, rx=0.1239, ry=0.4395
  if (u >= 0.015 && u <= 0.252) {
    const dx = (u - 0.1332) / 0.1239;
    if (Math.abs(dx) <= 1) {
      return 0.4882 - 0.4395 * Math.sqrt(Math.max(0, 1 - dx * dx));
    }
  }

  // Right wordmark ("BudBuddies"): spans roughly u=0.295..0.985, top edge ~0.215
  if (u >= 0.295 && u <= 0.985) {
    // Gentle organic undulation across letter ascenders
    const undulation = Math.sin(u * 68) * 0.009 + Math.cos(u * 31) * 0.005;
    return 0.215 + undulation;
  }

  return null;
}

function getMaxPileHeight(u: number, logoHeight: number): number {
  const scale = Math.max(0.7, logoHeight / 95);
  if (u <= 0.26) {
    // Deeper drift on the emblem crown, tapering toward the sides
    const dx = Math.abs(u - 0.1332) / 0.1239;
    return Math.max(2.5, (11.5 - dx * 6.5) * scale);
  }
  // Soft snow cap across the top of the lettering
  const edgeFade = Math.min(1, (u - 0.295) / 0.04, (0.985 - u) / 0.04);
  return Math.max(2, (7.5 * edgeFade + 1.5) * scale);
}

interface BudBuddiesInnerProps extends BudBuddiesProps {
  onReplay: () => void;
}

const BudBuddiesInner: FC<BudBuddiesInnerProps> = ({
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
  const logoRef = useRef<SVGSVGElement | null>(null);
  const emblemRef = useRef<SVGGElement | null>(null);
  const letterRefs = useRef<Array<SVGGElement | null>>([]);
  const subtitleRef = useRef<SVGGElement | null>(null);
  const hollyRef = useRef<SVGSVGElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dieRef = useRef<DieStageHandle | null>(null);
  const reducedMotion = prefersReducedMotion();
  const [isRollAnimating, setIsRollAnimating] = useState(!reducedMotion);
  const [activeProduct, setActiveProduct] = useState<BudBuddiesProductCard>(
    BUDBUDDIES_PRODUCTS[0],
  );

  const triggerRoll = useCallback(() => {
    if (isRollAnimating) return;
    setIsRollAnimating(true);
    dieRef.current?.roll();
  }, [isRollAnimating]);

  const stepProduct = useCallback(
    (direction: 1 | -1) => {
      if (isRollAnimating) return;
      const currentIndex = BUDBUDDIES_PRODUCTS.findIndex(
        (p) => p.id === activeProduct.id,
      );
      const baseIndex = currentIndex >= 0 ? currentIndex : 0;
      const nextIndex =
        (baseIndex + direction + BUDBUDDIES_PRODUCTS.length) %
        BUDBUDDIES_PRODUCTS.length;
      const targetFace = PRODUCT_FACE_ORDER[nextIndex];
      setIsRollAnimating(true);
      dieRef.current?.rollToFace(targetFace, direction);
    },
    [activeProduct.id, isRollAnimating],
  );

  const handleRollComplete = useCallback((landedCard: InfoDiceCardItem) => {
    setIsRollAnimating(false);
    const matched = BUDBUDDIES_PRODUCTS.find((p) => p.id === landedCard.id);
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

  const stars = useMemo<readonly Star[]>(() => {
    const items: Star[] = [];
    for (let i = 0; i < 36; i += 1) {
      items.push({
        id: i,
        cx: ((i * 37 + 11) % 96) + 2,
        cy: ((i * 53 + 5) % 88) + 3,
        r: (i % 3) * 0.35 + 0.45,
        opacity: 0.2 + (i % 4) * 0.12,
        duration: 3.2 + (i % 5) * 1.1,
        delay: (i % 7) * 0.45,
        gold: i % 4 === 0,
      });
    }
    return items;
  }, []);

  // Intro choreography: emblem pop + staggered letter reveal + rolling dice entrance
  useEffect(() => {
    const logoEl = logoRef.current;
    const logoContainerEl = logoContainerRef.current;
    const emblemEl = emblemRef.current;
    const letters = letterRefs.current.filter(
      (el): el is SVGGElement => el !== null,
    );
    const subtitleEl = subtitleRef.current;
    const auraEl = auraRef.current;
    const hollyEl = hollyRef.current;
    const diceEl = diceContainerRef.current;
    const cardEl = cardRef.current;

    const s = Math.max(0.25, speed);

    if (reducedMotion || !logoEl || !logoContainerEl) return;

    const tl = gsap.timeline();

    if (auraEl) {
      tl.fromTo(
        auraEl,
        { opacity: 0, scale: 0.72 },
        { opacity: 1, scale: 1, duration: 1.4 / s, ease: 'power2.out' },
        0,
      );
    }

    if (emblemEl) {
      tl.fromTo(
        emblemEl,
        { opacity: 0, scale: 0.7, rotation: -10, transformOrigin: '26px 27px' },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.75 / s,
          ease: 'back.out(1.6)',
        },
        0.08 / s,
      );
    }

    if (letters.length > 0) {
      letters.forEach((el, idx) => {
        const slice = WORDMARK_SLICES[idx];
        const cx = slice ? slice.x + slice.width / 2 : 97.5;
        tl.fromTo(
          el,
          {
            opacity: 0,
            y: 10,
            scale: 0.82,
            rotation: -4,
            transformOrigin: `${cx}px 26px`,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.55 / s,
            ease: 'back.out(1.7)',
          },
          (0.28 + idx * 0.055) / s,
        );
      });
    }

    if (subtitleEl) {
      tl.fromTo(
        subtitleEl,
        { opacity: 0, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55 / s,
          ease: 'power2.out',
        },
        0.92 / s,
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
        0.82 / s,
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

  // Realistic snow & logo-top accumulation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const logo = logoRef.current;
    if (!canvas || !stage || !logo) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stageW = stage.clientWidth || 800;
    let stageH = stage.clientHeight || 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      stageW = stage.clientWidth || 800;
      stageH = stage.clientHeight || 600;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      canvas.style.width = `${stageW}px`;
      canvas.style.height = `${stageH}px`;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const pile = new Float32Array(PILE_BINS);
    const sparkles: Sparkle[] = [];

    // Seed initial light dusting for reduced-motion or smooth instant start
    if (reducedMotion) {
      for (let b = 0; b < PILE_BINS; b += 1) {
        const u = (b + 0.5) / PILE_BINS;
        if (getLogoSurfaceV(u) !== null) {
          pile[b] = getMaxPileHeight(u, logo.getBoundingClientRect().height || 95) * 0.72;
        }
      }
    }

    const createFlake = (randomY: boolean): Flake => {
      const roll = Math.random();
      const layer: 0 | 1 | 2 = roll < 0.42 ? 0 : roll < 0.84 ? 1 : 2;

      const r =
        layer === 0
          ? 0.9 + Math.random() * 1.1
          : layer === 1
            ? 1.7 + Math.random() * 1.6
            : 3.2 + Math.random() * 2.4;

      const vy =
        layer === 0
          ? 24 + Math.random() * 18
          : layer === 1
            ? 48 + Math.random() * 28
            : 78 + Math.random() * 38;

      const alpha =
        layer === 0
          ? 0.25 + Math.random() * 0.25
          : layer === 1
            ? 0.55 + Math.random() * 0.35
            : 0.45 + Math.random() * 0.35;

      return {
        x: Math.random() * stageW,
        y: randomY ? Math.random() * stageH : -12 - Math.random() * 40,
        r,
        vy,
        vx: (Math.random() - 0.5) * 10,
        alpha,
        layer,
        wobbleAmp: 8 + Math.random() * (layer === 0 ? 8 : 16),
        wobbleFreq: 0.7 + Math.random() * 1.1,
        wobblePhase: Math.random() * Math.PI * 2,
      };
    };

    const flakeCount = reducedMotion ? 45 : 165;
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => createFlake(true));

    const drawSnowCap = (
      logoLeft: number,
      logoTop: number,
      logoW: number,
      logoH: number,
    ) => {
      const segments: Array<{ startBin: number; endBin: number }> = [];
      let segStart: number | null = null;

      for (let b = 0; b < PILE_BINS; b += 1) {
        const u = (b + 0.5) / PILE_BINS;
        const v = getLogoSurfaceV(u);
        if (v !== null && pile[b] > 0.25) {
          if (segStart === null) segStart = b;
        } else if (segStart !== null) {
          segments.push({ startBin: segStart, endBin: b - 1 });
          segStart = null;
        }
      }
      if (segStart !== null) {
        segments.push({ startBin: segStart, endBin: PILE_BINS - 1 });
      }

      for (const seg of segments) {
        if (seg.endBin - seg.startBin < 2) continue;

        ctx.save();
        ctx.beginPath();

        // Top snow ridge from left to right
        const firstU = (seg.startBin + 0.5) / PILE_BINS;
        const firstV = getLogoSurfaceV(firstU) ?? 0.22;
        ctx.moveTo(
          logoLeft + firstU * logoW,
          logoTop + firstV * logoH - pile[seg.startBin],
        );

        for (let b = seg.startBin + 1; b <= seg.endBin; b += 1) {
          const u = (b + 0.5) / PILE_BINS;
          const v = getLogoSurfaceV(u) ?? 0.22;
          const x = logoLeft + u * logoW;
          const y = logoTop + v * logoH - pile[b];
          ctx.lineTo(x, y);
        }

        // Bottom edge hugging the logo surface from right to left
        for (let b = seg.endBin; b >= seg.startBin; b -= 1) {
          const u = (b + 0.5) / PILE_BINS;
          const v = getLogoSurfaceV(u) ?? 0.22;
          const x = logoLeft + u * logoW;
          const y = logoTop + v * logoH + 2.2;
          ctx.lineTo(x, y);
        }

        ctx.closePath();

        const capGrad = ctx.createLinearGradient(
          0,
          logoTop,
          0,
          logoTop + logoH * 0.35,
        );
        capGrad.addColorStop(0, '#FFFFFF');
        capGrad.addColorStop(0.65, '#EAF2FC');
        capGrad.addColorStop(1, '#BDD0E8');

        ctx.shadowColor = 'rgba(19, 8, 25, 0.38)';
        ctx.shadowBlur = 5;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = capGrad;
        ctx.fill();
        ctx.restore();
      }
    };

    const drawFrame = (elapsedSec: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, stageW, stageH);

      const stageRect = stage.getBoundingClientRect();
      const logoRect = logo.getBoundingClientRect();
      const logoLeft = logoRect.left - stageRect.left;
      const logoTop = logoRect.top - stageRect.top;
      const logoW = logoRect.width;
      const logoH = logoRect.height;

      // 1. Background & midground snowflakes
      for (const f of flakes) {
        if (f.layer === 2) continue;
        ctx.save();
        ctx.globalAlpha = f.alpha;
        if (f.layer === 0) {
          ctx.fillStyle = '#F2F6FF';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
          grad.addColorStop(0.55, 'rgba(236, 244, 255, 0.72)');
          grad.addColorStop(1, 'rgba(236, 244, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Settled snow cap on top of the logo
      if (logoW > 0 && logoH > 0) {
        drawSnowCap(logoLeft, logoTop, logoW, logoH);

        // Sparkles on settled snow
        for (const sp of sparkles) {
          const v = getLogoSurfaceV(sp.u);
          if (v === null) continue;
          const bin = Math.min(PILE_BINS - 1, Math.max(0, Math.floor(sp.u * PILE_BINS)));
          const sx = logoLeft + sp.u * logoW;
          const sy = logoTop + v * logoH - pile[bin] * 0.7;
          const t = Math.sin((sp.life / sp.maxLife) * Math.PI);
          ctx.save();
          ctx.globalAlpha = t * 0.9;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(sx, sy, sp.size * t, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Foreground soft-bokeh snowflakes
      for (const f of flakes) {
        if (f.layer !== 2) continue;
        ctx.save();
        ctx.globalAlpha = f.alpha;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        grad.addColorStop(0.45, 'rgba(238, 245, 255, 0.45)');
        grad.addColorStop(1, 'rgba(238, 245, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Subtle ambient shimmer on elapsedSec for reducedMotion static draw
      void elapsedSec;
    };

    if (reducedMotion) {
      // Wait one frame for layout to settle, then draw static snow
      const raf = requestAnimationFrame(() => drawFrame(0));
      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      };
    }

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000) * Math.max(0.25, speed);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Gentle multi-frequency winter wind
      const wind =
        Math.sin(elapsed * 0.28) * 14 + Math.cos(elapsed * 0.67) * 7 + 4;

      const stageRect = stage.getBoundingClientRect();
      const logoRect = logo.getBoundingClientRect();
      const logoLeft = logoRect.left - stageRect.left;
      const logoTop = logoRect.top - stageRect.top;
      const logoW = logoRect.width;
      const logoH = logoRect.height;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        const windFactor = f.layer === 0 ? 0.5 : f.layer === 1 ? 1.0 : 1.35;
        const wobble =
          Math.sin(elapsed * f.wobbleFreq + f.wobblePhase) * f.wobbleAmp;

        f.x += (f.vx + wind * windFactor + wobble) * dt;
        f.y += f.vy * dt;

        // Horizontal wrap
        if (f.x < -12) f.x = stageW + 12;
        if (f.x > stageW + 12) f.x = -12;

        // Check collision with top of logo once the staggered reveal lands
        if (elapsed > 0.7 / Math.max(0.25, speed) && f.layer <= 1 && logoW > 0 && logoH > 0) {
          const u = (f.x - logoLeft) / logoW;
          if (u >= 0.015 && u <= 0.985) {
            const surfaceV = getLogoSurfaceV(u);
            if (surfaceV !== null) {
              const bin = Math.min(
                PILE_BINS - 1,
                Math.max(0, Math.floor(u * PILE_BINS)),
              );
              const surfaceY = logoTop + surfaceV * logoH - pile[bin];
              if (f.y >= surfaceY - 1 && f.y <= surfaceY + 11) {
                const maxH = getMaxPileHeight(u, logoH);
                if (pile[bin] < maxH) {
                  const deposit = f.layer === 1 ? 0.62 : 0.34;
                  pile[bin] = Math.min(maxH, pile[bin] + deposit);
                  if (bin > 0 && getLogoSurfaceV((bin - 0.5) / PILE_BINS) !== null) {
                    pile[bin - 1] = Math.min(
                      getMaxPileHeight((bin - 0.5) / PILE_BINS, logoH),
                      pile[bin - 1] + deposit * 0.45,
                    );
                  }
                  if (
                    bin < PILE_BINS - 1 &&
                    getLogoSurfaceV((bin + 1.5) / PILE_BINS) !== null
                  ) {
                    pile[bin + 1] = Math.min(
                      getMaxPileHeight((bin + 1.5) / PILE_BINS, logoH),
                      pile[bin + 1] + deposit * 0.45,
                    );
                  }

                  if (sparkles.length < 18 && Math.random() < 0.25) {
                    sparkles.push({
                      u,
                      life: 0,
                      maxLife: 0.7 + Math.random() * 0.6,
                      size: 1.4 + Math.random() * 1.4,
                    });
                  }

                  flakes[i] = createFlake(false);
                  continue;
                }
              }
            }
          }
        }

        if (f.y > stageH + 14) {
          flakes[i] = createFlake(false);
        }
      }

      // Gentle lateral smoothing pass so snow drifts stay rounded
      for (let b = 1; b < PILE_BINS - 1; b += 1) {
        const u = (b + 0.5) / PILE_BINS;
        if (
          getLogoSurfaceV(u) !== null &&
          getLogoSurfaceV((b - 0.5) / PILE_BINS) !== null &&
          getLogoSurfaceV((b + 1.5) / PILE_BINS) !== null
        ) {
          const avg = (pile[b - 1] + pile[b] * 4 + pile[b + 1]) / 6;
          pile[b] += (avg - pile[b]) * 0.08;
        }
      }

      // Update sparkles
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        sparkles[i].life += dt;
        if (sparkles[i].life >= sparkles[i].maxLife) {
          sparkles.splice(i, 1);
        }
      }

      drawFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [speed, reducedMotion]);

  return (
    <div
      ref={stageRef}
      className={`flash-budbuddies ${className}`.trim()}
      data-movieclip="budbuddies"
      role="region"
      aria-label="BudBuddies Christmas Card"
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse at 50% 38%, #472154 0%, #24122D 52%, #110617 100%)',
        color: '#F8ECC3',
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
        @keyframes budbuddies-star-twinkle {
          0%, 100% { opacity: 0.22; transform: scale(0.9); }
          50% { opacity: 0.95; transform: scale(1.18); }
        }
        @keyframes budbuddies-aura-breathe {
          0%, 100% { opacity: 0.72; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.06); }
        }
        .budbuddies-star {
          transform-box: fill-box;
          transform-origin: center;
          animation-name: budbuddies-star-twinkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .budbuddies-aura {
          animation: budbuddies-aura-breathe 5.5s ease-in-out infinite;
        }
        .budbuddies-panel-btn,
        .budbuddies-cta-btn,
        .budbuddies-nav-btn {
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 180ms ease,
            border-color 180ms ease,
            background 180ms ease;
        }
        @media (hover: hover) and (pointer: fine) {
          .budbuddies-panel-btn:hover {
            transform: translateY(-2px);
            border-color: rgba(255, 203, 7, 0.58) !important;
            background: linear-gradient(155deg, rgba(64, 32, 80, 0.94) 0%, rgba(33, 15, 44, 0.96) 100%) !important;
            box-shadow: 0 20px 44px rgba(10, 4, 14, 0.72), 0 0 0 1px rgba(255, 203, 7, 0.22) !important;
          }
          .budbuddies-cta-btn:hover {
            transform: translateY(-2px);
            background: #FFD633 !important;
            box-shadow: 0 10px 24px rgba(255, 203, 7, 0.44) !important;
          }
          .budbuddies-nav-btn:hover {
            transform: scale(1.07);
            border-color: rgba(255, 203, 7, 0.58) !important;
            background: rgba(66, 33, 84, 0.9) !important;
            box-shadow: 0 10px 24px rgba(10, 4, 14, 0.6) !important;
          }
        }
        .budbuddies-panel-btn:active {
          transform: translateY(0) scale(0.99);
        }
        .budbuddies-cta-btn:active {
          transform: translateY(0) scale(0.98);
        }
        .budbuddies-nav-btn:active {
          transform: scale(0.96);
        }
      `}</style>

      {/* Twinkling Christmas starlight sky */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        {stars.map((star) => (
          <circle
            key={star.id}
            className={reducedMotion ? undefined : 'budbuddies-star'}
            cx={star.cx}
            cy={star.cy}
            r={star.r * 0.25}
            fill={star.gold ? '#FFCB07' : '#F8ECC3'}
            opacity={star.opacity}
            style={
              reducedMotion
                ? undefined
                : {
                    animationDuration: `${star.duration}s`,
                    animationDelay: `${star.delay}s`,
                  }
            }
          />
        ))}
      </svg>

      {/* Warm festive radial glow behind the logo */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className={reducedMotion ? undefined : 'budbuddies-aura'}
        style={{
          position: 'absolute',
          left: '50%',
          top: '48%',
          transform: 'translate(-50%, -50%)',
          width: 'min(620px, 95vw)',
          height: 'min(340px, 55vh)',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(255, 203, 7, 0.16) 0%, rgba(168, 56, 94, 0.14) 42%, rgba(19, 8, 25, 0) 74%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Centered BudBuddies logo + festive holly (click to replay) */}
      <div
        ref={logoContainerRef}
        role="button"
        tabIndex={0}
        aria-label="Replay BudBuddies intro animation"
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
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          cursor: 'pointer',
        }}
      >
        <svg
          ref={hollyRef}
          viewBox="0 0 120 110"
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 'clamp(-52px, -8vw, -32px)',
            top: 'clamp(-16px, -2.5vw, -6px)',
            width: 'clamp(54px, 11.5vw, 78px)',
            height: 'auto',
            zIndex: 4,
            pointerEvents: 'none',
            transform: 'rotate(-85deg)',
            filter: 'drop-shadow(0 8px 14px rgba(8, 2, 12, 0.6))',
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
        <svg
          ref={logoRef}
          viewBox="0 0 195 55"
          role="img"
          aria-label="BudBuddies"
          style={{
            position: 'relative',
            zIndex: 2,
            width: 'min(360px, 74vw)',
            height: 'auto',
            maxHeight: '14dvh',
            display: 'block',
            overflow: 'visible',
            filter: 'drop-shadow(0 10px 24px rgba(10, 4, 14, 0.55))',
          }}
        >
          <defs>
            <clipPath id="budbuddies-clip-emblem">
              <rect x="0" y="0" width="55" height="55" />
            </clipPath>
            {WORDMARK_SLICES.map((slice) => (
              <clipPath key={slice.id} id={`budbuddies-clip-${slice.id}`}>
                <rect x={slice.x} y="0" width={slice.width} height="38.5" />
              </clipPath>
            ))}
            <clipPath id="budbuddies-clip-subtitle">
              <rect x="55" y="38.5" width="140" height="16.5" />
            </clipPath>
          </defs>

          <g ref={emblemRef} clipPath="url(#budbuddies-clip-emblem)">
            <image href={logoSvgUrl} width="195" height="55" />
          </g>

          {WORDMARK_SLICES.map((slice, idx) => (
            <g
              key={slice.id}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              clipPath={`url(#budbuddies-clip-${slice.id})`}
            >
              <image href={logoSvgUrl} width="195" height="55" />
            </g>
          ))}

          <g ref={subtitleRef} clipPath="url(#budbuddies-clip-subtitle)">
            <image href={logoSvgUrl} width="195" height="55" />
          </g>
        </svg>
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
            className="budbuddies-nav-btn"
            aria-label="Previous product"
            title="Previous product"
            onClick={() => stepProduct(-1)}
            style={{
              flexShrink: 0,
              width: 'clamp(36px, 5vw, 44px)',
              height: 'clamp(36px, 5vw, 44px)',
              borderRadius: '999px',
              border: '1px solid rgba(138, 106, 173, 0.45)',
              background: 'rgba(49, 24, 62, 0.72)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: '#F8ECC3',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(10, 4, 14, 0.45)',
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
          mode="dark"
          autoSpin={false}
          draggable={false}
          isRolling={isRollAnimating}
          speed={speed}
          size="clamp(185px, 32dvh, 290px)"
          cards={BUDBUDDIES_PRODUCTS}
          onDieClick={triggerRoll}
          onRollComplete={handleRollComplete}
        />
        {!isRollAnimating && (
          <button
            type="button"
            className="budbuddies-nav-btn"
            aria-label="Next product"
            title="Next product"
            onClick={() => stepProduct(1)}
            style={{
              flexShrink: 0,
              width: 'clamp(36px, 5vw, 44px)',
              height: 'clamp(36px, 5vw, 44px)',
              borderRadius: '999px',
              border: '1px solid rgba(138, 106, 173, 0.45)',
              background: 'rgba(49, 24, 62, 0.72)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: '#F8ECC3',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(10, 4, 14, 0.45)',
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
          maxWidth: 'min(400px, 86vw)',
          height: 'clamp(248px, 34dvh, 312px)',
          marginTop: 'clamp(-32px, -4.2vh, -16px)',
          marginBottom: 'clamp(12px, 2.2vh, 22px)',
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
            className={isRollAnimating ? undefined : 'budbuddies-panel-btn'}
            style={{
              width: '100%',
              minHeight: isRollAnimating ? 0 : 'clamp(170px, 23dvh, 220px)',
              maxHeight: '100%',
              overflow: 'hidden',
              background: isRollAnimating
                ? 'transparent'
                : 'linear-gradient(155deg, rgba(49, 24, 62, 0.88) 0%, rgba(25, 11, 33, 0.92) 100%)',
              backdropFilter: isRollAnimating ? 'none' : 'blur(12px)',
              WebkitBackdropFilter: isRollAnimating ? 'none' : 'blur(12px)',
              border: isRollAnimating
                ? '1px solid transparent'
                : '1px solid rgba(138, 106, 173, 0.36)',
              borderRadius: '18px',
              padding: 0,
              boxShadow: isRollAnimating ? 'none' : '0 16px 36px rgba(10, 4, 14, 0.55)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
            }}
          >
          {!isRollAnimating && (
            <a
              href={activeProduct.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${activeProduct.title} - ${activeProduct.ctaLabel}`}
              style={{
                width: '100%',
                minHeight: 'clamp(170px, 23dvh, 220px)',
                minWidth: 0,
                padding: 'clamp(16px, 2.5vh, 24px) clamp(16px, 3vw, 24px)',
                boxSizing: 'border-box',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 'clamp(6px, 1.2vh, 12px)',
                textDecoration: 'none',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
          <div
            style={{
              fontSize: 'clamp(13px, 1.9vw, 16px)',
              fontWeight: 700,
              color: '#F8ECC3',
              lineHeight: 1.25,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {activeProduct.title}
          </div>
          <div
            style={{
              width: '100%',
              fontSize: 'clamp(11px, 1.4vw, 12px)',
              color: '#C4B2D9',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {activeProduct.subheader}
          </div>
          <div
            style={{
              fontSize: 'clamp(11px, 1.4vw, 12.5px)',
              color: '#D9CBE8',
              lineHeight: 1.38,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {activeProduct.body}
          </div>
            </a>
          )}
          </div>
        </div>

        {!isRollAnimating && (
          <div
            style={{
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#FFCB07',
                background: 'rgba(255, 203, 7, 0.14)',
                border: '1px solid rgba(255, 203, 7, 0.35)',
                borderRadius: '999px',
                padding: '2px 8px',
              }}
            >
              {activeProduct.wLabel}
            </span>
            <a
              className="budbuddies-cta-btn"
              href={activeProduct.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flexShrink: 0,
              alignSelf: 'center',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: 'clamp(8px, 1.4vh, 10px) clamp(14px, 2.4vw, 18px)',
              borderRadius: '12px',
              background: '#FFCB07',
              color: '#1B0B24',
              fontSize: 'clamp(12px, 1.5vw, 13px)',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 6px 16px rgba(255, 203, 7, 0.28)',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{activeProduct.ctaLabel}</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
          </div>
        )}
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
          tone="light"
          title="BudBuddies Christmas Card"
          description="Interactive 3D BudBuddies Christmas Card built with Modern Flash."
          image="/budbuddies-og.png"
          dialogTheme="budbuddies"
        />
      </div>

      {/* Realistic multi-layered snow + settled snow cap canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />
    </div>
  );
};

export const BudBuddies: FC<BudBuddiesProps> = (props) => {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <BudBuddiesInner
      key={replayKey}
      {...props}
      onReplay={() => setReplayKey((prev) => prev + 1)}
    />
  );
};

export default BudBuddies;
