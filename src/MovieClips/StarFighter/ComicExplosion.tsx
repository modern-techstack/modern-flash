export interface ComicExplosionProps {
  /** Normalized lifetime progress from 0 (detonation) to 1 (dissipated). */
  progress: number;
  /** Base scale inherited from the destroyed craft's depth. */
  scale: number;
  /** Deterministic seed for debris trajectories. */
  seed: number;
}

const DEBRIS_ANGLES = [-2.6, -1.9, -1.1, -0.35, 0.45, 1.25, 2.1, 2.85];

/**
 * Multi-stage comic-book starburst explosion:
 * 1. White-hot flash core & expanding shockwave ring
 * 2. Layered scalloped red-orange-yellow fireball with sharp spikes
 * 3. Billowing dark-teal smoke puffs
 * 4. Spinning hull/wing debris shards
 */
export function ComicExplosion({ progress, scale, seed }: ComicExplosionProps) {
  const p = Math.max(0, Math.min(1, progress));
  const baseScale = Math.max(0.45, scale);

  // Fast pop-in then gentle shrink
  const burstScale =
    p < 0.22
      ? 0.3 + (p / 0.22) * 1.05
      : 1.35 - ((p - 0.22) / 0.78) * 0.45;
  const fireOpacity = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.45);
  const smokeOpacity = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);

  return (
    <g transform={`scale(${baseScale.toFixed(3)})`} pointerEvents="none">
      {/* 1. Expanding shockwave ring */}
      {p < 0.55 && (
        <circle
          cx="0"
          cy="0"
          r={12 + p * 110}
          fill="none"
          stroke="#FFD166"
          strokeWidth={Math.max(0.8, 3.5 * (1 - p / 0.55))}
          opacity={Math.max(0, 0.85 * (1 - p / 0.55))}
        />
      )}

      {/* 2. Dark smoke puffs (behind/around fireball as it cools) */}
      <g opacity={smokeOpacity * 0.9} fill="#123836" stroke="#081E1D" strokeWidth="1.4">
        {[0, 1, 2, 3, 4].map((idx) => {
          const angle = ((idx * 1.25 + seed) % (Math.PI * 2));
          const dist = 10 + p * (28 + (idx % 2) * 14);
          const cx = Math.cos(angle) * dist;
          const cy = Math.sin(angle) * dist - p * 10;
          const r = 8 + Math.sin(p * Math.PI) * 9;
          return <circle key={`smoke-${idx}`} cx={cx} cy={cy} r={r} />;
        })}
      </g>

      {/* 3. Multi-layered comic starburst fireball */}
      {fireOpacity > 0.02 && (
        <g
          transform={`scale(${burstScale.toFixed(3)}) rotate(${(seed * 37) % 360})`}
          opacity={fireOpacity}
        >
          {/* Outer red-orange spiky starburst */}
          <polygon
            points="0,-48 9,-22 30,-38 20,-15 48,-16 24,-2 44,18 19,12 26,40 7,22 -4,46 -11,20 -36,34 -20,12 -46,6 -22,-6 -38,-28 -14,-19"
            fill="#E84A1A"
            stroke="#092221"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Mid-layer bright orange scalloped lobes */}
          <polygon
            points="0,-34 8,-16 23,-26 15,-10 34,-8 17,2 30,16 13,10 16,29 4,15 -5,32 -9,14 -26,22 -14,7 -32,2 -15,-6 -26,-20 -10,-13"
            fill="#FF7B25"
          />

          {/* Inner hot-yellow core */}
          <polygon
            points="0,-20 6,-9 15,-14 9,-5 20,-2 10,3 16,12 7,7 8,18 2,9 -4,19 -6,8 -16,12 -8,4 -18,0 -8,-4 -14,-13 -5,-8"
            fill="#FFD166"
          />

          {/* Initial white-hot flash */}
          {p < 0.25 && (
            <circle
              cx="0"
              cy="0"
              r={16 * (1 - p / 0.25)}
              fill="#FFFFFF"
              opacity={1 - p / 0.25}
            />
          )}
        </g>
      )}

      {/* 4. Tumbling hull & wing debris shards */}
      <g opacity={Math.max(0, 1 - p * 0.9)}>
        {DEBRIS_ANGLES.map((baseAngle, idx) => {
          const angle = baseAngle + (seed % 5) * 0.15;
          const speed = 38 + (idx % 3) * 22;
          const dx = Math.cos(angle) * p * speed;
          const dy = Math.sin(angle) * p * speed + p * p * 14;
          const rot = p * (idx % 2 === 0 ? 320 : -280) + idx * 45;
          return (
            <polygon
              key={`debris-${idx}`}
              points="-4,-2 4,-1 2,3 -3,2"
              fill={idx % 3 === 0 ? '#FF7B25' : '#256E6A'}
              stroke="#092221"
              strokeWidth="1"
              transform={`translate(${dx.toFixed(1)}, ${dy.toFixed(1)}) rotate(${rot.toFixed(0)})`}
            />
          );
        })}
      </g>
    </g>
  );
}
