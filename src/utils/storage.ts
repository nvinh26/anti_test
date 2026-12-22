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

export function getLastNDaysISO(days = 7): { iso: string; label: string; isToday: boolean }[] {
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const result: { iso: string; label: string; isToday: boolean }[] = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const dt = new Date();
    dt.setDate(dt.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    const iso = `${y}-${m}-${d}`;
    result.push({
      iso,
      label: i === 0 ? 'Nay' : dayNames[dt.getDay()],
      isToday: i === 0,
    });
  }
  return result;
}

function pruneDailyHistory(history: Record<string, number>): Record<string, number> {
  const keys = Object.keys(history).sort();
  if (keys.length <= 14) return history;
  const keep = keys.slice(keys.length - 14);
  const out: Record<string, number> = {};
  for (const k of keep) {
    out[k] = history[k];
  }
  return out;
}

export function createInitialProgress(): ProgressState {
  return {
    playerName: 'Bạn nhỏ',
    avatarId: 'owl',
    selectedGrade: 1,
    soundEnabled: true,
    totalStars: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    dailyGoalCount: 0,
    dailyDate: todayISO(),
    dailyComboMax: 0,
    dailyHas2StarLesson: false,
    dailyClaimedQuests: [],
    dailyHistory: {},
    streakDays: 0,
    lastStudyDate: '',
    maxCombo: 0,
    topicMastery: {},
    speedHighScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    examBestScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    mistakeBank: [],
    mistakesClearedTotal: 0,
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
      playerName:
        typeof parsed.playerName === 'string' && parsed.playerName.trim()
          ? parsed.playerName.trim().slice(0, 18)
          : fallback.playerName,
      avatarId: parsed.avatarId ?? fallback.avatarId,
      dailyDate: today,
      dailyGoalCount: isSameDay ? parsed.dailyGoalCount ?? 0 : 0,
      dailyComboMax: isSameDay ? parsed.dailyComboMax ?? 0 : 0,
      dailyHas2StarLesson: isSameDay ? Boolean(parsed.dailyHas2StarLesson) : false,
      dailyClaimedQuests:
        isSameDay && Array.isArray(parsed.dailyClaimedQuests)
          ? parsed.dailyClaimedQuests
          : [],
      dailyHistory: pruneDailyHistory(
        parsed.dailyHistory && typeof parsed.dailyHistory === 'object'
          ? parsed.dailyHistory
          : {},
      ),
      topicMastery: parsed.topicMastery ?? {},
      speedHighScores: {
        ...fallback.speedHighScores,
        ...(parsed.speedHighScores ?? {}),
      },
      examBestScores: {
        ...fallback.examBestScores,
        ...(parsed.examBestScores ?? {}),
      },
      mistakeBank: Array.isArray(parsed.mistakeBank) ? parsed.mistakeBank.slice(0, 30) : [],
      mistakesClearedTotal:
        typeof parsed.mistakesClearedTotal === 'number' ? parsed.mistakesClearedTotal : 0,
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
