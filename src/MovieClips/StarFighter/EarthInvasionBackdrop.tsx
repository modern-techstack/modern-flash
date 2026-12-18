/**
 * EarthInvasionBackdrop
 * Comic-inked, teal-monochrome Earth sky, distant skyline, stylised cloud banks,
 * and the monolithic "KI" tower for the first-person Starfighter HUD.
 */
export function EarthInvasionBackdrop() {
  return (
    <g data-part="starfield-static">
      {/* Sky base gradient: deep teal zenith to hazy jade-mint horizon */}
      <rect x="-360" y="-220" width="1360" height="800" fill="url(#earthSkyGrad)" />

      {/* Subtle comic horizon atmospheric band */}
      <ellipse
        cx="320"
        cy="340"
        rx="620"
        ry="150"
        fill="url(#horizonGlow)"
        opacity="0.7"
      />

      {/* LAYER 1 (FAR): Distant cloud banks & brutalist skyline */}
      <g data-part="backdrop-far">
        {/* Distant flat-bottomed comic clouds */}
        <g fill="#53A89E" stroke="#113A38" strokeWidth="1.2" opacity="0.75">
          <path d="M -60,255 L 150,255 C 145,243 130,238 118,243 C 110,226 84,225 74,239 C 60,226 32,230 25,244 C 10,238 -10,242 -18,249 C -32,245 -50,248 -60,255 Z" />
          <path d="M 410,232 L 700,232 C 690,218 672,216 658,222 C 646,200 612,198 598,216 C 580,202 548,205 538,220 C 520,212 496,216 486,224 C 468,216 432,220 410,232 Z" />
          <path d="M 470,130 L 660,130 C 652,121 638,119 628,124 C 618,112 595,112 586,123 C 570,118 552,122 544,127 C 524,122 492,124 470,130 Z" opacity="0.55" />
          <path d="M -20,112 L 160,112 C 150,104 138,103 128,107 C 116,96 94,97 84,106 C 68,100 44,103 34,109 C 16,105 -6,107 -20,112 Z" opacity="0.5" />
        </g>

        {/* Far city skyline silhouettes (left & right flanks) */}
        <g fill="#195957" stroke="#0C2E2D" strokeWidth="1.2">
          {/* Left flank buildings */}
          <path d="M -80,380 L -80,295 L -48,295 L -48,275 L -22,275 L -22,292 L 6,292 L 6,262 L 32,262 L 32,285 L 58,285 L 58,250 L 82,250 L 82,300 L 110,300 L 110,380 Z" />
          {/* Right flank buildings */}
          <path d="M 470,380 L 470,305 L 496,305 L 496,274 L 522,274 L 522,290 L 548,290 L 548,254 L 574,254 L 574,268 L 598,268 L 598,242 L 622,242 L 622,286 L 654,286 L 654,265 L 700,265 L 700,380 Z" />
          {/* Distant spire */}
          <line x1="610" y1="242" x2="610" y2="220" stroke="#0C2E2D" strokeWidth="1.4" />
          <line x1="70" y1="250" x2="70" y2="232" stroke="#0C2E2D" strokeWidth="1.4" />
        </g>
      </g>

      {/* LAYER 2 (MID): Monolithic Brutalist "KI" Tower */}
      <g data-part="backdrop-mid">
        {/* Positioned slightly left-of-centre so the central reticle sits in open sky */}
        <g transform="translate(168, 128)" stroke="#0B2625" strokeWidth="1.6" strokeLinejoin="round">
          {/* Rooftop antennae */}
          <line x1="64" y1="14" x2="64" y2="-10" stroke="#0B2625" strokeWidth="1.6" />
          <line x1="88" y1="20" x2="88" y2="4" stroke="#0B2625" strokeWidth="1.4" />

          {/* Top crown tier */}
          <polygon points="52,14 96,14 96,36 52,36" fill="#2A7B76" />
          <polygon points="36,24 52,14 52,36 36,42" fill="#184C4A" />

          {/* Upper main shaft */}
          <polygon points="32,32 106,32 106,150 32,150" fill="#2F8680" />
          {/* Left shaded flank of upper shaft */}
          <polygon points="10,48 32,32 32,150 10,164" fill="#184F4C" />
          {/* Right stepped buttress */}
          <polygon points="106,42 126,52 126,156 106,150" fill="#226863" />

          {/* Vertical architectural grooves on main shaft */}
          <line x1="44" y1="36" x2="44" y2="148" stroke="#113836" strokeWidth="1.1" />
          <line x1="94" y1="36" x2="94" y2="148" stroke="#113836" strokeWidth="1.1" />
          <line x1="21" y1="42" x2="21" y2="156" stroke="#0F302E" strokeWidth="1" />

          {/* Stepped lower base / podium */}
          <polygon points="-24,158 148,158 164,256 -40,256" fill="#26736E" />
          <polygon points="-40,174 -24,158 -24,256 -48,256" fill="#133F3D" />
          <polygon points="148,158 168,172 178,256 164,256" fill="#1A5451" />

          {/* Central recessed entrance / vertical slats */}
          <rect x="50" y="168" width="38" height="72" fill="#154745" />
          <line x1="60" y1="170" x2="60" y2="238" stroke="#0B2625" strokeWidth="1.2" />
          <line x1="69" y1="170" x2="69" y2="238" stroke="#0B2625" strokeWidth="1.2" />
          <line x1="78" y1="170" x2="78" y2="238" stroke="#0B2625" strokeWidth="1.2" />

          {/* Iconic glowing "KI" emblem */}
          <g transform="translate(45, 52)">
            <rect
              x="0"
              y="0"
              width="48"
              height="52"
              rx="6"
              fill="#17615D"
              stroke="#D8F3DC"
              strokeWidth="2.4"
              filter="url(#kiEmblemGlow)"
            />
            <rect
              x="4"
              y="4"
              width="40"
              height="44"
              rx="3"
              fill="#1E7B75"
              stroke="none"
            />
            {/* Letter K */}
            <path
              d="M 10,12 L 15,12 L 15,24 L 24,12 L 30,12 L 20,25 L 30,40 L 24,40 L 15,27 L 15,40 L 10,40 Z"
              fill="#EAF7E4"
              stroke="none"
            />
            {/* Letter I */}
            <rect x="33" y="12" width="5" height="28" fill="#EAF7E4" stroke="none" />
          </g>
        </g>
      </g>

      {/* LAYER 3 (NEAR): Foreground comic cloud streaks */}
      <g data-part="backdrop-near" opacity="0.65">
        <path
          d="M -90,322 L 95,322 C 86,308 66,306 52,312 C 38,295 8,296 -4,310 C -24,302 -56,305 -90,322 Z"
          fill="#6FC2B5"
          stroke="#123D3B"
          strokeWidth="1.3"
        />
        <path
          d="M 455,330 L 730,330 C 710,312 678,310 658,318 C 640,298 604,300 588,315 C 566,306 534,310 518,320 C 498,314 472,318 455,330 Z"
          fill="#6FC2B5"
          stroke="#123D3B"
          strokeWidth="1.3"
        />
      </g>
    </g>
  );
}
