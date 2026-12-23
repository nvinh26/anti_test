import { useCallback, useEffect, useRef, useState } from 'react';
import { CHOICE_CANDY_COLORS, getMascotRank } from '../data/avatars';
import { GRADES } from '../data/curriculum';
import { checkAnswer } from '../engine/mathUtils';
import { generateSpeedQuestion } from '../engine/questionGenerator';
import type { GradeLevel, ProgressState, Question } from '../types/math';
import { playCompleteSound, playCorrectSound, playWrongSound } from '../utils/sound';
import { ConfettiBurst } from './ConfettiBurst';
import { FlameIcon, NavIcon, StarIcon } from './Icons';
import { MascotCompanion } from './MascotCompanion';
import { MathText } from './MathText';

interface SpeedChallengeViewProps {
  initialGrade: GradeLevel;
  progress: ProgressState;
  soundEnabled: boolean;
  onRecordAnswer: (isCorrect: boolean, combo: number) => void;
  onFinishSpeed: (result: {
    grade: GradeLevel;
    score: number;
    answered: number;
    correct: number;
  }) => { isNewRecord: boolean; starsEarned: number; newBadges: string[] };
}

const DURATION_SEC = 60;

export function SpeedChallengeView({
  initialGrade,
  progress,
  soundEnabled,
  onRecordAnswer,
  onFinishSpeed,
}: SpeedChallengeViewProps) {
  const [grade, setGrade] = useState<GradeLevel>(initialGrade);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(DURATION_SEC);
  const [question, setQuestion] = useState<Question | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [flash, setFlash] = useState<'none' | 'correct' | 'wrong'>('none');
  const [result, setResult] = useState<{
    isNewRecord: boolean;
    starsEarned: number;
  } | null>(null);

  const statsRef = useRef({ score: 0, correct: 0, answered: 0 });
  const finishedRef = useRef(false);

  const finishGame = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    playCompleteSound(soundEnabled);
    const res = onFinishSpeed({
      grade,
      score: statsRef.current.score,
      answered: statsRef.current.answered,
      correct: statsRef.current.correct,
    });
    setResult({ isNewRecord: res.isNewRecord, starsEarned: res.starsEarned });
    setPhase('done');
  }, [grade, onFinishSpeed, soundEnabled]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => finishGame(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [finishGame, phase]);

  const startGame = () => {
    finishedRef.current = false;
    statsRef.current = { score: 0, correct: 0, answered: 0 };
    setScore(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setCombo(0);
    setTimeLeft(DURATION_SEC);
    setFlash('none');
    setResult(null);
    setQuestion(generateSpeedQuestion(grade));
    setPhase('playing');
  };

  const handlePick = useCallback(
    (opt: string) => {
      if (phase !== 'playing' || !question || flash !== 'none') return;
      const isRight = checkAnswer(opt, question);
      statsRef.current.answered += 1;
      setAnsweredCount(statsRef.current.answered);

      if (isRight) {
        const nextCombo = combo + 1;
        const pts = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : 1;
        statsRef.current.score += pts;
        statsRef.current.correct += 1;
        setScore(statsRef.current.score);
        setCorrectCount(statsRef.current.correct);
        setCombo(nextCombo);
        setFlash('correct');
        playCorrectSound(soundEnabled);
        onRecordAnswer(true, nextCombo);
      } else {
        setCombo(0);
        setFlash('wrong');
        playWrongSound(soundEnabled);
        onRecordAnswer(false, 0);
      }

      window.setTimeout(() => {
        if (!finishedRef.current) {
          setFlash('none');
          setQuestion(generateSpeedQuestion(grade));
        }
      }, 260);
    },
    [combo, flash, grade, onRecordAnswer, phase, question, soundEnabled],
  );

  useEffect(() => {
    if (phase !== 'playing' || !question?.options) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4 && question.options?.[n - 1]) {
        handlePick(question.options[n - 1]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handlePick, phase, question]);

  const radius = 28;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - timeLeft / DURATION_SEC);
  const ringColor = timeLeft <= 10 ? '#F43F5E' : timeLeft <= 20 ? '#F59E0B' : '#22C55E';
  const rank = getMascotRank(progress.totalStars);

  if (phase === 'ready') {
    return (
      <div className="speed-view">
        <section className="paper-card speed-intro-card">
          <MascotCompanion
            id={progress.avatarId}
            tier={rank.current.tier}
            mood="cheering"
            size={96}
          />
          <div>
            <h1>Đua Tốc Độ 60 Giây</h1>
            <p className="section-sub" style={{ marginTop: 8, maxWidth: 460 }}>
              Chọn nhanh đáp án trong 60 giây. Trả lời đúng liên tiếp 3 câu được <strong>×2 điểm</strong>, từ 5 câu trở lên được <strong>×3 điểm</strong>!
            </p>
          </div>

          <div className="speed-grade-grid">
            {GRADES.map((g) => (
              <button
                key={g.grade}
                id={`speed-grade-${g.grade}`}
                type="button"
                data-grade={g.grade}
                className={`grade-tab ${grade === g.grade ? 'is-active' : ''}`}
                onClick={() => setGrade(g.grade)}
              >
                <span className="grade-tab-num">{g.label}</span>
                <span className="grade-tab-age tabular-nums">
                  Kỷ lục: {progress.speedHighScores[g.grade] ?? 0}
                </span>
              </button>
            ))}
          </div>

          <button
            id="btn-start-speed"
            type="button"
            className="btn btn-amber btn-lg"
            onClick={startGame}
          >
            <NavIcon name="speed" size={20} />
            <span>Bắt đầu tính giờ!</span>
          </button>
        </section>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <div className="speed-view">
        <ConfettiBurst active={Boolean(result?.isNewRecord && score > 0)} />
        <section className="paper-card summary-card">
          <MascotCompanion
            id={progress.avatarId}
            tier={rank.current.tier}
            mood={score >= 5 ? 'cheering' : 'encouraging'}
            size={96}
          />
          <div className="stars-row">
            {[1, 2, 3].map((s) => (
              <StarIcon key={s} filled={s <= (result?.starsEarned ?? 0)} size={38} />
            ))}
          </div>
          <div>
            <h1>{result?.isNewRecord && score > 0 ? 'Kỷ lục mới!' : 'Hết giờ rồi!'}</h1>
            <p className="section-sub" style={{ marginTop: 6 }}>
              Đua tốc độ Lớp {grade} · Kỷ lục hiện tại: {progress.speedHighScores[grade] ?? score} điểm
            </p>
          </div>

          <div className="summary-stats">
            <div className="summary-stat">
              <div className="summary-stat-val" style={{ color: 'var(--brand-green-ink)' }}>{score}</div>
              <div className="summary-stat-label">Tổng điểm</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-val">{correctCount}/{answeredCount}</div>
              <div className="summary-stat-label">Đúng / Tổng câu</div>
            </div>
            <div className="summary-stat">
              <div className="summary-stat-val" style={{ color: 'var(--brand-amber-ink)' }}>
                +{result?.starsEarned ?? 0}
              </div>
              <div className="summary-stat-label">Sao thưởng</div>
            </div>
          </div>

          <div className="summary-actions">
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => setPhase('ready')}>
              Đổi lớp
            </button>
            <button id="btn-replay-speed" type="button" className="btn btn-amber btn-lg" onClick={startGame}>
              <span>Đua lại ngay</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="speed-view">
      <div className="paper-card speed-hud">
        <div className="timer-ring-wrap" aria-label={`Còn ${timeLeft} giây`}>
          <svg width="68" height="68" viewBox="0 0 68 68">
            <circle cx="34" cy="34" r={radius} fill="none" stroke="#ECE4D5" strokeWidth="6" />
            <circle
              cx="34"
              cy="34"
              r={radius}
              fill="none"
              stroke={ringColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              transform="rotate(-90 34 34)"
              style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }}
            />
          </svg>
          <span className="timer-ring-value" style={{ color: ringColor }}>{timeLeft}</span>
        </div>

        <div className="speed-score-wrap">
          <div className="speed-score-val">{score}</div>
          <div className="speed-score-label">ĐIỂM · LỚP {grade}</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {combo >= 2 && (
            <span className="combo-chip tabular-nums">
              <FlameIcon size={14} />
              ×{combo >= 5 ? 3 : combo >= 3 ? 2 : 1}
            </span>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={finishGame}>
            Dừng
          </button>
        </div>
      </div>

      {question && (
        <article
          className="paper-card question-card"
          style={{
            borderColor:
              flash === 'correct'
                ? 'var(--brand-green)'
                : flash === 'wrong'
                  ? 'var(--brand-rose)'
                  : undefined,
            transition: 'border-color 140ms',
          }}
        >
          <h1 className="question-prompt">
            <MathText text={question.prompt} />
          </h1>
          <div className="choices-grid">
            {(question.options ?? []).map((opt, idx) => {
              const candy = CHOICE_CANDY_COLORS[idx % CHOICE_CANDY_COLORS.length];
              return (
                <button
                  key={`${question.id}-${idx}`}
                  id={`speed-option-${idx}`}
                  type="button"
                  className="choice-btn"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handlePick(opt);
                  }}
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
                    {question.unitLabel && !opt.includes(question.unitLabel)
                      ? ` ${question.unitLabel}`
                      : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </article>
      )}
    </div>
  );
}
