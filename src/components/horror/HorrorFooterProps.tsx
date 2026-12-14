import { useId } from 'react';
import { SvgPropBoundary } from './SvgPropBoundary';

interface PropStyle {
  className?: string;
}

const PROP_SHADOW = {
  filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.95)) drop-shadow(0 -2px 10px rgba(196, 18, 28, 0.25))',
};

export function DeadTreeProp({ className = '' }: PropStyle) {
  const uid = useId().replace(/:/g, '');
  const grad = `tree-g-${uid}`;
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 220 280"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={grad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#26252B" />
            <stop offset="55%" stopColor="#141419" />
            <stop offset="100%" stopColor="#070709" />
          </linearGradient>
        </defs>
        <g
          fill={`url(#${grad})`}
          stroke="#C4121C"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinejoin="round"
        >
          {/* Gnarled roots & crooked trunk */}
          <path d="M52,280 C76,262 88,236 90,192 C92,158 84,126 98,94 C106,74 102,48 92,26 C106,40 116,66 112,92 C110,108 118,124 128,136 C118,162 120,204 126,238 C130,260 144,272 168,280 Z" />
          {/* Left skeletal jagged branches */}
          <path d="M92,148 C68,128 42,120 14,98 C34,104 54,108 72,118 C64,98 58,82 44,68 C62,76 74,94 84,116 Z" />
          <path d="M98,104 C74,78 46,60 22,48 C48,52 72,66 92,86 Z" />
          {/* Right skeletal branches */}
          <path d="M114,126 C140,102 174,88 206,74 C180,96 154,110 128,134 Z" />
          <path d="M112,86 C136,58 164,42 194,24 C172,48 150,68 122,96 Z" />
          <path d="M150,96 C166,114 182,126 202,134 C180,132 164,122 142,104 Z" />
        </g>
        {/* Bone-white moon-rim catchlight along crooked trunk */}
        <path
          d="M96,198 C98,162 92,128 102,94 M118,122 C142,100 170,88 198,77"
          fill="none"
          stroke="#F1EBDD"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </SvgPropBoundary>
  );
}

export function TombstoneProp({
  className = '',
  variant = 'arched',
}: PropStyle & { variant?: 'arched' | 'obelisk' }) {
  const uid = useId().replace(/:/g, '');
  const grad = `tomb-g-${uid}`;
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 130 190"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={grad} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#26262C" />
            <stop offset="50%" stopColor="#141419" />
            <stop offset="100%" stopColor="#07070A" />
          </linearGradient>
        </defs>

        {variant === 'arched' ? (
          <g>
            {/* Tilted stone plinth */}
            <polygon
              points="16,172 114,172 122,190 8,190"
              fill="#0B0B0E"
              stroke="#C4121C"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            {/* Arched headstone */}
            <path
              d="M24,172 L26,72 C26,32 104,32 104,72 L106,172 Z"
              fill={`url(#${grad})`}
              stroke="#FF2A36"
              strokeOpacity="0.62"
              strokeWidth="1.6"
            />
            {/* Engraved cross & cracks */}
            <path
              d="M65,58 L65,112 M47,76 L83,76"
              stroke="#C4121C"
              strokeOpacity="0.72"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M34,116 L52,126 L46,142 M96,86 L80,98 L88,112"
              fill="none"
              stroke="#040406"
              strokeWidth="1.8"
            />
            {/* Bone-white chiseled top rim */}
            <path
              d="M30,66 C34,39 96,39 100,66"
              fill="none"
              stroke="#F1EBDD"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
          </g>
        ) : (
          <g>
            <polygon
              points="18,174 112,174 120,190 10,190"
              fill="#0B0B0E"
              stroke="#C4121C"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <polygon
              points="65,12 96,48 102,174 28,174 34,48"
              fill={`url(#${grad})`}
              stroke="#FF2A36"
              strokeOpacity="0.6"
              strokeWidth="1.6"
            />
            <polygon
              points="65,18 90,50 65,50"
              fill="#F1EBDD"
              fillOpacity="0.12"
            />
            <path
              d="M50,74 L80,74 M46,92 L84,92 M54,110 L76,110"
              stroke="#C4121C"
              strokeOpacity="0.55"
              strokeWidth="1.6"
            />
          </g>
        )}
      </svg>
    </SvgPropBoundary>
  );
}

