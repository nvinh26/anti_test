import { useState } from 'react';
import { CHOICE_CANDY_COLORS } from '../data/avatars';
import { getGradeMeta } from '../data/curriculum';
import { checkAnswer } from '../engine/mathUtils';
import { generatePreviewQuestion } from '../engine/questionGenerator';
import type { GradeLevel, Question } from '../types/math';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/sound';
import { mathPromptToSpeechText, speakVietnamese, stopSpeaking } from '../utils/speech';
import { NavIcon } from './Icons';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';

interface HeroDemoCardProps {
  grade: GradeLevel;
  soundEnabled: boolean;
  onRecordAnswer: (
    isCorrect: boolean,
    combo: number,
    failed?: { question: Question; wrongAnswer: string },
  ) => void;
}

export function HeroDemoCard({ grade, soundEnabled, onRecordAnswer }: HeroDemoCardProps) {
  const [question, setQuestion] = useState<Question>(() => generatePreviewQuestion(grade));
  const [picked, setPicked] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [streak, setStreak] = useState(0);

  const gradeMeta = getGradeMeta(grade);

  const refresh = () => {
    stopSpeaking();
    playClickSound(soundEnabled);
    setQuestion(generatePreviewQuestion(grade));
    setPicked(null);
    setStatus('idle');
  };

  const handleSpeak = () => {
    speakVietnamese(mathPromptToSpeechText(question.prompt, question.subPrompt));
  };

  const handlePick = (opt: string) => {
    if (status !== 'idle') return;
    const isRight = checkAnswer(opt, question);
    setPicked(opt);
    setStatus(isRight ? 'correct' : 'wrong');
    if (isRight) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      playCorrectSound(soundEnabled);
      onRecordAnswer(true, nextStreak);
    } else {
      setStreak(0);
      playWrongSound(soundEnabled);
      onRecordAnswer(false, 0, { question, wrongAnswer: opt });
    }
  };

  return (
    <div
      className="hero-demo-card"
      style={{
        ['--world-color' as string]: gradeMeta.accentColor,
        ['--world-dark' as string]: gradeMeta.darkColor,
        ['--world-soft' as string]: gradeMeta.softColor,
        ['--world-ink' as string]: gradeMeta.inkColor,
      }}
    >
      <div className="hero-demo-top">
        <span className="hero-demo-badge">
          Đố Vui Khởi Động · {gradeMeta.label}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            id="btn-hero-speak"
            type="button"
            className="hero-demo-refresh"
            onClick={handleSpeak}
            aria-label="Đọc đề câu hỏi"
            title="Đọc đề"
          >
            <NavIcon name="speaker" size={16} />
          </button>
          <button
            id="btn-hero-refresh"
            type="button"
            className="hero-demo-refresh"
            onClick={refresh}
            aria-label="Đổi câu hỏi thử nhanh"
            title="Đổi câu mới"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 11-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="hero-demo-visual">
        <MathVisual spec={question.visual} />
      </div>

      <div className="hero-demo-prompt">
        <MathText text={question.prompt} />
      </div>

      <div className="hero-demo-choices">
        {(question.options ?? []).map((opt, idx) => {
          const isCorrect = opt === question.correctAnswer;
          const isPicked = opt === picked;
          const candy = CHOICE_CANDY_COLORS[idx % CHOICE_CANDY_COLORS.length];
          let cls = 'hero-demo-choice';
          if (status !== 'idle') {
            if (isCorrect) cls += ' is-correct';
            else if (isPicked) cls += ' is-wrong';
          }
          return (
            <button
              key={`${question.id}-${idx}`}
              id={`hero-demo-opt-${idx}`}
              type="button"
              className={cls}
              disabled={status !== 'idle'}
              onClick={() => handlePick(opt)}
            >
              <span
                className="hero-choice-badge"
                style={{ background: candy.bg, color: candy.ink }}
                aria-hidden="true"
              >
                {candy.letter}
              </span>
              <span className="hero-choice-text">
                <MathText text={opt} />
                {question.unitLabel && !opt.includes(question.unitLabel)
                  ? ` ${question.unitLabel}`
                  : ''}
              </span>
            </button>
          );
        })}
      </div>

      {status !== 'idle' && (
        <div className={`hero-demo-feedback ${status === 'correct' ? 'is-correct' : 'is-wrong'}`}>
          <span className="hero-demo-feedback-text">
            <strong>{status === 'correct' ? 'Xuất sắc! +1 điểm vui!' : 'Thử câu tiếp nhé!'}</strong>{' '}
            <MathText text={question.explanation} />
          </span>
          <button
            id="btn-hero-next-demo"
            type="button"
            className="hero-demo-next-btn"
            onClick={refresh}
          >
            Câu mới →
          </button>
        </div>
      )}
    </div>
  );
}
