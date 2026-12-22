import type { AppTab } from '../types/math';
import { FlameIcon, NavIcon, StarIcon } from './Icons';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  totalStars: number;
  streakDays: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: 'home' | 'speed' | 'tools' | 'progress' }[] = [
  { id: 'home', label: 'Lộ trình', icon: 'home' },
  { id: 'speed', label: 'Tốc độ', icon: 'speed' },
  { id: 'tools', label: 'Cửu chương', icon: 'tools' },
  { id: 'progress', label: 'Thành tích', icon: 'progress' },
];

export function Header({
  activeTab,
  onSelectTab,
  totalStars,
  streakDays,
  soundEnabled,
  onToggleSound,
}: HeaderProps) {
  return (
    <>
      <header className="app-header">
        <div className="header-inner">
          <button
            id="brand-home-btn"
            type="button"
            className="brand-btn"
            onClick={() => onSelectTab('home')}
            aria-label="Về trang chủ Vườn Toán Nhỏ"
          >
            <img src="./favicon.svg" alt="" className="brand-logo" width="38" height="38" />
            <span className="brand-title">Vườn Toán Nhỏ</span>
          </button>

          <nav className="header-nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                type="button"
                className={`nav-tab ${activeTab === item.id ? 'is-active' : ''}`}
                onClick={() => onSelectTab(item.id)}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <NavIcon name={item.icon} size={17} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="header-stats">
            <div className="stat-chip stat-chip-star tabular-nums" title="Tổng số sao vàng">
              <StarIcon size={16} />
              <span>{totalStars}</span>
            </div>
            <div className="stat-chip stat-chip-streak tabular-nums" title="Chuỗi ngày học liên tiếp">
              <FlameIcon size={15} />
              <span>{streakDays}</span>
              <span className="stat-label-text">ngày</span>
            </div>
            <button
              id="btn-sound-toggle"
              type="button"
              className="sound-btn"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              <NavIcon name={soundEnabled ? 'sound-on' : 'sound-off'} size={18} />
            </button>
          </div>
        </div>
      </header>

      <nav className="mobile-nav" aria-label="Điều hướng di động">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            id={`mobile-nav-${item.id}`}
            type="button"
            className={`nav-tab ${activeTab === item.id ? 'is-active' : ''}`}
            onClick={() => onSelectTab(item.id)}
            aria-current={activeTab === item.id ? 'page' : undefined}
          >
            <NavIcon name={item.icon} size={19} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