export function CrossProp({ className = '' }: PropStyle) {
  const uid = useId().replace(/:/g, '');
  const grad = `cross-g-${uid}`;
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 130 220"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={grad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#282830" />
            <stop offset="55%" stopColor="#141419" />
            <stop offset="100%" stopColor="#070709" />
          </linearGradient>
        </defs>
        <g transform="rotate(-4 65 215)">
          <path
            d="M54,14 L76,14 L78,56 L114,54 L114,76 L78,78 L80,218 L50,218 L52,78 L16,76 L16,54 L52,56 Z"
            fill={`url(#${grad})`}
            stroke="#FF2A36"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
          <path
            d="M56,17 L74,17 M20,57 L52,58"
            stroke="#F1EBDD"
            strokeOpacity="0.52"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="65" cy="66" r="7" fill="#5C060B" stroke="#F1EBDD" strokeOpacity="0.4" strokeWidth="1" />
        </g>
      </svg>
    </SvgPropBoundary>
  );
}

export function CoffinProp({ className = '' }: PropStyle) {
  const uid = useId().replace(/:/g, '');
  const grad = `coffin-g-${uid}`;
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 160 220"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={grad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A262A" />
            <stop offset="50%" stopColor="#121216" />
            <stop offset="100%" stopColor="#060608" />
          </linearGradient>
        </defs>
        <g transform="rotate(6 80 210)">
          {/* Outer coffin timber shell */}
          <polygon
            points="52,18 108,18 134,74 110,218 50,218 26,74"
            fill={`url(#${grad})`}
            stroke="#FF2A36"
            strokeOpacity="0.7"
            strokeWidth="1.8"
          />
          {/* Inner lid bevel */}
          <polygon
            points="58,30 102,30 120,76 100,206 60,206 40,76"
            fill="#0A0A0D"
            stroke="#C4121C"
            strokeOpacity="0.55"
            strokeWidth="1.3"
          />
          {/* Bone-white lid trim */}
          <polyline
            points="40,76 58,30 102,30"
            fill="none"
            stroke="#F1EBDD"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />
          {/* Crimson & bone emblem cross */}
          <path
            d="M80,58 L80,148 M56,84 L104,84"
            stroke="#C4121C"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M80,58 L80,148 M56,84 L104,84"
            stroke="#F1EBDD"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </SvgPropBoundary>
  );
}

export function SkullProp({ className = '' }: PropStyle) {
  const uid = useId().replace(/:/g, '');
  const grad = `skull-g-${uid}`;
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 120 128"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <radialGradient id={grad} cx="42%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#3B3736" />
            <stop offset="52%" stopColor="#161519" />
            <stop offset="100%" stopColor="#070709" />
          </radialGradient>
        </defs>
        <g transform="rotate(-7 60 116)">
          <path
            d="M60,12 C32,12 16,32 16,58 C16,72 22,82 30,90 L34,114 C40,122 80,122 86,114 L90,90 C98,82 104,72 104,58 C104,32 88,12 60,12 Z"
            fill={`url(#${grad})`}
            stroke="#FF2A36"
            strokeOpacity="0.72"
            strokeWidth="1.5"
          />
          {/* Bone-white brow & temple rim highlight */}
          <path
            d="M26,44 C30,24 54,16 74,22"
            fill="none"
            stroke="#F1EBDD"
            strokeOpacity="0.58"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Eye sockets */}
          <ellipse cx="42" cy="62" rx="11" ry="12" fill="#030304" />
          <ellipse cx="78" cy="62" rx="11" ry="12" fill="#030304" />
          {/* Hot red eyes */}
          <circle cx="42" cy="62" r="4" fill="#FF2A36" />
          <circle cx="78" cy="62" r="4" fill="#FF2A36" />
          {/* Nasal cavity */}
          <path d="M60,68 L53,84 Q60,88 67,84 Z" fill="#030304" />
          {/* Teeth grid */}
          <g fill="#F1EBDD" fillOpacity="0.65" stroke="#030304" strokeWidth="1">
            <rect x="44" y="96" width="6" height="10" rx="1.5" />
            <rect x="52" y="96" width="7" height="11" rx="1.5" />
            <rect x="61" y="96" width="7" height="11" rx="1.5" />
            <rect x="70" y="96" width="6" height="10" rx="1.5" />
          </g>
        </g>
      </svg>
    </SvgPropBoundary>
  );
}

