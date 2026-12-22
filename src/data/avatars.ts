import type { AvatarId } from '../types/math';

export const AVATARS: { id: AvatarId; label: string; bg: string; accent: string }[] = [
  { id: 'owl', label: 'Cú Mèo', bg: '#ECFDF5', accent: '#10B981' },
  { id: 'fox', label: 'Cáo Nhỏ', bg: '#FFF7ED', accent: '#F97316' },
  { id: 'cat', label: 'Mèo Mướp', bg: '#EFF6FF', accent: '#2563EB' },
  { id: 'panda', label: 'Gấu Trúc', bg: '#F1F5F9', accent: '#334155' },
  { id: 'bunny', label: 'Thỏ Trắng', bg: '#FFF1F2', accent: '#F43F5E' },
  { id: 'dragon', label: 'Rồng Con', bg: '#F0FDFA', accent: '#0D9488' },
];
