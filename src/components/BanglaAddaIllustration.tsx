export function BanglaAddaIllustration() {
  return (
    <div className="relative w-full h-full bg-[#F4E6C8] overflow-hidden select-none">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Nostalgic Bengal hand-drawn illustration of college friends chilling, laughing, and sharing chai and snacks at আবর্তন canteen"
      >
        <defs>
          {/* Warm vintage watercolor & paper gradients */}
          <linearGradient id="bgParchment" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F6E9CC" />
            <stop offset="55%" stopColor="#EAD2A4" />
            <stop offset="100%" stopColor="#D6B178" />
          </linearGradient>

          <radialGradient id="sunWash" cx="78%" cy="22%" r="60%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#F2C879" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D99B52" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="tableWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9A5B32" />
            <stop offset="100%" stopColor="#633519" />
          </linearGradient>

          <linearGradient id="wallTerracotta" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6C99B" />
            <stop offset="100%" stopColor="#CCA16B" />
          </linearGradient>

          <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.055 0"
            />
          </filter>
        </defs>

        {/* Base Watercolor Wall */}
        <rect width="800" height="500" fill="url(#bgParchment)" />
        <rect width="800" height="325" fill="url(#wallTerracotta)" opacity="0.55" />
        <rect width="800" height="500" fill="url(#sunWash)" />

        {/* Lower Canteen Wainscoting */}
        <rect x="0" y="305" width="800" height="195" fill="#B67E4D" opacity="0.32" />
        <line x1="0" y1="305" x2="800" y2="305" stroke="#4D2D18" strokeWidth="2.2" opacity="0.6" />

        {/* Left & Right Vintage Louvered Wooden Windows (College Street / Heritage Bengal style) */}
        <g stroke="#3A2112" strokeWidth="2" fill="none">
          {/* Left Window */}
          <rect x="44" y="42" width="138" height="190" rx="3" fill="#FCEAC2" opacity="0.72" />
          <path d="M44 42 L182 42 L182 232 L44 232 Z" strokeWidth="3" />
          <line x1="113" y1="42" x2="113" y2="232" />
          {[74, 106, 138, 170, 202].map((y) => (
            <line key={y} x1="46" y2={y} x2="180" y1={y} strokeOpacity="0.45" strokeWidth="1.4" />
          ))}
          {/* Green tree foliage outside window */}
          <path
            d="M52 95 Q78 65 106 90 Q135 60 172 95 Q148 125 110 112 Q80 128 52 95 Z"
            fill="#567D46"
            opacity="0.48"
            stroke="none"
          />

          {/* Right Sunlit Window */}
          <rect x="616" y="42" width="138" height="190" rx="3" fill="#FFF2CE" opacity="0.82" />
          <path d="M616 42 L754 42 L754 232 L616 232 Z" strokeWidth="3" />
          <line x1="685" y1="42" x2="685" y2="232" />
          {[74, 106, 138, 170, 202].map((y) => (
            <line key={y} x1="618" y2={y} x2="752" y1={y} strokeOpacity="0.45" strokeWidth="1.4" />
          ))}
          <path
            d="M625 110 Q660 72 695 102 Q725 75 748 108 Q720 140 682 126 Q645 138 625 110 Z"
            fill="#668D52"
            opacity="0.42"
            stroke="none"
          />
        </g>

        {/* Sunbeam Diagonal Wash */}
        <polygon points="616,44 754,232 510,490 320,490" fill="#FFF7D6" opacity="0.22" />

        {/* Vintage Ceiling Fan & Hanging Bulb */}
        <g stroke="#2F1C10" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <line x1="400" y1="0" x2="400" y2="48" />
          <ellipse cx="400" cy="52" rx="14" ry="6" fill="#5A3921" />
          <path d="M386 52 L285 45 L288 55 L386 55" fill="#70482A" />
          <path d="M414 52 L515 45 L512 55 L414 55" fill="#70482A" />
          {/* Warm Hanging Lamp */}
          <line x1="255" y1="0" x2="255" y2="75" strokeWidth="1.8" />
          <path d="M236 90 Q255 68 274 90 Z" fill="#C47A2C" />
          <circle cx="255" cy="94" r="7" fill="#FFF3B0" stroke="none" />
          <circle cx="255" cy="96" r="24" fill="#FFE08A" opacity="0.26" stroke="none" />
        </g>

        {/* Framed Canteen Signboard on Wall: আবর্তন */}
        <g transform="translate(308, 78)">
          <rect
            x="0"
            y="0"
            width="184"
            height="64"
            rx="8"
            fill="#2B1A10"
            stroke="#D8A24A"
            strokeWidth="2.5"
          />
          <rect
            x="6"
            y="6"
            width="172"
            height="52"
            rx="5"
            fill="none"
            stroke="#D8A24A"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.7"
          />
          <text
            x="92"
            y="34"
            textAnchor="middle"
            fill="#F5D68E"
            fontSize="24"
            fontFamily="Noto Sans Bengali, sans-serif"
            fontWeight="700"
          >
            আবর্তন
          </text>
          <text
            x="92"
            y="50"
            textAnchor="middle"
            fill="#E2B455"
            fontSize="9.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="1.8"
          >
            GCETTS CANTEEN
          </text>
        </g>

        {/* Acoustic Guitar Leaning Against Left Bench */}
        <g transform="translate(88, 286) rotate(-14)" stroke="#2F1A0F" strokeWidth="2.2">
          <path d="M22 -56 L22 10" strokeWidth="5" stroke="#4D2915" />
          <ellipse cx="22" cy="24" rx="22" ry="19" fill="#BA6B2C" />
          <ellipse cx="22" cy="52" rx="28" ry="24" fill="#A65820" />
          <circle cx="22" cy="36" r="8" fill="#3A1E0E" />
          <rect x="14" y="60" width="16" height="5" fill="#2F1A0F" />
        </g>

        {/* Back Friends (Left & Right Sitting Behind Table) */}
        {/* Friend 1 (Left-back: Girl in mustard kurti & braids laughing) */}
        <g stroke="#29170D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Hair & Braids */}
          <path d="M188 188 Q170 218 176 260" strokeWidth="7" stroke="#23140C" fill="none" />
          <path d="M236 188 Q254 218 248 258" strokeWidth="7" stroke="#23140C" fill="none" />
          {/* Torso */}
          <path
            d="M170 302 Q172 238 212 234 Q252 238 256 302 Z"
            fill="#D98B2B"
          />
          {/* Dupatta accent */}
          <path d="M182 240 Q212 272 246 242" fill="none" stroke="#8F2D22" strokeWidth="4" />
          {/* Face */}
          <circle cx="212" cy="198" r="26" fill="#DDA67A" />
          <path d="M186 194 Q212 166 238 194 Q230 172 212 172 Q194 172 186 194 Z" fill="#23140C" />
          {/* Happy eyes & big laugh */}
          <path d="M198 196 Q203 191 208 196" fill="none" strokeWidth="2" />
          <path d="M217 196 Q222 191 227 196" fill="none" strokeWidth="2" />
          <path d="M203 208 Q212 217 221 208 Z" fill="#9E3B33" />
          {/* Raised hand holding clay bhar */}
          <path d="M242 262 Q272 265 280 282" fill="none" stroke="#DDA67A" strokeWidth="9" />
          <path d="M242 262 Q272 265 280 282" fill="none" stroke="#29170D" strokeWidth="2" />
        </g>

        {/* Friend 2 (Center-back: Boy in specs & olive shirt telling a funny story) */}
        <g stroke="#29170D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Torso */}
          <path
            d="M324 300 Q328 228 386 226 Q442 228 446 300 Z"
            fill="#4B6B4D"
          />
          {/* Collar */}
          <path d="M368 228 L386 246 L404 228" fill="#FAF0DC" />
          {/* Head */}
          <circle cx="386" cy="186" r="28" fill="#D59A6C" />
          <path d="M358 182 Q364 150 388 152 Q415 152 414 182 Q402 166 384 168 Q368 168 358 182 Z" fill="#1F120B" />
          {/* Specs */}
          <circle cx="375" cy="186" r="7.5" fill="none" strokeWidth="2" />
          <circle cx="397" cy="186" r="7.5" fill="none" strokeWidth="2" />
          <line x1="382.5" y1="186" x2="389.5" y2="186" strokeWidth="2" />
          {/* Smile */}
          <path d="M376 200 Q386 208 397 200" fill="none" strokeWidth="2.2" />
          {/* Expressive gesturing arm */}
          <path d="M432 258 Q465 245 478 265" fill="none" stroke="#D59A6C" strokeWidth="9" />
        </g>

        {/* Friend 3 (Right-back: Boy in cream panjabi/shirt leaning forward smiling) */}
        <g stroke="#29170D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* Torso */}
          <path
            d="M500 302 Q504 234 556 232 Q610 234 614 302 Z"
            fill="#E8D8B9"
          />
          {/* Head */}
          <circle cx="556" cy="192" r="27" fill="#CE9164" />
          <path d="M529 188 Q536 156 560 158 Q585 160 583 188 Q568 170 548 172 Z" fill="#21130C" />
          <circle cx="545" cy="190" r="2.2" fill="#21130C" stroke="none" />
          <circle cx="566" cy="190" r="2.2" fill="#21130C" stroke="none" />
          <path d="M546 202 Q556 211 567 202" fill="none" strokeWidth="2.2" />
        </g>

        {/* Wooden Canteen Table */}
        <g stroke="#2B170C" strokeWidth="2.6">
          <ellipse cx="400" cy="340" rx="255" ry="62" fill="url(#tableWood)" />
          <path d="M145 340 Q400 412 655 340 L655 356 Q400 428 145 356 Z" fill="#4E2813" />
          {/* Table Legs */}
          <rect x="240" y="390" width="16" height="105" fill="#42210F" />
          <rect x="544" y="390" width="16" height="105" fill="#42210F" />
          <rect x="392" y="402" width="18" height="95" fill="#361A0B" />
        </g>

        {/* Food & Chai Bhars on Table */}
        <g stroke="#2B170C" strokeWidth="2">
          {/* Plate 1: Golden Samosas & Chutney */}
          <ellipse cx="322" cy="336" rx="46" ry="18" fill="#F8F1E1" />
          <polygon points="298,336 314,316 328,336" fill="#D98A2B" />
          <polygon points="320,338 336,318 350,338" fill="#C9791D" />
          <circle cx="348" cy="335" r="7" fill="#4F8A47" />

          {/* Plate 2: Shared Roll / Snacks */}
          <ellipse cx="458" cy="334" rx="48" ry="18" fill="#F8F1E1" />
          <rect x="424" y="324" width="60" height="16" rx="8" fill="#D69545" />
          <line x1="454" y1="324" x2="454" y2="340" />

          {/* Clay Bhars (মাটির ভাঁড়) with Rising Steam */}
          {[
            { x: 266, y: 318 },
            { x: 382, y: 314 },
            { x: 526, y: 320 },
          ].map((cup, idx) => (
            <g key={idx}>
              <path
                d={`M${cup.x - 10} ${cup.y} L${cup.x + 10} ${cup.y} L${cup.x + 7} ${cup.y + 20} L${cup.x - 7} ${cup.y + 20} Z`}
                fill="#B85D34"
              />
              <ellipse cx={cup.x} cy={cup.y} rx="10" ry="3.5" fill="#7D4322" />
              {/* Steam Curls */}
              <path
                d={`M${cup.x - 2} ${cup.y - 6} Q${cup.x - 8} ${cup.y - 16} ${cup.x} ${cup.y - 24} Q${cup.x + 7} ${cup.y - 32} ${cup.x - 1} ${cup.y - 40}`}
                fill="none"
                stroke="#FFF6DF"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.78"
              />
            </g>
          ))}

          {/* College Notebook & Pen on Table Edge */}
          <polygon points="552,350 618,340 630,364 564,374" fill="#FAF2DE" />
          <line x1="585" y1="345" x2="597" y2="369" stroke="#C04A38" strokeWidth="1.5" />
        </g>

        {/* Foreground Friend 4 (Left-front shoulder/back view creating depth & intimacy) */}
        <g stroke="#29170D" strokeWidth="2.4" strokeLinecap="round">
          <path d="M90 500 Q98 375 154 358 Q208 362 222 500 Z" fill="#9E3B33" />
          <circle cx="152" cy="316" r="25" fill="#C98A5E" />
          {/* Hair */}
          <path d="M127 316 Q130 282 156 284 Q180 286 177 318 Q162 298 142 302 Z" fill="#1F120B" />
          {/* Arm reaching to table */}
          <path d="M196 382 Q232 346 258 332" fill="none" stroke="#C98A5E" strokeWidth="10" />
        </g>

        {/* Foreground Friend 5 (Right-front girl with backpack strap & ponytail laughing) */}
        <g stroke="#29170D" strokeWidth="2.4" strokeLinecap="round">
          <path d="M586 500 Q600 370 656 358 Q708 364 720 500 Z" fill="#2E6B5E" />
          {/* Backpack strap */}
          <path d="M622 365 Q614 430 622 496" fill="none" stroke="#3B2314" strokeWidth="8" />
          <circle cx="654" cy="316" r="24" fill="#DDA77C" />
          {/* Bun / Ponytail */}
          <circle cx="678" cy="306" r="13" fill="#23140C" />
          <path d="M630 314 Q634 284 658 286 Q680 290 676 318 Q656 298 636 306 Z" fill="#23140C" />
        </g>

        {/* Subtle Paper Grain Overlay */}
        <rect width="800" height="500" filter="url(#paperGrain)" pointerEvents="none" />

        {/* Handwritten-feel Vignette Border */}
        <rect
          x="10"
          y="10"
          width="780"
          height="480"
          rx="14"
          fill="none"
          stroke="#4A2B18"
          strokeWidth="2"
          opacity="0.35"
        />
      </svg>

      {/* Bottom Nostalgic Sketch Caption Bar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 via-obsidian/55 to-transparent px-4 py-3 flex items-center justify-between gap-2">
        <span className="font-bengali text-[12px] sm:text-[13px] font-semibold text-gold-soft">
          “বিকেলের আড্ডা, এক ভাঁড় চা আর চিরদিনের বন্ধুত্ব”
        </span>
        <span className="hidden sm:inline text-[10.5px] font-mono uppercase tracking-wider text-cream-text/85 bg-obsidian/75 px-2.5 py-0.5 rounded-full border border-gold-primary/40">
          Campus Sketch • আবর্তন
        </span>
      </div>
    </div>
  );
}
