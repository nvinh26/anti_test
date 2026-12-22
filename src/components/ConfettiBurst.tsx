import { useMemo } from 'react';

const COLORS = ['#2D965B', '#F5A623', '#3988C9', '#E05A47', '#E8739B', '#3AA69B'];

export function ConfettiBurst({ active }: { active: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 3.7 + ((i * 19) % 7)) % 96}%`,
        color: COLORS[i % COLORS.length],
        delay: `${(i % 8) * 0.08}s`,
        duration: `${1.8 + (i % 5) * 0.22}s`,
      })),
    [],
  );

  if (!active) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
