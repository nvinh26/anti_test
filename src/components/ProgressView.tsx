import { useState } from 'react';
import { AVATARS, getMascotRank, MASCOT_RANKS } from '../data/avatars';
import { BADGES, DAILY_QUESTS } from '../data/badges';
import { getTopicsByGrade, GRADES } from '../data/curriculum';
import type { ProgressState } from '../types/math';
import { getLastNDaysISO } from '../utils/storage';
import { BadgeIcon, FlameIcon, NavIcon, StarIcon } from './Icons';
import { MascotCompanion } from './MascotCompanion';

interface ProgressViewProps {
  progress: ProgressState;
  onReset: () => void;
  onOpenProfile: () => void;
  onOpenWorksheet: () => void;
  onStartMistakeReview: () => void;
}

export function ProgressView({
  progress,
  onReset,
  onOpenProfile,
  onOpenWorksheet,
  onStartMistakeReview,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;
  const bestSpeed = Math.max(...Object.values(progress.speedHighScores), 0);
  const rank = getMascotRank(progress.totalStars);
  const companionMeta = AVATARS.find((a) => a.id === progress.avatarId) ?? AVATARS[0];
  const last7Days = getLastNDaysISO(7).map((d) => ({
    ...d,
    count: progress.dailyHistory[d.iso] ?? (d.isToday ? progress.dailyGoalCount : 0),
  }));
  const maxDayCount = Math.max(10, ...last7Days.map((d) => d.count));

  return (
    <div className="progress-view">
      {/* Mascot Home & Star Evolution Roadmap */}
      <section className="paper-card mascot-home-card" aria-label="Ngôi nhà linh vật và tiến hóa">
        <div className="profile-banner">
          <div className="profile-banner-left">
            <div className="mascot-home-avatar" style={{ background: companionMeta.bg }}>
              <MascotCompanion
                id={progress.avatarId}
                tier={rank.current.tier}
                mood="cheering"
                size={92}
              />
            </div>
            <div>
              <span
                className="evo-rank-chip tabular-nums"
                style={{
                  background: rank.current.softBg,
                  color: rank.current.lipColor,
                  borderColor: rank.current.color,
                  marginBottom: 6,
                  display: 'inline-flex',
                }}
              >
                Cấp {rank.current.tier} · {rank.current.title}
              </span>
              <h1 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.95rem)' }}>
                Ngôi nhà của {progress.playerName}
              </h1>
              <p className="section-sub" style={{ marginTop: 4 }}>
                Bạn đồng hành: <strong>{companionMeta.title}</strong> · Đã mở {progress.unlockedBadges.length}/{BADGES.length} huy hiệu
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              id="btn-progress-edit-profile"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onOpenProfile}
            >
              Đổi bạn đồng hành
            </button>
            <button
              id="btn-progress-worksheet"
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onOpenWorksheet}
            >
              <NavIcon name="printer" size={16} />
              <span>Tạo phiếu bài tập A4</span>
            </button>
          </div>
        </div>

        <div className="evolution-roadmap" aria-label="Lộ trình tiến hóa 5 cấp">
          {MASCOT_RANKS.map((stage) => {
            const unlocked = progress.totalStars >= stage.minStars;
            const isCurrent = rank.current.tier === stage.tier;
            return (
              <div
                key={stage.tier}
                className={`evo-stage-card ${unlocked ? 'is-unlocked' : ''} ${isCurrent ? 'is-current' : ''}`}
                style={
                  {
                    '--stage-color': stage.color,
                    '--stage-soft': stage.softBg,
                    '--stage-lip': stage.lipColor,
                  } as React.CSSProperties
                }
              >
                <div className="evo-stage-badge tabular-nums">
                  Cấp {stage.tier}
                </div>
                <strong className="evo-stage-title">{stage.title}</strong>
                <span className="evo-stage-acc">{stage.accessoryLabel}</span>
                <span className="evo-stage-req tabular-nums">
                  {unlocked ? 'Đã mở khóa' : `${stage.minStars} ★`}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="overview-stats-grid" aria-label="Thống kê tổng quan">
        <div className="overview-stat-card">
          <div className="stat-medallion" style={{ background: 'var(--brand-amber-soft)' }}>
            <StarIcon filled size={22} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val">{progress.totalStars}</span>
            <span className="overview-stat-label">Tổng sao vàng</span>
          </div>
        </div>

        <div className="overview-stat-card">
          <div className="stat-medallion" style={{ background: 'var(--brand-green-soft)', color: 'var(--brand-green)' }}>
            <NavIcon name="book" size={20} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val">{progress.totalAnswered}</span>
            <span className="overview-stat-label">Câu đã luyện</span>
          </div>
        </div>

        <div className="overview-stat-card">
          <div className="stat-medallion" style={{ background: 'var(--brand-blue-soft)', color: 'var(--brand-blue)' }}>
            <NavIcon name="progress" size={20} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val">{accuracy}%</span>
            <span className="overview-stat-label">Tỉ lệ làm đúng</span>
          </div>
        </div>

        <div className="overview-stat-card">
          <div className="stat-medallion" style={{ background: 'var(--brand-rose-soft)' }}>
            <FlameIcon size={20} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val">{progress.streakDays} ngày</span>
            <span className="overview-stat-label">Kỷ lục tốc độ: {bestSpeed} điểm</span>
          </div>
        </div>
      </section>

      {/* 7-Day Activity Bar Chart + Daily Quests */}
      <section className="insights-grid" aria-label="Hoạt động 7 ngày và nhiệm vụ ngày">
        <div className="paper-card insights-card">
          <div className="section-heading-row" style={{ marginBottom: 14 }}>
            <h3>Hoạt động 7 ngày qua</h3>
            <span className="section-sub tabular-nums" style={{ fontSize: '0.82rem' }}>
              Tổng: {last7Days.reduce((s, d) => s + d.count, 0)} câu
            </span>
          </div>
          <div className="week-chart" role="img" aria-label="Biểu đồ số câu giải trong 7 ngày qua">
            {last7Days.map((day) => {
              const heightPct = day.count === 0 ? 6 : Math.max(14, Math.round((day.count / maxDayCount) * 100));
              return (
                <div key={day.iso} className="week-bar-col">
                  <span className="week-bar-count tabular-nums">{day.count}</span>
                  <div className="week-bar-track">
                    <div
                      className={`week-bar-fill ${day.isToday ? 'is-today' : ''}`}
                      style={{ height: `${heightPct}%`, opacity: day.count === 0 ? 0.3 : 1 }}
                    />
                  </div>
                  <span className={`week-bar-label ${day.isToday ? 'is-today' : ''}`}>
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="paper-card insights-card">
          <h3 style={{ marginBottom: 14 }}>Nhiệm vụ ngày hôm nay</h3>
          <div className="quest-full-list">
            {DAILY_QUESTS.map((q) => {
              const done = progress.dailyClaimedQuests.includes(q.id);
              const info = q.progressInfo(progress);
              const pct = Math.min(100, Math.round((info.current / info.target) * 100));
              return (
                <div key={q.id} className="quest-full-item">
                  <div className="quest-full-head">
                    <strong>{q.title}</strong>
                    <span className={`quest-reward-pill ${done ? 'is-done' : ''}`}>
                      {done ? 'Đã nhận thưởng' : `+${q.rewardStars} ★`}
                    </span>
                  </div>
                  <span className="badge-desc">{q.description}</span>
                  <div className="progress-track" style={{ height: 7 }}>
                    <div
                      className="progress-fill"
                      style={{ width: `${done ? 100 : pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mistake Notebook Summary Card */}
      <section className="paper-card mistake-summary-card" aria-label="Sổ tay lỗi sai">
        <div>
          <h3>Sổ tay lỗi sai</h3>
          <p className="section-sub" style={{ marginTop: 4 }}>
            {progress.mistakeBank.length > 0
              ? `Đang lưu ${progress.mistakeBank.length} câu cần ôn lại · Đã khắc phục ${progress.mistakesClearedTotal} câu trước đây.`
              : `Tuyệt vời! Không còn câu sai tồn đọng · Đã khắc phục tổng cộng ${progress.mistakesClearedTotal} câu.`}
          </p>
        </div>
        {progress.mistakeBank.length > 0 && (
          <button
            id="btn-progress-review-mistakes"
            type="button"
            className="btn btn-coral"
            onClick={onStartMistakeReview}
          >
            Ôn lại {Math.min(progress.mistakeBank.length, 8)} câu →
          </button>
        )}
      </section>

      <section aria-label="Bộ sưu tập huy hiệu">
        <div className="section-heading-row" style={{ marginBottom: 12 }}>
          <h2>Huy hiệu thành tích</h2>
          <span className="section-sub tabular-nums">
            Đã mở khóa {progress.unlockedBadges.length}/{BADGES.length}
          </span>
        </div>
        <div className="badges-grid">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            const info = badge.progressInfo(progress);
            const pct = Math.min(100, Math.round((info.current / info.target) * 100));
            return (
              <div
                key={badge.id}
                className={`badge-card ${unlocked ? 'is-unlocked' : 'is-locked'}`}
              >
                <div
                  className="icon-tile badge-icon-wrap"
                  style={{ background: badge.softColor }}
                >
                  <BadgeIcon icon={badge.icon} color={badge.color} />
                </div>
                <div className="badge-name">{badge.name}</div>
                <div className="badge-desc">{badge.description}</div>
                <div className="badge-progress">
                  <div className="progress-track" style={{ height: 7 }}>
                    <div
                      className="progress-fill"
                      style={{
                        width: `${unlocked ? 100 : pct}%`,
                        background: badge.color,
                      }}
                    />
                  </div>
                  <span className="badge-progress-label">
                    {unlocked ? 'Đã đạt được!' : info.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-label="Mức độ thành thạo theo từng lớp">
        <h2 style={{ marginBottom: 12 }}>Tổng quan theo lớp (góc phụ huynh)</h2>
        <div className="grade-mastery-grid">
          {GRADES.map((g) => {
            const topics = getTopicsByGrade(g.grade);
            const maxStars = topics.length * 3;
            const earned = topics.reduce(
              (sum, t) => sum + (progress.topicMastery[t.id]?.stars ?? 0),
              0,
            );
            const pct = Math.round((earned / maxStars) * 100);
            return (
              <div key={g.grade} className="paper-card grade-mastery-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{g.label}</strong>
                  <span className="tabular-nums section-sub">
                    {earned}/{maxStars} ★
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${pct}%`, background: g.accentColor }}
                  />
                </div>
                <div className="badge-desc grade-mastery-meta tabular-nums">
                  <span>Đề tổng hợp: {progress.examBestScores[g.grade] ?? 0}/10</span>
                  <span>Tốc độ cao nhất: {progress.speedHighScores[g.grade] ?? 0}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-label="Lịch sử học gần đây">
        <h2 style={{ marginBottom: 12 }}>Lịch sử gần đây</h2>
        {progress.history.length === 0 ? (
          <div className="paper-card" style={{ padding: 24, textAlign: 'center', color: 'var(--ink-secondary)' }}>
            Chưa có lượt luyện tập nào. Bé hãy chọn một chủ đề ở mục <strong>Lộ trình</strong> để bắt đầu nhé!
          </div>
        ) : (
          <div className="history-list">
            {progress.history.map((item) => (
              <div key={item.id} className="history-row">
                <div>
                  <strong>{item.title}</strong>
                  <div className="section-sub" style={{ fontSize: '0.82rem' }}>
                    Lớp {item.grade} ·{' '}
                    {item.kind === 'speed'
                      ? 'Đua tốc độ'
                      : item.kind === 'table'
                        ? 'Luyện cửu chương'
                        : item.kind === 'exam'
                          ? 'Đề tổng hợp'
                          : item.kind === 'review'
                            ? 'Sổ tay lỗi sai'
                            : 'Bài học'}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="tabular-nums">
                    <strong>
                      {item.score}/{item.total}
                    </strong>
                  </span>
                  <div className="stars-row">
                    {[1, 2, 3].map((s) => (
                      <StarIcon key={s} filled={s <= item.starsEarned} size={15} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="paper-card reset-panel" aria-label="Quản lý dữ liệu học tập">
        <div>
          <h3>Đặt lại tiến độ học tập</h3>
          <p className="section-sub">Xóa toàn bộ sao vàng, huy hiệu và lịch sử trên thiết bị này.</p>
        </div>
        {confirmReset ? (
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(false)}>
              Hủy
            </button>
            <button
              id="btn-confirm-reset"
              type="button"
              className="btn btn-coral btn-sm"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
            >
              Xác nhận xóa
            </button>
          </div>
        ) : (
          <button
            id="btn-reset-progress"
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setConfirmReset(true)}
          >
            Đặt lại dữ liệu
          </button>
        )}
      </section>
    </div>
  );
}
