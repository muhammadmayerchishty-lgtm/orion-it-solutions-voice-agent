export function HeroSkullFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Overhead Cinema Conical Spotlight Beam */}
      <div
        className="absolute inset-x-0 top-0 h-[85%] mx-auto max-w-[820px]"
        style={{
          background:
            'conic-gradient(from 180deg at 50% -10%, transparent 150deg, rgba(220, 234, 255, 0.11) 172deg, rgba(255, 42, 54, 0.14) 180deg, rgba(220, 234, 255, 0.11) 188deg, transparent 210deg)',
        }}
      />

      {/* Deep crimson atmospheric aura behind the skull */}
      <div
        className="absolute inset-x-0 bottom-[-10%] h-[86%] mx-auto max-w-[940px]"
        style={{
          background:
            'radial-gradient(ellipse 52% 58% at 50% 66%, rgba(196, 18, 28, 0.52) 0%, rgba(92, 6, 11, 0.28) 44%, transparent 74%)',
        }}
      />

      {/* Holographic chromatic glow */}
      <div className="hero-skull-chromatic absolute inset-0" />

      {/* Dark chiaroscuro anatomical skull silhouette cleanly framed on both mobile & desktop */}
      <div className="absolute inset-x-0 bottom-[-2%] sm:bottom-[-7%] md:bottom-[-9%] flex justify-center">
        <svg
          viewBox="0 0 460 500"
          className="w-[228px] sm:w-[350px] md:w-[440px] lg:w-[540px] h-auto opacity-90"
          style={{
            filter:
              'drop-shadow(-2px 0 18px rgba(255, 42, 54, 0.45)) drop-shadow(2px 0 16px rgba(214, 232, 255, 0.22))',
          }}
        >
          <defs>
            <radialGradient id="craniumShade" cx="50%" cy="26%" r="64%">
              <stop offset="0%" stopColor="#353133" />
              <stop offset="34%" stopColor="#191619" />
              <stop offset="70%" stopColor="#09080A" />
              <stop offset="100%" stopColor="#030304" />
            </radialGradient>
            <linearGradient id="rimHighlight" x1="12%" y1="0%" x2="88%" y2="90%">
              <stop offset="0%" stopColor="rgba(222, 238, 255, 0.72)" />
              <stop offset="45%" stopColor="rgba(199, 220, 247, 0.14)" />
              <stop offset="100%" stopColor="rgba(255, 42, 54, 0.78)" />
            </linearGradient>
            <radialGradient id="redUnderBounce" cx="50%" cy="94%" r="54%">
              <stop offset="0%" stopColor="rgba(255, 42, 54, 0.58)" />
              <stop offset="50%" stopColor="rgba(196, 18, 28, 0.22)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <radialGradient id="cheekHollow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#010102" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#010102" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="eyeEmber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF2A36" stopOpacity="1" />
              <stop offset="38%" stopColor="#C4121C" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#020203" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Cranium & Temporal Hollows */}
          <path
            d="M230 24 C122 24 62 100 62 194 C62 246 82 284 106 314 L116 376 C122 420 162 464 230 464 C298 464 338 420 344 376 L354 314 C378 284 398 246 398 194 C398 100 338 24 230 24 Z"
            fill="url(#craniumShade)"
            stroke="url(#rimHighlight)"
            strokeWidth="1.6"
          />

          {/* Crimson Under-Light Bounce */}
          <path
            d="M230 198 C134 198 84 252 106 314 L116 376 C122 420 162 464 230 464 C298 464 338 420 344 376 L354 314 C376 252 326 198 230 198 Z"
            fill="url(#redUnderBounce)"
          />

          {/* Sunken Temples & Sub-Zygomatic Cheek Hollows */}
          <ellipse cx="98" cy="212" rx="22" ry="54" fill="url(#cheekHollow)" />
          <ellipse cx="362" cy="212" rx="22" ry="54" fill="url(#cheekHollow)" />
          <ellipse cx="136" cy="316" rx="26" ry="34" fill="url(#cheekHollow)" />
          <ellipse cx="324" cy="316" rx="26" ry="34" fill="url(#cheekHollow)" />

          {/* Coronal Suture & Bone Weathering Lines */}
          <path
            d="M112 118 Q172 104 230 112 Q288 104 348 118"
            fill="none"
            stroke="rgba(4, 3, 4, 0.85)"
            strokeWidth="1.8"
            strokeDasharray="4 3 7 2"
          />
          <path
            d="M230 34 L228 68 L233 96 L229 124"
            fill="none"
            stroke="rgba(4, 3, 4, 0.65)"
            strokeWidth="1.4"
          />

          {/* Heavy Supraorbital Brow Arches */}
          <path
            d="M114 196 Q162 174 212 192 M248 192 Q298 174 346 196"
            fill="none"
            stroke="rgba(218, 224, 232, 0.25)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Rounded-Square Deep Eye Sockets */}
          <path
            d="M126 212 C126 194 148 188 176 192 C196 195 204 210 202 232 C200 250 176 258 148 254 C128 250 126 232 126 212 Z"
            fill="#020203"
          />
          <path
            d="M334 212 C334 194 312 188 284 192 C264 195 256 210 258 232 C260 250 284 258 312 254 C332 250 334 232 334 212 Z"
            fill="#020203"
          />

          {/* Recessed Red Emissive Eye Embers */}
          <circle cx="166" cy="222" r="14" fill="url(#eyeEmber)" />
          <circle cx="294" cy="222" r="14" fill="url(#eyeEmber)" />

          {/* Piriform Nasal Aperture + Central Vomer Septum */}
          <path d="M230 236 C220 264 205 288 206 306 Q230 318 254 306 C255 288 240 264 230 236 Z" fill="#020203" />
          <line x1="230" y1="256" x2="230" y2="309" stroke="#282425" strokeWidth="2.5" />

          {/* Infraorbital & Mental Foramina */}
          <circle cx="176" cy="278" r="3" fill="#020203" />
          <circle cx="284" cy="278" r="3" fill="#020203" />
          <circle cx="178" cy="418" r="3.5" fill="#020203" />
          <circle cx="282" cy="418" r="3.5" fill="#020203" />

          {/* Weathered Dark-Root Anatomical Teeth Rows */}
          <g fill="#3A3533" stroke="#050405" strokeWidth="1.2">
            <rect x="174" y="346" width="14" height="24" rx="4" />
            <rect x="190" y="348" width="14" height="26" rx="4" />
            <rect x="206" y="350" width="22" height="28" rx="4" />
            <rect x="232" y="350" width="22" height="28" rx="4" />
            <rect x="256" y="348" width="14" height="26" rx="4" />
            <rect x="272" y="346" width="14" height="24" rx="4" />

            <rect x="180" y="382" width="13" height="22" rx="4" />
            <rect x="195" y="383" width="14" height="23" rx="4" />
            <rect x="211" y="384" width="17" height="24" rx="4" />
            <rect x="232" y="384" width="17" height="24" rx="4" />
            <rect x="251" y="383" width="14" height="23" rx="4" />
            <rect x="267" y="382" width="13" height="22" rx="4" />
          </g>
        </svg>
      </div>

      {/* Subtle holographic red scanlines overlay */}
      <div className="hero-skull-scanlines absolute inset-0 opacity-70" />

      {/* Ground fog mist blending bottom crop seamlessly into #030304 */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36%]"
        style={{
          background:
            'linear-gradient(to top, rgba(3, 3, 4, 0.98) 0%, rgba(3, 3, 4, 0.58) 44%, rgba(110, 10, 16, 0.14) 72%, transparent 100%)',
        }}
      />
    </div>
  );
}
