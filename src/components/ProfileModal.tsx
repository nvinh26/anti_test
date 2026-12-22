import { useEffect, useState } from 'react';
import { AVATARS } from '../data/avatars';
import type { AvatarId } from '../types/math';
import { AvatarBadge } from './Avatars';

interface ProfileModalProps {
  currentName: string;
  currentAvatar: AvatarId;
  onSave: (name: string, avatarId: AvatarId) => void;
  onClose: () => void;
}

export function ProfileModal({
  currentName,
  currentAvatar,
  onSave,
  onClose,
}: ProfileModalProps) {
  const [name, setName] = useState(currentName);
  const [avatar, setAvatar] = useState<AvatarId>(currentAvatar);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(name.trim() || 'Bạn nhỏ', avatar);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <form className="modal-card" onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="question-topic-label">Hồ sơ của bé</span>
            <h2 id="profile-modal-title" style={{ marginTop: 8 }}>
              Chọn tên & nhân vật yêu thích
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="Đóng hồ sơ"
          >
            ✕
          </button>
        </div>

        <div className="profile-input-group">
          <label htmlFor="profile-name-input" className="profile-label">
            Tên hiển thị (tối đa 18 ký tự)
          </label>
          <input
            id="profile-name-input"
            type="text"
            maxLength={18}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Minh Anh"
            className="profile-name-input"
          />
        </div>

        <div>
          <span className="profile-label" style={{ display: 'block', marginBottom: 10 }}>
            Chọn bạn đồng hành
          </span>
          <div className="avatar-picker-grid">
            {AVATARS.map((item) => {
              const selected = avatar === item.id;
              return (
                <button
                  key={item.id}
                  id={`avatar-pick-${item.id}`}
                  type="button"
                  className={`avatar-option ${selected ? 'is-selected' : ''}`}
                  onClick={() => setAvatar(item.id)}
                  aria-pressed={selected}
                >
                  <AvatarBadge id={item.id} size={48} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="summary-actions" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Hủy
          </button>
          <button id="btn-save-profile" type="submit" className="btn btn-primary">
            Lưu hồ sơ
          </button>
        </div>
      </form>
    </div>
  );
}
