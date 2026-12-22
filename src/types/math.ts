export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export type AnswerMode = 'choice' | 'input' | 'compare';

export type AppTab = 'home' | 'speed' | 'tools' | 'progress';

export type AvatarId = 'owl' | 'fox' | 'cat' | 'panda' | 'bunny' | 'dragon';

export type LessonKind = 'lesson' | 'table' | 'exam' | 'review';

export type DailyQuestId = 'solve-10' | 'combo-5' | 'star-lesson';

export type CountingIcon = 'apple' | 'star' | 'flower' | 'duck' | 'candy';

export type TopicIconName =
  | 'count'
  | 'plus-minus'
  | 'blocks'
  | 'clock'
  | 'carry'
  | 'multiply'
  | 'divide'
  | 'ruler'
  | 'grid'
  | 'abacus'
  | 'shapes'
  | 'book'
  | 'calc'
  | 'pie'
  | 'fraction-ops'
  | 'balance'
  | 'decimal'
  | 'percent'
  | 'compass'
  | 'speed';

export type VisualSpec =
  | {
      kind: 'counting';
      groups: { icon: CountingIcon; count: number; color: string; label?: string }[];
      showComparison?: boolean;
    }
  | {
      kind: 'ten-frame';
      total: number;
      firstCount: number;
      operation: 'add' | 'sub';
      secondCount: number;
    }
  | {
      kind: 'place-value';
      a: number;
      b: number;
      operator: '+' | '-';
    }
  | {
      kind: 'column-math';
      a: number;
      b: number;
      operator: '+' | '-' | '×';
    }
  | {
      kind: 'equal-groups';
      groups: number;
      perGroup: number;
      mode: 'mul' | 'div';
      icon: CountingIcon;
    }
  | {
      kind: 'clock';
      hours: number;
      minutes: number;
    }
  | {
      kind: 'ruler';
      lengthCm: number;
      label: string;
    }
  | {
      kind: 'shape-id';
      shape: 'square' | 'rectangle' | 'triangle' | 'circle';
    }
  | {
      kind: 'geometry';
      shape: 'square' | 'rectangle' | 'triangle' | 'trapezoid' | 'circle';
      dims: Record<string, string>;
      showGrid?: { cols: number; rows: number };
    }
  | {
      kind: 'bar-model';
      bars: { label: string; segments: number; valueLabel?: string; color: string }[];
    }
  | {
      kind: 'fraction';
      items: { numerator: number; denominator: number; label?: string; style?: 'pie' | 'bar' }[];
    }
  | {
      kind: 'percent-grid';
      percent: number;
    }
  | {
      kind: 'motion';
      distance?: string;
      speed?: string;
      time?: string;
      vehicle: 'bike' | 'car' | 'train';
    }
  | {
      kind: 'none';
    };

export interface Question {
  id: string;
  topicId: string;
  grade: GradeLevel;
  mode: AnswerMode;
  prompt: string;
  subPrompt?: string;
  visual: VisualSpec;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  unitLabel?: string;
  hint: string;
  explanation: string;
}

export interface MistakeItem {
  key: string;
  question: Question;
  wrongAnswer: string;
  failedCount: number;
  lastFailedAt: string;
}

export interface TopicMeta {
  id: string;
  grade: GradeLevel;
  title: string;
  shortDesc: string;
  icon: TopicIconName;
  difficultyLabel: string;
  theoryTitle: string;
  theoryPoints: string[];
  theoryExample: {
    problem: string;
    steps: string[];
  };
}

export interface GradeMeta {
  grade: GradeLevel;
  label: string;
  age: string;
  worldName: string;
  tagline: string;
  accentColor: string;
  darkColor: string;
  softColor: string;
  inkColor: string;
}

export interface TopicMastery {
  stars: number; // 0..3
  bestScore: number; // out of total
  bestTotal: number;
  attempts: number;
}

export interface SessionRecord {
  id: string;
  title: string;
  grade: GradeLevel;
  score: number;
  total: number;
  starsEarned: number;
  kind: 'lesson' | 'speed' | 'table' | 'exam' | 'review';
  timestamp: string;
}

export interface DailyQuestDef {
  id: DailyQuestId;
  title: string;
  description: string;
  rewardStars: number;
  check: (p: ProgressState) => boolean;
  progressInfo: (p: ProgressState) => { current: number; target: number; label: string };
}

export interface ProgressState {
  playerName: string;
  avatarId: AvatarId;
  selectedGrade: GradeLevel;
  soundEnabled: boolean;
  totalStars: number;
  totalAnswered: number;
  totalCorrect: number;
  dailyGoalCount: number;
  dailyDate: string;
  dailyComboMax: number;
  dailyHas2StarLesson: boolean;
  dailyClaimedQuests: DailyQuestId[];
  dailyHistory: Record<string, number>;
  streakDays: number;
  lastStudyDate: string;
  maxCombo: number;
  topicMastery: Record<string, TopicMastery>;
  speedHighScores: Record<GradeLevel, number>;
  examBestScores: Record<GradeLevel, number>;
  mistakeBank: MistakeItem[];
  mistakesClearedTotal: number;
  tableDrillsCompleted: number;
  unlockedBadges: string[];
  history: SessionRecord[];
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  color: string;
  softColor: string;
  icon:
    | 'sprout'
    | 'star'
    | 'flame'
    | 'owl'
    | 'rocket'
    | 'grid'
    | 'medal'
    | 'crown'
    | 'book-check'
    | 'award'
    | 'target'
    | 'sparkles';
  check: (p: ProgressState) => boolean;
  progressInfo: (p: ProgressState) => { current: number; target: number; label: string };
}
