import { type CSSProperties, useState } from 'react';
import { getGradeMeta, getTopicsByGrade, GRADES } from '../data/curriculum';
import type { GradeLevel, ProgressState, TopicMeta } from '../types/math';
import { HeroDemoCard } from './HeroDemoCard';
import { NavIcon, StarIcon, TopicIcon } from './Icons';

interface HomeViewProps {
  selectedGrade: GradeLevel;
  progress: ProgressState;
  soundEnabled: boolean;
  onRecordAnswer: (isCorrect: boolean, combo: number) => void;
  onSelectGrade: (grade: GradeLevel) => void;
  onStartTopic: (topic: TopicMeta) => void;
  onOpenTheory: (topic: TopicMeta) => void;
  onGoSpeed: () => void;
  onGoTools: () => void;
}

const DAILY_TARGET = 10;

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
  onOpenTheory,
  onGoSpeed,
  onGoTools,
}: HomeViewProps) {
  const gradeMeta = getGradeMeta(selectedGrade);
  const topics = getTopicsByGrade(selectedGrade);
  const [selectedNodeByGrade, setSelectedNodeByGrade] = useState<Partial<Record<GradeLevel, string>>>({});

  const defaultTopic =
    topics.find((t) => (progress.topicMastery[t.id]?.stars ?? 0) < 3) ?? topics[0];
  const activeTopicId = selectedNodeByGrade[selectedGrade];
  const selectedTopic =
    topics.find((t) => t.id === activeTopicId) ?? defaultTopic;
  const selectedMastery = progress.topicMastery[selectedTopic.id];
  const selectedStars = selectedMastery?.stars ?? 0;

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

  const handleSelectNode = (topicId: string) => {
    setSelectedNodeByGrade((prev) => ({ ...prev, [selectedGrade]: topicId }));
  };

  return (
    <div className="home-view" style={worldVars}>
      {/* Open Editorial Hero + Live Interactive Demo Card */}
      <section className="hero-split" aria-label="Giới thiệu và thử nhanh">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span>
              {gradeMeta.label} · {gradeMeta.worldName}
            </span>
          </div>

          <h1 className="hero-title">
            Học toán cấp 1<br />
            trực quan, vui mỗi ngày.
          </h1>

          <p className="hero-lead">
            Lộ trình bám sát Lớp 1 – Lớp 5 với hình minh họa tương tác, gợi ý từng bước và thử thách phản xạ.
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
              onClick={() => onStartTopic(selectedTopic)}
            >
              <span>Vào bài tiếp theo</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
            <button
              id="banner-speed-challenge"
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={onGoSpeed}
            >
              <NavIcon name="speed" size={17} />
              <span>Đua tốc độ 60s</span>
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
                const isActive = topic.id === selectedTopic.id;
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

              {/* Finale Bonus Node: Speed Challenge */}
              <div className="path-row pos-4">
                <button
                  id="path-node-speed-finale"
                  type="button"
                  className="path-node-trigger is-started"
                  style={
                    {
                      '--node-color': '#F59E0B',
                      '--node-lip': '#D97706',
                    } as CSSProperties
                  }
                  onClick={onGoSpeed}
                  aria-label="Mở thử thách Đua tốc độ 60 giây"
                >
                  <MasteryRing
                    stars={Math.min(3, Math.floor((progress.speedHighScores[selectedGrade] ?? 0) / 4))}
                    color="#F59E0B"
                  />
                  <span className="path-node-core">
                    <NavIcon name="speed" size={26} />
                  </span>
                </button>
                <div className="path-node-meta">
                  <span className="path-node-title">Đua tốc độ 60 giây</span>
                  <span className="path-node-sub tabular-nums">
                    Kỷ lục {gradeMeta.label}: {progress.speedHighScores[selectedGrade] ?? 0} điểm
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Right Column: Selected Topic Focus + Daily Goal Ring */}
          <aside className="focus-column" aria-label="Chi tiết chặng học đang chọn">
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

            <div className="daily-ring-card">
              <div className="daily-ring-wrap">
                <svg width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">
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
                <strong style={{ fontSize: '0.94rem' }}>Mục tiêu hôm nay</strong>
                <span className="section-sub tabular-nums" style={{ fontSize: '0.84rem' }}>
                  {dailyCount >= DAILY_TARGET
                    ? `Hoàn thành! (${dailyCount} câu)`
                    : `${dailyCount}/${DAILY_TARGET} câu · Chuỗi ${progress.streakDays} ngày`}
                </span>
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
                    Bảng Cửu Chương 1–9
                  </strong>
                  <span className="section-sub" style={{ fontSize: '0.8rem' }}>
                    Tra cứu chấm tròn & luyện nhanh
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
