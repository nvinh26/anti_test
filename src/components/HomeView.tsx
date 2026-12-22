import { type CSSProperties, useState } from 'react';
import { DAILY_QUESTS } from '../data/badges';
import { getGradeMeta, getTopicsByGrade, GRADES } from '../data/curriculum';
import type { GradeLevel, ProgressState, Question, TopicMeta } from '../types/math';
import { AvatarBadge } from './Avatars';
import { HeroDemoCard } from './HeroDemoCard';
import { BadgeIcon, NavIcon, StarIcon, TopicIcon } from './Icons';

interface HomeViewProps {
  selectedGrade: GradeLevel;
  progress: ProgressState;
  soundEnabled: boolean;
  onRecordAnswer: (
    isCorrect: boolean,
    combo: number,
    failed?: { question: Question; wrongAnswer: string },
  ) => void;
  onSelectGrade: (grade: GradeLevel) => void;
  onStartTopic: (topic: TopicMeta) => void;
  onStartGradeExam: (grade: GradeLevel) => void;
  onStartMistakeReview: () => void;
  onOpenTheory: (topic: TopicMeta) => void;
  onOpenWorksheet: () => void;
  onGoSpeed: () => void;
  onGoTools: () => void;
}

const DAILY_TARGET = 10;
const EXAM_NODE_ID = '__grade_exam__';

function MasteryRing({
  stars,
  maxStars = 3,
  color,
  size = 88,
}: {
  stars: number;
  maxStars?: number;
  color: string;
  size?: number;
}) {
  const r = size / 2 - 4;
  const circ = 2 * Math.PI * r;
  const pct = maxStars > 0 ? Math.min(1, stars / maxStars) : 0;
  return (
    <svg className="path-node-ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth="5" />
      {pct > 0 && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      )}
    </svg>
  );
}