export function RisingClawProp({ className = '' }: PropStyle) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 120 150"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <g fill="#16151B" stroke="#FF2A36" strokeOpacity="0.72" strokeWidth="1.4" strokeLinejoin="round">
          {/* Forearm erupting from earth */}
          <path d="M46,150 L50,86 L74,86 L78,150 Z" />
          {/* Palm */}
          <path d="M44,92 C42,74 52,64 64,64 C76,64 84,74 80,92 Z" />
          {/* Jagged claw fingers reaching upward */}
          <path d="M44,76 C34,54 24,34 18,16 C28,28 38,48 48,70 Z" />
          <path d="M54,68 C48,40 46,18 48,4 C54,18 58,42 60,66 Z" />
          <path d="M64,66 C66,36 72,16 78,4 C78,20 76,42 70,66 Z" />
          <path d="M74,72 C84,48 96,32 106,20 C98,38 88,58 78,76 Z" />
          <path d="M78,86 C92,76 102,72 112,72 C100,82 90,88 78,94 Z" />
        </g>
        {/* Bone-white knuckle highlights */}
        <path
          d="M50,74 L54,66 L64,66 M44,34 L48,14"
          fill="none"
          stroke="#F1EBDD"
          strokeOpacity="0.52"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </SvgPropBoundary>
  );
}

export function CrowProp({ className = '' }: PropStyle) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 110 95"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`horror-crow-shift pointer-events-none select-none ${className}`}
      >
        <g fill="#121218" stroke="#C4121C" strokeOpacity="0.72" strokeWidth="1.3">
          {/* Perched crow body */}
          <path d="M22,74 C30,52 46,36 62,34 C72,20 84,18 90,26 L106,30 L90,35 C88,46 78,56 64,64 L40,86 L24,88 L32,76 Z" />
          {/* Folded wing highlight */}
          <path d="M36,68 C48,50 64,42 76,44 C68,58 54,68 38,72 Z" fill="#1C1C24" />
          {/* Claws */}
          <path d="M56,66 L54,84 M64,64 L66,84" stroke="#F1EBDD" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>
        {/* Glowing crimson crow eye & bone beak rim */}
        <circle cx="84" cy="28" r="2.2" fill="#FF2A36" />
        <path d="M90,26 L104,30" stroke="#F1EBDD" strokeOpacity="0.55" strokeWidth="1" />
      </svg>
    </SvgPropBoundary>
  );
}

export function LanternProp({ className = '' }: PropStyle) {
  const uid = useId().replace(/:/g, '');
  const glow = `lantern-g-${uid}`;
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 100 165"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <radialGradient id={glow} cx="50%" cy="52%" r="50%">
            <stop offset="0%" stopColor="#F1EBDD" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#FF2A36" stopOpacity="0.75" />
            <stop offset="75%" stopColor="#C4121C" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#C4121C" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Hanging halo glow */}
        <circle cx="50" cy="86" r="44" fill={`url(#${glow})`} />
        {/* Iron handle & cap */}
        <circle cx="50" cy="18" r="9" fill="none" stroke="#F1EBDD" strokeOpacity="0.5" strokeWidth="2.2" />
        <path
          d="M28,46 L50,24 L72,46 Z"
          fill="#15151B"
          stroke="#FF2A36"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
        {/* Glass cage */}
        <polygon
          points="32,46 68,46 62,116 38,116"
          fill="#5C060B"
          fillOpacity="0.45"
          stroke="#C4121C"
          strokeWidth="1.6"
        />
        <line x1="50" y1="46" x2="50" y2="116" stroke="#15151B" strokeWidth="2.4" />
        {/* Lantern flame core */}
        <path
          d="M50,64 C56,74 57,86 50,94 C43,86 44,74 50,64 Z"
          fill="#FF2A36"
          className="horror-flame-flicker"
        />
        <path d="M50,72 C53,78 53,86 50,91 C47,86 47,78 50,72 Z" fill="#F1EBDD" />
        {/* Iron base & stand spike */}
        <polygon points="34,116 66,116 74,130 26,130" fill="#14141A" stroke="#FF2A36" strokeOpacity="0.65" strokeWidth="1.4" />
        <rect x="47" y="130" width="6" height="35" fill="#101014" stroke="#C4121C" strokeOpacity="0.55" strokeWidth="1" />
      </svg>
    </SvgPropBoundary>
  );
}

