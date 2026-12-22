import { useCallback, useEffect, useRef, useState } from 'react';
import { evaluateDailyQuests, evaluateNewBadges } from '../data/badges';
import type {
  AvatarId,
  GradeLevel,
  LessonKind,
  MistakeItem,
  ProgressState,
  Question,
  SessionRecord,
} from '../types/math';
import {
  createInitialProgress,
  loadProgress,
  saveProgress,
  todayISO,
  yesterdayISO,
} from '../utils/storage';

function bumpStreak(state: ProgressState): { streakDays: number; lastStudyDate: string } {
  const today = todayISO();
  if (state.lastStudyDate === today) {
    return { streakDays: Math.max(1, state.streakDays), lastStudyDate: today };
  }
  if (state.lastStudyDate === yesterdayISO()) {
    return { streakDays: state.streakDays + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}

export function makeMistakeKey(question: Question): string {
  return `${question.topicId}::${question.prompt}::${question.correctAnswer}`;
}

function applyDailyQuestsAndBadges(next: ProgressState): {
  newBadges: string[];
  questBonusStars: number;
} {
  const questOutcome = evaluateDailyQuests(next);
  if (questOutcome.newlyClaimed.length > 0) {
    next.dailyClaimedQuests = [...next.dailyClaimedQuests, ...questOutcome.newlyClaimed];
    next.totalStars += questOutcome.bonusStars;
  }
  const newBadges = evaluateNewBadges(next);
  if (newBadges.length > 0) {
    next.unlockedBadges = [...next.unlockedBadges, ...newBadges];
  }
  return { newBadges, questBonusStars: questOutcome.bonusStars };
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const progressRef = useRef<ProgressState>(progress);

  useEffect(() => {
    progressRef.current = progress;
    saveProgress(progress);
  }, [progress]);

  const commit = useCallback((next: ProgressState) => {
    progressRef.current = next;
    setProgress(next);
  }, []);

  const setSelectedGrade = useCallback(
    (grade: GradeLevel) => {
      commit({ ...progressRef.current, selectedGrade: grade });
    },
    [commit],
  );

  const toggleSound = useCallback(() => {
    commit({ ...progressRef.current, soundEnabled: !progressRef.current.soundEnabled });
  }, [commit]);

  const updateProfile = useCallback(
    (playerName: string, avatarId: AvatarId) => {
      const cleaned = playerName.trim().slice(0, 18) || 'Bạn nhỏ';
      commit({ ...progressRef.current, playerName: cleaned, avatarId });
    },
    [commit],
  );

  const recordAnswer = useCallback(
    (
      isCorrect: boolean,
      currentCombo: number,
      failed?: { question: Question; wrongAnswer: string },
    ) => {
      const prev = progressRef.current;
      const today = todayISO();
      const isSameDay = prev.dailyDate === today;
      const baseDaily = isSameDay ? prev.dailyGoalCount : 0;
      const baseComboMax = isSameDay ? prev.dailyComboMax : 0;
      const baseHas2Star = isSameDay ? prev.dailyHas2StarLesson : false;
      const baseClaimed = isSameDay ? prev.dailyClaimedQuests : [];
      const streak = bumpStreak(prev);

      let nextMistakes = prev.mistakeBank;
      if (!isCorrect && failed) {
        const key = makeMistakeKey(failed.question);
        const existing = prev.mistakeBank.find((m) => m.key === key);
        const item: MistakeItem = {
          key,
          question: failed.question,
          wrongAnswer: failed.wrongAnswer,
          failedCount: (existing?.failedCount ?? 0) + 1,
          lastFailedAt: new Date().toISOString(),
        };
        nextMistakes = [item, ...prev.mistakeBank.filter((m) => m.key !== key)].slice(0, 30);
      }

      const next: ProgressState = {
        ...prev,
        totalAnswered: prev.totalAnswered + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
        dailyDate: today,
        dailyGoalCount: baseDaily + 1,
        dailyComboMax: Math.max(baseComboMax, currentCombo),
        dailyHas2StarLesson: baseHas2Star,
        dailyClaimedQuests: baseClaimed,
        dailyHistory: {
          ...prev.dailyHistory,
          [today]: (prev.dailyHistory[today] ?? 0) + 1,
        },
        maxCombo: Math.max(prev.maxCombo, currentCombo),
        streakDays: streak.streakDays,
        lastStudyDate: streak.lastStudyDate,
        mistakeBank: nextMistakes,
      };
      applyDailyQuestsAndBadges(next);
      commit(next);
    },
    [commit],
  );

  const completeLessonSession = useCallback(
    (params: {
      topicId: string;
      title: string;
      grade: GradeLevel;
      score: number;
      total: number;
      kind: LessonKind;
      clearedMistakeKeys?: string[];
    }): { starsEarned: number; newBadges: string[]; questBonusStars: number } => {
      const prev = progressRef.current;
      const today = todayISO();
      const isSameDay = prev.dailyDate === today;
      const ratio = params.total > 0 ? params.score / params.total : 0;
      const starsEarned =
        params.kind === 'exam'
          ? ratio >= 0.9
            ? 3
            : ratio >= 0.7
              ? 2
              : ratio >= 0.5
                ? 1
                : 0
          : ratio >= 0.99
            ? 3
            : ratio >= 0.75
              ? 2
              : ratio >= 0.5
                ? 1
                : 0;
      const streak = bumpStreak(prev);
      const existing = prev.topicMastery[params.topicId];

      const nextTopicMastery =
        params.kind === 'lesson'
          ? {
              ...prev.topicMastery,
              [params.topicId]: {
                stars: Math.max(existing?.stars ?? 0, starsEarned),
                bestScore: Math.max(existing?.bestScore ?? 0, params.score),
                bestTotal: params.total,
                attempts: (existing?.attempts ?? 0) + 1,
              },
            }
          : prev.topicMastery;

      const nextExamBestScores =
        params.kind === 'exam'
          ? {
              ...prev.examBestScores,
              [params.grade]: Math.max(prev.examBestScores[params.grade] ?? 0, params.score),
            }
          : prev.examBestScores;

      let nextMistakes = prev.mistakeBank;
      let nextClearedTotal = prev.mistakesClearedTotal;
      if (params.kind === 'review' && params.clearedMistakeKeys?.length) {
        const clearedSet = new Set(params.clearedMistakeKeys);
        const beforeCount = prev.mistakeBank.length;
        nextMistakes = prev.mistakeBank.filter((m) => !clearedSet.has(m.key));
        nextClearedTotal += Math.max(0, beforeCount - nextMistakes.length);
      }

      const record: SessionRecord = {
        id: `ses-${Date.now().toString(36)}`,
        title: params.title,
        grade: params.grade,
        score: params.score,
        total: params.total,
        starsEarned,
        kind: params.kind,
        timestamp: new Date().toISOString(),
      };

      const next: ProgressState = {
        ...prev,
        totalStars: prev.totalStars + starsEarned + (params.score >= 1 ? 1 : 0),
        dailyDate: today,
        dailyGoalCount: isSameDay ? prev.dailyGoalCount : 0,
        dailyComboMax: isSameDay ? prev.dailyComboMax : 0,
        dailyClaimedQuests: isSameDay ? prev.dailyClaimedQuests : [],
        dailyHas2StarLesson: (isSameDay ? prev.dailyHas2StarLesson : false) || starsEarned >= 2,
        streakDays: streak.streakDays,
        lastStudyDate: streak.lastStudyDate,
        topicMastery: nextTopicMastery,
        examBestScores: nextExamBestScores,
        mistakeBank: nextMistakes,
        mistakesClearedTotal: nextClearedTotal,
        tableDrillsCompleted:
          prev.tableDrillsCompleted + (params.kind === 'table' ? 1 : 0),
        history: [record, ...prev.history].slice(0, 12),
      };

      const { newBadges, questBonusStars } = applyDailyQuestsAndBadges(next);
      commit(next);
      return { starsEarned, newBadges, questBonusStars };
    },
    [commit],
  );

  const completeSpeedSession = useCallback(
    (params: {
      grade: GradeLevel;
      score: number;
      answered: number;
      correct: number;
    }): { isNewRecord: boolean; starsEarned: number; newBadges: string[] } => {
      const prev = progressRef.current;
      const today = todayISO();
      const isSameDay = prev.dailyDate === today;
      const starsEarned = params.score >= 12 ? 3 : params.score >= 7 ? 2 : params.score >= 3 ? 1 : 0;
      const streak = bumpStreak(prev);
      const isNewRecord = params.score > (prev.speedHighScores[params.grade] ?? 0);

      const record: SessionRecord = {
        id: `spd-${Date.now().toString(36)}`,
        title: `Đua tốc độ Lớp ${params.grade}`,
        grade: params.grade,
        score: params.correct,
        total: Math.max(params.answered, params.correct),
        starsEarned,
        kind: 'speed',
        timestamp: new Date().toISOString(),
      };

      const next: ProgressState = {
        ...prev,
        totalStars: prev.totalStars + starsEarned,
        dailyDate: today,
        dailyGoalCount: isSameDay ? prev.dailyGoalCount : 0,
        dailyComboMax: isSameDay ? prev.dailyComboMax : 0,
        dailyClaimedQuests: isSameDay ? prev.dailyClaimedQuests : [],
        dailyHas2StarLesson: (isSameDay ? prev.dailyHas2StarLesson : false) || starsEarned >= 2,
        streakDays: streak.streakDays,
        lastStudyDate: streak.lastStudyDate,
        speedHighScores: {
          ...prev.speedHighScores,
          [params.grade]: Math.max(prev.speedHighScores[params.grade] ?? 0, params.score),
        },
        history: [record, ...prev.history].slice(0, 12),
      };

      const { newBadges } = applyDailyQuestsAndBadges(next);
      commit(next);
      return { isNewRecord, starsEarned, newBadges };
    },
    [commit],
  );

  const resetProgress = useCallback(() => {
    commit(createInitialProgress());
  }, [commit]);

  return {
    progress,
    setSelectedGrade,
    toggleSound,
    updateProfile,
    recordAnswer,
    completeLessonSession,
    completeSpeedSession,
    resetProgress,
  };
}
