import { AVATARS } from '../data/avatars';
import type { AvatarId } from '../types/math';

export function AvatarBadge({ id, size = 32 }: { id: AvatarId; size?: number }) {
  const meta = AVATARS.find((a) => a.id === id) ?? AVATARS[0];
  return (
    <img
      src={`./images/mascot-${meta.id}.jpg`}
      alt={meta.label}
      width={size}
      height={size}
      className="avatar-3d-img"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover',
        flexShrink: 0,
        background: meta.bg,
      }}
    />
  );
}
