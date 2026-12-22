import { useEffect, useState } from 'react';
import { getTopicsByGrade, GRADES } from '../data/curriculum';
import { generateWorksheetQuestions } from '../engine/questionGenerator';
import type { GradeLevel, Question } from '../types/math';
import { NavIcon } from './Icons';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';

interface WorksheetModalProps {
  initialGrade: GradeLevel;
  playerName: string;
  onClose: () => void;
}

export function WorksheetModal({
  initialGrade,
  playerName,
  onClose,
}: WorksheetModalProps) {
  const [grade, setGrade] = useState<GradeLevel>(initialGrade);
  const [topicId, setTopicId] = useState<string>('all');
  const [count, setCount] = useState<10 | 15>(10);
  const [showAnswers, setShowAnswers] = useState(true);
  const [questions, setQuestions] = useState<Question[]>(() =>
    generateWorksheetQuestions(initialGrade, 'all', 10),
  );
  const [dateStr] = useState(() => {
    const today = new Date();
    return `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const topics = getTopicsByGrade(grade);
  const regenerate = (g: GradeLevel, tid: string, c: 10 | 15) => {
    setGrade(g);
    setTopicId(tid);
    setCount(c);
    setQuestions(generateWorksheetQuestions(g, tid, c));
  };

  const selectedTitle =
    topicId === 'all'
      ? `Phiếu bài tập tổng hợp Lớp ${grade}`
      : topics.find((t) => t.id === topicId)?.title ?? `Phiếu bài tập Lớp ${grade}`;

  return (
    <div
      className="modal-backdrop worksheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="worksheet-modal-title"
      onClick={onClose}
    >
      <div className="modal-card worksheet-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head no-print">
          <div>
            <span className="question-topic-label">Góc phụ huynh & giáo viên</span>
            <h2 id="worksheet-modal-title" style={{ marginTop: 8 }}>
              Tạo phiếu bài tập A4
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="Đóng cửa sổ in phiếu"
          >
            ✕
          </button>
        </div>

        <div className="worksheet-controls no-print">
          <div className="worksheet-field">
            <label htmlFor="ws-grade">Khối lớp</label>
            <select
              id="ws-grade"
              value={grade}
              onChange={(e) => regenerate(Number(e.target.value) as GradeLevel, 'all', count)}
            >
              {GRADES.map((g) => (
                <option key={g.grade} value={g.grade}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          <div className="worksheet-field" style={{ flex: 1 }}>
            <label htmlFor="ws-topic">Chủ đề</label>
            <select
              id="ws-topic"
              value={topicId}
              onChange={(e) => regenerate(grade, e.target.value, count)}
            >
              <option value="all">Tổng hợp cả 4 chủ đề</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <div className="worksheet-field">
            <label htmlFor="ws-count">Số câu</label>
            <select
              id="ws-count"
              value={count}
              onChange={(e) => regenerate(grade, topicId, Number(e.target.value) as 10 | 15)}
            >
              <option value={10}>10 câu</option>
              <option value={15}>15 câu</option>
            </select>
          </div>
        </div>

        <div className="worksheet-toolbar no-print">
          <label className="worksheet-check">
            <input
              type="checkbox"
              checked={showAnswers}
              onChange={(e) => setShowAnswers(e.target.checked)}
            />
            <span>Kèm đáp án cuối trang</span>
          </label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              id="btn-ws-refresh"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => regenerate(grade, topicId, count)}
            >
              Đổi đề mới
            </button>
            <button
              id="btn-ws-print"
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <NavIcon name="printer" size={16} />
              <span>In phiếu / Lưu PDF</span>
            </button>
          </div>
        </div>

        {/* Printable A4 Sheet */}
        <article className="printable-sheet">
          <header className="sheet-header">
            <div>
              <div className="sheet-brand">VƯỜN TOÁN NHỎ</div>
              <h3 className="sheet-title">{selectedTitle}</h3>
            </div>
            <div className="sheet-score-box">Điểm: ........ / {count}</div>
          </header>

          <div className="sheet-student-row">
            <span>Họ và tên: <strong>{playerName || '........................'}</strong></span>
            <span>Lớp: {grade}</span>
            <span>Ngày: {dateStr}</span>
          </div>

          <ol className="sheet-questions">
            {questions.map((q, idx) => (
              <li key={q.id} className="sheet-question-item">
                <div className="sheet-q-prompt">
                  <strong>Bài {idx + 1}:</strong> <MathText text={q.prompt} />
                </div>
                {q.visual.kind !== 'none' && (
                  <div className="sheet-q-visual">
                    <MathVisual spec={q.visual} />
                  </div>
                )}
                {q.mode === 'choice' && q.options ? (
                  <div className="sheet-q-options">
                    {q.options.map((opt, oi) => (
                      <span key={oi}>
                        {String.fromCharCode(65 + oi)}. <MathText text={opt} />
                        {q.unitLabel && !opt.includes(q.unitLabel) ? ` ${q.unitLabel}` : ''}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="sheet-q-line">
                    Trả lời: ........................................... {q.unitLabel ?? ''}
                  </div>
                )}
              </li>
            ))}
          </ol>

          {showAnswers && (
            <footer className="sheet-answer-key">
              <strong>Đáp án tham khảo:</strong>
              <div className="sheet-answer-grid">
                {questions.map((q, idx) => (
                  <span key={`ans-${idx}`}>
                    {idx + 1}. <MathText text={q.correctAnswer} />
                    {q.unitLabel ? ` ${q.unitLabel}` : ''}
                  </span>
                ))}
              </div>
            </footer>
          )}
        </article>
      </div>
    </div>
  );
}
