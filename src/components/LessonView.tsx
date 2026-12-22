import { useCallback, useEffect, useState } from 'react';
import { BADGES } from '../data/badges';
import { checkAnswer } from '../engine/mathUtils';
import type { GradeLevel, Question } from '../types/math';
import {
  playClickSound,
  playCompleteSound,
  playCorrectSound,
  playWrongSound,
} from '../utils/sound';
import { ConfettiBurst } from './ConfettiBurst';
import { BadgeIcon, FlameIcon, NavIcon, StarIcon } from './Icons';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';
import { Numpad } from './Numpad';

export interface ActiveLesson {
  topicId: string;
  title: string;
  grade: GradeLevel;
  kind: 'lesson' | 'table';
  tableNum?: number;
  questions: Question[];
}

interface LessonViewProps {
  lesson: ActiveLesson;
  soundEnabled: boolean;
  onRecordAnswer: (isCorrect: boolean, combo: number) => void;
  onFinishLesson: (result: {
    topicId: string;
    title: string;
    grade: GradeLevel;
    score: number;
    total: number;
    kind: 'lesson' | 'table';
  }) => { starsEarned: number; newBadges: string[] };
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

export function LessonView({
  lesson,
  soundEnabled,
  onRecordAnswer,
  onFinishLesson,
  onReplay,
  onExit,
}: LessonViewProps) {
  const [index, setIndex] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [status, setStatus] = useState<'answering' | 'correct' | 'wrong'>('answering');
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [results, setResults] = useState<Array<'right' | 'wrong'>>([]);
  const [missed, setMissed] = useState<MissedEntry[]>([]);
  const [praise, setPraise] = useState(PRAISE_LIST[0]);
  const [summary, setSummary] = useState<{
    starsEarned: number;
    newBadges: string[];
    finalScore: number;
  } | null>(null);

  const total = lesson.questions.length;
  const currentQ = lesson.questions[index];

  const handleAnswer = useCallback(
    (raw: string) => {
      if (status !== 'answering' || !currentQ) return;
      const trimmed = raw.trim();
      if (!trimmed) return;

      const isRight = checkAnswer(trimmed, currentQ);
      setSelectedChoice(trimmed);
      setStatus(isRight ? 'correct' : 'wrong');
      setResults((prev) => [...prev, isRight ? 'right' : 'wrong']);

      if (isRight) {
        const nextCombo = combo + 1;
        setScore((s) => s + 1);
        setCombo(nextCombo);
        setPraise(PRAISE_LIST[index % PRAISE_LIST.length]);
        playCorrectSound(soundEnabled);
        onRecordAnswer(true, nextCombo);
      } else {
        setCombo(0);
        setMissed((prev) => [...prev, { question: currentQ, userAnswer: trimmed }]);
        playWrongSound(soundEnabled);
        onRecordAnswer(false, 0);
      }
    },
    [combo, currentQ, index, onRecordAnswer, soundEnabled, status],
  );

  const handleNext = useCallback(() => {
    playClickSound(soundEnabled);
    if (index + 1 >= total) {
      const outcome = onFinishLesson({
        topicId: lesson.topicId,
        title: lesson.title,
        grade: lesson.grade,
        score,
        total,
        kind: lesson.kind,
      });
      playCompleteSound(soundEnabled);
      setSummary({
        starsEarned: outcome.starsEarned,
        newBadges: outcome.newBadges,
        finalScore: score,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIndex((i) => i + 1);
    setInputVal('');
    setSelectedChoice(null);
    setStatus('answering');
    setShowHint(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [index, lesson, onFinishLesson, score, soundEnabled, total]);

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
    const celebrate = accuracy >= 75;

    return (
      <div className="lesson-view">
        <ConfettiBurst active={celebrate} />
        <section className="paper-card summary-card" aria-label="Kết quả bài học">
          <div className="stars-row" aria-label={`Đạt ${summary.starsEarned} trên 3 sao`}>
            {[1, 2, 3].map((s) => (
              <StarIcon key={s} filled={s <= summary.starsEarned} size={42} />
            ))}
          </div>

          <div>
            <h1>
              {summary.starsEarned === 3
                ? 'Tuyệt đỉnh! Đúng hết rồi!'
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
                +{summary.starsEarned + (summary.finalScore >= 1 ? 1 : 0)}
              </div>
              <div className="summary-stat-label">Sao vàng thưởng</div>
            </div>
          </div>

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
                    Bé chọn: <span style={{ color: 'var(--brand-coral-ink)' }}><MathText text={m.userAnswer} /></span>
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
              <span>Về chọn chủ đề</span>
            </button>
            <button id="btn-summary-replay" type="button" className="btn btn-primary btn-lg" onClick={onReplay}>
              <span>Làm bộ đề mới</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </div>
        </section>
      </div>
    );
  }

  const allowDecimal =
    currentQ.grade === 5 || currentQ.correctAnswer.includes(',') || currentQ.correctAnswer.includes('.');

  return (
    <div className="lesson-view">
      <div className="lesson-topbar">
        <button id="btn-lesson-exit" type="button" className="btn btn-secondary btn-sm" onClick={onExit}>
          <NavIcon name="back" size={16} />
          <span>Thoát</span>
        </button>

        <div className="segment-bar" role="progressbar" aria-label={`Câu ${index + 1} trên ${total}`} aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={total}>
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

        {showHint && (
          <div className="hint-box" role="note">
            <NavIcon name="hint" size={18} />
            <span>
              <strong>Gợi ý nhỏ:</strong> <MathText text={currentQ.hint} />
            </span>
          </div>
        )}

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
                      <span className="choice-key" aria-hidden="true">
                        {idx + 1}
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
              {status === 'correct'
                ? praise
                : (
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