export function CandlesProp({ className = '' }: PropStyle) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 110 140"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`pointer-events-none select-none ${className}`}
      >
        {/* Tall center candle */}
        <g>
          <path
            d="M44,44 L66,44 L66,140 L44,140 Z"
            fill="#1D1A1C"
            stroke="#C4121C"
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          {/* Bone-white melted wax drips */}
          <path
            d="M44,44 Q55,48 66,44 L64,58 C61,66 59,54 57,66 C54,76 52,58 49,64 L44,54 Z"
            fill="#F1EBDD"
            fillOpacity="0.82"
          />
          <ellipse cx="55" cy="24" rx="14" ry="18" fill="#FF2A36" fillOpacity="0.22" className="horror-flame-flicker" />
          <path
            d="M55,10 C61,20 62,32 55,40 C48,32 49,20 55,10 Z"
            fill="#FF2A36"
            className="horror-flame-flicker"
          />
          <path d="M55,19 C58,25 58,33 55,38 C52,33 52,25 55,19 Z" fill="#F1EBDD" />
        </g>

        {/* Shorter right candle */}
        <g>
          <path
            d="M72,72 L90,72 L90,140 L72,140 Z"
            fill="#161418"
            stroke="#FF2A36"
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />
          <path
            d="M72,72 Q81,76 90,72 L88,84 C85,92 82,82 78,90 L72,82 Z"
            fill="#F1EBDD"
            fillOpacity="0.75"
          />
          <path
            d="M81,46 C86,54 86,62 81,68 C76,62 76,54 81,46 Z"
            fill="#FF2A36"
            className="horror-flame-flicker"
          />
          <path d="M81,53 C83,58 83,63 81,66 C79,63 79,58 81,53 Z" fill="#F1EBDD" />
        </g>

        {/* Short left candle */}
        <g>
          <path
            d="M20,84 L38,84 L38,140 L20,140 Z"
            fill="#161418"
            stroke="#C4121C"
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />
          <path
            d="M20,84 Q29,88 38,84 L36,95 C32,102 28,94 24,100 L20,92 Z"
            fill="#F1EBDD"
            fillOpacity="0.72"
          />
          <path
            d="M29,60 C34,68 34,76 29,82 C24,76 24,68 29,60 Z"
            fill="#FF2A36"
            className="horror-flame-flicker"
          />
          <path d="M29,66 C31,71 31,76 29,79 C27,76 27,71 29,66 Z" fill="#F1EBDD" />
        </g>
      </svg>
    </SvgPropBoundary>
  );
}

export function BatProp({ className = '' }: PropStyle) {
  return (
    <SvgPropBoundary>
      <svg
        viewBox="0 0 150 75"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        style={PROP_SHADOW}
        className={`horror-crow-shift pointer-events-none select-none ${className}`}
      >
        <path
          d="M75,38 C68,26 68,22 70,15 L73,24 L77,24 L80,15 C82,22 82,26 75,38 M66,34 C46,12 18,8 4,18 C16,28 24,38 22,50 C34,42 44,44 50,54 C58,46 64,46 68,52 L75,62 L82,52 C86,46 92,46 100,54 C106,44 116,42 128,50 C126,38 134,28 146,18 C132,8 104,12 84,34 Z"
          fill="#121217"
          stroke="#FF2A36"
          strokeOpacity="0.75"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M20,22 C36,16 52,22 64,34 M130,22 C114,16 98,22 86,34"
          fill="none"
          stroke="#F1EBDD"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <circle cx="72" cy="31" r="1.6" fill="#FF2A36" />
        <circle cx="78" cy="31" r="1.6" fill="#FF2A36" />
      </svg>
    </SvgPropBoundary>
  );
}
