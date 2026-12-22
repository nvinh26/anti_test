import type { BadgeDef, TopicIconName } from '../types/math';

export function StarIcon({
  filled = true,
  size = 18,
  monoWhite = false,
}: {
  filled?: boolean;
  size?: number;
  monoWhite?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.4l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.2l-5.8 3.06 1.11-6.46-4.7-4.58 6.49-.94L12 2.4z"
        fill={monoWhite ? '#FFFFFF' : filled ? '#F5A623' : '#E7E0D2'}
        stroke={monoWhite ? '#FFFFFF' : filled ? '#C97B08' : '#C9BFA9'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlameIcon({
  size = 16,
  monoWhite = false,
}: {
  size?: number;
  monoWhite?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12.6 2.2c.6 3-1.4 4.8-1.4 7.1 0 1.2.8 2.1 2 2.1 1.1 0 2.1-.8 2.4-2.2 2.1 1.7 3.4 4.1 3.4 6.7A7 7 0 115 15.9c0-2.9 1.6-5.2 3.4-7.1 1.8-1.9 3.6-3.7 4.2-6.6z"
        fill={monoWhite ? '#FFFFFF' : '#E9623D'}
      />
      <path
        d="M12 12.2c1.4 1.3 2.5 2.7 2.5 4.2a2.5 2.5 0 01-5 0c0-1.5 1.1-2.9 2.5-4.2z"
        fill={monoWhite ? '#E25648' : '#FCD16C'}
      />
    </svg>
  );
}

export function NavIcon({
  name,
  size = 18,
}: {
  name:
    | 'home'
    | 'speed'
    | 'tools'
    | 'progress'
    | 'sound-on'
    | 'sound-off'
    | 'hint'
    | 'back'
    | 'book'
    | 'arrow-right'
    | 'speaker'
    | 'pencil'
    | 'printer'
    | 'check';
  size?: number;
}) {
  const stroke = 'currentColor';
  switch (name) {
    case 'home':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M9.5 20v-6h5v6" />
        </svg>
      );
    case 'speed':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 2L4.5 13H11l-1 9 9.5-11H13l0-9z" />
        </svg>
      );
    case 'tools':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'progress':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 20V11" />
          <path d="M12 20V5" />
          <path d="M18 20v-7" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'sound-on':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 010 7" />
          <path d="M18.5 5.5a9 9 0 010 13" />
        </svg>
      );
    case 'sound-off':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M22 9l-6 6" />
          <path d="M16 9l6 6" />
        </svg>
      );
    case 'hint':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 00-4 12.7c.7.5 1 1.2 1 2V17h6v-.3c0-.8.3-1.5 1-2A7 7 0 0012 2z" />
        </svg>
      );
    case 'back':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      );
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5v-16z" />
          <path d="M4 18.5A2.5 2.5 0 016.5 16H20" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      );
    case 'speaker':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 010 7" />
        </svg>
      );
    case 'pencil':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      );
    case 'printer':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9V3h12v6" />
          <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
          <rect x="6" y="14" width="12" height="7" />
        </svg>
      );
    case 'check':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
  }
}

