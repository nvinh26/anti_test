import type { BadgeDef, DailyQuestDef, DailyQuestId, GradeLevel, ProgressState } from '../types/math';
import { getTopicsByGrade } from './curriculum';

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'solve-10',
    title: 'Khởi động chăm chỉ',
    description: 'Giải 10 câu hỏi hôm nay',
    rewardStars: 2,
    check: (p) => p.dailyGoalCount >= 10,
    progressInfo: (p) => ({
      current: Math.min(p.dailyGoalCount, 10),
      target: 10,
      label: `${Math.min(p.dailyGoalCount, 10)}/10 câu`,
    }),
  },
  {
    id: 'combo-5',
    title: 'Chuỗi 5 chuẩn xác',
    description: 'Đạt chuỗi 5 câu đúng liên tiếp hôm nay',
    rewardStars: 2,
    check: (p) => p.dailyComboMax >= 5,
    progressInfo: (p) => ({
      current: Math.min(p.dailyComboMax, 5),
      target: 5,
      label: `${Math.min(p.dailyComboMax, 5)}/5 liên tiếp`,
    }),
  },
  {
    id: 'star-lesson',
    title: 'Chặng học xuất sắc',
    description: 'Hoàn thành 1 bài đạt từ 2 sao hôm nay',
    rewardStars: 3,
    check: (p) => p.dailyHas2StarLesson,
    progressInfo: (p) => ({
      current: p.dailyHas2StarLesson ? 1 : 0,
      target: 1,
      label: p.dailyHas2StarLesson ? 'Đã xong' : '0/1 bài',
    }),
  },
];

export function evaluateDailyQuests(progress: ProgressState): {
  newlyClaimed: DailyQuestId[];
  bonusStars: number;
} {
  const claimed = new Set(progress.dailyClaimedQuests);
  const newlyClaimed: DailyQuestId[] = [];
  let bonusStars = 0;

  for (const quest of DAILY_QUESTS) {
    if (!claimed.has(quest.id) && quest.check(progress)) {
      newlyClaimed.push(quest.id);
      bonusStars += quest.rewardStars;
    }
  }
  return { newlyClaimed, bonusStars };
}

function getBestGradeStars(p: ProgressState): number {
  const grades: GradeLevel[] = [1, 2, 3, 4, 5];
  return Math.max(
    0,
    ...grades.map((g) =>
      getTopicsByGrade(g).reduce((sum, t) => sum + (p.topicMastery[t.id]?.stars ?? 0), 0),
    ),
  );
}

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
    description: 'Hoàn thành 1 lượt luyện nhanh trong mục Khám phá.',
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
  {
    id: 'mistake-fixer',
    name: 'Bậc Thầy Sửa Sai',
    description: 'Khắc phục từ 3 câu trong Sổ tay lỗi sai.',
    color: '#e11d48',
    softColor: '#fff1f2',
    icon: 'book-check',
    check: (p) => p.mistakesClearedTotal >= 3,
    progressInfo: (p) => ({
      current: Math.min(p.mistakesClearedTotal, 3),
      target: 3,
      label: `${Math.min(p.mistakesClearedTotal, 3)}/3 câu đã gỡ`,
    }),
  },
  {
    id: 'exam-ace',
    name: 'Thủ Khoa Kiểm Tra',
    description: 'Đạt từ 8/10 điểm ở một Đề tổng hợp cuối chặng.',
    color: '#7c3aed',
    softColor: '#f5f3ff',
    icon: 'award',
    check: (p) => Object.values(p.examBestScores).some((s) => s >= 8),
    progressInfo: (p) => {
      const best = Math.max(0, ...Object.values(p.examBestScores));
      return {
        current: Math.min(best, 8),
        target: 8,
        label: `Cao nhất ${Math.min(best, 8)}/8 điểm`,
      };
    },
  },
  {
    id: 'quest-champion',
    name: 'Chiến Binh Ngày Mới',
    description: 'Hoàn thành đủ 3 nhiệm vụ ngày trong cùng một hôm.',
    color: '#0284c7',
    softColor: '#e0f2fe',
    icon: 'target',
    check: (p) => p.dailyClaimedQuests.length >= 3,
    progressInfo: (p) => ({
      current: Math.min(p.dailyClaimedQuests.length, 3),
      target: 3,
      label: `${Math.min(p.dailyClaimedQuests.length, 3)}/3 nhiệm vụ`,
    }),
  },
  {
    id: 'world-conqueror',
    name: 'Chinh Phục Vùng Đất',
    description: 'Đạt trọn vẹn 12/12 sao ở một khối lớp bất kỳ.',
    color: '#0d9488',
    softColor: '#f0fdfa',
    icon: 'sparkles',
    check: (p) => getBestGradeStars(p) >= 12,
    progressInfo: (p) => {
      const best = getBestGradeStars(p);
      return {
        current: Math.min(best, 12),
        target: 12,
        label: `Cao nhất ${Math.min(best, 12)}/12 sao`,
      };
    },
  },
];

export function evaluateNewBadges(progress: Parameters<BadgeDef['check']>[0]): string[] {
  const already = new Set(progress.unlockedBadges);
  return BADGES.filter((b) => !already.has(b.id) && b.check(progress)).map((b) => b.id);
}
