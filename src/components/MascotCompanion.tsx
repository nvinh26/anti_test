import { AVATARS } from '../data/avatars';
import type { AvatarId } from '../types/math';

interface MascotCompanionProps {
  id: AvatarId;
  mood?: 'happy' | 'cheering' | 'thinking' | 'encouraging';
  tier?: 1 | 2 | 3 | 4 | 5;
  size?: number;
}

export function MascotCompanion({
  id,
  mood = 'happy',
  tier = 1,
  size = 96,
}: MascotCompanionProps) {
  const meta = AVATARS.find((a) => a.id === id) ?? AVATARS[0];
  const animClass =
    mood === 'cheering'
      ? 'mascot-3d-frame is-cheering'
      : 'mascot-3d-frame is-happy';

  return (
    <div
      className={animClass}
      style={{
        width: size,
        height: size,
        background: meta.bg,
      }}
      role="img"
      aria-label={`${meta.title} cấp ${tier}`}
    >
      <img
        src={`./images/mascot-${meta.id}.jpg`}
        alt={meta.title}
        width={size}
        height={size}
        className="mascot-3d-photo"
      />
      {tier >= 2 && (
        <span className="mascot-3d-tier-dot tabular-nums" aria-hidden="true">
          Lv.{tier}
        </span>
      )}
    </div>
  );
}
