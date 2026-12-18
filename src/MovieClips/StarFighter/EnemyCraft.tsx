export type EnemyCraftType = 'tie' | 'xwing' | 'raider';

export interface EnemyCraftProps {
  type: EnemyCraftType;
  hitFlash?: boolean;
}

/**
 * Comic-inked vector silhouettes for the three Earth-invasion enemy craft types,
 * styled to match the teal-monochrome & hot-orange reference assets.
 */
export function EnemyCraft({ type, hitFlash = false }: EnemyCraftProps) {
  const hullMain = hitFlash ? '#FFF3D6' : '#256E6A';
  const hullDark = hitFlash ? '#FFD166' : '#133F3D';
  const hullLight = hitFlash ? '#FFFFFF' : '#45A097';
  const ink = '#092221';
  const glowCore = '#FFD166';
  const glowOuter = '#FF5A1F';

  if (type === 'tie') {
    return (
      <g stroke={ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {/* Left hexagonal solar wing */}
        <polygon points="-28,-22 -16,-26 -14,26 -28,22 -33,0" fill={hullDark} />
        <polygon points="-26,-18 -18,-21 -17,21 -26,18 -30,0" fill="#0F3130" strokeWidth="1" />
        <line x1="-30" y1="0" x2="-17" y2="0" stroke={hullLight} strokeWidth="1" />
        <line x1="-26" y1="-18" x2="-17" y2="0" stroke={hullLight} strokeWidth="0.9" />
        <line x1="-26" y1="18" x2="-17" y2="0" stroke={hullLight} strokeWidth="0.9" />

        {/* Right hexagonal solar wing */}
        <polygon points="28,-22 16,-26 14,26 28,22 33,0" fill={hullDark} />
        <polygon points="26,-18 18,-21 17,21 26,18 30,0" fill="#0F3130" strokeWidth="1" />
        <line x1="30" y1="0" x2="17" y2="0" stroke={hullLight} strokeWidth="1" />
        <line x1="26" y1="-18" x2="17" y2="0" stroke={hullLight} strokeWidth="0.9" />
        <line x1="26" y1="18" x2="17" y2="0" stroke={hullLight} strokeWidth="0.9" />

        {/* Wing struts */}
        <rect x="-17" y="-3" width="34" height="6" fill={hullMain} />

        {/* Central spherical pod */}
        <circle cx="0" cy="0" r="11" fill={hullMain} />
        <path d="M -8,-7 A 10,10 0 0 1 8,-7" fill="none" stroke={hullLight} strokeWidth="1.4" />

        {/* Glowing orange cockpit viewport */}
        <circle cx="0" cy="0" r="5.5" fill={glowOuter} />
        <circle cx="0" cy="0" r="3" fill={glowCore} stroke="none" />
        <line x1="-5" y1="0" x2="5" y2="0" stroke={ink} strokeWidth="1" />
        <line x1="0" y1="-5" x2="0" y2="5" stroke={ink} strokeWidth="1" />
      </g>
    );
  }

  if (type === 'xwing') {
    return (
      <g stroke={ink} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        {/* Twin orange engine glow */}
        <ellipse cx="-7" cy="4" rx="3.2" ry="3.2" fill={glowOuter} />
        <ellipse cx="7" cy="4" rx="3.2" ry="3.2" fill={glowOuter} />
        <circle cx="-7" cy="4" r="1.6" fill={glowCore} stroke="none" />
        <circle cx="7" cy="4" r="1.6" fill={glowCore} stroke="none" />

        {/* Four split S-foil wings */}
        <polygon points="-5,-2 -30,-18 -27,-22 -3,-5" fill={hullMain} />
        <polygon points="5,-2 30,-18 27,-22 3,-5" fill={hullMain} />
        <polygon points="-5,3 -30,18 -27,22 -3,6" fill={hullDark} />
        <polygon points="5,3 30,18 27,22 3,6" fill={hullDark} />

        {/* Wingtip laser cannons */}
        <line x1="-30" y1="-19" x2="-33" y2="-23" stroke={hullLight} strokeWidth="2" />
        <line x1="30" y1="-19" x2="33" y2="-23" stroke={hullLight} strokeWidth="2" />
        <line x1="-30" y1="19" x2="-33" y2="23" stroke={hullLight} strokeWidth="2" />
        <line x1="30" y1="19" x2="33" y2="23" stroke={hullLight} strokeWidth="2" />

        {/* Fuselage & nose */}
        <polygon points="0,-13 6,-2 4,9 -4,9 -6,-2" fill={hullLight} />
        <polygon points="0,-13 3,-2 2,7 -2,7 -3,-2" fill={hullMain} strokeWidth="1" />

        {/* Cockpit canopy */}
        <polygon points="0,-7 3,-1 0,3 -3,-1" fill="#0F3130" />
        <line x1="-1" y1="-5" x2="1" y2="-1" stroke={glowCore} strokeWidth="1" />
      </g>
    );
  }

  // 'raider' — Sleek swept-wing atmospheric interceptor
  return (
    <g stroke={ink} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      {/* Exhaust trail */}
      <polygon points="-3,7 0,18 3,7" fill={glowOuter} stroke="none" opacity="0.9" />
      <polygon points="-1.5,7 0,14 1.5,7" fill={glowCore} stroke="none" />

      {/* Swept delta wings */}
      <polygon points="0,-6 -32,9 -28,13 -5,5" fill={hullDark} />
      <polygon points="0,-6 32,9 28,13 5,5" fill={hullMain} />

      {/* Tail stabilisers */}
      <polygon points="-3,4 -11,12 -7,13 -2,7" fill={hullDark} />
      <polygon points="3,4 11,12 7,13 2,7" fill={hullMain} />

      {/* Central fuselage */}
      <polygon points="0,-16 5,0 3,8 -3,8 -5,0" fill={hullLight} />
      {/* Dorsal fin */}
      <line x1="0" y1="-4" x2="0" y2="7" stroke={ink} strokeWidth="1.6" />
      {/* Cockpit */}
      <ellipse cx="0" cy="-5" rx="2.3" ry="4.5" fill="#0F3130" />
      <circle cx="0" cy="-6" r="1.2" fill={glowCore} stroke="none" />
    </g>
  );
}
