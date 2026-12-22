import type { BadgeDef } from '../types/math';

export const BADGES: BadgeDef[] = [
  {
    id: 'first-step',
    name: 'Mầm Xanh Đầu Tiên',
    description: 'Hoàn thành bài luyện tập hoặc thử thách đầu tiên.',
    color: '#1e9e63',
    softColor: '#e6f7ee',
    icon: 'sprout',
    check: (p) => p.history.length >= 1,
    progressInfo: (p) => ({
      current: Math.min(p.history.length, 1),
      target: 1,
      label: `${Math.min(p.history.length, 1)}/1 bài`,
    }),
  },
  {
    id: 'ten-correct',
    name: 'Chăm Chỉ Mười Câu',
    description: 'Trả lời đúng tổng cộng từ 10 câu hỏi trở lên.',
    color: '#1c7ed6',
    softColor: '#e7f3fe',
    icon: 'star',
    check: (p) => p.totalCorrect >= 10,
    progressInfo: (p) => ({
      current: Math.min(p.totalCorrect, 10),
      target: 10,
      label: `${Math.min(p.totalCorrect, 10)}/10 câu đúng`,
    }),
  },
  {
    id: 'combo-5',
    name: 'Chuỗi Lửa Siêu Đẳng',
    description: 'Trả lời đúng liên tiếp 5 câu không sai.',
    color: '#e25648',
    softColor: '#fdeceb',
    icon: 'flame',
    check: (p) => p.maxCombo >= 5,
    progressInfo: (p) => ({
      current: Math.min(p.maxCombo, 5),
      target: 5,
      label: `Kỷ lục ${Math.min(p.maxCombo, 5)}/5 liên tiếp`,
    }),
  },
  {
    id: 'perfect-lesson',
    name: 'Cú Mèo Tinh Mắt',
    description: 'Đạt điểm tuyệt đối 3 sao trong một bài học.',
    color: '#e8890c',
    softColor: '#fff3df',
    icon: 'owl',
    check: (p) => Object.values(p.topicMastery).some((m) => m.stars >= 3),
    progressInfo: (p) => {
      const best = Math.max(0, ...Object.values(p.topicMastery).map((m) => m.stars));
      return {
        current: Math.min(best, 3),
        target: 3,
        label: `Cao nhất ${Math.min(best, 3)}/3 sao`,
      };
    },
  },
  {
    id: 'speed-runner',
    name: 'Tia Chớp Nhẩm Nhanh',
    description: 'Đạt từ 8 điểm trở lên ở Đua Tốc Độ 60 giây.',
    color: '#1472c4',
    softColor: '#e5f2fe',
    icon: 'rocket',
    check: (p) => Object.values(p.speedHighScores).some((s) => s >= 8),
    progressInfo: (p) => {
      const best = Math.max(0, ...Object.values(p.speedHighScores));
      return {
        current: Math.min(best, 8),
        target: 8,
        label: `${Math.min(best, 8)}/8 điểm`,
      };
    },
  },
  {
    id: 'table-master',
    name: 'Cao Thủ Cửu Chương',
    description: 'Hoàn thành 1 lượt luyện nhanh trong mục Cửu chương.',
    color: '#0d8c85',
    softColor: '#e4f6f5',
    icon: 'grid',
    check: (p) => p.tableDrillsCompleted >= 1,
    progressInfo: (p) => ({
      current: Math.min(p.tableDrillsCompleted, 1),
      target: 1,
      label: `${Math.min(p.tableDrillsCompleted, 1)}/1 lượt`,
    }),
  },
  {
    id: 'stars-30',
    name: 'Sưu Tập 30 Sao',
    description: 'Tích lũy từ 30 ngôi sao vàng trong Vườn Toán Nhỏ.',
    color: '#d98a00',
    softColor: '#fff5dc',
    icon: 'medal',
    check: (p) => p.totalStars >= 30,
    progressInfo: (p) => ({
      current: Math.min(p.totalStars, 30),
      target: 30,
      label: `${Math.min(p.totalStars, 30)}/30 sao`,
    }),
  },
  {
    id: 'explorer-5',
    name: 'Nhà Thám Hiểm 5 Chủ Đề',
    description: 'Đạt ít nhất 1 sao ở 5 chủ đề toán khác nhau.',
    color: '#157749',
    softColor: '#e6f7ee',
    icon: 'crown',
    check: (p) => Object.values(p.topicMastery).filter((m) => m.stars >= 1).length >= 5,
    progressInfo: (p) => {
      const count = Object.values(p.topicMastery).filter((m) => m.stars >= 1).length;
      return {
        current: Math.min(count, 5),
        target: 5,
        label: `${Math.min(count, 5)}/5 chủ đề`,
      };
    },
  },
];

export function evaluateNewBadges(progress: Parameters<BadgeDef['check']>[0]): string[] {
  const already = new Set(progress.unlockedBadges);
  return BADGES.filter((b) => !already.has(b.id) && b.check(progress)).map((b) => b.id);
}
