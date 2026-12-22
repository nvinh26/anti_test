import { AVATARS } from '../data/avatars';
import type { AvatarId } from '../types/math';

export function AvatarBadge({ id, size = 32 }: { id: AvatarId; size?: number }) {
  const meta = AVATARS.find((a) => a.id === id) ?? AVATARS[0];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      style={{ borderRadius: '50%', flexShrink: 0 }}
    >
      <circle cx="24" cy="24" r="24" fill={meta.bg} />
      {id === 'owl' && (
        <g>
          <path d="M13 18l4-6 7 4 7-4 4 6" fill={meta.accent} />
          <circle cx="24" cy="26" r="12" fill="#D97706" fillOpacity="0.22" stroke={meta.accent} strokeWidth="2.2" />
          <circle cx="19" cy="24" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="29" cy="24" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="19" cy="24" r="1.8" fill="#0F172A" />
          <circle cx="29" cy="24" r="1.8" fill="#0F172A" />
          <polygon points="24,27 21,31 27,31" fill="#F59E0B" />
        </g>
      )}
      {id === 'fox' && (
        <g>
          <polygon points="12,18 17,9 23,19" fill="#EA580C" />
          <polygon points="36,18 31,9 25,19" fill="#EA580C" />
          <ellipse cx="24" cy="27" rx="12" ry="10.5" fill="#F97316" />
          <path d="M12 27c4 2 8 8 12 10 4-2 8-8 12-10-4 6-8 10.5-12 10.5S16 33 12 27z" fill="#FFF7ED" />
          <circle cx="19" cy="25" r="1.9" fill="#0F172A" />
          <circle cx="29" cy="25" r="1.9" fill="#0F172A" />
          <circle cx="24" cy="31" r="2.2" fill="#0F172A" />
        </g>
      )}
      {id === 'cat' && (
        <g>
          <polygon points="12,21 15,10 22,17" fill="#3B82F6" />
          <polygon points="36,21 33,10 26,17" fill="#3B82F6" />
          <circle cx="24" cy="27" r="11.5" fill="#60A5FA" />
          <circle cx="19.5" cy="25.5" r="1.9" fill="#0F172A" />
          <circle cx="28.5" cy="25.5" r="1.9" fill="#0F172A" />
          <path d="M22 30l2 1.8 2-1.8" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M11 28h5M32 28h5M12 31.5l4-.5M36 31.5l-4-.5" stroke="#1E3A8A" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}
      {id === 'panda' && (
        <g>
          <circle cx="14" cy="16" r="5" fill="#1E293B" />
          <circle cx="34" cy="16" r="5" fill="#1E293B" />
          <circle cx="24" cy="26.5" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
          <ellipse cx="19" cy="25.5" rx="3.4" ry="4" transform="rotate(-15 19 25.5)" fill="#1E293B" />
          <ellipse cx="29" cy="25.5" rx="3.4" ry="4" transform="rotate(15 29 25.5)" fill="#1E293B" />
          <circle cx="19.3" cy="25" r="1.3" fill="#FFFFFF" />
          <circle cx="28.7" cy="25" r="1.3" fill="#FFFFFF" />
          <ellipse cx="24" cy="31" rx="2.4" ry="1.8" fill="#1E293B" />
        </g>
      )}
      {id === 'bunny' && (
        <g>
          <ellipse cx="18" cy="15" rx="4" ry="8.5" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <ellipse cx="30" cy="15" rx="4" ry="8.5" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <ellipse cx="18" cy="15" rx="1.8" ry="5" fill="#FECDD3" />
          <ellipse cx="30" cy="15" rx="1.8" ry="5" fill="#FECDD3" />
          <circle cx="24" cy="29" r="11" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <circle cx="19.5" cy="27.5" r="1.8" fill="#0F172A" />
          <circle cx="28.5" cy="27.5" r="1.8" fill="#0F172A" />
          <circle cx="24" cy="31" r="1.9" fill="#F43F5E" />
        </g>
      )}
      {id === 'dragon' && (
        <g>
          <polygon points="15,17 17,10 21,16" fill="#F59E0B" />
          <polygon points="33,17 31,10 27,16" fill="#F59E0B" />
          <rect x="13" y="16" width="22" height="21" rx="10" fill="#14B8A6" />
          <ellipse cx="24" cy="32" rx="7.5" ry="4.5" fill="#99F6E4" />
          <circle cx="19.5" cy="24" r="2" fill="#0F172A" />
          <circle cx="28.5" cy="24" r="2" fill="#0F172A" />
          <circle cx="21.5" cy="31" r="1.1" fill="#0F766E" />
          <circle cx="26.5" cy="31" r="1.1" fill="#0F766E" />
        </g>
      )}
    </svg>
  );
}
