import { type CSSProperties, useState } from 'react';
import {
  AVATARS,
  getMascotRank,
  TOPIC_CANDY_PALETTES,
  WORLD_EMBLEMS,
} from '../data/avatars';
import { DAILY_QUESTS } from '../data/badges';
import { getGradeMeta, getTopicsByGrade, GRADES } from '../data/curriculum';
import type { GradeLevel, ProgressState, Question, TopicMeta } from '../types/math';
import { HeroDemoCard } from './HeroDemoCard';
import { BadgeIcon, NavIcon, StarIcon, TopicIcon } from './Icons';
import { MascotCompanion } from './MascotCompanion';
import { WorldEmblemIcon, WorldMapScenery } from './WorldScenery';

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
  onOpenProfile: () => void;
  onGoSpeed: () => void;
  onGoTools: () => void;
}

const DAILY_TARGET = 10;
const EXAM_NODE_ID = '__grade_exam__';

function MasteryRing({
  stars,
  maxStars = 3,
  color,
  size = 90,
}: {
  stars: number;
  maxStars?: number;
  color: string;
  size?: number;
}) {
  const r = size / 2 - 4.5;
  const circ = 2 * Math.PI * r;
  const pct = maxStars > 0 ? Math.min(1, stars / maxStars) : 0;
  return (
    <svg className="path-node-ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="rgba(255,255,255,0.72)" stroke="#FFFFFF" strokeWidth="6" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="4.5" />
      {pct > 0 && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5.5"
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
  onOpenProfile,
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
  const selectedIdx = Math.max(
    0,
    topics.findIndex((t) => t.id === (activeNodeId ?? defaultTopic.id)),
  );
  const selectedTopic = topics.find((t) => t.id === activeNodeId) ?? defaultTopic;
  const selectedPalette = TOPIC_CANDY_PALETTES[selectedIdx % TOPIC_CANDY_PALETTES.length];
  const selectedMastery = progress.topicMastery[selectedTopic.id];
  const selectedStars = selectedMastery?.stars ?? 0;

  const examBest = progress.examBestScores[selectedGrade] ?? 0;
  const examStars = examBest >= 9 ? 3 : examBest >= 7 ? 2 : examBest >= 5 ? 1 : 0;

  const companionMeta = AVATARS.find((a) => a.id === progress.avatarId) ?? AVATARS[0];
  const rank = getMascotRank(progress.totalStars);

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
      {/* Colorful World Island Tabs */}
      <nav className="world-islands-bar" role="tablist" aria-label="Chọn thế giới theo khối lớp">
        {GRADES.map((g) => {
          const gTopics = getTopicsByGrade(g.grade);
          const earned = gTopics.reduce(
            (sum, t) => sum + (progress.topicMastery[t.id]?.stars ?? 0),
            0,
          );
          const emblem = WORLD_EMBLEMS[g.grade];
          const isActive = selectedGrade === g.grade;
          return (
            <button
              key={g.grade}
              id={`grade-tab-${g.grade}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-grade={g.grade}
              className={`world-island-tab ${isActive ? 'is-active' : ''}`}
              style={
                {
                  '--island-accent': emblem.accent,
                  '--island-lip': emblem.lip,
                  '--island-soft': emblem.soft,
                  '--island-ink': emblem.ink,
                } as CSSProperties
              }
              onClick={() => onSelectGrade(g.grade)}
            >
              <span className="world-island-emblem">
                <WorldEmblemIcon grade={g.grade} size={24} />
              </span>
              <span className="world-island-copy">
                <span className="world-island-grade">{g.label}</span>
                <span className="world-island-name">{g.worldName}</span>
              </span>
              <span className="world-island-stars tabular-nums">
                <StarIcon filled size={13} />
                <span>{earned}/12</span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* Storybook Companion Welcome Banner + Interactive Toy-Box Quick Quiz */}
      <section className="hero-split" aria-label="Chào mừng và đố vui khởi động">
        <div
          className="storybook-banner"
          style={
            {
              background: `linear-gradient(135deg, ${WORLD_EMBLEMS[selectedGrade].skyTop} 0%, #ffffff 68%)`,
            } as CSSProperties
          }
        >
          <div className="companion-stage-row">
            <div className="companion-avatar-box">
              <MascotCompanion
                id={progress.avatarId}
                tier={rank.current.tier}
                mood={dailyCount >= 5 ? 'cheering' : 'happy'}
                size={108}
              />
            </div>
            <div className="comic-bubble">
              <div className="comic-bubble-name">
                {companionMeta.title} nói với {progress.playerName}:
              </div>
              <p className="comic-bubble-text">{companionMeta.greeting}</p>
            </div>
          </div>

          <h1 className="hero-title">
            Khám phá {gradeMeta.worldName} cùng {companionMeta.label}!
          </h1>

          {/* 5-Stage Mascot Evolution Progress Strip */}
          <div className="evo-mini-card">
            <div className="evo-mini-head">
              <span
                className="evo-rank-chip tabular-nums"
                style={{
                  background: rank.current.softBg,
                  color: rank.current.lipColor,
                  borderColor: rank.current.color,
                }}
              >
                Cấp {rank.current.tier} · {rank.current.title}
              </span>
              <button
                id="btn-companion-profile"
                type="button"
                className="evo-switch-btn"
                onClick={onOpenProfile}
              >
                Đổi bạn đồng hành
              </button>
            </div>
            <div className="progress-track evo-progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.max(8, rank.progressPct)}%`,
                  background: rank.current.color,
                }}
              />
            </div>
            <span className="evo-mini-hint tabular-nums">
              {rank.next
                ? `Còn ${rank.starsToNext} ★ nữa mở khóa ${rank.next.accessoryLabel}!`
                : 'Đã đạt cấp tối đa! Vương miện báu vật đã mở khóa!'}
            </span>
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
              <span>{isExamSelected ? 'Mở Kho Báu cuối chặng' : 'Chơi chặng tiếp theo'}</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
            <button
              id="banner-speed-challenge"
              type="button"
              className="btn btn-amber btn-lg"
              onClick={onGoSpeed}
            >
              <NavIcon name="speed" size={18} />
              <span>Đua tốc độ 60s</span>
            </button>
            <button
              id="btn-open-worksheet"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onOpenWorksheet}
            >
              <NavIcon name="printer" size={16} />
              <span>Phiếu A4</span>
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

      {/* Illustrated Winding Treasure Map + Sticky Quest Sidebar */}
      <section className="path-section" aria-label="Bản đồ phiêu lưu toán học">
        <div className="section-heading-row">
          <h2>
            Bản đồ {gradeMeta.worldName} · {gradeMeta.label}
          </h2>
          <span className="section-sub">{gradeMeta.tagline}</span>
        </div>

        <div className="path-studio">
          <div className="path-canvas">
            <WorldMapScenery grade={selectedGrade} />

            <div className="path-nodes-list">
              {topics.map((topic, idx) => {
                const mastery = progress.topicMastery[topic.id];
                const earned = mastery?.stars ?? 0;
                const isActive = !isExamSelected && topic.id === selectedTopic.id;
                const isStarted = (mastery?.attempts ?? 0) > 0;
                const candy = TOPIC_CANDY_PALETTES[idx % TOPIC_CANDY_PALETTES.length];
                return (
                  <div key={topic.id} className={`path-row pos-${idx}`}>
                    <div className="path-node-stack">
                      {isActive && (
                        <span className="path-callout" aria-hidden="true">
                          CHƠI NGAY!
                        </span>
                      )}
                      <button
                        id={`path-node-${topic.id}`}
                        type="button"
                        className={`path-node-trigger is-candy ${isActive ? 'is-active' : ''} ${isStarted ? 'is-started' : ''}`}
                        style={
                          {
                            '--node-color': candy.bg,
                            '--node-lip': candy.lip,
                          } as CSSProperties
                        }
                        onClick={() => handleSelectNode(topic.id)}
                        onDoubleClick={() => onStartTopic(topic)}
                        aria-label={`${topic.title}, đạt ${earned} trên 3 sao`}
                        aria-pressed={isActive}
                      >
                        <MasteryRing stars={earned} color="#FACC15" />
                        <span className="path-node-core">
                          <TopicIcon name={topic.icon} color="#FFFFFF" />
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      className={`path-signpost ${isActive ? 'is-active' : ''}`}
                      style={
                        {
                          '--sign-accent': candy.bg,
                          '--sign-soft': candy.soft,
                          '--sign-ink': candy.ink,
                        } as CSSProperties
                      }
                      onClick={() => handleSelectNode(topic.id)}
                    >
                      <span className="path-node-title">{topic.title}</span>
                      <span className="path-node-sub">
                        <span className="stars-row">
                          {[1, 2, 3].map((s) => (
                            <StarIcon key={s} filled={s <= earned} size={14} />
                          ))}
                        </span>
                        <span
                          className="path-diff-pill"
                          style={{ background: candy.soft, color: candy.ink }}
                        >
                          {topic.difficultyLabel}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}

              {/* Finale Node 5: Treasure Shrine Grade Exam */}
              <div className="path-row pos-4">
                <div className="path-node-stack">
                  {isExamSelected && (
                    <span className="path-callout path-callout--royal" aria-hidden="true">
                      MỞ KHO BÁU!
                    </span>
                  )}
                  <button
                    id="path-node-grade-exam"
                    type="button"
                    className={`path-node-trigger is-candy is-shrine ${isExamSelected ? 'is-active' : ''} is-started`}
                    style={
                      {
                        '--node-color': '#8B5CF6',
                        '--node-lip': '#6D28D9',
                      } as CSSProperties
                    }
                    onClick={() => handleSelectNode(EXAM_NODE_ID)}
                    onDoubleClick={() => onStartGradeExam(selectedGrade)}
                    aria-label={`Kho báu ${gradeMeta.label} Đề tổng hợp, điểm cao nhất ${examBest} trên 10`}
                    aria-pressed={isExamSelected}
                  >
                    <MasteryRing stars={examStars} color="#FACC15" />
                    <span className="path-node-core path-node-core--shrine">
                      <BadgeIcon icon="award" color="#FFFFFF" />
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  className={`path-signpost path-signpost--shrine ${isExamSelected ? 'is-active' : ''}`}
                  onClick={() => handleSelectNode(EXAM_NODE_ID)}
                >
                  <span className="path-node-title">
                    Kho Báu {gradeMeta.label} · Đề Tổng Hợp
                  </span>
                  <span className="path-node-sub tabular-nums">
                    10 câu trộn · Kỷ lục: {examBest}/10
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Right Column: Focus Card + Mistake Review + Daily Quests */}
          <aside className="focus-column" aria-label="Chi tiết chặng học đang chọn">
            {isExamSelected ? (
              <div className="focus-card focus-card--royal">
                <div className="focus-card-head">
                  <div className="icon-tile icon-tile-solid" style={{ background: '#8B5CF6', boxShadow: '0 4px 0 #6D28D9' }}>
                    <BadgeIcon icon="award" color="#FFFFFF" />
                  </div>
                  <div className="stars-row" aria-label={`Đạt ${examStars} trên 3 sao`}>
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= examStars} size={22} />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="focus-meta-row" style={{ marginBottom: 8 }}>
                    <span className="focus-tag" style={{ background: '#F5F3FF', color: '#5B21B6' }}>
                      Rương Kho Báu · 10 phút
                    </span>
                    <span className="section-sub tabular-nums" style={{ fontSize: '0.84rem' }}>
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
                      background: '#8B5CF6',
                      color: '#FFFFFF',
                      boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.28), 0 4px 0 #6D28D9',
                    }}
                    onClick={() => onStartGradeExam(selectedGrade)}
                  >
                    <span>Bắt đầu kiểm tra 10 câu</span>
                    <NavIcon name="arrow-right" size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="focus-card"
                style={
                  {
                    '--world-color': selectedPalette.bg,
                    '--world-dark': selectedPalette.lip,
                    '--world-soft': selectedPalette.soft,
                    '--world-ink': selectedPalette.ink,
                  } as CSSProperties
                }
              >
                <div className="focus-card-head">
                  <div
                    className="icon-tile icon-tile-solid"
                    style={{
                      background: selectedPalette.bg,
                      boxShadow: `0 4px 0 ${selectedPalette.lip}`,
                    }}
                  >
                    <TopicIcon name={selectedTopic.icon} color="#FFFFFF" />
                  </div>
                  <div className="stars-row" aria-label={`Đạt ${selectedStars} trên 3 sao`}>
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= selectedStars} size={22} />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="focus-meta-row" style={{ marginBottom: 8 }}>
                    <span className="focus-tag">
                      {gradeMeta.label} · {selectedTopic.difficultyLabel}
                    </span>
                    {selectedMastery && selectedMastery.attempts > 0 && (
                      <span className="section-sub tabular-nums" style={{ fontSize: '0.84rem' }}>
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
                      {selectedMastery?.attempts ? 'Luyện tập lại' : 'Bắt đầu phiêu lưu'}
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
                  <strong style={{ fontSize: '0.95rem', color: 'var(--brand-rose-ink)' }}>
                    Sổ tay lỗi sai ({progress.mistakeBank.length} câu)
                  </strong>
                  <p className="section-sub" style={{ fontSize: '0.82rem', marginTop: 2 }}>
                    Ôn lại để gỡ câu sai và nhận thêm sao!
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
                  <svg width="58" height="58" viewBox="0 0 60 60" aria-hidden="true">
                    <circle cx="30" cy="30" r={dailyR} fill="none" stroke="#E2E8F0" strokeWidth="6" />
                    <circle
                      cx="30"
                      cy="30"
                      r={dailyR}
                      fill="none"
                      stroke="#22C55E"
                      strokeWidth="6"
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
                  <strong style={{ fontSize: '0.98rem' }}>Nhiệm vụ hôm nay</strong>
                  <span className="section-sub tabular-nums" style={{ fontSize: '0.82rem' }}>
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
                <div className="icon-tile icon-tile-solid" style={{ background: 'var(--brand-blue)', boxShadow: '0 3px 0 var(--brand-blue-lip)' }}>
                  <NavIcon name="tools" size={20} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', display: 'block' }}>
                    Xưởng Đồ Chơi Toán Học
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
