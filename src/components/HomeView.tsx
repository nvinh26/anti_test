import type { CSSProperties } from 'react';
import { getGradeMeta, getTopicsByGrade, GRADES } from '../data/curriculum';
import type { GradeLevel, ProgressState, TopicMeta } from '../types/math';
import { NavIcon, StarIcon, TopicIcon } from './Icons';

interface HomeViewProps {
  selectedGrade: GradeLevel;
  progress: ProgressState;
  onSelectGrade: (grade: GradeLevel) => void;
  onStartTopic: (topic: TopicMeta) => void;
  onOpenTheory: (topic: TopicMeta) => void;
  onGoSpeed: () => void;
  onGoTools: () => void;
}

const DAILY_TARGET = 10;

export function HomeView({
  selectedGrade,
  progress,
  onSelectGrade,
  onStartTopic,
  onOpenTheory,
  onGoSpeed,
  onGoTools,
}: HomeViewProps) {
  const gradeMeta = getGradeMeta(selectedGrade);
  const topics = getTopicsByGrade(selectedGrade);
  const dailyCount = progress.dailyGoalCount;
  const dailyPct = Math.min(100, Math.round((dailyCount / DAILY_TARGET) * 100));

  const firstUnmastered =
    topics.find((t) => (progress.topicMastery[t.id]?.stars ?? 0) < 3) ?? topics[0];

  const worldVars = {
    '--world-color': gradeMeta.accentColor,
    '--world-dark': gradeMeta.darkColor,
    '--world-soft': gradeMeta.softColor,
    '--world-ink': gradeMeta.inkColor,
  } as CSSProperties;

  return (
    <div className="home-view">
      <section className="hero-banner" aria-label="Lời chào và mục tiêu hôm nay">
        <div className="hero-copy">
          <div className="hero-eyebrow">Toán tiểu học · Lớp 1 – Lớp 5</div>
          <h1>
            Chào mừng bé đến <span style={{ whiteSpace: 'nowrap' }}>Vườn Toán Nhỏ!</span>
          </h1>
          <p className="hero-lead">
            Học toán thật vui qua hình minh họa trực quan, câu hỏi sinh động và sưu tập sao vàng mỗi ngày.
          </p>

          <div className="daily-goal">
            <div className="daily-goal-head">
              <span>Mục tiêu hôm nay</span>
              <strong className="tabular-nums">
                {dailyCount >= DAILY_TARGET
                  ? `Xuất sắc! (${dailyCount} câu)`
                  : `${dailyCount}/${DAILY_TARGET} câu`}
              </strong>
            </div>
            <div
              className="hero-progress-track"
              role="progressbar"
              aria-valuenow={dailyPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="hero-progress-fill" style={{ width: `${dailyPct}%` }} />
            </div>
          </div>

          <div className="hero-actions">
            <button
              id="btn-hero-start"
              type="button"
              className="btn hero-cta-btn btn-lg"
              onClick={() => onStartTopic(firstUnmastered)}
            >
              <span>Bắt đầu {gradeMeta.label} ngay</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </div>
        </div>

        <div className="hero-art">
          <img
            src="./images/hero-garden.jpg"
            alt="Cú mèo nhỏ đội mũ lá xanh cầm bút chì và ngôi sao vàng giữa thảo nguyên nắng ấm"
            width="520"
            height="390"
          />
        </div>
      </section>

      <section className="grade-section" aria-label="Chọn lớp học" style={worldVars}>
        <div className="section-heading-row">
          <h2>Chọn vùng đất học tập</h2>
          <span className="section-sub">{gradeMeta.tagline}</span>
        </div>

        <div className="grade-tabs" role="tablist" aria-label="Khối lớp tiểu học">
          {GRADES.map((g) => {
            const gTopics = getTopicsByGrade(g.grade);
            const maxStars = gTopics.length * 3;
            const earned = gTopics.reduce(
              (sum, t) => sum + (progress.topicMastery[t.id]?.stars ?? 0),
              0,
            );
            return (
              <button
                key={g.grade}
                id={`grade-tab-${g.grade}`}
                type="button"
                role="tab"
                aria-selected={selectedGrade === g.grade}
                data-grade={g.grade}
                className={`grade-tab ${selectedGrade === g.grade ? 'is-active' : ''}`}
                onClick={() => onSelectGrade(g.grade)}
              >
                <span className="grade-tab-head">
                  <span className="grade-dot" style={{ background: g.accentColor }} aria-hidden="true" />
                  <span className="grade-tab-num">{g.label}</span>
                </span>
                <span className="grade-tab-world">{g.worldName}</span>
                <span className="grade-tab-stars">★ {earned}/{maxStars}</span>
              </button>
            );
          })}
        </div>

        <div className="topic-grid">
          {topics.map((topic) => {
            const mastery = progress.topicMastery[topic.id];
            const earnedStars = mastery?.stars ?? 0;
            return (
              <article key={topic.id} className="topic-card">
                <div className="topic-card-top">
                  <div
                    className="icon-tile icon-tile-solid"
                    style={{ background: gradeMeta.accentColor }}
                  >
                    <TopicIcon name={topic.icon} color="#FFFFFF" />
                  </div>
                  <div className="topic-info">
                    <div className="topic-title-row">
                      <h3>{topic.title}</h3>
                      <div className="stars-row" aria-label={`Đạt ${earnedStars} trên 3 sao`}>
                        {[1, 2, 3].map((s) => (
                          <StarIcon key={s} filled={s <= earnedStars} size={18} />
                        ))}
                      </div>
                    </div>
                    <p className="topic-desc">{topic.shortDesc}</p>
                    <div className="topic-meta-row">
                      <span className="meta-label">8 câu · {topic.difficultyLabel}</span>
                      {mastery && mastery.attempts > 0 && (
                        <span className="section-sub tabular-nums">
                          Cao nhất: {mastery.bestScore}/{mastery.bestTotal}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="topic-actions">
                  <button
                    id={`btn-theory-${topic.id}`}
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onOpenTheory(topic)}
                  >
                    <NavIcon name="book" size={16} />
                    <span>Xem mẹo</span>
                  </button>
                  <button
                    id={`btn-start-${topic.id}`}
                    type="button"
                    className="btn btn-world"
                    onClick={() => onStartTopic(topic)}
                  >
                    <span>{mastery?.attempts ? 'Luyện lại' : 'Luyện tập'}</span>
                    <NavIcon name="arrow-right" size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="feature-strip" aria-label="Hoạt động bổ trợ">
        <button
          id="banner-speed-challenge"
          type="button"
          className="feature-banner feature-banner-amber"
          onClick={onGoSpeed}
        >
          <div className="feature-banner-body">
            <div className="icon-tile icon-tile-solid" style={{ background: '#E8890C' }}>
              <NavIcon name="speed" size={24} />
            </div>
            <div>
              <h3>Đua Tốc Độ 60 giây</h3>
              <p>Phản xạ nhẩm nhanh, nhân đôi điểm thưởng theo chuỗi đúng!</p>
            </div>
          </div>
          <NavIcon name="arrow-right" size={20} />
        </button>

        <button
          id="banner-times-table"
          type="button"
          className="feature-banner feature-banner-sky"
          onClick={onGoTools}
        >
          <div className="feature-banner-body">
            <div className="icon-tile icon-tile-solid" style={{ background: '#1C7ED6' }}>
              <NavIcon name="tools" size={22} />
            </div>
            <div>
              <h3>Bảng Cửu Chương Tương Tác</h3>
              <p>Chạm vào từng ô để xem mô hình chấm tròn và luyện nhanh.</p>
            </div>
          </div>
          <NavIcon name="arrow-right" size={20} />
        </button>
      </section>
    </div>
  );
}
