import { useCallback, useEffect, useRef, useState } from 'react';
import { AVATARS, CHOICE_CANDY_COLORS, getMascotRank } from '../data/avatars';
import { BADGES } from '../data/badges';
import { getTopicById } from '../data/curriculum';
import { checkAnswer } from '../engine/mathUtils';
import type { AvatarId, GradeLevel, LessonKind, Question } from '../types/math';
import {
  playClickSound,
  playCompleteSound,
  playCorrectSound,
  playWrongSound,
} from '../utils/sound';
import { mathPromptToSpeechText, speakVietnamese, stopSpeaking } from '../utils/speech';
import { ConfettiBurst } from './ConfettiBurst';
import { BadgeIcon, FlameIcon, NavIcon, StarIcon } from './Icons';
import { MascotCompanion } from './MascotCompanion';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';
import { Numpad } from './Numpad';
import { Scratchpad } from './Scratchpad';

export interface ActiveLesson {
  topicId: string;
  title: string;
  grade: GradeLevel;
  kind: LessonKind;
  tableNum?: number;
  questions: Question[];
  mistakeKeys?: string[];
}

interface LessonViewProps {
  lesson: ActiveLesson;
  soundEnabled: boolean;
  avatarId: AvatarId;
  playerName: string;
  totalStars: number;
  onRecordAnswer: (
    isCorrect: boolean,
    combo: number,
    failed?: { question: Question; wrongAnswer: string },
  ) => void;
  onFinishLesson: (result: {
    topicId: string;
    title: string;
    grade: GradeLevel;
    score: number;
    total: number;
    kind: LessonKind;
    clearedMistakeKeys?: string[];
  }) => { starsEarned: number; newBadges: string[]; questBonusStars: number };
  onReplay: () => void;
  onExit: () => void;
}

interface MissedEntry {
  question: Question;
  userAnswer: string;
}

const PRAISE_LIST = [
  'Giỏi lắm!',
  'Xuất sắc quá!',
  'Tuyệt vời!',
  'Chính xác rồi!',
  'Rất thông minh!',
];

const EXAM_SECONDS = 600;

