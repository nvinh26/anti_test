import { useEffect } from 'react';
import type { TopicMeta } from '../types/math';
import { NavIcon } from './Icons';
import { MathText } from './MathText';

interface TheoryModalProps {
  topic: TopicMeta | null;
  onClose: () => void;
  onStartTopic: (topic: TopicMeta) => void;
}

export function TheoryModal({ topic, onClose, onStartTopic }: TheoryModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theory-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="question-topic-label">Lớp {topic.grade} · Xem nhanh</span>
            <h2 id="theory-modal-title" style={{ marginTop: 8 }}>
              {topic.theoryTitle}
            </h2>
          </div>
          <button
            id="btn-close-theory"
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="Đóng bảng mẹo học"
          >
            ✕
          </button>
        </div>

        <ul className="theory-points">
          {topic.theoryPoints.map((pt, idx) => (
            <li key={idx}>
              <MathText text={pt} />
            </li>
          ))}
        </ul>

        <div className="theory-example">
          <div className="theory-example-problem">
            Ví dụ: <MathText text={topic.theoryExample.problem} />
          </div>
          {topic.theoryExample.steps.map((st, idx) => (
            <div key={idx} className="theory-example-step">
              • <MathText text={st} />
            </div>
          ))}
        </div>

        <div className="summary-actions" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Để sau
          </button>
          <button
            id="btn-theory-start-lesson"
            type="button"
            className="btn btn-primary"
            onClick={() => onStartTopic(topic)}
          >
            <span>Vào luyện tập ngay</span>
            <NavIcon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
