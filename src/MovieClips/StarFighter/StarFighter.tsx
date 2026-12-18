import { useState, useEffect, useRef, useCallback, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { playLaserShootSound, playExplosionSound } from '../../Sound/fighterAudio';
import { STARFIGHTER_FLASH_PATH, FLASH_RAYS } from './constants';
import { EarthInvasionBackdrop } from './EarthInvasionBackdrop';
import { EnemyCraft, type EnemyCraftType } from './EnemyCraft';
import { ComicExplosion } from './ComicExplosion';

interface ExplosionInstance {
  id: number;
  worldX: number;
  worldY: number;
  z: number;
  progress: number;
  seed: number;
}

interface EnemyInstance {
  id: number;
  type: EnemyCraftType;
  worldX: number;
  worldY: number;
  z: number;
  speed: number;
  driftPhase: number;
  driftAmp: number;
  hp: number;
  hitFlashUntil: number;
}

const ENEMY_TYPES: EnemyCraftType[] = ['tie', 'xwing', 'raider'];
const MAX_ENEMIES = 3;

function createEnemy(id: number, initialZ = 0.08): EnemyInstance {
  const type = ENEMY_TYPES[id % ENEMY_TYPES.length];
  return {
    id,
    type,
    worldX: (Math.random() - 0.5) * 400,
    worldY: (Math.random() - 0.5) * 180 - 20,
    z: initialZ,
    speed: 0.14 + Math.random() * 0.1,
    driftPhase: Math.random() * Math.PI * 2,
    driftAmp: 18 + Math.random() * 24,
    hp: type === 'xwing' ? 2 : 1,
    hitFlashUntil: 0,
  };
}

function projectEnemy(enemy: EnemyInstance, cam: { x: number; y: number }) {
  const perspective = 0.45 + enemy.z * 0.75;
  const swayX = Math.sin(enemy.driftPhase) * enemy.driftAmp;
  const swayY = Math.cos(enemy.driftPhase * 0.7) * (enemy.driftAmp * 0.35);
  const screenX = 320 + (enemy.worldX + swayX - cam.x) * perspective;
  const screenY = 165 + (enemy.worldY + swayY - cam.y) * perspective;
  const scale = 0.16 + Math.pow(enemy.z, 1.55) * 1.15;
  const bank = Math.cos(enemy.driftPhase) * 14;
  const opacity =
    enemy.z < 0.12
      ? enemy.z / 0.12
      : enemy.z > 0.96
        ? Math.max(0, (1.08 - enemy.z) / 0.12)
        : 1;
  const hitRadius = Math.max(18, 28 * scale);
  return { screenX, screenY, scale, bank, opacity, hitRadius };
}

export interface StarFighterProps {
  width?: string | number;
  height?: string | number;
  color?: string;
  className?: string;
  style?: CSSProperties;
  showLogo?: boolean;
}

export type MacromediaProps = StarFighterProps;

export function StarFighter({
  width = '100%',
  height = '100%',
  color = '#99F6E4',
  className,
  style,
  showLogo = false,
}: StarFighterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [keys, setKeys] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
    space: false,
  });
  const [hovered, setHovered] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
    space: false,
  });
  const [laserActive, setLaserActive] = useState(false);
  const fireTimeoutRef = useRef<number | null>(null);
  const keysRef = useRef(keys);
  keysRef.current = keys;

  const nextEnemyIdRef = useRef(4);
  const cameraRef = useRef({ x: 0, y: 0 });
  const camVelRef = useRef({ vx: 0, vy: 0 });
  const [camera, setCamera] = useState({ x: 0, y: 0 });
  const [enemies, setEnemies] = useState<EnemyInstance[]>(() => [
    createEnemy(1, 0.18),
    createEnemy(2, 0.42),
    createEnemy(3, 0.66),
  ]);
  const enemiesRef = useRef(enemies);
  enemiesRef.current = enemies;

  const [hitMarker, setHitMarker] = useState<{ x: number; y: number } | null>(null);
  const hitMarkerTimeoutRef = useRef<number | null>(null);
  const [explosions, setExplosions] = useState<ExplosionInstance[]>([]);
  const nextExplosionIdRef = useRef(1);

  // Enemy approach & first-person camera pan loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const k = keysRef.current;
      const inputX = (k.right ? 1 : 0) - (k.left ? 1 : 0);
      const inputY = (k.down ? 1 : 0) - (k.up ? 1 : 0);

      // Smooth velocity integration across a wide sky (holds heading when keys release)
      const accel = 780;
      const maxSpeedX = 280;
      const maxSpeedY = 190;
      const damping = Math.exp(-8 * dt);

      camVelRef.current.vx =
        inputX !== 0
          ? Math.max(-maxSpeedX, Math.min(maxSpeedX, camVelRef.current.vx + inputX * accel * dt))
          : camVelRef.current.vx * damping;
      camVelRef.current.vy =
        inputY !== 0
          ? Math.max(-maxSpeedY, Math.min(maxSpeedY, camVelRef.current.vy + inputY * accel * dt))
          : camVelRef.current.vy * damping;

      cameraRef.current.x = Math.max(-240, Math.min(240, cameraRef.current.x + camVelRef.current.vx * dt));
      cameraRef.current.y = Math.max(-120, Math.min(120, cameraRef.current.y + camVelRef.current.vy * dt));
      setCamera({ x: cameraRef.current.x, y: cameraRef.current.y });

      if (containerRef.current) {
        const cx = cameraRef.current.x;
        const cy = cameraRef.current.y;
        const farEl = containerRef.current.querySelector('[data-part="backdrop-far"]');
        const midEl = containerRef.current.querySelector('[data-part="backdrop-mid"]');
        const nearEl = containerRef.current.querySelector('[data-part="backdrop-near"]');
        if (farEl) gsap.set(farEl, { x: -cx * 0.16, y: -cy * 0.12 });
        if (midEl) gsap.set(midEl, { x: -cx * 0.36, y: -cy * 0.24, rotation: inputX * -1.4, transformOrigin: '50% 80%' });
        if (nearEl) gsap.set(nearEl, { x: -cx * 0.55, y: -cy * 0.35 });
      }

      setEnemies((prev) => {
        const updated = prev
          .map((e) => ({
            ...e,
            z: e.z + e.speed * dt,
            driftPhase: e.driftPhase + dt * 1.4,
          }))
          .filter((e) => e.z < 1.08);

        while (updated.length < MAX_ENEMIES) {
          const id = nextEnemyIdRef.current++;
          updated.push(createEnemy(id, 0.06 + Math.random() * 0.06));
        }
        return updated;
      });

      setExplosions((prev) =>
        prev.length === 0
          ? prev
          : prev
              .map((ex) => ({ ...ex, progress: ex.progress + dt / 0.72 }))
              .filter((ex) => ex.progress < 1)
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Weapon fire trigger: shoots twin laser cannons towards the reticle crosshair & checks hits
  const handleFire = useCallback(() => {
    playLaserShootSound();
    setLaserActive(true);

    const k = keysRef.current;
    const aimX = 320 + (k.left && !k.right ? -26 : k.right && !k.left ? 26 : 0);
    const aimY = 180 + (k.up && !k.down ? -18 : k.down && !k.up ? 18 : 0);
    const cam = cameraRef.current;
    const now = performance.now();

    // Find closest enemy within the reticle lock-on cone
    let hitTarget: { enemy: EnemyInstance; x: number; y: number } | null = null;
    let bestDist = Infinity;

    for (const enemy of enemiesRef.current) {
      const proj = projectEnemy(enemy, cam);
      const dist = Math.hypot(proj.screenX - aimX, proj.screenY - aimY);
      if (dist <= proj.hitRadius + 14 && dist < bestDist) {
        bestDist = dist;
        hitTarget = { enemy, x: proj.screenX, y: proj.screenY };
      }
    }

    if (hitTarget) {
      const { enemy: targetEnemy, x: targetX, y: targetY } = hitTarget;
      setHitMarker({ x: targetX, y: targetY });
      if (hitMarkerTimeoutRef.current) window.clearTimeout(hitMarkerTimeoutRef.current);
      hitMarkerTimeoutRef.current = window.setTimeout(() => setHitMarker(null), 160);

      const isKill = targetEnemy.hp - 1 <= 0;

      setEnemies((prev) =>
        prev.flatMap((e) => {
          if (e.id !== targetEnemy.id) return [e];
          const nextHp = e.hp - 1;
          if (nextHp <= 0) return [];
          return [{ ...e, hp: nextHp, hitFlashUntil: now + 130 }];
        })
      );

      if (isKill) {
        const swayX = Math.sin(targetEnemy.driftPhase) * targetEnemy.driftAmp;
        const swayY = Math.cos(targetEnemy.driftPhase * 0.7) * (targetEnemy.driftAmp * 0.35);
        const exId = nextExplosionIdRef.current++;

        setExplosions((prev) => [
          ...prev,
          {
            id: exId,
            worldX: targetEnemy.worldX + swayX,
            worldY: targetEnemy.worldY + swayY,
            z: targetEnemy.z,
            progress: 0,
            seed: targetEnemy.id * 17 + exId,
          },
        ]);

        playExplosionSound((targetX - 320) / 320);

        if (containerRef.current) {
          const hudEl = containerRef.current.querySelector('[data-part="hud-assembly"]');
          if (hudEl) {
            gsap.fromTo(
              hudEl,
              { x: (Math.random() > 0.5 ? 1 : -1) * 5, y: -4 },
              { x: 0, y: 0, duration: 0.28, ease: 'elastic.out(1, 0.4)' }
            );
          }
        }
      }
    }

    if (containerRef.current) {
      const bracketLeft = containerRef.current.querySelector('[data-part="bracket-left"]');
      const bracketRight = containerRef.current.querySelector('[data-part="bracket-right"]');

      if (bracketLeft && bracketRight) {
        gsap.fromTo(
          [bracketLeft, bracketRight],
          { scale: 0.78, transformOrigin: '50% 50%' },
          { scale: 1, transformOrigin: '50% 50%', duration: 0.22, ease: 'back.out(2.5)' }
        );
      }
    }

    if (fireTimeoutRef.current) window.clearTimeout(fireTimeoutRef.current);
    fireTimeoutRef.current = window.setTimeout(() => {
      setLaserActive(false);
    }, 150);
  }, []);

  // Global keyboard input listener for Arrow keys, WASD, and Spacebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setKeys((k) => ({ ...k, space: true }));
        handleFire();
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        setKeys((k) => ({ ...k, up: true }));
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        setKeys((k) => ({ ...k, down: true }));
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        setKeys((k) => ({ ...k, left: true }));
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        setKeys((k) => ({ ...k, right: true }));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setKeys((k) => ({ ...k, space: false }));
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        setKeys((k) => ({ ...k, up: false }));
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        setKeys((k) => ({ ...k, down: false }));
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        setKeys((k) => ({ ...k, left: false }));
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        setKeys((k) => ({ ...k, right: false }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleFire]);

  // Real-time interactive flight response: reticle banking, pitch ladder, and telemetry updates
  useEffect(() => {
    if (!containerRef.current) return;
    const reticleEl = containerRef.current.querySelector('[data-part="reticle"]');
    const pitchLadderEl = containerRef.current.querySelector('[data-part="pitch-ladder"]');

    const telemetryPitch = containerRef.current.querySelector('[data-part="telemetry-pitch"]');
    const telemetryAzimuth = containerRef.current.querySelector('[data-part="telemetry-azimuth"]');
    const telemetryVelocity = containerRef.current.querySelector('[data-part="telemetry-velocity"]');
    const telemetryGforce = containerRef.current.querySelector('[data-part="telemetry-gforce"]');

    let targetX = 0;
    let targetRot = 0;

    if (keys.left && !keys.right) {
      targetX = -26;
      targetRot = -7.5;
      if (telemetryAzimuth) telemetryAzimuth.textContent = 'AZM -018.5° // VEC: L-BANK';
    } else if (keys.right && !keys.left) {
      targetX = 26;
      targetRot = 7.5;
      if (telemetryAzimuth) telemetryAzimuth.textContent = 'AZM +018.5° // VEC: R-BANK';
    } else {
      if (telemetryAzimuth) telemetryAzimuth.textContent = 'AZM +000.0° // VEC: HOLD';
    }

    let targetY = 0;
    let ladderShiftY = 0;

    if (keys.up && !keys.down) {
      targetY = -18;
      ladderShiftY = 16;
      if (telemetryPitch) telemetryPitch.textContent = 'PCH +10.0° // ELEV: CLMB';
    } else if (keys.down && !keys.up) {
      targetY = 18;
      ladderShiftY = -16;
      if (telemetryPitch) telemetryPitch.textContent = 'PCH -10.0° // ELEV: DIVE';
    } else {
      if (telemetryPitch) telemetryPitch.textContent = 'PCH +00.0° // ELEV: LVL';
    }

    const isSteering = keys.left || keys.right || keys.up || keys.down;
    if (telemetryVelocity) {
      telemetryVelocity.textContent = isSteering ? 'VEL 0.65c // THR 45%' : 'VEL 0.00c // THR 0%';
    }
    if (telemetryGforce) {
      telemetryGforce.textContent = isSteering ? 'ACC +1.4G' : 'ACC +0.0G';
    }

    if (reticleEl) {
      gsap.to(reticleEl, {
        x: targetX,
        y: targetY,
        rotation: targetRot,
        transformOrigin: '50% 50%',
        duration: isSteering ? 0.22 : 0.35,
        ease: isSteering ? 'power2.out' : 'sine.out',
      });
    }

    if (pitchLadderEl) {
      gsap.to(pitchLadderEl, {
        y: ladderShiftY,
        transformOrigin: '50% 50%',
        duration: isSteering ? 0.22 : 0.35,
        ease: isSteering ? 'power2.out' : 'sine.out',
      });
    }
  }, [keys]);

  // Initialise reticle at dead-center rest coordinates on mount
  useEffect(() => {
    if (!containerRef.current) return;
    const reticleEl = containerRef.current.querySelector('[data-part="reticle"]');
    if (reticleEl) {
      gsap.set(reticleEl, {
        scale: 1,
        transformOrigin: '50% 50%',
        x: 0,
        y: 0,
        rotation: 0,
      });
    }
  }, []);

  // Directional button dynamic styling helper
  const getDirectionBtnStyle = (dir: 'up' | 'down' | 'left' | 'right'): CSSProperties => {
    const isPressed = keys[dir];
    const isHover = hovered[dir];

    return {
      pointerEvents: 'auto',
      minWidth: dir === 'up' || dir === 'down' ? 56 : 44,
      minHeight: 32,
      padding: '4px 8px',
      fontFamily: 'inherit',
      fontSize: '10px',
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: isPressed || isHover ? '#ffffff' : '#94a3b8',
      backgroundColor: isPressed
        ? '#15868F'
        : isHover
          ? 'rgba(30, 41, 59, 0.95)'
          : 'rgba(15, 23, 42, 0.85)',
      border: isPressed
        ? '2px solid #38bdf8'
        : isHover
          ? '2px solid #4C979C'
          : '2px solid #334155',
      boxShadow: isPressed
        ? '0 0 10px rgba(56, 189, 248, 0.7), inset 1px 1px 2px rgba(0,0,0,0.5)'
        : isHover
          ? '0 0 6px rgba(76, 151, 156, 0.4)'
          : '2px 2px 0px 0px #1e293b',
      transform: isPressed ? 'scale(0.92)' : 'scale(1)',
      borderRadius: 4,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      userSelect: 'none',
      transition: 'background-color 0.08s, border-color 0.08s, box-shadow 0.08s, transform 0.08s',
    };
  };

  return (
    <div
      ref={containerRef}
      className={className}
      data-movieclip="starfighter"
      style={{
        position: 'relative',
        width,
        height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        overflow: 'hidden',
        background: '#19615E',
        ...style,
      }}
    >
      {/* 1. EARTH INVASION PARALLAX BACKDROP & COCKPIT VIGNETTE (FULL-BLEED COVER LAYER) */}
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <defs>
          {/* Teal atmospheric Earth sky gradient */}
          <linearGradient id="earthSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#144D4B" />
            <stop offset="55%" stopColor="#247B76" />
            <stop offset="100%" stopColor="#4EA79B" />
          </linearGradient>

          {/* Warm jade-mint horizon haze */}
          <radialGradient id="horizonGlow" cx="50%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#85D7C6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#4EA79B" stopOpacity="0" />
          </radialGradient>

          {/* Subtle glow for the monolithic KI tower emblem */}
          <filter id="kiEmblemGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Cockpit canopy edge vignette */}
          <radialGradient id="cockpitVignette" cx="50%" cy="50%" r="68%">
            <stop offset="0%" stopColor="#0D3B39" stopOpacity="0" />
            <stop offset="72%" stopColor="#072221" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#031212" stopOpacity="0.78" />
          </radialGradient>
        </defs>

        <EarthInvasionBackdrop />

        {/* Full-bleed cockpit canopy vignette */}
        <rect
          x="-640"
          y="-140"
          width="2560"
          height="640"
          fill="url(#cockpitVignette)"
          pointerEvents="none"
        />
      </svg>

      {/* 2. RESPONSIVE COCKPIT HUD RETICLE & DYNAMIC TELEMETRY GAME FRAME (UNIFORM FIT) */}
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid meet"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          overflow: 'visible',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 1px 2px rgba(3, 20, 20, 0.85))',
        }}
        aria-label="Starfighter Cockpit HUD & Dynamic Telemetry"
      >
        <defs>
          {/* Clip path for Starfighter Flash burst (when enabled) */}
          <clipPath id="starFighterLogoClip">
            <path d={STARFIGHTER_FLASH_PATH} />
          </clipPath>
        </defs>

        {/* 2. INCOMING ENEMY INVADERS (BACK-TO-FRONT DEPTH SORTED) */}
        <g data-part="enemies-layer">
          {(() => {
            const aimX = 320 + (keys.left && !keys.right ? -26 : keys.right && !keys.left ? 26 : 0);
            const aimY = 180 + (keys.up && !keys.down ? -18 : keys.down && !keys.up ? 18 : 0);
            const now = performance.now();

            return [...enemies]
              .sort((a, b) => a.z - b.z)
              .map((enemy) => {
                const { screenX, screenY, scale, bank, opacity, hitRadius } = projectEnemy(enemy, camera);
                const isLocked = Math.hypot(screenX - aimX, screenY - aimY) <= hitRadius + 14;
                const isFlashing = now < enemy.hitFlashUntil;

                return (
                  <g
                    key={enemy.id}
                    data-enemy-id={enemy.id}
                    transform={`translate(${screenX.toFixed(1)}, ${screenY.toFixed(1)}) rotate(${bank.toFixed(1)}) scale(${scale.toFixed(3)})`}
                    opacity={opacity}
                  >
                    <EnemyCraft type={enemy.type} hitFlash={isFlashing} />
                    {isLocked && (
                      <polygon
                        points="0,-30 30,0 0,30 -30,0"
                        fill="none"
                        stroke="#FF6B1A"
                        strokeWidth={2 / Math.max(scale, 0.35)}
                        strokeDasharray="6 4"
                        opacity="0.9"
                      />
                    )}
                  </g>
                );
              });
          })()}

          {/* Comic-book starburst explosions */}
          {explosions.map((ex) => {
            const perspective = 0.45 + ex.z * 0.75;
            const screenX = 320 + (ex.worldX - camera.x) * perspective;
            const screenY = 165 + (ex.worldY - camera.y) * perspective;
            const scale = 0.35 + Math.pow(ex.z, 1.4) * 1.25;

            return (
              <g
                key={`explosion-${ex.id}`}
                transform={`translate(${screenX.toFixed(1)}, ${screenY.toFixed(1)})`}
              >
                <ComicExplosion progress={ex.progress} scale={scale} seed={ex.seed} />
              </g>
            );
          })}

          {/* Brief hit-marker X on laser impact */}
          {hitMarker && (
            <g
              transform={`translate(${hitMarker.x.toFixed(1)}, ${hitMarker.y.toFixed(1)})`}
              stroke="#FFD166"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <line x1="-10" y1="-10" x2="-4" y2="-4" />
              <line x1="10" y1="-10" x2="4" y2="-4" />
              <line x1="-10" y1="10" x2="-4" y2="4" />
              <line x1="10" y1="10" x2="4" y2="4" />
            </g>
          )}
        </g>

        {/* 3. CENTRAL STARFIGHTER HUD RETICLE ASSEMBLY (CENTERED) */}
        <g data-part="hud-assembly">
          {/* Main Reticle Assembly, Centered at 320, 180 */}
          <g data-part="reticle">
            {/* Axis Alignment Crosshairs */}
            <g data-part="crosshairs" stroke={color} strokeWidth="2.0" opacity="0.75">
              <line x1="320" y1="40" x2="320" y2="76" />
              <line x1="320" y1="284" x2="320" y2="320" />
              <line x1="180" y1="180" x2="216" y2="180" />
              <line x1="424" y1="180" x2="460" y2="180" />
            </g>

            {/* Dynamic Pitch Ladder (Level at rest, centered at 320, 180) */}
            <g data-part="pitch-ladder" stroke={color} strokeWidth="1.8" opacity="0.75">
              {/* +10° Climb Ladder Rung & Symmetrical Labels */}
              <path d="M 276,120 L 302,120 L 302,126 M 338,126 L 338,120 L 364,120" fill="none" />
              <text x="268" y="123" textAnchor="end" fontSize="10" fill={color} stroke="none" fontWeight="700">
                +10
              </text>
              <text x="372" y="123" textAnchor="start" fontSize="10" fill={color} stroke="none" fontWeight="700">
                +10
              </text>
              {/* +5° Climb Tick */}
              <line x1="290" y1="150" x2="304" y2="150" />
              <line x1="336" y1="150" x2="350" y2="150" />
              {/* 0° Artificial Horizon Bar & Symmetrical Labels */}
              <line x1="256" y1="180" x2="288" y2="180" strokeDasharray="6 3" />
              <line x1="352" y1="180" x2="384" y2="180" strokeDasharray="6 3" />
              <text x="246" y="184" textAnchor="end" fontSize="10" fill={color} stroke="none" fontWeight="700">
                00
              </text>
              <text x="394" y="184" textAnchor="start" fontSize="10" fill={color} stroke="none" fontWeight="700">
                00
              </text>
              {/* -5° Dive Tick */}
              <line x1="290" y1="210" x2="304" y2="210" strokeDasharray="3 3" />
              <line x1="336" y1="210" x2="350" y2="210" strokeDasharray="3 3" />
              {/* -10° Dive Ladder Rung & Symmetrical Labels */}
              <path d="M 276,240 L 302,240 L 302,234 M 338,234 L 338,240 L 364,240" strokeDasharray="4 3" fill="none" />
              <text x="268" y="244" textAnchor="end" fontSize="10" fill={color} stroke="none" fontWeight="700">
                -10
              </text>
              <text x="372" y="244" textAnchor="start" fontSize="10" fill={color} stroke="none" fontWeight="700">
                -10
              </text>
            </g>

            {/* Twin Laser Bolt Bursts (Active when firing, hot-orange comic beams) */}
            {laserActive && (
              <g data-part="laser-burst" pointerEvents="none">
                {/* Left primary laser bolt */}
                <line
                  x1="150"
                  y1="348"
                  x2="314"
                  y2="184"
                  stroke="#FF5A1F"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                <line
                  x1="150"
                  y1="348"
                  x2="314"
                  y2="184"
                  stroke="#FFD166"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Right primary laser bolt */}
                <line
                  x1="490"
                  y1="348"
                  x2="326"
                  y2="184"
                  stroke="#FF5A1F"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                <line
                  x1="490"
                  y1="348"
                  x2="326"
                  y2="184"
                  stroke="#FFD166"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Impact convergence flash */}
                <circle cx="320" cy="180" r="15" fill="#FF5A1F" opacity="0.65" />
                <circle cx="320" cy="180" r="7" fill="#FFD166" opacity="0.95" />
                <circle cx="320" cy="180" r="3" fill="#FFFFFF" />
              </g>
            )}

            {/* Starfighter Targeting Acquisition Brackets */}
            {(() => {
              const aimX = 320 + (keys.left && !keys.right ? -26 : keys.right && !keys.left ? 26 : 0);
              const aimY = 180 + (keys.up && !keys.down ? -18 : keys.down && !keys.up ? 18 : 0);
              const hasLock = enemies.some((enemy) => {
                const proj = projectEnemy(enemy, camera);
                return Math.hypot(proj.screenX - aimX, proj.screenY - aimY) <= proj.hitRadius + 14;
              });

              return (
                <g
                  data-part="target-brackets"
                  stroke={hasLock ? '#FF6B1A' : color}
                  strokeWidth="2.8"
                  fill="none"
                  opacity="0.95"
                >
                  {/* Left Bracket */}
                  <path
                    data-part="bracket-left"
                    d="M 276,160 L 260,160 L 260,200 L 276,200"
                  />
                  {/* Right Bracket */}
                  <path
                    data-part="bracket-right"
                    d="M 364,160 L 380,160 L 380,200 L 364,200"
                  />
                </g>
              );
            })()}
          </g>
        </g>

        {/* 3. OPTIONAL STARFIGHTER FLASH BURST LOGO (HIDDEN BY DEFAULT) */}
        {showLogo && (
          <g data-part="emblem" transform="translate(64, 66)">
            {FLASH_RAYS.map((pathD, idx) => (
              <path
                key={idx}
                data-part={`ray-${idx + 1}`}
                d={pathD}
                fill={color}
                style={{
                  transformOrigin: '256px 114px',
                }}
              />
            ))}
            <g clipPath="url(#starFighterLogoClip)">
              <rect
                data-part="beam"
                x="120"
                y="20"
                width="80"
                height="190"
                fill="url(#starFighterBeamGrad)"
                transform="skewX(-28)"
                opacity="0"
              />
            </g>
          </g>
        )}
      </svg>

      {/* 3. TOP VIEWPORT HUD: First Two HUD Elements (Top-Left & Top-Right) */}
      <div
        data-part="hud-top"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: '16px 20px',
          pointerEvents: 'none',
          boxSizing: 'border-box',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, monospace',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          color,
          userSelect: 'none',
          zIndex: 10,
        }}
      >
        {/* First HUD Element (Top-Left): Nav Heading & Pitch Angle */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <svg
            data-part="corner-markers"
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            style={{ flexShrink: 0 }}
          >
            <path d="M 36,2 L 2,2 L 2,36" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 2 }}>
            <span data-part="telemetry-heading">HDG 082° // SYS: READY</span>
            <span data-part="telemetry-pitch">PCH +00.0° // ELEV: LVL</span>
          </div>
        </div>

        {/* Second HUD Element (Top-Right): Dynamic Azimuth & Sublight Velocity */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, marginTop: 2 }}>
            <span data-part="telemetry-azimuth">AZM +000.0° // VEC: HOLD</span>
            <span data-part="telemetry-velocity">VEL 0.00c // THR 0%</span>
          </div>
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            style={{ flexShrink: 0 }}
          >
            <path d="M 0,2 L 34,2 L 34,36" />
          </svg>
        </div>
      </div>

      {/* MID-RIGHT VIEWPORT HUD: Real-time G-Force Sensor */}
      <div
        style={{
          position: 'absolute',
          right: 20,
          top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, monospace',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          color: '#94a3b8',
          userSelect: 'none',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        <span data-part="telemetry-gforce">ACC +0.0G</span>
      </div>

      {/* 4. BOTTOM VIEWPORT HUD: Interactive Controls (Bottom-Left Spacebar & Bottom-Right Directional Cluster) */}
      <div
        data-part="hud-bottom"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          padding: '16px 20px',
          pointerEvents: 'none',
          boxSizing: 'border-box',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, monospace',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          color,
          userSelect: 'none',
          zIndex: 10,
        }}
      >
        {/* Bottom-Left: Spacebar Shoot Control */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            style={{ flexShrink: 0 }}
          >
            <path d="M 36,34 L 2,34 L 2,0" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {/* Hidden telemetry hooks to maintain ActionScript / test contract */}
            <span data-part="telemetry-range" style={{ display: 'none' }}>RNG HOLD // STATIONARY</span>
            <span data-part="telemetry-sensor" style={{ display: 'none' }}>RADAR: ACQUIRED // 4-B</span>

            <button
              type="button"
              data-control="fire"
              onClick={handleFire}
              onMouseEnter={() => setHovered((prev) => ({ ...prev, space: true }))}
              onMouseLeave={() => setHovered((prev) => ({ ...prev, space: false }))}
              style={{
                pointerEvents: 'auto',
                minWidth: 150,
                minHeight: 38,
                padding: '6px 14px',
                fontFamily: 'inherit',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: keys.space || hovered.space ? '#ffffff' : '#e2e8f0',
                backgroundColor: keys.space
                  ? '#15868F'
                  : hovered.space
                    ? 'rgba(30, 41, 59, 0.95)'
                    : 'rgba(15, 23, 42, 0.85)',
                border: keys.space
                  ? '2px solid #38bdf8'
                  : hovered.space
                    ? '2px solid #4C979C'
                    : '2px solid #334155',
                boxShadow: keys.space
                  ? '0 0 14px rgba(56, 189, 248, 0.8), inset 1px 1px 2px rgba(0,0,0,0.5)'
                  : hovered.space
                    ? '0 0 8px rgba(76, 151, 156, 0.5)'
                    : '3px 3px 0px 0px #1e293b',
                transform: keys.space ? 'scale(0.95)' : 'scale(1)',
                borderRadius: 4,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                userSelect: 'none',
                transition: 'background-color 0.08s, border-color 0.08s, box-shadow 0.08s, transform 0.08s',
              }}
              aria-label="Fire Lasers (Spacebar)"
            >
              <span style={{ fontSize: '14px', lineHeight: 1 }}>⎵</span>
              <span>SPACEBAR // FIRE</span>
            </button>
            <span style={{ fontSize: '9px', color: '#64748b', letterSpacing: '0.08em' }}>
              WEAPONS: DUAL PHOTON CANNONS
            </span>
          </div>
        </div>

        {/* Bottom-Right: 4 Directional Controls Cluster */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            {/* Hidden telemetry hooks to maintain ActionScript / test contract */}
            <span data-part="telemetry-lock" style={{ display: 'none' }}>TGT LOCK: STANDBY</span>
            <span data-part="telemetry-status" style={{ display: 'none' }}>AUTO-TRIM: REST</span>

            {/* Row 1: Up Key */}
            <button
              type="button"
              data-control="up"
              style={getDirectionBtnStyle('up')}
              onMouseEnter={() => setHovered((prev) => ({ ...prev, up: true }))}
              onMouseLeave={() => setHovered((prev) => ({ ...prev, up: false }))}
              onMouseDown={() => setKeys((prev) => ({ ...prev, up: true }))}
              onMouseUp={() => setKeys((prev) => ({ ...prev, up: false }))}
              onTouchStart={() => setKeys((prev) => ({ ...prev, up: true }))}
              onTouchEnd={() => setKeys((prev) => ({ ...prev, up: false }))}
              aria-label="Pitch Climb (Up Arrow)"
            >
              ▲ UP
            </button>

            {/* Row 2: Left, Down, Right Keys */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                type="button"
                data-control="left"
                style={getDirectionBtnStyle('left')}
                onMouseEnter={() => setHovered((prev) => ({ ...prev, left: true }))}
                onMouseLeave={() => setHovered((prev) => ({ ...prev, left: false }))}
                onMouseDown={() => setKeys((prev) => ({ ...prev, left: true }))}
                onMouseUp={() => setKeys((prev) => ({ ...prev, left: false }))}
                onTouchStart={() => setKeys((prev) => ({ ...prev, left: true }))}
                onTouchEnd={() => setKeys((prev) => ({ ...prev, left: false }))}
                aria-label="Bank Port (Left Arrow)"
              >
                ◀ L
              </button>

              <button
                type="button"
                data-control="down"
                style={getDirectionBtnStyle('down')}
                onMouseEnter={() => setHovered((prev) => ({ ...prev, down: true }))}
                onMouseLeave={() => setHovered((prev) => ({ ...prev, down: false }))}
                onMouseDown={() => setKeys((prev) => ({ ...prev, down: true }))}
                onMouseUp={() => setKeys((prev) => ({ ...prev, down: false }))}
                onTouchStart={() => setKeys((prev) => ({ ...prev, down: true }))}
                onTouchEnd={() => setKeys((prev) => ({ ...prev, down: false }))}
                aria-label="Pitch Dive (Down Arrow)"
              >
                ▼ DN
              </button>

              <button
                type="button"
                data-control="right"
                style={getDirectionBtnStyle('right')}
                onMouseEnter={() => setHovered((prev) => ({ ...prev, right: true }))}
                onMouseLeave={() => setHovered((prev) => ({ ...prev, right: false }))}
                onMouseDown={() => setKeys((prev) => ({ ...prev, right: true }))}
                onMouseUp={() => setKeys((prev) => ({ ...prev, right: false }))}
                onTouchStart={() => setKeys((prev) => ({ ...prev, right: true }))}
                onTouchEnd={() => setKeys((prev) => ({ ...prev, right: false }))}
                aria-label="Bank Starboard (Right Arrow)"
              >
                ▶ R
              </button>
            </div>

            <span style={{ fontSize: '9px', color: '#64748b', letterSpacing: '0.08em', marginTop: 2 }}>
              NAV: MANUAL VECTOR
            </span>
          </div>

          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            style={{ flexShrink: 0 }}
          >
            <path d="M 0,34 L 34,34 L 34,0" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export const Macromedia = StarFighter;
export default StarFighter;