export function LessonView({
  lesson,
  soundEnabled,
  avatarId,
  playerName,
  totalStars,
  onRecordAnswer,
  onFinishLesson,
  onReplay,
  onExit,
}: LessonViewProps) {
  const rank = getMascotRank(totalStars);
  const companionMeta = AVATARS.find((a) => a.id === avatarId) ?? AVATARS[0];
  const [index, setIndex] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [status, setStatus] = useState<'answering' | 'correct' | 'wrong'>('answering');
  const [showHint, setShowHint] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [results, setResults] = useState<Array<'right' | 'wrong'>>([]);
  const [topicStats, setTopicStats] = useState<Record<string, { right: number; total: number }>>({});
  const [clearedKeys, setClearedKeys] = useState<string[]>([]);
  const [missed, setMissed] = useState<MissedEntry[]>([]);
  const [praise, setPraise] = useState(PRAISE_LIST[0]);
  const [examTimeLeft, setExamTimeLeft] = useState(EXAM_SECONDS);
  const [summary, setSummary] = useState<{
    starsEarned: number;
    newBadges: string[];
    questBonusStars: number;
    finalScore: number;
  } | null>(null);

  const total = lesson.questions.length;
  const currentQ = lesson.questions[index];
  const scoreRef = useRef(score);
  const clearedRef = useRef(clearedKeys);
  const finishedRef = useRef(false);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    clearedRef.current = clearedKeys;
  }, [clearedKeys]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const finalizeSession = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopSpeaking();
    const finalScore = scoreRef.current;
    const outcome = onFinishLesson({
      topicId: lesson.topicId,
      title: lesson.title,
      grade: lesson.grade,
      score: finalScore,
      total,
      kind: lesson.kind,
      clearedMistakeKeys: lesson.kind === 'review' ? clearedRef.current : undefined,
    });
    playCompleteSound(soundEnabled);
    setSummary({
      starsEarned: outcome.starsEarned,
      newBadges: outcome.newBadges,
      questBonusStars: outcome.questBonusStars,
      finalScore,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson, onFinishLesson, soundEnabled, total]);

  useEffect(() => {
    if (lesson.kind !== 'exam' || summary) return;
    const id = window.setInterval(() => {
      setExamTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => finalizeSession(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [finalizeSession, lesson.kind, summary]);

  const handleAnswer = useCallback(
    (raw: string) => {
      if (status !== 'answering' || !currentQ) return;
      const trimmed = raw.trim();
      if (!trimmed) return;

      const isRight = checkAnswer(trimmed, currentQ);
      setSelectedChoice(trimmed);
      setStatus(isRight ? 'correct' : 'wrong');
      setResults((prev) => [...prev, isRight ? 'right' : 'wrong']);
      setTopicStats((prev) => {
        const cur = prev[currentQ.topicId] ?? { right: 0, total: 0 };
        return {
          ...prev,
          [currentQ.topicId]: {
            right: cur.right + (isRight ? 1 : 0),
            total: cur.total + 1,
          },
        };
      });

      if (isRight) {
        const nextCombo = combo + 1;
        setScore((s) => s + 1);
        setCombo(nextCombo);
        setPraise(PRAISE_LIST[index % PRAISE_LIST.length]);
        if (lesson.kind === 'review' && lesson.mistakeKeys?.[index]) {
          setClearedKeys((prev) => [...prev, lesson.mistakeKeys![index]]);
        }
        playCorrectSound(soundEnabled);
        onRecordAnswer(true, nextCombo);
      } else {
        setCombo(0);
        setMissed((prev) => [...prev, { question: currentQ, userAnswer: trimmed }]);
        playWrongSound(soundEnabled);
        onRecordAnswer(false, 0, { question: currentQ, wrongAnswer: trimmed });
      }
    },
    [combo, currentQ, index, lesson.kind, lesson.mistakeKeys, onRecordAnswer, soundEnabled, status],
  );

  const handleNext = useCallback(() => {
    stopSpeaking();
    playClickSound(soundEnabled);
    if (index + 1 >= total) {
      finalizeSession();
      return;
    }
    setIndex((i) => i + 1);
    setInputVal('');
    setSelectedChoice(null);
    setStatus('answering');
    setShowHint(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [finalizeSession, index, soundEnabled, total]);

  const handleSpeak = () => {
    if (!currentQ) return;
    speakVietnamese(mathPromptToSpeechText(currentQ.prompt, currentQ.subPrompt));
  };

  useEffect(() => {
    if (summary) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (status !== 'answering') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNext();
        }
        return;
      }
      if (currentQ?.mode === 'choice' && currentQ.options) {
        const n = Number(e.key);
        if (n >= 1 && n <= 4) {
          const opt = currentQ.options[n - 1];
          if (opt) handleAnswer(opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQ, handleAnswer, handleNext, status, summary]);

  if (summary) {
    const accuracy = Math.round((summary.finalScore / total) * 100);
    const unlockedDefs = BADGES.filter((b) => summary.newBadges.includes(b.id));
    const celebrate = accuracy >= 70;
    const topicBreakdown = Object.entries(topicStats);

    return (
      <div className="lesson-view">
        <ConfettiBurst active={celebrate} />
        <section className="paper-card summary-card" aria-label="Kết quả bài học">
          <MascotCompanion
            id={avatarId}
            tier={rank.current.tier}
            mood={celebrate ? 'cheering' : 'encouraging'}
            size={108}
          />
          <div className="stars-row" aria-label={`Đạt ${summary.starsEarned} trên 3 sao`}>
            {[1, 2, 3].map((s) => (
              <StarIcon key={s} filled={s <= summary.starsEarned} size={42} />
            ))}
          </div>

          <div>
            <h1>
              {summary.starsEarned === 3
                ? 'Tuyệt đỉnh! Rất xuất sắc!'
                : summary.starsEarned === 2
                  ? 'Rất giỏi! Cố thêm chút nữa là 3 sao!'
                  : summary.starsEarned === 1
                    ? 'Khởi đầu tốt lắm!'
                    : 'Đừng buồn nhé, thử lại nào!'}
            </h1>
            <p className="section-sub" style={{ marginTop: 6 }}>
              {lesson.title} · Lớp {lesson.grade}
            </p>
          </div>

          <div className="summary-stats">
            <div className="summary-stat">
              <div className="summary-stat-val">
                {summary.finalScore}/{total}
              </div>
              <div className="summary-stat-label">Câu trả lời đúng</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-val">{accuracy}%</div>
              <div className="summary-stat-label">Độ chính xác</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-val" style={{ color: 'var(--brand-amber-ink)' }}>
                +{summary.starsEarned + (summary.finalScore >= 1 ? 1 : 0) + summary.questBonusStars}
              </div>
              <div className="summary-stat-label">
                Sao vàng {summary.questBonusStars > 0 ? `(gồm +${summary.questBonusStars} NV)` : 'thưởng'}
              </div>
            </div>
          </div>

          {lesson.kind === 'review' && (
            <div className="new-badges-box" style={{ background: 'var(--brand-green-soft)' }}>
              <strong style={{ color: 'var(--brand-green-ink)' }}>
                Đã gỡ {clearedKeys.length} câu khỏi Sổ tay lỗi sai!
              </strong>
            </div>
          )}

          {lesson.kind === 'exam' && topicBreakdown.length > 0 && (
            <div className="review-list">
              <h3>Thống kê theo từng chủ đề</h3>
              {topicBreakdown.map(([tid, st]) => {
                const tMeta = getTopicById(tid);
                const pct = Math.round((st.right / st.total) * 100);
                return (
                  <div key={tid} className="review-item" style={{ gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                      <span>{tMeta?.title ?? tid}</span>
                      <span className="tabular-nums">
                        {st.right}/{st.total} ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${pct}%`,
                          background: pct >= 70 ? 'var(--brand-green)' : 'var(--brand-amber)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {unlockedDefs.length > 0 && (
            <div className="new-badges-box">
              <strong>Huy hiệu mới mở khóa!</strong>
              <div className="new-badges-list">
                {unlockedDefs.map((b) => (
                  <span key={b.id} className="stat-chip" style={{ background: b.softColor }}>
                    <BadgeIcon icon={b.icon} color={b.color} />
                    <span>{b.name}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {missed.length > 0 && (
            <div className="review-list">
              <h3>Xem lại các câu chưa đúng ({missed.length})</h3>
              {missed.map((m, idx) => (
                <div key={idx} className="review-item">
                  <strong>
                    Câu hỏi: <MathText text={m.question.prompt} />
                  </strong>
                  <span>
                    Bé chọn:{' '}
                    <span style={{ color: 'var(--brand-rose-ink)' }}>
                      <MathText text={m.userAnswer} />
                    </span>
                    {' · '}
                    Đáp án đúng:{' '}
                    <strong style={{ color: 'var(--brand-green-ink)' }}>
                      <MathText text={m.question.correctAnswer} />
                      {m.question.unitLabel ? ` ${m.question.unitLabel}` : ''}
                    </strong>
                  </span>
                  <span className="section-sub">
                    <MathText text={m.question.explanation} />
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="summary-actions">
            <button id="btn-summary-home" type="button" className="btn btn-secondary btn-lg" onClick={onExit}>
              <NavIcon name="home" size={18} />
              <span>Về lộ trình</span>
            </button>
            <button id="btn-summary-replay" type="button" className="btn btn-primary btn-lg" onClick={onReplay}>
              <span>{lesson.kind === 'review' ? 'Ôn tiếp câu còn lại' : 'Làm bộ đề mới'}</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </div>
        </section>
      </div>
    );
  }

  const allowDecimal =
    currentQ.grade === 5 || currentQ.correctAnswer.includes(',') || currentQ.correctAnswer.includes('.');
  const examMin = Math.floor(examTimeLeft / 60);
  const examSec = String(examTimeLeft % 60).padStart(2, '0');

  return (
    <div className="lesson-view">
      <div className="lesson-topbar">
        <button
          id="btn-lesson-exit"
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            stopSpeaking();
            onExit();
          }}
        >
          <NavIcon name="back" size={16} />
          <span>Thoát</span>
        </button>

        <div
          className="segment-bar"
          role="progressbar"
          aria-label={`Câu ${index + 1} trên ${total}`}
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={total}
        >
          {Array.from({ length: total }, (_, i) => {
            const res = results[i];
            const cls =
              res === 'right'
                ? 'segment-pill is-done-right'
                : res === 'wrong'
                  ? 'segment-pill is-done-wrong'
                  : i === index
                    ? 'segment-pill is-current'
                    : 'segment-pill';
            return <span key={i} className={cls} />;
          })}
        </div>

        <span className="section-sub tabular-nums" style={{ fontSize: '0.84rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
          {index + 1}/{total}
        </span>

        {lesson.kind === 'exam' && (
          <span
            className="stat-chip tabular-nums"
            style={{
              background: examTimeLeft <= 60 ? 'var(--brand-rose-soft)' : 'var(--brand-blue-soft)',
              color: examTimeLeft <= 60 ? 'var(--brand-rose-ink)' : 'var(--brand-blue-ink)',
            }}
          >
            {examMin}:{examSec}
          </span>
        )}

        {combo >= 2 && (
          <div className="combo-chip tabular-nums" aria-label={`Chuỗi đúng ${combo} câu liên tiếp`}>
            <FlameIcon size={15} />
            <span>×{combo}</span>
          </div>
        )}
      </div>

      <article className="paper-card question-card">
        <div className="question-header">
          <span className="question-topic-label">
            Lớp {lesson.grade} · {lesson.title}
          </span>
          <div className="question-tools-row">
            <button
              id="btn-speak-question"
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleSpeak}
              aria-label="Đọc đề bài"
            >
              <NavIcon name="speaker" size={16} />
              <span>Đọc đề</span>
            </button>
            <button
              id="btn-toggle-scratchpad"
              type="button"
              className={`btn btn-sm ${showScratchpad ? 'btn-sky' : 'btn-ghost'}`}
              onClick={() => setShowScratchpad((v) => !v)}
            >
              <NavIcon name="pencil" size={15} />
              <span>Nháp</span>
            </button>
            <button
              id="btn-hint"
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowHint((v) => !v)}
            >
              <NavIcon name="hint" size={17} />
              <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
            </button>
          </div>
        </div>

        {showHint && (
          <div className="hint-box" role="note">
            <NavIcon name="hint" size={18} />
            <span>
              <strong>Gợi ý nhỏ:</strong> <MathText text={currentQ.hint} />
            </span>
          </div>
        )}

        <div
          className={`companion-cheer-strip is-${status}`}
          aria-live="polite"
        >
          <MascotCompanion
            id={avatarId}
            tier={rank.current.tier}
            mood={
              status === 'correct'
                ? 'cheering'
                : status === 'wrong'
                  ? 'encouraging'
                  : combo >= 2
                    ? 'cheering'
                    : showHint
                      ? 'thinking'
                      : 'happy'
            }
            size={64}
          />
          <div className="companion-cheer-bubble">
            <strong className="companion-cheer-name">{companionMeta.label}</strong>
            <span>
              {status === 'correct'
                ? `${praise} ${playerName} đỉnh quá!`
                : status === 'wrong'
                  ? `Không sao đâu ${playerName}, xem giải thích rồi thử câu tiếp nhé!`
                  : combo >= 2
                    ? `Đang đúng ${combo} câu liên tiếp! Giữ phong độ nha ${playerName}!`
                    : showHint
                      ? 'Xem gợi ý nhỏ phía trên để giải nhanh hơn nè!'
                      : `${playerName} bình tĩnh tính nhé, cần thì bấm Nháp hoặc Đọc đề!`}
            </span>
          </div>
        </div>

        {showScratchpad && <Scratchpad questionId={currentQ.id} />}

        {currentQ.visual.kind !== 'none' && currentQ.mode === 'input' ? (
          <div className="lesson-stage-split">
            <div className="lesson-stage-left">
              <MathVisual spec={currentQ.visual} />
              <h1 className="question-prompt">
                <MathText text={currentQ.prompt} />
              </h1>
              {currentQ.subPrompt && (
                <p className="question-subprompt">
                  <MathText text={currentQ.subPrompt} />
                </p>
              )}
            </div>
            <Numpad
              value={inputVal}
              onChange={setInputVal}
              onSubmit={() => handleAnswer(inputVal)}
              disabled={status !== 'answering'}
              unitLabel={currentQ.unitLabel}
              allowDecimal={allowDecimal}
            />
          </div>
        ) : (
          <>
            <MathVisual spec={currentQ.visual} />

            <h1 className="question-prompt">
              <MathText text={currentQ.prompt} />
            </h1>
            {currentQ.subPrompt && (
              <p className="question-subprompt">
                <MathText text={currentQ.subPrompt} />
              </p>
            )}

            {currentQ.mode === 'choice' && currentQ.options && (
              <div className="choices-grid" role="group" aria-label="Các đáp án lựa chọn">
                {currentQ.options.map((opt, idx) => {
                  const isCorrectOpt = opt === currentQ.correctAnswer;
                  const isPicked = opt === selectedChoice;
                  const candy = CHOICE_CANDY_COLORS[idx % CHOICE_CANDY_COLORS.length];
                  let cls = 'choice-btn';
                  if (status !== 'answering') {
                    if (isCorrectOpt) cls += ' is-correct';
                    else if (isPicked) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={`${currentQ.id}-${idx}`}
                      id={`choice-option-${idx}`}
                      type="button"
                      className={cls}
                      disabled={status !== 'answering'}
                      onClick={() => handleAnswer(opt)}
                    >
                      <span
                        className="choice-key"
                        style={{ background: candy.bg, color: candy.ink }}
                        aria-hidden="true"
                      >
                        {candy.letter}
                      </span>
                      <span>
                        <MathText text={opt} />
                        {currentQ.unitLabel && !opt.includes(currentQ.unitLabel)
                          ? ` ${currentQ.unitLabel}`
                          : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.mode === 'compare' && (
              <div className="compare-grid" role="group" aria-label="Chọn dấu so sánh">
                {(['<', '=', '>'] as const).map((sign) => {
                  const isCorrectOpt = sign === currentQ.correctAnswer;
                  const isPicked = sign === selectedChoice;
                  let cls = 'choice-btn';
                  if (status !== 'answering') {
                    if (isCorrectOpt) cls += ' is-correct';
                    else if (isPicked) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={sign}
                      id={`compare-option-${sign === '<' ? 'lt' : sign === '>' ? 'gt' : 'eq'}`}
                      type="button"
                      className={cls}
                      disabled={status !== 'answering'}
                      onClick={() => handleAnswer(sign)}
                      aria-label={sign === '<' ? 'Bé hơn' : sign === '>' ? 'Lớn hơn' : 'Bằng'}
                    >
                      {sign}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.mode === 'input' && (
              <Numpad
                value={inputVal}
                onChange={setInputVal}
                onSubmit={() => handleAnswer(inputVal)}
                disabled={status !== 'answering'}
                unitLabel={currentQ.unitLabel}
                allowDecimal={allowDecimal}
              />
            )}
          </>
        )}
      </article>

      {status !== 'answering' && (
        <div
          id="lesson-feedback-banner"
          className={`feedback-banner ${status === 'correct' ? 'is-correct' : 'is-wrong'}`}
          role="status"
          aria-live="polite"
        >
          <div className="feedback-copy">
            <div className="feedback-title">
              {status === 'correct' ? (
                praise
              ) : (
                <>
                  Chưa chính xác! Đáp án đúng là{' '}
                  <MathText text={currentQ.correctAnswer} />
                  {currentQ.unitLabel ? ` ${currentQ.unitLabel}` : ''}
                </>
              )}
            </div>
            <div className="feedback-detail">
              <MathText text={currentQ.explanation} />
            </div>
          </div>
          <button
            id="btn-next-question"
            type="button"
            className={`btn btn-lg ${status === 'correct' ? 'btn-primary' : 'btn-coral'}`}
            onClick={handleNext}
          >
            <span>{index + 1 >= total ? 'Xem kết quả' : 'Câu tiếp theo'}</span>
            <NavIcon name="arrow-right" size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