export function TopicIcon({ name, color }: { name: TopicIconName; color: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'count' && (
        <>
          <circle cx="7" cy="7" r="2.5" fill={color} fillOpacity="0.2" />
          <circle cx="17" cy="7" r="2.5" fill={color} fillOpacity="0.2" />
          <circle cx="7" cy="17" r="2.5" fill={color} fillOpacity="0.2" />
          <circle cx="17" cy="17" r="2.5" />
        </>
      )}
      {name === 'plus-minus' && (
        <>
          <path d="M4 8h6M7 5v6" />
          <path d="M14 16h6" />
          <path d="M6 18L18 6" strokeOpacity="0.45" />
        </>
      )}
      {name === 'blocks' && (
        <>
          <rect x="4" y="4" width="6" height="16" rx="1.5" fill={color} fillOpacity="0.18" />
          <rect x="13" y="13" width="6" height="7" rx="1.5" fill={color} fillOpacity="0.28" />
          <rect x="13" y="4" width="6" height="6" rx="1.5" />
        </>
      )}
      {name === 'clock' && (
        <>
          <circle cx="12" cy="12" r="9" fill={color} fillOpacity="0.12" />
          <path d="M12 7v5l3.5 2" />
        </>
      )}
      {name === 'carry' && (
        <>
          <path d="M7 18V6M7 6l-3 3M7 6l3 3" />
          <path d="M17 6v12M17 18l-3-3M17 18l3-3" />
        </>
      )}
      {name === 'multiply' && (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      )}
      {name === 'divide' && (
        <>
          <path d="M5 12h14" />
          <circle cx="12" cy="6.5" r="1.6" fill={color} />
          <circle cx="12" cy="17.5" r="1.6" fill={color} />
        </>
      )}
      {name === 'ruler' && (
        <>
          <rect x="2.5" y="7" width="19" height="10" rx="2" fill={color} fillOpacity="0.15" />
          <path d="M7 7v4M11 7v3M15 7v4M19 7v3" />
        </>
      )}
      {name === 'grid' && (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" fill={color} fillOpacity="0.1" />
          <path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" />
        </>
      )}
      {name === 'abacus' && (
        <>
          <path d="M4 7h16M4 12h16M4 17h16" />
          <circle cx="8" cy="7" r="2" fill={color} />
          <circle cx="15" cy="12" r="2" fill={color} />
          <circle cx="10" cy="17" r="2" fill={color} />
        </>
      )}
      {name === 'shapes' && (
        <>
          <rect x="3.5" y="10" width="9" height="10" rx="1.5" fill={color} fillOpacity="0.16" />
          <path d="M13 4l7.5 12h-9" />
        </>
      )}
      {name === 'book' && (
        <>
          <path d="M4 6a2 2 0 012-2h14v15H6a2 2 0 00-2 2V6z" fill={color} fillOpacity="0.12" />
          <path d="M8 9h8M8 13h5" />
        </>
      )}
      {name === 'calc' && (
        <>
          <rect x="4.5" y="3" width="15" height="18" rx="2.5" fill={color} fillOpacity="0.12" />
          <rect x="7.5" y="6" width="9" height="3.5" rx="1" />
          <path d="M8.5 13h1M14.5 13h1M8.5 17h1M14.5 17h1" />
        </>
      )}
      {name === 'pie' && (
        <>
          <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.12" />
          <path d="M12 12V3.5A8.5 8.5 0 0120.5 12H12z" fill={color} fillOpacity="0.45" />
        </>
      )}
      {name === 'fraction-ops' && (
        <>
          <path d="M6 6h4M6 10h4M8 3.5v0M8 12.5v0" />
          <path d="M4 16h16" />
          <circle cx="9" cy="20" r="1.4" fill={color} />
          <circle cx="15" cy="20" r="1.4" fill={color} />
          <path d="M15 8h4M17 6v4" />
        </>
      )}
      {name === 'balance' && (
        <>
          <path d="M12 4v16M7 20h10M4 8h16" />
          <path d="M4 8l2 5h4l-2-5M16 8l-2 5h4l2-5" />
        </>
      )}
      {name === 'decimal' && (
        <>
          <path d="M5 7h4M5 17h4" />
          <circle cx="12" cy="17" r="1.7" fill={color} />
          <path d="M16 17h3M17.5 17V7l-2 2" />
        </>
      )}
      {name === 'percent' && (
        <>
          <path d="M19 5L5 19" />
          <circle cx="7" cy="7" r="2.6" fill={color} fillOpacity="0.2" />
          <circle cx="17" cy="17" r="2.6" fill={color} fillOpacity="0.2" />
        </>
      )}
      {name === 'compass' && (
        <>
          <circle cx="12" cy="6" r="2" />
          <path d="M10.5 7.8L5 20M13.5 7.8L19 20M7.5 14.5h9" />
        </>
      )}
      {name === 'speed' && (
        <>
          <path d="M4 16a8 8 0 1116 0" fill={color} fillOpacity="0.12" />
          <path d="M12 15l4-5" />
          <circle cx="12" cy="15.5" r="1.5" fill={color} />
        </>
      )}
    </svg>
  );
}

