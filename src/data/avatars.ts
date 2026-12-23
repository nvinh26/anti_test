import type { AvatarId, GradeLevel } from '../types/math';

export interface AvatarOption {
  id: AvatarId;
  label: string;
  title: string;
  greeting: string;
  bg: string;
  accent: string;
}

export const AVATARS: AvatarOption[] = [
  {
    id: 'owl',
    label: 'Cú Mèo',
    title: 'Cú Mèo Thông Thái',
    greeting: 'Hôm nay tụi mình cùng phá đảo vài câu toán thật vui nhé!',
    bg: '#DCFCE7',
    accent: '#22C55E',
  },
  {
    id: 'fox',
    label: 'Cáo Nhỏ',
    title: 'Cáo Nhỏ Lanh Lợi',
    greeting: 'Nhanh tay tinh mắt, sẵn sàng săn sao vàng nào!',
    bg: '#FFEDD5',
    accent: '#F97316',
  },
  {
    id: 'cat',
    label: 'Mèo Mướp',
    title: 'Mèo Mướp Tinh Nghịch',
    greeting: 'Meo meo! Cùng khám phá bí mật các con số hôm nay nha!',
    bg: '#E0F2FE',
    accent: '#0EA5E9',
  },
  {
    id: 'panda',
    label: 'Gấu Trúc',
    title: 'Gấu Trúc Hiền Hòa',
    greeting: 'Cứ bình tĩnh suy nghĩ nhé, mình luôn cổ vũ ngay bên cạnh!',
    bg: '#F1F5F9',
    accent: '#334155',
  },
  {
    id: 'bunny',
    label: 'Thỏ Trắng',
    title: 'Thỏ Trắng Nhanh Nhẹn',
    greeting: 'Nhảy qua từng chặng thật giỏi để mở rương kho báu nào!',
    bg: '#FFE4E6',
    accent: '#F43F5E',
  },
  {
    id: 'dragon',
    label: 'Rồng Con',
    title: 'Rồng Con Dũng Cảm',
    greeting: 'Phiêu lưu toán học thật oai! Sẵn sàng chinh phục chưa?',
    bg: '#CCFBF1',
    accent: '#14B8A6',
  },
];

export interface MascotRank {
  tier: 1 | 2 | 3 | 4 | 5;
  title: string;
  minStars: number;
  color: string;
  softBg: string;
  lipColor: string;
  accessoryLabel: string;
}

export const MASCOT_RANKS: MascotRank[] = [
  {
    tier: 1,
    title: 'Mầm Non',
    minStars: 0,
    color: '#22C55E',
    softBg: '#DCFCE7',
    lipColor: '#15803D',
    accessoryLabel: 'Mầm lá non',
  },
  {
    tier: 2,
    title: 'Thám Hiểm',
    minStars: 10,
    color: '#0EA5E9',
    softBg: '#E0F2FE',
    lipColor: '#0369A1',
    accessoryLabel: 'Khăn quàng sao',
  },
  {
    tier: 3,
    title: 'Học Giả Nhí',
    minStars: 30,
    color: '#8B5CF6',
    softBg: '#F5F3FF',
    lipColor: '#6D28D9',
    accessoryLabel: 'Mũ học giả',
  },
  {
    tier: 4,
    title: 'Hiệp Sĩ Toán',
    minStars: 60,
    color: '#F43F5E',
    softBg: '#FFE4E6',
    lipColor: '#BE123C',
    accessoryLabel: 'Áo choàng & Huy chương',
  },
  {
    tier: 5,
    title: 'Vua Vườn Toán',
    minStars: 100,
    color: '#F59E0B',
    softBg: '#FEF3C7',
    lipColor: '#B45309',
    accessoryLabel: 'Vương miện báu vật',
  },
];

export function getMascotRank(totalStars: number): {
  current: MascotRank;
  next: MascotRank | null;
  progressPct: number;
  starsToNext: number;
} {
  let currentIdx = 0;
  for (let i = MASCOT_RANKS.length - 1; i >= 0; i -= 1) {
    if (totalStars >= MASCOT_RANKS[i].minStars) {
      currentIdx = i;
      break;
    }
  }
  const current = MASCOT_RANKS[currentIdx];
  const next = MASCOT_RANKS[currentIdx + 1] ?? null;
  if (!next) {
    return { current, next: null, progressPct: 100, starsToNext: 0 };
  }
  const span = next.minStars - current.minStars;
  const gained = Math.max(0, totalStars - current.minStars);
  return {
    current,
    next,
    progressPct: Math.min(100, Math.round((gained / span) * 100)),
    starsToNext: Math.max(0, next.minStars - totalStars),
  };
}

export const TOPIC_CANDY_PALETTES: {
  bg: string;
  lip: string;
  soft: string;
  ink: string;
}[] = [
  { bg: '#22C55E', lip: '#15803D', soft: '#DCFCE7', ink: '#14532D' },
  { bg: '#F59E0B', lip: '#B45309', soft: '#FEF3C7', ink: '#78350F' },
  { bg: '#0EA5E9', lip: '#0369A1', soft: '#E0F2FE', ink: '#0C4A6E' },
  { bg: '#EC4899', lip: '#BE185D', soft: '#FCE7F3', ink: '#831843' },
];

export const CHOICE_CANDY_COLORS: {
  letter: string;
  bg: string;
  ink: string;
}[] = [
  { letter: 'A', bg: '#E0F2FE', ink: '#0369A1' },
  { letter: 'B', bg: '#DCFCE7', ink: '#15803D' },
  { letter: 'C', bg: '#FEF3C7', ink: '#B45309' },
  { letter: 'D', bg: '#FCE7F3', ink: '#BE185D' },
];

export const WORLD_EMBLEMS: Record<
  GradeLevel,
  { symbol: 'sprout' | 'sun' | 'wave' | 'balloon' | 'peak'; skyTop: string; accent: string; lip: string; soft: string; ink: string }
> = {
  1: { symbol: 'sprout', skyTop: '#E0F9FF', accent: '#22C55E', lip: '#15803D', soft: '#DCFCE7', ink: '#14532D' },
  2: { symbol: 'sun', skyTop: '#FFF7D6', accent: '#F59E0B', lip: '#B45309', soft: '#FEF3C7', ink: '#78350F' },
  3: { symbol: 'wave', skyTop: '#DFF9FE', accent: '#0EA5E9', lip: '#0369A1', soft: '#E0F2FE', ink: '#0C4A6E' },
  4: { symbol: 'balloon', skyTop: '#FFF0F3', accent: '#F43F5E', lip: '#BE123C', soft: '#FFE4E6', ink: '#881337' },
  5: { symbol: 'peak', skyTop: '#E6FFFA', accent: '#14B8A6', lip: '#0F766E', soft: '#CCFBF1', ink: '#134E4A' },
};
