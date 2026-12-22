interface NumpadProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  unitLabel?: string;
  allowDecimal?: boolean;
}

export function Numpad({
  value,
  onChange,
  onSubmit,
  disabled,
  unitLabel,
  allowDecimal = false,
}: NumpadProps) {
  const append = (ch: string) => {
    if (disabled) return;
    if (ch === ',') {
      if (value.includes(',') || value.includes('.')) return;
      onChange(value ? `${value},` : '0,');
      return;
    }
    if (value.length >= 10) return;
    onChange(value + ch);
  };

  const backspace = () => {
    if (disabled || !value) return;
    onChange(value.slice(0, -1));
  };

  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3'];

  return (
    <div className="numpad-wrap">
      <form
        className="answer-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!disabled && value.trim()) onSubmit();
        }}
      >
        <input
          id="lesson-answer-input"
          type="text"
          inputMode="decimal"
          className="answer-input"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.,\s-]/g, ''))}
          placeholder="Nhập đáp án..."
          disabled={disabled}
          autoComplete="off"
          aria-label="Ô nhập đáp án"
        />
        {unitLabel && <span className="answer-unit">{unitLabel}</span>}
      </form>

      <div className="numpad-grid" role="group" aria-label="Bàn phím số">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            className="numpad-key"
            onClick={() => append(k)}
            disabled={disabled}
          >
            {k}
          </button>
        ))}
        <button
          type="button"
          className="numpad-key numpad-key-muted"
          onClick={() => (allowDecimal ? append(',') : onChange(''))}
          disabled={disabled}
          aria-label={allowDecimal ? 'Dấu phẩy thập phân' : 'Xóa hết'}
        >
          {allowDecimal ? ',' : 'Xóa'}
        </button>
        <button
          type="button"
          className="numpad-key"
          onClick={() => append('0')}
          disabled={disabled}
        >
          0
        </button>
        <button
          type="button"
          className="numpad-key numpad-key-muted"
          onClick={backspace}
          disabled={disabled}
          aria-label="Xóa một ký tự"
        >
          ⌫
        </button>
      </div>

      <button
        id="btn-submit-answer"
        type="button"
        className="btn btn-primary btn-lg"
        onClick={onSubmit}
        disabled={disabled || !value.trim()}
      >
        Kiểm tra đáp án
      </button>
    </div>
  );
}
