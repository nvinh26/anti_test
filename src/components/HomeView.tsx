import { type CSSProperties, useState } from 'react';
import {
  AVATARS,
  getMascotRank,
  TOPIC_CANDY_PALETTES,
} from '../data/avatars';
import { DAILY_QUESTS } from '../data/badges';
import { getGradeMeta, getTopicsByGrade, GRADES } from '../data/curriculum';
import type { GradeLevel, ProgressState, TopicMeta } from '../types/math';
import { AvatarBadge } from './Avatars';
import { BadgeIcon, NavIcon, StarIcon, TopicIcon } from './Icons';

interface HomeViewProps {
  selectedGrade: GradeLevel;
  progress: ProgressState;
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

// Hand-tuned (x%, y%) pin coordinates sitting along each 3D diorama's real path & landmark
const WORLD_PIN_COORDS: Record<GradeLevel, ReadonlyArray<{ x: number; y: number }>> = {
  1: [
    { x: 27, y: 69 },
    { x: 43, y: 61 },
    { x: 58, y: 54 },
    { x: 72, y: 45 },
    { x: 38, y: 31 }, // Treehouse finale
  ],
  2: [
    { x: 29, y: 71 },
    { x: 44, y: 62 },
    { x: 54, y: 51 },
    { x: 66, y: 39 },
    { x: 51, y: 24 }, // Golden grove summit
  ],
  3: [
    { x: 23, y: 72 },
    { x: 38, y: 57 },
    { x: 52, y: 48 },
    { x: 66, y: 38 },
    { x: 79, y: 23 }, // Lighthouse finale
  ],
  4: [
    { x: 47, y: 75 },
    { x: 34, y: 58 },
    { x: 50, y: 50 },
    { x: 48, y: 34 },
    { x: 63, y: 24 }, // Hot-air balloon finale
  ],
  5: [
    { x: 42, y: 76 },
    { x: 53, y: 61 },
    { x: 47, y: 49 },
    { x: 56, y: 38 },
    { x: 59, y: 21 }, // Golden observatory summit
  ],
};

export function HomeView({
  selectedGrade,
  progress,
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
  const pinCoords = WORLD_PIN_COORDS[selectedGrade];

  const dailyCount = progress.dailyGoalCount;
  const dailyPct = Math.min(100, Math.round((dailyCount / DAILY_TARGET) * 100));
  const dailyR = 20;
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
    <div className="game-home" style={worldVars}>
      {/* Compact Borderless World Switcher */}
      <div className="world-strip-row">
        <nav className="world-pills" role="tablist" aria-label="Chọn thế giới theo khối lớp">
          {GRADES.map((g) => {
            const gTopics = getTopicsByGrade(g.grade);
            const earned = gTopics.reduce(
              (sum, t) => sum + (progress.topicMastery[t.id]?.stars ?? 0),
              0,
            );
            const isActive = selectedGrade === g.grade;
            return (
              <button
                key={g.grade}
                id={`grade-tab-${g.grade}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-grade={g.grade}
                className={`world-pill ${isActive ? 'is-active' : ''}`}
                style={
                  {
                    '--pill-accent': g.accentColor,
                    '--pill-dark': g.darkColor,
                  } as CSSProperties
                }
                onClick={() => onSelectGrade(g.grade)}
              >
                <span className="world-pill-grade">{g.label}</span>
                <span className="world-pill-name">{g.worldName}</span>
                <span className="world-pill-stars tabular-nums">
                  <StarIcon filled size={12} />
                  {earned}/12
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Centerpiece: Full-Stage 3D Pixar/Nintendo Diorama World Map */}
      <section className="world-stage-wrap" aria-label={`Bản đồ ${gradeMeta.worldName}`}>
        <div className="world-stage">
          <div className="world-stage-canvas">
            <img
              src={`./images/world-${selectedGrade}.jpg`}
              alt={`Bản đồ 3D ${gradeMeta.worldName} ${gradeMeta.label}`}
              className="world-stage-img"
            />

            {/* Top-Left Floating Glass Companion HUD */}
            <button
              id="btn-companion-profile"
              type="button"
              className="stage-companion-hud"
              onClick={onOpenProfile}
              title="Đổi nhân vật và tên bé"
            >
              <AvatarBadge id={progress.avatarId} size={46} />
              <span className="stage-companion-info">
                <span className="stage-companion-greet">
                  Chào {progress.playerName}!
                </span>
                <span className="stage-companion-rank tabular-nums">
                  {companionMeta.label} · Cấp {rank.current.tier} {rank.current.title}
                </span>
              </span>
            </button>

            {/* Top-Right World Title Badge */}
            <div className="stage-world-badge">
              <h1 className="stage-world-title">
                {gradeMeta.label} · {gradeMeta.worldName}
              </h1>
            </div>

            {/* 5 Interactive Glossy 3D Pins Directly On The Diorama Path */}
            {topics.map((topic, idx) => {
              const coord = pinCoords[idx];
              const mastery = progress.topicMastery[topic.id];
              const earned = mastery?.stars ?? 0;
              const isActive = !isExamSelected && topic.id === selectedTopic.id;
              const pal = TOPIC_CANDY_PALETTES[idx % TOPIC_CANDY_PALETTES.length];
              return (
                <button
                  key={topic.id}
                  id={`path-node-${topic.id}`}
                  type="button"
                  className={`map-pin ${isActive ? 'is-active' : ''}`}
                  style={
                    {
                      left: `${coord.x}%`,
                      top: `${coord.y}%`,
                      '--pin-bg': pal.bg,
                      '--pin-lip': pal.lip,
                    } as CSSProperties
                  }
                  onClick={() => handleSelectNode(topic.id)}
                  onDoubleClick={() => onStartTopic(topic)}
                  aria-label={`Chặng ${idx + 1}: ${topic.title}, đạt ${earned} trên 3 sao`}
                  aria-pressed={isActive}
                >
                  {isActive && <span className="map-pin-pulse" aria-hidden="true" />}
                  <span className="map-pin-disc">
                    <TopicIcon name={topic.icon} color="#FFFFFF" />
                  </span>
                  <span className="map-pin-stars" aria-hidden="true">
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= earned} size={11} />
                    ))}
                  </span>
                  <span className="map-pin-label">{topic.title}</span>
                </button>
              );
            })}

            {/* Pin 5: Treasure Shrine Finale */}
            <button
              id="path-node-grade-exam"
              type="button"
              className={`map-pin map-pin--finale ${isExamSelected ? 'is-active' : ''}`}
              style={
                {
                  left: `${pinCoords[4].x}%`,
                  top: `${pinCoords[4].y}%`,
                  '--pin-bg': '#8B5CF6',
                  '--pin-lip': '#6D28D9',
                } as CSSProperties
              }
              onClick={() => handleSelectNode(EXAM_NODE_ID)}
              onDoubleClick={() => onStartGradeExam(selectedGrade)}
              aria-label={`Kho báu ${gradeMeta.label} Đề tổng hợp, cao nhất ${examBest} trên 10`}
              aria-pressed={isExamSelected}
            >
              {isExamSelected && <span className="map-pin-pulse" aria-hidden="true" />}
              <span className="map-pin-disc map-pin-disc--finale">
                <BadgeIcon icon="award" color="#FFFFFF" />
              </span>
              <span className="map-pin-stars" aria-hidden="true">
                {[1, 2, 3].map((s) => (
                  <StarIcon key={s} filled={s <= examStars} size={11} />
                ))}
              </span>
              <span className="map-pin-label">Kho Báu {gradeMeta.label}</span>
            </button>
          </div>

          {/* Bottom-Right Floating Glass Play Sheet (Desktop overlay, Mobile stacks cleanly below) */}
          <div className="stage-play-sheet">
            {isExamSelected ? (
              <>
                <div className="stage-play-head">
                  <span className="stage-play-tag" style={{ background: '#F5F3FF', color: '#6D28D9' }}>
                    Kho Báu · 10 câu · 10 phút
                  </span>
                  <span className="stars-row">
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= examStars} size={17} />
                    ))}
                  </span>
                </div>
                <h2 className="stage-play-title">Đề tổng hợp {gradeMeta.label}</h2>
                <p className="stage-play-desc">
                  Trộn đều cả 4 chủ đề của {gradeMeta.label} · Kỷ lục hiện tại: {examBest}/10.
                </p>
                <div className="stage-play-actions">
                  <button
                    id="btn-start-grade-exam"
                    type="button"
                    className="btn btn-lg"
                    style={{
                      flex: 1,
                      background: 'linear-gradient(180deg, #9333EA 0%, #6D28D9 100%)',
                      color: '#FFFFFF',
                      boxShadow: '0 8px 20px -6px rgba(109, 40, 217, 0.5)',
                    }}
                    onClick={() => onStartGradeExam(selectedGrade)}
                  >
                    <span>Mở Kho Báu</span>
                    <NavIcon name="arrow-right" size={18} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="stage-play-head">
                  <span
                    className="stage-play-tag"
                    style={{ background: selectedPalette.soft, color: selectedPalette.ink }}
                  >
                    Chặng {selectedIdx + 1} · {selectedTopic.difficultyLabel}
                  </span>
                  <span className="stars-row">
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= selectedStars} size={17} />
                    ))}
                  </span>
                </div>
                <h2 className="stage-play-title">{selectedTopic.title}</h2>
                <p className="stage-play-desc">{selectedTopic.shortDesc}</p>
                <div className="stage-play-actions">
                  <button
                    id={`btn-start-${selectedTopic.id}`}
                    type="button"
                    className="btn btn-world btn-lg"
                    style={{
                      flex: 1,
                      ['--world-color' as string]: selectedPalette.bg,
                      ['--world-dark' as string]: selectedPalette.lip,
                    }}
                    onClick={() => onStartTopic(selectedTopic)}
                  >
                    <span>{selectedMastery?.attempts ? 'Chơi lại' : 'Chơi ngay'}</span>
                    <NavIcon name="arrow-right" size={18} />
                  </button>
                  <button
                    id={`btn-theory-${selectedTopic.id}`}
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onOpenTheory(selectedTopic)}
                    title="Xem mẹo học nhanh"
                  >
                    <NavIcon name="book" size={17} />
                    <span>Mẹo</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Single Clean Activity Dock Below Stage (Zero cluttered stacked boxes) */}
      <section className="home-dock" aria-label="Nhiệm vụ hôm nay và lối tắt nhanh">
        {/* Daily Goal + 3 Compact Quests */}
        <div className="dock-quests">
          <div className="dock-ring">
            <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r={dailyR} fill="none" stroke="#E2E8F0" strokeWidth="5" />
              <circle
                cx="24"
                cy="24"
                r={dailyR}
                fill="none"
                stroke="#10B981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={dailyCirc}
                strokeDashoffset={dailyCirc * (1 - dailyPct / 100)}
                transform="rotate(-90 24 24)"
              />
            </svg>
            <span className="dock-ring-val tabular-nums">{dailyPct}%</span>
          </div>
          <div className="dock-quests-body">
            <div className="dock-quests-head">
              <strong>Nhiệm vụ hôm nay</strong>
              <span className="dock-quests-sub tabular-nums">
                {dailyCount}/{DAILY_TARGET} câu
              </span>
            </div>
            <div className="dock-quest-chips">
              {DAILY_QUESTS.map((q) => {
                const done = progress.dailyClaimedQuests.includes(q.id);
                const info = q.progressInfo(progress);
                return (
                  <span
                    key={q.id}
                    className={`dock-quest-chip ${done ? 'is-done' : ''}`}
                    title={q.description}
                  >
                    {done ? '✓ ' : ''}
                    {q.title} · {done ? 'Xong' : info.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mistake Notebook Alert (only when mistakes exist) */}
        {progress.mistakeBank.length > 0 && (
          <div id="card-mistake-review" className="dock-mistake">
            <span className="dock-mistake-text">
              <strong>Sổ lỗi sai</strong> ({progress.mistakeBank.length} câu)
            </span>
            <button
              id="btn-start-mistake-review"
              type="button"
              className="btn btn-coral btn-sm"
              onClick={onStartMistakeReview}
            >
              Ôn ngay
            </button>
          </div>
        )}

        {/* Quick Action Pills */}
        <div className="dock-actions">
          <button
            id="banner-speed-challenge"
            type="button"
            className="dock-action-btn dock-action-amber"
            onClick={onGoSpeed}
          >
            <NavIcon name="speed" size={17} />
            <span>Đua 60s</span>
          </button>
          <button
            id="banner-times-table"
            type="button"
            className="dock-action-btn dock-action-sky"
            onClick={onGoTools}
          >
            <NavIcon name="tools" size={17} />
            <span>Xưởng toán</span>
          </button>
          <button
            id="btn-open-worksheet"
            type="button"
            className="dock-action-btn"
            onClick={onOpenWorksheet}
          >
            <NavIcon name="printer" size={17} />
            <span>Phiếu A4</span>
          </button>
        </div>
      </section>
    </div>
  );
}
