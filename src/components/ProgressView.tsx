import { useState } from 'react';
import { BADGES } from '../data/badges';
import { getTopicsByGrade, GRADES } from '../data/curriculum';
import type { ProgressState } from '../types/math';
import { BadgeIcon, FlameIcon, NavIcon, StarIcon } from './Icons';

interface ProgressViewProps {
  progress: ProgressState;
  onReset: () => void;
}

export function ProgressView({ progress, onReset }: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;
  const bestSpeed = Math.max(...Object.values(progress.speedHighScores), 0);

  return (
    <div className="progress-view">
      <div>
        <h1>Tiến Độ & Huy Hiệu</h1>
        <p className="section-sub" style={{ marginTop: 4 }}>
          Theo dõi thành tích học tập của bé và những cột mốc đáng tự hào.
        </p>
      </div>

      <section className="overview-stats-grid" aria-label="Thống kê tổng quan">
        <div className="overview-stat-card stat-card-amber">
          <div className="icon-tile icon-tile-solid" style={{ background: '#E8890C' }}>
            <StarIcon filled monoWhite size={24} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val" style={{ color: 'var(--brand-amber-ink)' }}>
              {progress.totalStars}
            </span>
            <span className="overview-stat-label">Tổng sao vàng</span>
          </div>
        </div>

        <div className="overview-stat-card stat-card-green">
          <div className="icon-tile icon-tile-solid" style={{ background: '#1E9E63' }}>
            <NavIcon name="book" size={22} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val" style={{ color: 'var(--brand-green-ink)' }}>
              {progress.totalAnswered}
            </span>
            <span className="overview-stat-label">Câu đã luyện</span>
          </div>
        </div>

        <div className="overview-stat-card stat-card-sky">
          <div className="icon-tile icon-tile-solid" style={{ background: '#1C7ED6' }}>
            <NavIcon name="progress" size={22} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val" style={{ color: 'var(--brand-sky-ink)' }}>
              {accuracy}%
            </span>
            <span className="overview-stat-label">Tỉ lệ làm đúng</span>
          </div>
        </div>

        <div className="overview-stat-card stat-card-coral">
          <div className="icon-tile icon-tile-solid" style={{ background: '#E25648' }}>
            <FlameIcon monoWhite size={23} />
          </div>
          <div className="overview-stat-body">
            <span className="overview-stat-val" style={{ color: 'var(--brand-coral-ink)' }}>
              {progress.streakDays} ngày
            </span>
            <span className="overview-stat-label">Kỷ lục tốc độ: {bestSpeed} điểm</span>
          </div>
        </div>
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
                <span className="badge-desc">
                  {g.worldName} · Tốc độ: {progress.speedHighScores[g.grade] ?? 0} điểm
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-label="Lịch sử học gần đây">
        <h2 style={{ marginBottom: 12 }}>Lịch sử gần đây</h2>
        {progress.history.length === 0 ? (
          <div className="paper-card" style={{ padding: 24, textAlign: 'center', color: 'var(--ink-secondary)' }}>
            Chưa có lượt luyện tập nào. Bé hãy chọn một chủ đề ở mục <strong>Học tập</strong> để bắt đầu nhé!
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
