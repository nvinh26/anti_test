import { useState } from 'react';
import { NavIcon } from './Icons';

interface ToolsViewProps {
  onStartTableDrill: (tableNum: number) => void;
}

const TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export function ToolsView({ onStartTableDrill }: ToolsViewProps) {
  const [selected, setSelected] = useState<{ row: number; col: number }>({ row: 3, col: 4 });
  const [focusTable, setFocusTable] = useState<number | null>(null);

  const product = selected.row * selected.col;
  const drillTarget = focusTable ?? Math.max(2, selected.row);

  return (
    <div className="tools-view">
      <div className="section-heading-row">
        <div>
          <h1>Bảng Cửu Chương Tương Tác</h1>
          <p className="section-sub" style={{ marginTop: 4 }}>
            Chạm vào một ô bất kỳ để xem phép nhân, phép chia liên quan và mô hình chấm tròn.
          </p>
        </div>
      </div>

      <div className="tools-filter-row" role="group" aria-label="Chọn bảng nhân nổi bật">
        <button
          type="button"
          className={`btn btn-sm ${focusTable === null ? 'btn-sky' : 'btn-secondary'}`}
          onClick={() => setFocusTable(null)}
        >
          Tất cả
        </button>
        {[2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button
            key={n}
            id={`filter-table-${n}`}
            type="button"
            className={`btn btn-sm ${focusTable === n ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => {
              setFocusTable(n);
              setSelected((prev) => ({ row: n, col: prev.col }));
            }}
          >
            Bảng {n}
          </button>
        ))}
      </div>

      <div className="tools-layout">
        <section className="paper-card times-table-card" aria-label="Lưới bảng nhân 1 đến 9">
          <div className="times-grid">
            <div className="times-cell is-corner" aria-hidden="true">×</div>
            {TABLES.map((col) => (
              <div key={`h-${col}`} className="times-cell is-header">
                {col}
              </div>
            ))}

            {TABLES.map((row) => (
              <div key={`row-${row}`} style={{ display: 'contents' }}>
                <div className="times-cell is-header">{row}</div>
                {TABLES.map((col) => {
                  const isSelected = selected.row === row && selected.col === col;
                  const isCross = selected.row === row || selected.col === col;
                  const isFocus = focusTable !== null && (row === focusTable || col === focusTable);
                  const cls = [
                    'times-cell',
                    'is-data',
                    isSelected
                      ? 'is-selected'
                      : isFocus
                        ? 'is-table-focus'
                        : isCross
                          ? 'is-cross'
                          : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <button
                      key={`c-${row}-${col}`}
                      id={`times-cell-${row}-${col}`}
                      type="button"
                      className={cls}
                      onClick={() => setSelected({ row, col })}
                      aria-label={`${row} nhân ${col} bằng ${row * col}`}
                    >
                      {row * col}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <aside className="paper-card times-detail-card" aria-live="polite">
          <div className="fact-equation-pill" id="times-fact-equation">
            {selected.row} × {selected.col} = {product}
          </div>

          <div className="dot-array-box">
            <svg
              viewBox={`0 0 ${Math.max(120, selected.col * 24 + 24)} ${Math.max(80, selected.row * 24 + 24)}`}
              style={{ maxHeight: 200, width: '100%' }}
              role="img"
              aria-label={`Lưới ${selected.row} hàng và ${selected.col} cột gồm ${product} chấm`}
            >
              {Array.from({ length: selected.row }, (_, r) =>
                Array.from({ length: selected.col }, (_, c) => (
                  <circle
                    key={`${r}-${c}`}
                    cx={24 + c * 24}
                    cy={24 + r * 24}
                    r={7.5}
                    fill={r % 2 === 0 ? '#2D965B' : '#3988C9'}
                  />
                )),
              )}
            </svg>
          </div>

          <p className="section-sub" style={{ textAlign: 'center' }}>
            {selected.row} hàng × {selected.col} chấm = <strong>{product} chấm</strong>
          </p>

          <div className="fact-division-list">
            <div className="fact-pill">
              {selected.col} × {selected.row} = {product}
            </div>
            <div className="fact-pill">
              {product} ÷ {selected.row} = {selected.col}
            </div>
            <div className="fact-pill">
              {product} ÷ {selected.col} = {selected.row}
            </div>
            <div className="fact-pill">
              {Array(Math.min(selected.row, 4)).fill(selected.col).join('+')}
              {selected.row > 4 ? '+…' : ''}
            </div>
          </div>

          <button
            id="btn-drill-table"
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => onStartTableDrill(drillTarget)}
          >
            <span>Luyện nhanh bảng nhân {drillTarget}</span>
            <NavIcon name="arrow-right" size={18} />
          </button>
        </aside>
      </div>
    </div>
  );
}
