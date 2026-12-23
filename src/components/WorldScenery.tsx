import type { GradeLevel } from '../types/math';

export function WorldEmblemIcon({ grade, size = 24 }: { grade: GradeLevel; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      {grade === 1 && (
        <g>
          <path d="M14 23V12" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M14 14C6 14 5 7 13 7c1 4 1 7 1 7z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
          <path d="M14 12c8 0 9-7 1-7-1 4-1 7-1 7z" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          <path d="M8 23h12" stroke="#B45309" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}
      {grade === 2 && (
        <g>
          <circle cx="14" cy="14" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
          <path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.2 6.2l2.1 2.1M19.7 19.7l2.1 2.1M21.8 6.2l-2.1 2.1M8.3 19.7l-2.1 2.1" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}
      {grade === 3 && (
        <g>
          <path d="M4 16c3-3 6-3 9 0s6 3 9 0" fill="none" stroke="#0EA5E9" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M4 21c3-3 6-3 9 0s6 3 9 0" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="14,4 14,13 21,13" fill="#F43F5E" />
          <path d="M8 14h12l-2 3H10z" fill="#F59E0B" />
        </g>
      )}
      {grade === 4 && (
        <g>
          <path d="M14 4c-5.5 0-8.5 3.6-8.5 8 0 4.5 4.8 7 6.5 9h4c1.7-2 6.5-4.5 6.5-9 0-4.4-3-8-8.5-8z" fill="#F43F5E" stroke="#BE123C" strokeWidth="1.6" />
          <path d="M14 4c-2.5 3-2.5 11 0 17M14 4c2.5 3 2.5 11 0 17" fill="none" stroke="#FFE4E6" strokeWidth="1.5" />
          <rect x="11.5" y="22.5" width="5" height="3.2" rx="1" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
        </g>
      )}
      {grade === 5 && (
        <g>
          <polygon points="3,23 11,8 19,23" fill="#14B8A6" stroke="#0F766E" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="12,23 18,12 25,23" fill="#0D9488" stroke="#0F766E" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="11,8 8.3,13 13.7,13" fill="#FFFFFF" />
          <circle cx="20" cy="6.5" r="2.6" fill="#FACC15" />
        </g>
      )}
    </svg>
  );
}

export function WorldMapScenery({ grade }: { grade: GradeLevel }) {
  const trailPath =
    'M 94 74 C 206 74, 224 184, 250 188 C 304 196, 350 288, 362 308 C 330 358, 226 406, 200 416 C 148 438, 108 498, 94 536';

  return (
    <svg
      className="path-svg-scenery"
      viewBox="0 0 620 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {grade === 1 && (
        <g>
          <defs>
            <linearGradient id="g1-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="48%" stopColor="#E0F9FF" />
              <stop offset="100%" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>
          <rect width="620" height="620" fill="url(#g1-sky)" />
          {/* Sun & clouds */}
          <circle cx="520" cy="84" r="46" fill="#FEF08A" opacity="0.65" />
          <circle cx="520" cy="84" r="30" fill="#FACC15" />
          <g fill="#FFFFFF" opacity="0.9">
            <ellipse cx="140" cy="70" rx="46" ry="18" />
            <ellipse cx="165" cy="58" rx="28" ry="18" />
            <ellipse cx="380" cy="112" rx="40" ry="15" />
            <ellipse cx="404" cy="100" rx="24" ry="14" />
          </g>
          {/* Rolling meadows */}
          <path d="M0 240 Q180 155 370 230 T620 205 V620 H0 Z" fill="#BBF7D0" />
          <path d="M0 320 Q160 250 360 330 T620 295 V620 H0 Z" fill="#86EFAC" />
          <path d="M0 445 Q210 385 415 460 T620 420 V620 H0 Z" fill="#4ADE80" opacity="0.7" />
          {/* Cute round trees */}
          <g>
            <rect x="498" y="232" width="12" height="32" rx="5" fill="#92400E" />
            <circle cx="504" cy="212" r="30" fill="#16A34A" />
            <circle cx="486" cy="222" r="20" fill="#22C55E" />
            <circle cx="522" cy="224" r="18" fill="#4ADE80" />
          </g>
          <g>
            <rect x="52" y="346" width="11" height="28" rx="5" fill="#92400E" />
            <circle cx="58" cy="328" r="24" fill="#16A34A" />
            <circle cx="44" cy="336" r="16" fill="#22C55E" />
          </g>
          {/* Pine tree right bottom */}
          <polygon points="528,450 562,516 494,516" fill="#15803D" />
          <polygon points="528,424 554,478 502,478" fill="#22C55E" />
          <rect x="523" y="514" width="10" height="20" rx="3" fill="#78350F" />
          {/* Daisies */}
          <g>
            <circle cx="442" cy="390" r="6" fill="#FFFFFF" /><circle cx="442" cy="390" r="2.8" fill="#FACC15" />
            <circle cx="470" cy="410" r="5" fill="#FFFFFF" /><circle cx="470" cy="410" r="2.2" fill="#FACC15" />
            <circle cx="170" cy="272" r="5.5" fill="#FFFFFF" /><circle cx="170" cy="272" r="2.5" fill="#F472B6" />
          </g>
        </g>
      )}

      {grade === 2 && (
        <g>
          <defs>
            <linearGradient id="g2-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#ECFCCB" />
            </linearGradient>
          </defs>
          <rect width="620" height="620" fill="url(#g2-sky)" />
          <circle cx="510" cy="82" r="50" fill="#FDE047" opacity="0.55" />
          <circle cx="510" cy="82" r="32" fill="#F59E0B" />
          <g fill="#FFFFFF" opacity="0.88">
            <ellipse cx="160" cy="68" rx="44" ry="16" />
            <ellipse cx="185" cy="56" rx="26" ry="16" />
            <ellipse cx="370" cy="96" rx="36" ry="14" />
          </g>
          <path d="M0 245 Q200 170 400 240 T620 215 V620 H0 Z" fill="#D9F99D" />
          <path d="M0 340 Q180 265 390 345 T620 315 V620 H0 Z" fill="#BEF264" />
          <path d="M0 460 Q220 400 425 468 T620 440 V620 H0 Z" fill="#A3E635" opacity="0.6" />
          {/* Warm autumn-sun forest trees */}
          <g>
            <rect x="496" y="218" width="12" height="36" rx="4" fill="#92400E" />
            <circle cx="502" cy="198" r="30" fill="#EA580C" />
            <circle cx="484" cy="210" r="20" fill="#F59E0B" />
            <circle cx="520" cy="208" r="18" fill="#FACC15" />
          </g>
          <g>
            <rect x="48" y="328" width="11" height="32" rx="4" fill="#92400E" />
            <circle cx="54" cy="310" r="25" fill="#F59E0B" />
            <circle cx="68" cy="318" r="17" fill="#FACC15" />
          </g>
          {/* Cute mushrooms */}
          <g transform="translate(502, 480)">
            <rect x="-8" y="4" width="16" height="18" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <path d="M-20 8 C-20 -12 20 -12 20 8 Z" fill="#EF4444" />
            <circle cx="-7" cy="-1" r="3" fill="#FFFFFF" />
            <circle cx="6" cy="1" r="3.5" fill="#FFFFFF" />
          </g>
          {/* Sunflowers */}
          <g transform="translate(460, 392)">
            <line x1="0" y1="0" x2="0" y2="28" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
            <circle cx="0" cy="0" r="12" fill="#FACC15" stroke="#F59E0B" strokeWidth="4" />
            <circle cx="0" cy="0" r="6" fill="#78350F" />
          </g>
        </g>
      )}

      {grade === 3 && (
        <g>
          <defs>
            <linearGradient id="g3-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="32%" stopColor="#E0F2FE" />
              <stop offset="33%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect width="620" height="620" fill="url(#g3-sky)" />
          <circle cx="520" cy="68" r="28" fill="#FDE047" />
          <g fill="#FFFFFF" opacity="0.9">
            <ellipse cx="145" cy="54" rx="44" ry="15" />
            <ellipse cx="170" cy="43" rx="24" ry="13" />
          </g>
          {/* Sandy islands */}
          <ellipse cx="112" cy="108" rx="92" ry="44" fill="#FEF3C7" />
          <ellipse cx="520" cy="495" rx="98" ry="54" fill="#FDE68A" />
          <ellipse cx="128" cy="540" rx="118" ry="58" fill="#FEF3C7" />
          {/* Gentle lagoon wave crests */}
          <g fill="none" stroke="#E0F2FE" strokeWidth="4" strokeLinecap="round" opacity="0.75">
            <path d="M270 250q18-10 36 0t36 0" />
            <path d="M60 350q20-10 40 0t40 0" />
            <path d="M350 470q18-10 36 0t36 0" />
            <path d="M430 185q16-8 32 0" />
          </g>
          {/* Sailboat in open upper-right lagoon */}
          <g transform="translate(530, 96)">
            <path d="M-24 12 H24 L18 22 H-18 Z" fill="#F43F5E" />
            <line x1="0" y1="12" x2="0" y2="-22" stroke="#78350F" strokeWidth="3" />
            <polygon points="2,-20 2,9 22,9" fill="#FFFFFF" />
            <polygon points="-2,-14 -2,9 -16,9" fill="#FEF08A" />
          </g>
          {/* Palm tree on lower-right sunny island */}
          <g transform="translate(534, 488)">
            <path d="M0 10 Q-6 -26 6 -48" fill="none" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
            <path d="M6 -48 Q-18 -60 -30 -38" fill="none" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
            <path d="M6 -48 Q28 -62 36 -38" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
            <path d="M6 -48 Q-6 -72 18 -68" fill="none" stroke="#4ADE80" strokeWidth="7" strokeLinecap="round" />
          </g>
          {/* Starfish & bubbles */}
          <circle cx="290" cy="400" r="6" fill="#E0F2FE" opacity="0.65" />
          <circle cx="310" cy="382" r="4" fill="#FFFFFF" opacity="0.65" />
          <path d="M460 518l4 10 10 1-8 7 2 10-8-6-8 6 2-10-8-7 10-1z" fill="#FB7185" />
        </g>
      )}

      {grade === 4 && (
        <g>
          <defs>
            <linearGradient id="g4-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="50%" stopColor="#FFEDD5" />
              <stop offset="100%" stopColor="#FCE7F3" />
            </linearGradient>
          </defs>
          <rect width="620" height="620" fill="url(#g4-sky)" />
          {/* Soft rainbow arch */}
          <g fill="none" strokeWidth="10" opacity="0.45">
            <path d="M90 250 A220 190 0 0 1 530 250" stroke="#F43F5E" />
            <path d="M100 250 A210 180 0 0 1 520 250" stroke="#FBBF24" />
            <path d="M110 250 A200 170 0 0 1 510 250" stroke="#34D399" />
            <path d="M120 250 A190 160 0 0 1 500 250" stroke="#38BDF8" />
          </g>
          {/* Hot-air balloon */}
          <g transform="translate(505, 112)">
            <ellipse cx="0" cy="0" rx="28" ry="33" fill="#F43F5E" />
            <path d="M0 -33 C-12 -18 -12 18 0 33" fill="none" stroke="#FDE68A" strokeWidth="9" />
            <line x1="-8" y1="31" x2="-6" y2="44" stroke="#78350F" strokeWidth="1.8" />
            <line x1="8" y1="31" x2="6" y2="44" stroke="#78350F" strokeWidth="1.8" />
            <rect x="-10" y="43" width="20" height="12" rx="3" fill="#D97706" />
          </g>
          {/* Canyon valley layers */}
          <path d="M0 265 Q180 185 370 255 T620 230 V620 H0 Z" fill="#FECDD3" />
          <path d="M0 365 Q200 295 405 370 T620 340 V620 H0 Z" fill="#FDA4AF" opacity="0.72" />
          <path d="M0 470 Q210 410 420 478 T620 455 V620 H0 Z" fill="#FB7185" opacity="0.48" />
          {/* Pastel crystals */}
          <polygon points="485,495 500,448 518,495" fill="#A78BFA" opacity="0.85" />
          <polygon points="512,495 524,462 538,495" fill="#C4B5FD" opacity="0.9" />
          <polygon points="44,335 56,296 70,335" fill="#FDE047" opacity="0.85" />
        </g>
      )}

      {grade === 5 && (
        <g>
          <defs>
            <linearGradient id="g5-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CCFBF1" />
              <stop offset="48%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#EDE9FE" />
            </linearGradient>
          </defs>
          <rect width="620" height="620" fill="url(#g5-sky)" />
          {/* Daylight sparkles */}
          <g fill="#FACC15" opacity="0.85">
            <circle cx="96" cy="58" r="4" />
            <circle cx="290" cy="48" r="3.5" />
            <circle cx="430" cy="70" r="4.5" />
            <circle cx="545" cy="110" r="3.5" />
          </g>
          {/* Fluffy clouds */}
          <g fill="#FFFFFF" opacity="0.85">
            <ellipse cx="145" cy="112" rx="46" ry="15" />
            <ellipse cx="470" cy="150" rx="50" ry="16" />
          </g>
          {/* Snow-capped jade peaks */}
          <polygon points="0,420 155,190 325,420" fill="#5EEAD4" />
          <polygon points="155,190 112,256 156,242 198,256" fill="#FFFFFF" />
          <polygon points="220,445 430,165 620,445" fill="#2DD4BF" />
          <polygon points="430,165 376,238 426,220 482,238" fill="#FFFFFF" />
          <path d="M0 440 Q180 390 360 445 T620 415 V620 H0 Z" fill="#99F6E4" />
          <path d="M0 515 Q220 470 430 520 T620 495 V620 H0 Z" fill="#C4B5FD" opacity="0.52" />
          {/* Observatory dome on right peak */}
          <g transform="translate(500, 420)">
            <rect x="-24" y="0" width="48" height="28" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
            <path d="M-24 2 A24 24 0 0 1 24 2 Z" fill="#38BDF8" stroke="#0F766E" strokeWidth="2" />
            <rect x="-6" y="12" width="12" height="16" rx="4" fill="#FDE047" />
          </g>
        </g>
      )}

      {/* Bright golden-sand winding trail connecting all 5 nodes */}
      <path
        d={trailPath}
        fill="none"
        stroke="rgba(255, 255, 255, 0.85)"
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={trailPath}
        fill="none"
        stroke={grade === 3 ? '#FDE68A' : grade === 4 ? '#FED7AA' : grade === 5 ? '#E9D5FF' : '#FEF08A'}
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={trailPath}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="10 14"
        opacity="0.95"
      />
    </svg>
  );
}
