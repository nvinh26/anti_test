import type { ProgressState } from '../types/math';

const STORAGE_KEY = 'vuon_toan_nho_v1';

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function yesterdayISO(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialProgress(): ProgressState {
  return {
    selectedGrade: 1,
    soundEnabled: true,
    totalStars: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    dailyGoalCount: 0,
    dailyDate: todayISO(),
    streakDays: 0,
    lastStudyDate: '',
    maxCombo: 0,
    topicMastery: {},
    speedHighScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    tableDrillsCompleted: 0,
    unlockedBadges: [],
    history: [],
  };
}

export function loadProgress(): ProgressState {
  const fallback = createInitialProgress();
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const today = todayISO();
    const isSameDay = parsed.dailyDate === today;

    return {
      ...fallback,
      ...parsed,
      dailyDate: today,
      dailyGoalCount: isSameDay ? parsed.dailyGoalCount ?? 0 : 0,
      topicMastery: parsed.topicMastery ?? {},
      speedHighScores: {
        ...fallback.speedHighScores,
        ...(parsed.speedHighScores ?? {}),
      },
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 12) : [],
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors
  }
}