export function BadgeIcon({ icon, color }: { icon: BadgeDef['icon']; color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon === 'sprout' && (
        <>
          <path d="M12 21v-9" />
          <path d="M12 12C12 7 7 5 4 5c0 4 2 7 8 7z" fill={color} fillOpacity="0.25" />
          <path d="M12 14c0-4 4-6 8-6 0 4-2 6-8 6z" fill={color} fillOpacity="0.25" />
        </>
      )}
      {icon === 'star' && (
        <path
          d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1-4.4-4.3 6.1-.9L12 3z"
          fill={color}
          fillOpacity="0.28"
        />
      )}
      {icon === 'flame' && (
        <path
          d="M12 3c.7 3-1.5 4.8-1.5 7 0 1.4 1 2.2 2 2.2 1.2 0 2.1-.9 2.3-2.2 2 1.6 3.2 3.8 3.2 6.2a6 6 0 11-12 0c0-2.6 1.5-4.7 3.1-6.4 1.5-1.6 2.5-3.3 2.9-6.8z"
          fill={color}
          fillOpacity="0.28"
        />
      )}
      {icon === 'owl' && (
        <>
          <circle cx="12" cy="13" r="7" fill={color} fillOpacity="0.2" />
          <circle cx="9.2" cy="11.5" r="1.4" fill={color} />
          <circle cx="14.8" cy="11.5" r="1.4" fill={color} />
          <path d="M11 14l1 1.5 1-1.5" />
          <path d="M6.5 8L8 4l2.5 2M17.5 8L16 4l-2.5 2" />
        </>
      )}
      {icon === 'rocket' && (
        <>
          <path d="M12 3c3.5 2.4 5 6.4 5 11H7c0-4.6 1.5-8.6 5-11z" fill={color} fillOpacity="0.22" />
          <circle cx="12" cy="9.5" r="1.4" fill={color} />
          <path d="M7 14l-3 3h3M17 14l3 3h-3M10 17l2 4 2-4" />
        </>
      )}
      {icon === 'grid' && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2.5" fill={color} fillOpacity="0.18" />
          <path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16" />
        </>
      )}
      {icon === 'medal' && (
        <>
          <circle cx="12" cy="14" r="6" fill={color} fillOpacity="0.26" />
          <path d="M9 3l3 5 3-5M12 11.5v5" />
        </>
      )}
      {icon === 'crown' && (
        <path
          d="M3 18L5 7l5 4 2-6 2 6 5-4 2 11H3z"
          fill={color}
          fillOpacity="0.26"
        />
      )}
      {icon === 'book-check' && (
        <>
          <path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5v-16z" fill={color} fillOpacity="0.18" />
          <path d="M9.5 11.5l2 2 4-4" />
        </>
      )}
      {icon === 'award' && (
        <>
          <circle cx="12" cy="9" r="5.5" fill={color} fillOpacity="0.24" />
          <path d="M9 13.5L7.5 21 12 18.5 16.5 21 15 13.5" />
        </>
      )}
      {icon === 'target' && (
        <>
          <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.14" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
        </>
      )}
      {icon === 'sparkles' && (
        <>
          <path d="M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3z" fill={color} fillOpacity="0.26" />
          <circle cx="19" cy="5" r="1.4" fill={color} />
          <circle cx="5" cy="19" r="1.2" fill={color} />
        </>
      )}
    </svg>
  );
}