export function HomeView({
  selectedGrade,
  progress,
  soundEnabled,
  onRecordAnswer,
  onSelectGrade,
  onStartTopic,
  onStartGradeExam,
  onStartMistakeReview,
  onOpenTheory,
  onOpenWorksheet,
  onGoSpeed,
  onGoTools,
}: HomeViewProps) {
  const gradeMeta = getGradeMeta(selectedGrade);
  const topics = getTopicsByGrade(selectedGrade);
  const [selectedNodeByGrade, setSelectedNodeByGrade] = useState<Partial<Record<GradeLevel, string>>>({});

  const defaultTopic =
    topics.find((t) => (progress.topicMastery[t.id]?.stars ?? 0) < 3) ?? topics[0];
  const activeNodeId = selectedNodeByGrade[selectedGrade];
  const isExamSelected = activeNodeId === EXAM_NODE_ID;
  const selectedTopic =
    topics.find((t) => t.id === activeNodeId) ?? defaultTopic;
  const selectedMastery = progress.topicMastery[selectedTopic.id];
  const selectedStars = selectedMastery?.stars ?? 0;

  const examBest = progress.examBestScores[selectedGrade] ?? 0;
  const examStars = examBest >= 9 ? 3 : examBest >= 7 ? 2 : examBest >= 5 ? 1 : 0;

  const dailyCount = progress.dailyGoalCount;
  const dailyPct = Math.min(100, Math.round((dailyCount / DAILY_TARGET) * 100));
  const dailyR = 24;
  const dailyCirc = 2 * Math.PI * dailyR;

  const worldVars = {
    '--world-color': gradeMeta.accentColor,
    '--world-dark': gradeMeta.darkColor,
    '--world-soft': gradeMeta.softColor,
    '--world-ink': gradeMeta.inkColor,
  } as CSSProperties;

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeByGrade((prev) => ({ ...prev, [selectedGrade]: nodeId }));
  };

  return (
    <div className="home-view" style={worldVars}>
      {/* Open Editorial Hero + Live Interactive Demo Card */}
      <section className="hero-split" aria-label="Giới thiệu và thử nhanh">
        <div className="hero-copy">
          <div className="hero-kicker">
            <AvatarBadge id={progress.avatarId} size={22} />
            <span>
              Chào {progress.playerName} · {gradeMeta.label} · {gradeMeta.worldName}
            </span>
          </div>

          <h1 className="hero-title">
            Học toán cấp 1<br />
            trực quan, vui mỗi ngày.
          </h1>

          <p className="hero-lead">
            Lộ trình bám sát Lớp 1 – Lớp 5 với bảng nháp tay, đọc đề tiếng Việt, sổ tay lỗi sai và phòng thí nghiệm toán trực quan.
          </p>

          <div className="grade-pills" role="tablist" aria-label="Chọn khối lớp">
            {GRADES.map((g) => (
              <button
                key={g.grade}
                id={`grade-tab-${g.grade}`}
                type="button"
                role="tab"
                aria-selected={selectedGrade === g.grade}
                data-grade={g.grade}
                className={`grade-pill ${selectedGrade === g.grade ? 'is-active' : ''}`}
                style={
                  selectedGrade === g.grade
                    ? ({ '--world-color': g.accentColor } as CSSProperties)
                    : undefined
                }
                onClick={() => onSelectGrade(g.grade)}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="hero-cta-row">
            <button
              id="btn-hero-start"
              type="button"
              className="btn btn-world btn-lg"
              onClick={() =>
                isExamSelected
                  ? onStartGradeExam(selectedGrade)
                  : onStartTopic(selectedTopic)
              }
            >
              <span>{isExamSelected ? 'Thi thử cuối chặng' : 'Vào bài tiếp theo'}</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
            <button
              id="banner-speed-challenge"
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={onGoSpeed}
            >
              <NavIcon name="speed" size={17} />
              <span>Đua tốc độ</span>
            </button>
            <button
              id="btn-open-worksheet"
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onOpenWorksheet}
            >
              <NavIcon name="printer" size={16} />
              <span>In phiếu A4</span>
            </button>
          </div>
        </div>

        <HeroDemoCard
          key={selectedGrade}
          grade={selectedGrade}
          soundEnabled={soundEnabled}
          onRecordAnswer={onRecordAnswer}
        />
      </section>

      {/* Winding Adventure Path + Sticky Focus Card */}
      <section className="path-section" aria-label="Lộ trình học tập">
        <div className="section-heading-row">
          <h2>
            Lộ trình {gradeMeta.label} · {gradeMeta.worldName}
          </h2>
          <span className="section-sub">{gradeMeta.tagline}</span>
        </div>

        <div className="path-studio">
          <div className="path-canvas">
            <svg
              className="path-svg-trail"
              viewBox="0 0 600 580"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 92 72 C 200 72, 230 185, 248 188 C 290 192, 340 285, 356 300 C 330 350, 225 400, 200 412 C 155 435, 110 495, 92 522"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="12 14"
              />
            </svg>

            <div className="path-nodes-list">
              {topics.map((topic, idx) => {
                const mastery = progress.topicMastery[topic.id];
                const earned = mastery?.stars ?? 0;
                const isActive = !isExamSelected && topic.id === selectedTopic.id;
                const isStarted = (mastery?.attempts ?? 0) > 0;
                return (
                  <div key={topic.id} className={`path-row pos-${idx}`}>
                    <button
                      id={`path-node-${topic.id}`}
                      type="button"
                      className={`path-node-trigger ${isActive ? 'is-active' : ''} ${isStarted ? 'is-started' : ''}`}
                      style={
                        {
                          '--node-color': gradeMeta.accentColor,
                          '--node-lip': gradeMeta.darkColor,
                        } as CSSProperties
                      }
                      onClick={() => handleSelectNode(topic.id)}
                      onDoubleClick={() => onStartTopic(topic)}
                      aria-label={`${topic.title}, đạt ${earned} trên 3 sao`}
                      aria-pressed={isActive}
                    >
                      <MasteryRing stars={earned} color={gradeMeta.accentColor} />
                      <span className="path-node-core">
                        <TopicIcon
                          name={topic.icon}
                          color={isActive || isStarted ? '#FFFFFF' : '#475569'}
                        />
                      </span>
                    </button>

                    <div className="path-node-meta">
                      <span className="path-node-title">{topic.title}</span>
                      <span className="path-node-sub">
                        <span className="stars-row">
                          {[1, 2, 3].map((s) => (
                            <StarIcon key={s} filled={s <= earned} size={14} />
                          ))}
                        </span>
                        <span>{topic.difficultyLabel}</span>
                      </span>
                      {isActive && <span className="path-node-tag">Đang chọn</span>}
                    </div>
                  </div>
                );
              })}

              {/* Finale Node 5: Grade Exam (10 mixed questions across all 4 topics) */}
              <div className="path-row pos-4">
                <button
                  id="path-node-grade-exam"
                  type="button"
                  className={`path-node-trigger ${isExamSelected ? 'is-active' : ''} is-started`}
                  style={
                    {
                      '--node-color': '#7C3AED',
                      '--node-lip': '#6D28D9',
                    } as CSSProperties
                  }
                  onClick={() => handleSelectNode(EXAM_NODE_ID)}
                  onDoubleClick={() => onStartGradeExam(selectedGrade)}
                  aria-label={`Đề tổng hợp ${gradeMeta.label}, điểm cao nhất ${examBest} trên 10`}
                  aria-pressed={isExamSelected}
                >
                  <MasteryRing stars={examStars} color="#7C3AED" />
                  <span className="path-node-core">
                    <BadgeIcon icon="award" color="#FFFFFF" />
                  </span>
                </button>
                <div className="path-node-meta">
                  <span className="path-node-title">Đề tổng hợp {gradeMeta.label}</span>
                  <span className="path-node-sub tabular-nums">
                    10 câu trộn · Cao nhất: {examBest}/10
                  </span>
                  {isExamSelected && (
                    <span className="path-node-tag" style={{ background: '#F5F3FF', color: '#5B21B6' }}>
                      Đang chọn
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Right Column: Focus Card + Mistake Review + Daily Quests */}
          <aside className="focus-column" aria-label="Chi tiết chặng học đang chọn">
            {isExamSelected ? (
              <div className="focus-card">
                <div className="focus-card-head">
                  <div className="icon-tile icon-tile-solid" style={{ background: '#7C3AED' }}>
                    <BadgeIcon icon="award" color="#FFFFFF" />
                  </div>
                  <div className="stars-row" aria-label={`Đạt ${examStars} trên 3 sao`}>
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= examStars} size={20} />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="focus-meta-row" style={{ marginBottom: 8 }}>
                    <span className="focus-tag" style={{ background: '#F5F3FF', color: '#5B21B6' }}>
                      Kiểm tra cuối chặng · 10 phút
                    </span>
                    <span className="section-sub tabular-nums" style={{ fontSize: '0.82rem' }}>
                      Kỷ lục: {examBest}/10
                    </span>
                  </div>
                  <h3>Đề tổng hợp {gradeMeta.label}</h3>
                  <p className="focus-desc" style={{ marginTop: 6 }}>
                    10 câu hỏi trộn đều cả 4 chủ đề của {gradeMeta.label}, có đồng hồ tính giờ nhẹ nhàng và thống kê điểm từng phần.
                  </p>
                </div>

                <div className="focus-actions">
                  <button
                    id="btn-start-grade-exam"
                    type="button"
                    className="btn btn-lg"
                    style={{
                      background: '#7C3AED',
                      color: '#FFFFFF',
                      boxShadow: '0 4px 0 #6D28D9',
                    }}
                    onClick={() => onStartGradeExam(selectedGrade)}
                  >
                    <span>Bắt đầu kiểm tra 10 câu</span>
                    <NavIcon name="arrow-right" size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="focus-card">
                <div className="focus-card-head">
                  <div
                    className="icon-tile icon-tile-solid"
                    style={{ background: gradeMeta.accentColor }}
                  >
                    <TopicIcon name={selectedTopic.icon} color="#FFFFFF" />
                  </div>
                  <div className="stars-row" aria-label={`Đạt ${selectedStars} trên 3 sao`}>
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= selectedStars} size={20} />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="focus-meta-row" style={{ marginBottom: 8 }}>
                    <span className="focus-tag">
                      {gradeMeta.label} · {selectedTopic.difficultyLabel}
                    </span>
                    {selectedMastery && selectedMastery.attempts > 0 && (
                      <span className="section-sub tabular-nums" style={{ fontSize: '0.82rem' }}>
                        Cao nhất: {selectedMastery.bestScore}/{selectedMastery.bestTotal}
                      </span>
                    )}
                  </div>
                  <h3>{selectedTopic.title}</h3>
                  <p className="focus-desc" style={{ marginTop: 6 }}>
                    {selectedTopic.shortDesc}
                  </p>
                </div>

                <div className="focus-actions">
                  <button
                    id={`btn-start-${selectedTopic.id}`}
                    type="button"
                    className="btn btn-world btn-lg"
                    onClick={() => onStartTopic(selectedTopic)}
                  >
                    <span>
                      {selectedMastery?.attempts ? 'Luyện tập lại' : 'Bắt đầu luyện tập'}
                    </span>
                    <NavIcon name="arrow-right" size={18} />
                  </button>
                  <button
                    id={`btn-theory-${selectedTopic.id}`}
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onOpenTheory(selectedTopic)}
                  >
                    <NavIcon name="book" size={16} />
                    <span>Xem mẹo học nhanh</span>
                  </button>
                </div>
              </div>
            )}

            {/* Mistake Notebook Review Card */}
            {progress.mistakeBank.length > 0 && (
              <div id="card-mistake-review" className="mistake-alert-card">
                <div>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--brand-rose-ink)' }}>
                    Sổ tay lỗi sai ({progress.mistakeBank.length} câu)
                  </strong>
                  <p className="section-sub" style={{ fontSize: '0.8rem', marginTop: 2 }}>
                    Ôn lại các câu làm sai để nắm chắc kiến thức.
                  </p>
                </div>
                <button
                  id="btn-start-mistake-review"
                  type="button"
                  className="btn btn-coral btn-sm"
                  onClick={onStartMistakeReview}
                >
                  Ôn lại ngay
                </button>
              </div>
            )}

            {/* Daily Goal Ring + 3 Daily Quests */}
            <div className="daily-quests-card">
              <div className="daily-ring-head">
                <div className="daily-ring-wrap">
                  <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true">
                    <circle cx="30" cy="30" r={dailyR} fill="none" stroke="#E2E8F0" strokeWidth="5.5" />
                    <circle
                      cx="30"
                      cy="30"
                      r={dailyR}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeDasharray={dailyCirc}
                      strokeDashoffset={dailyCirc * (1 - dailyPct / 100)}
                      transform="rotate(-90 30 30)"
                      style={{ transition: 'stroke-dashoffset 320ms var(--ease-snappy)' }}
                    />
                  </svg>
                  <span className="daily-ring-val">{dailyPct}%</span>
                </div>
                <div className="daily-ring-info">
                  <strong style={{ fontSize: '0.94rem' }}>Nhiệm vụ hôm nay</strong>
                  <span className="section-sub tabular-nums" style={{ fontSize: '0.8rem' }}>
                    {dailyCount}/{DAILY_TARGET} câu · Chuỗi {progress.streakDays} ngày
                  </span>
                </div>
              </div>

              <div className="quest-mini-list">
                {DAILY_QUESTS.map((q) => {
                  const done = progress.dailyClaimedQuests.includes(q.id);
                  const info = q.progressInfo(progress);
                  return (
                    <div key={q.id} className={`quest-mini-row ${done ? 'is-done' : ''}`}>
                      <span className="quest-check">
                        {done && <NavIcon name="check" size={12} />}
                      </span>
                      <span className="quest-mini-title">{q.title}</span>
                      <span className="quest-mini-reward tabular-nums">
                        {done ? 'Xong' : `${info.label} · +${q.rewardStars}★`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              id="banner-times-table"
              type="button"
              className="quick-tools-link"
              onClick={onGoTools}
            >
              <div className="quick-tools-left">
                <div className="icon-tile" style={{ background: 'var(--brand-blue-soft)', color: 'var(--brand-blue)' }}>
                  <NavIcon name="tools" size={20} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.92rem', display: 'block' }}>
                    Phòng Khám Phá Toán
                  </strong>
                  <span className="section-sub" style={{ fontSize: '0.8rem' }}>
                    Cửu chương · Phân số · Đồng hồ
                  </span>
                </div>
              </div>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </aside>
        </div>
      </section>
    </div>
  );
}
