import type { AvatarId } from '../types/math';

interface MascotCompanionProps {
  id: AvatarId;
  mood?: 'happy' | 'cheering' | 'thinking' | 'encouraging';
  tier?: 1 | 2 | 3 | 4 | 5;
  size?: number;
}

function MascotEyes({
  mood,
  cy = 48,
  lx = 49,
  rx = 71,
  lightStroke = false,
}: {
  mood: NonNullable<MascotCompanionProps['mood']>;
  cy?: number;
  lx?: number;
  rx?: number;
  lightStroke?: boolean;
}) {
  const ink = lightStroke ? '#FFFFFF' : '#0F172A';
  if (mood === 'cheering') {
    return (
      <g fill="none" stroke={ink} strokeWidth="3.2" strokeLinecap="round">
        <path d={`M${lx - 5} ${cy + 2} Q${lx} ${cy - 5} ${lx + 5} ${cy + 2}`} />
        <path d={`M${rx - 5} ${cy + 2} Q${rx} ${cy - 5} ${rx + 5} ${cy + 2}`} />
      </g>
    );
  }
  if (mood === 'thinking') {
    return (
      <g>
        <circle cx={lx} cy={cy - 1} r="4.2" fill={ink} />
        <circle cx={rx} cy={cy - 1} r="4.2" fill={ink} />
        <circle cx={lx + 1.4} cy={cy - 2.6} r="1.5" fill="#FFFFFF" />
        <circle cx={rx + 1.4} cy={cy - 2.6} r="1.5" fill="#FFFFFF" />
        <path
          d={`M${rx - 4} ${cy - 9} Q${rx} ${cy - 12} ${rx + 5} ${cy - 9}`}
          fill="none"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g>
      <circle cx={lx} cy={cy} r="4.1" fill={ink} />
      <circle cx={rx} cy={cy} r="4.1" fill={ink} />
      <circle cx={lx - 1.3} cy={cy - 1.5} r="1.6" fill="#FFFFFF" />
      <circle cx={rx - 1.3} cy={cy - 1.5} r="1.6" fill="#FFFFFF" />
    </g>
  );
}

function MascotMouth({
  mood,
  cy = 58,
  color = '#0F172A',
}: {
  mood: NonNullable<MascotCompanionProps['mood']>;
  cy?: number;
  color?: string;
}) {
  if (mood === 'cheering') {
    return (
      <g>
        <path d={`M53 ${cy - 2} Q60 ${cy + 9} 67 ${cy - 2} Z`} fill="#F43F5E" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        <path d={`M56 ${cy + 2} Q60 ${cy + 6} 64 ${cy + 2}`} fill="#FDA4AF" />
      </g>
    );
  }
  if (mood === 'thinking') {
    return <circle cx="62" cy={cy + 2} r="3" fill="none" stroke={color} strokeWidth="2.2" />;
  }
  return (
    <path
      d={`M54 ${cy} Q60 ${cy + 6.5} 66 ${cy}`}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  );
}

function MoodSparkles({ mood }: { mood: NonNullable<MascotCompanionProps['mood']> }) {
  if (mood === 'cheering') {
    return (
      <g aria-hidden="true">
        <path d="M18 28l2.5 5.5L26 36l-5.5 2.5L18 44l-2.5-5.5L10 36l5.5-2.5z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M103 22l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#F59E0B" stroke="#B45309" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="96" cy="48" r="3" fill="#38BDF8" />
        <circle cx="22" cy="56" r="2.5" fill="#F472B6" />
      </g>
    );
  }
  if (mood === 'encouraging') {
    return (
      <g aria-hidden="true">
        <path
          d="M99 31c-2.5-3.2-7-2.6-7 1.4 0 3.2 4.2 6.1 7 8.2 2.8-2.1 7-5 7-8.2 0-4-4.5-4.6-7-1.4z"
          fill="#FB7185"
          stroke="#E11D48"
          strokeWidth="1.3"
        />
        <circle cx="20" cy="42" r="3" fill="#FDE047" />
      </g>
    );
  }
  if (mood === 'thinking') {
    return (
      <g aria-hidden="true">
        <circle cx="96" cy="24" r="3.5" fill="#38BDF8" />
        <circle cx="104" cy="17" r="2.2" fill="#FACC15" />
        <path d="M98 34c2-2 5.5-1.5 5.5 1.2 0 1.6-1.5 2.4-2.5 3.1v1.4" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="101" cy="43" r="1.4" fill="#0284C7" />
      </g>
    );
  }
  return (
    <g aria-hidden="true">
      <circle cx="20" cy="34" r="2.6" fill="#FDE047" />
      <circle cx="100" cy="38" r="2.4" fill="#86EFAC" />
    </g>
  );
}

function EvolutionCape({ tier }: { tier: 1 | 2 | 3 | 4 | 5 }) {
  if (tier < 4) return null;
  const fill = tier === 5 ? '#F59E0B' : '#F43F5E';
  const stroke = tier === 5 ? '#B45309' : '#BE123C';
  return (
    <path
      d="M34 68 C22 82 18 98 22 108 Q60 118 98 108 C102 98 98 82 86 68 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  );
}

function EvolutionFrontAccessory({ tier }: { tier: 1 | 2 | 3 | 4 | 5 }) {
  if (tier === 2) {
    return (
      <g>
        <path d="M38 69 Q60 79 82 69 L80 77 Q60 86 40 77 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.8" />
        <path d="M62 76 L72 91 L60 87 L52 90 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="60" cy="76" r="3.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.4" />
      </g>
    );
  }
  if (tier >= 4) {
    return (
      <g>
        <path d="M40 69 Q60 78 80 69 L78 75 Q60 83 42 75 Z" fill={tier === 5 ? '#F59E0B' : '#F43F5E'} stroke={tier === 5 ? '#B45309' : '#BE123C'} strokeWidth="1.6" />
        <circle cx="60" cy="80" r="6.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
        <path d="M60 75.5l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#FFFBEB" />
      </g>
    );
  }
  return null;
}

function EvolutionHeadgear({ tier, topY }: { tier: 1 | 2 | 3 | 4 | 5; topY: number }) {
  if (tier === 1) {
    return (
      <g transform={`translate(60, ${topY})`}>
        <path d="M0 4 Q-2 -6 2 -13" fill="none" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 -8 C-11 -16 -14 -7 -2 -3 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
        <path d="M1 -10 C12 -18 15 -9 3 -5 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
      </g>
    );
  }
  if (tier === 3) {
    return (
      <g transform={`translate(60, ${topY})`}>
        <rect x="-15" y="-5" width="30" height="8" rx="3" fill="#6D28D9" stroke="#4C1D95" strokeWidth="1.6" />
        <polygon points="0,-16 -24,-6 0,2 24,-6" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M18 -4 L22 9" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="22" cy="11" r="3" fill="#F59E0B" />
      </g>
    );
  }
  if (tier === 5) {
    return (
      <g transform={`translate(60, ${topY})`}>
        <path
          d="M-19 2 L-22 -14 L-10 -6 L0 -20 L10 -6 L22 -14 L19 2 Z"
          fill="#FACC15"
          stroke="#B45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="-7" r="3.2" fill="#F43F5E" />
        <circle cx="-11" cy="-2" r="2.2" fill="#0EA5E9" />
        <circle cx="11" cy="-2" r="2.2" fill="#22C55E" />
      </g>
    );
  }
  return null;
}

export function MascotCompanion({
  id,
  mood = 'happy',
  tier = 1,
  size = 104,
}: MascotCompanionProps) {
  const animClass =
    mood === 'cheering'
      ? 'mascot-svg mascot-svg--cheering'
      : 'mascot-svg mascot-svg--happy';
  const armAngle = mood === 'cheering' ? -36 : 12;
  const topY = id === 'bunny' ? 25 : id === 'dragon' ? 22 : 24;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={animClass}
      role="img"
      aria-label="Linh vật đồng hành"
    >
      {/* Soft ground shadow */}
      <ellipse cx="60" cy="109" rx="30" ry="7" fill="rgba(15, 23, 42, 0.12)" />

      {/* Behind cape for tier 4 & 5 */}
      <EvolutionCape tier={tier} />

      {/* Mood sparkles / hearts */}
      <MoodSparkles mood={mood} />

      {id === 'owl' && (
        <g>
          {/* Feet */}
          <ellipse cx="48" cy="103" rx="8" ry="4.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
          <ellipse cx="72" cy="103" rx="8" ry="4.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
          {/* Wings */}
          <ellipse cx="29" cy="80" rx="11" ry="18" transform={`rotate(${armAngle} 33 74)`} fill="#16A34A" stroke="#15803D" strokeWidth="2.2" />
          <ellipse cx="91" cy="80" rx="11" ry="18" transform={`rotate(${-armAngle} 87 74)`} fill="#16A34A" stroke="#15803D" strokeWidth="2.2" />
          {/* Chubby body */}
          <ellipse cx="60" cy="79" rx="28" ry="25" fill="#22C55E" stroke="#15803D" strokeWidth="2.6" />
          <ellipse cx="60" cy="83" rx="19" ry="17" fill="#DCFCE7" />
          <path d="M51 79q4 4 8 0M61 79q4 4 8 0M56 87q4 4 8 0" fill="none" stroke="#86EFAC" strokeWidth="2.2" strokeLinecap="round" />
          {/* Ear tufts & head */}
          <polygon points="34,34 40,18 52,30" fill="#16A34A" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="86,34 80,18 68,30" fill="#16A34A" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="60" cy="48" r="25" fill="#22C55E" stroke="#15803D" strokeWidth="2.6" />
          {/* Eye mask */}
          <circle cx="49" cy="47" r="10.5" fill="#FFFFFF" stroke="#15803D" strokeWidth="2" />
          <circle cx="71" cy="47" r="10.5" fill="#FFFFFF" stroke="#15803D" strokeWidth="2" />
          <MascotEyes mood={mood} cy={47} lx={49} rx={71} />
          {/* Cheeks & beak */}
          <ellipse cx="40" cy="57" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="80" cy="57" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.7" />
          <polygon points="60,52 54,60 66,60" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      )}

      {id === 'fox' && (
        <g>
          {/* Fluffy tail */}
          <path d="M84 89 C104 82 108 66 96 60 C92 66 86 73 79 80 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M96 60 C100 63 102 68 98 73 C94 69 93 65 96 60 Z" fill="#FFF7ED" />
          {/* Feet & paws */}
          <ellipse cx="48" cy="103" rx="8" ry="4.5" fill="#C2410C" />
          <ellipse cx="72" cy="103" rx="8" ry="4.5" fill="#C2410C" />
          <ellipse cx="32" cy="80" rx="8" ry="13" transform={`rotate(${armAngle} 34 74)`} fill="#F97316" stroke="#C2410C" strokeWidth="2.2" />
          <ellipse cx="88" cy="80" rx="8" ry="13" transform={`rotate(${-armAngle} 86 74)`} fill="#F97316" stroke="#C2410C" strokeWidth="2.2" />
          {/* Body */}
          <ellipse cx="60" cy="81" rx="25" ry="23" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <ellipse cx="60" cy="84" rx="16" ry="16" fill="#FFF7ED" />
          {/* Ears & head */}
          <polygon points="34,42 40,15 55,34" fill="#EA580C" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="86,42 80,15 65,34" fill="#EA580C" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="39,38 42,22 51,34" fill="#FFEDD5" />
          <polygon points="81,38 78,22 69,34" fill="#FFEDD5" />
          <ellipse cx="60" cy="49" rx="26" ry="22" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <path d="M35 50 C43 52 52 68 60 70 C68 68 77 52 85 50 C79 65 70 71 60 71 C50 71 41 65 35 50 Z" fill="#FFF7ED" />
          <MascotEyes mood={mood} cy={47} />
          <ellipse cx="42" cy="54" rx="4.5" ry="2.6" fill="#FB7185" opacity="0.5" />
          <ellipse cx="78" cy="54" rx="4.5" ry="2.6" fill="#FB7185" opacity="0.5" />
          <ellipse cx="60" cy="56" rx="4" ry="3" fill="#0F172A" />
          <MascotMouth mood={mood} cy={61} />
        </g>
      )}

      {id === 'cat' && (
        <g>
          {/* Tail */}
          <path d="M84 91 Q104 86 98 67" fill="none" stroke="#0EA5E9" strokeWidth="8" strokeLinecap="round" />
          <path d="M84 91 Q104 86 98 67" fill="none" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
          {/* Feet & arms */}
          <ellipse cx="48" cy="103" rx="8" ry="4.5" fill="#0369A1" />
          <ellipse cx="72" cy="103" rx="8" ry="4.5" fill="#0369A1" />
          <ellipse cx="32" cy="80" rx="8" ry="13" transform={`rotate(${armAngle} 34 74)`} fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          <ellipse cx="88" cy="80" rx="8" ry="13" transform={`rotate(${-armAngle} 86 74)`} fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          {/* Body */}
          <ellipse cx="60" cy="81" rx="25" ry="23" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <ellipse cx="60" cy="84" rx="16" ry="16" fill="#E0F2FE" />
          {/* Ears & head */}
          <polygon points="35,42 40,17 55,34" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="85,42 80,17 65,34" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="40,38 43,24 51,34" fill="#BAE6FD" />
          <polygon points="80,38 77,24 69,34" fill="#BAE6FD" />
          <circle cx="60" cy="49" r="24" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          {/* Stripes */}
          <path d="M54 27v7M60 25v9M66 27v7" stroke="#0369A1" strokeWidth="2.6" strokeLinecap="round" />
          <MascotEyes mood={mood} cy={47} />
          <ellipse cx="42" cy="54" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.65" />
          <ellipse cx="78" cy="54" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.65" />
          <path d="M31 49h10M79 49h10M32 54l9-1M79 53l9 1" stroke="#0C4A6E" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="60,52 57,55 63,55" fill="#FB7185" />
          <MascotMouth mood={mood} cy={58} />
        </g>
      )}

      {id === 'panda' && (
        <g>
          {/* Feet & arms */}
          <ellipse cx="48" cy="103" rx="8.5" ry="5" fill="#1E293B" />
          <ellipse cx="72" cy="103" rx="8.5" ry="5" fill="#1E293B" />
          <ellipse cx="32" cy="80" rx="9" ry="14" transform={`rotate(${armAngle} 34 74)`} fill="#1E293B" />
          <ellipse cx="88" cy="80" rx="9" ry="14" transform={`rotate(${-armAngle} 86 74)`} fill="#1E293B" />
          {/* Body */}
          <ellipse cx="60" cy="81" rx="26" ry="23" fill="#FFFFFF" stroke="#334155" strokeWidth="2.6" />
          {/* Ears & head */}
          <circle cx="40" cy="30" r="10" fill="#1E293B" />
          <circle cx="80" cy="30" r="10" fill="#1E293B" />
          <circle cx="60" cy="49" r="24.5" fill="#FFFFFF" stroke="#334155" strokeWidth="2.6" />
          {/* Eye patches */}
          <ellipse cx="49" cy="47" rx="7.5" ry="8.5" transform="rotate(-15 49 47)" fill="#1E293B" />
          <ellipse cx="71" cy="47" rx="7.5" ry="8.5" transform="rotate(15 71 47)" fill="#1E293B" />
          <MascotEyes mood={mood} cy={47} lightStroke />
          <ellipse cx="40" cy="56" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="80" cy="56" rx="4.5" ry="2.6" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="60" cy="55" rx="4" ry="2.8" fill="#1E293B" />
          <MascotMouth mood={mood} cy={60} />
        </g>
      )}

      {id === 'bunny' && (
        <g>
          {/* Tail */}
          <circle cx="84" cy="92" r="7" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2" />
          {/* Feet & arms */}
          <ellipse cx="48" cy="103" rx="9" ry="4.5" fill="#FFE4E6" stroke="#FB7185" strokeWidth="2" />
          <ellipse cx="72" cy="103" rx="9" ry="4.5" fill="#FFE4E6" stroke="#FB7185" strokeWidth="2" />
          <ellipse cx="33" cy="80" rx="8" ry="13" transform={`rotate(${armAngle} 35 74)`} fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.2" />
          <ellipse cx="87" cy="80" rx="8" ry="13" transform={`rotate(${-armAngle} 85 74)`} fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.2" />
          {/* Body */}
          <ellipse cx="60" cy="81" rx="24" ry="23" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.5" />
          <ellipse cx="60" cy="84" rx="14" ry="14" fill="#FFE4E6" />
          {/* Long ears & head */}
          <ellipse cx="47" cy="22" rx="7.5" ry="17" transform="rotate(-10 47 26)" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.3" />
          <ellipse cx="47" cy="22" rx="3.5" ry="11" transform="rotate(-10 47 26)" fill="#FECDD3" />
          <ellipse cx="73" cy="22" rx="7.5" ry="17" transform="rotate(10 73 26)" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.3" />
          <ellipse cx="73" cy="22" rx="3.5" ry="11" transform="rotate(10 73 26)" fill="#FECDD3" />
          <circle cx="60" cy="50" r="23" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.5" />
          <MascotEyes mood={mood} cy={49} />
          <ellipse cx="42" cy="56" rx="4.8" ry="2.8" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="78" cy="56" rx="4.8" ry="2.8" fill="#FDA4AF" opacity="0.7" />
          <circle cx="60" cy="55" r="2.8" fill="#F43F5E" />
          <MascotMouth mood={mood} cy={60} color="#881337" />
        </g>
      )}

      {id === 'dragon' && (
        <g>
          {/* Mini wings */}
          <path d="M36 74 L18 62 L24 80 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          <path d="M84 74 L102 62 L96 80 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          {/* Feet & arms */}
          <ellipse cx="48" cy="103" rx="8.5" ry="4.5" fill="#0F766E" />
          <ellipse cx="72" cy="103" rx="8.5" ry="4.5" fill="#0F766E" />
          <ellipse cx="32" cy="80" rx="8" ry="13" transform={`rotate(${armAngle} 34 74)`} fill="#14B8A6" stroke="#0F766E" strokeWidth="2.2" />
          <ellipse cx="88" cy="80" rx="8" ry="13" transform={`rotate(${-armAngle} 86 74)`} fill="#14B8A6" stroke="#0F766E" strokeWidth="2.2" />
          {/* Body */}
          <ellipse cx="60" cy="81" rx="25" ry="23" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.5" />
          <ellipse cx="60" cy="84" rx="16" ry="16" fill="#99F6E4" />
          {/* Horns & head */}
          <polygon points="40,34 45,14 54,30" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="80,34 75,14 66,30" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          <rect x="36" y="27" width="48" height="44" rx="21" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.5" />
          <ellipse cx="60" cy="59" rx="16" ry="9" fill="#99F6E4" />
          <MascotEyes mood={mood} cy={46} />
          <circle cx="55" cy="57" r="1.7" fill="#0F766E" />
          <circle cx="65" cy="57" r="1.7" fill="#0F766E" />
          <MascotMouth mood={mood} cy={61} color="#134E4A" />
        </g>
      )}

      {/* Evolution front & head accessories */}
      <EvolutionFrontAccessory tier={tier} />
      <EvolutionHeadgear tier={tier} topY={topY} />
    </svg>
  );
}
