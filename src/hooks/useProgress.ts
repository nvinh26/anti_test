import { useCallback, useEffect, useRef, useState } from 'react';
import { evaluateNewBadges } from '../data/badges';
import type { GradeLevel, ProgressState, SessionRecord } from '../types/math';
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

  const recordAnswer = useCallback(
    (isCorrect: boolean, currentCombo: number) => {
      const prev = progressRef.current;
      const today = todayISO();
      const baseDaily = prev.dailyDate === today ? prev.dailyGoalCount : 0;
      const streak = bumpStreak(prev);
      const next: ProgressState = {
        ...prev,
        totalAnswered: prev.totalAnswered + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
        dailyDate: today,
        dailyGoalCount: baseDaily + 1,
        maxCombo: Math.max(prev.maxCombo, currentCombo),
        streakDays: streak.streakDays,
        lastStudyDate: streak.lastStudyDate,
      };
      const newlyUnlocked = evaluateNewBadges(next);
      if (newlyUnlocked.length > 0) {
        next.unlockedBadges = [...next.unlockedBadges, ...newlyUnlocked];
      }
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
      kind: 'lesson' | 'table';
    }): { starsEarned: number; newBadges: string[] } => {
      const prev = progressRef.current;
      const ratio = params.total > 0 ? params.score / params.total : 0;
      const starsEarned = ratio >= 0.99 ? 3 : ratio >= 0.75 ? 2 : ratio >= 0.5 ? 1 : 0;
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
        streakDays: streak.streakDays,
        lastStudyDate: streak.lastStudyDate,
        topicMastery: nextTopicMastery,
        tableDrillsCompleted:
          prev.tableDrillsCompleted + (params.kind === 'table' ? 1 : 0),
        history: [record, ...prev.history].slice(0, 12),
      };

      const newBadges = evaluateNewBadges(next);
      if (newBadges.length > 0) {
        next.unlockedBadges = [...next.unlockedBadges, ...newBadges];
      }
      commit(next);
      return { starsEarned, newBadges };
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
        streakDays: streak.streakDays,
        lastStudyDate: streak.lastStudyDate,
        speedHighScores: {
          ...prev.speedHighScores,
          [params.grade]: Math.max(prev.speedHighScores[params.grade] ?? 0, params.score),
        },
        history: [record, ...prev.history].slice(0, 12),
      };

      const newBadges = evaluateNewBadges(next);
      if (newBadges.length > 0) {
        next.unlockedBadges = [...next.unlockedBadges, ...newBadges];
      }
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
    recordAnswer,
    completeLessonSession,
    completeSpeedSession,
    resetProgress,
  };
}
