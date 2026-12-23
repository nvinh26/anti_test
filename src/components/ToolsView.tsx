import { useState } from 'react';
import { formatVNNumber, simplifyFraction } from '../engine/mathUtils';
import { NavIcon } from './Icons';
import { MathText } from './MathText';
import { MathVisual } from './MathVisual';

interface ToolsViewProps {
  onStartTableDrill: (tableNum: number) => void;
  onStartTopicById: (topicId: string) => void;
}

type LabTab = 'tables' | 'fractions' | 'clock';

const TABLES = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export function ToolsView({ onStartTableDrill, onStartTopicById }: ToolsViewProps) {
  const [lab, setLab] = useState<LabTab>('tables');

  // Lab 1: Multiplication Table Explorer
  const [selected, setSelected] = useState<{ row: number; col: number }>({ row: 3, col: 4 });
  const [focusTable, setFocusTable] = useState<number | null>(null);
  const product = selected.row * selected.col;
  const drillTarget = focusTable ?? Math.max(2, selected.row);

  // Lab 2: Fraction & Percent Workshop
  const [fracNum, setFracNum] = useState(3);
  const [fracDen, setFracDen] = useState(4);
  const [fracStyle, setFracStyle] = useState<'pie' | 'bar'>('pie');
  const [simN, simD] = simplifyFraction(fracNum, fracDen);
  const decimalVal = fracNum / fracDen;
  const percentVal = Math.round(decimalVal * 100);

  // Lab 3: Interactive Analog Clock
  const [clockHour, setClockHour] = useState(8);
  const [clockMin, setClockMin] = useState(45);
  const altReading =
    clockMin > 30
      ? `${clockHour === 12 ? 1 : clockHour + 1} giờ kém ${60 - clockMin} phút`
      : clockMin === 30
        ? `${clockHour} giờ rưỡi`
        : clockMin === 0
          ? `${clockHour} giờ đúng`
          : null;
  const minDeg = clockMin * 6;
  const hourDeg = ((clockHour % 12) + clockMin / 60) * 30;
  const rawAngle = Math.abs(hourDeg - minDeg);
  const handAngle = Math.round(Math.min(rawAngle, 360 - rawAngle));

  const updateDen = (nextDen: number) => {
    const clampedDen = Math.max(2, Math.min(12, nextDen));
    setFracDen(clampedDen);
    if (fracNum > clampedDen) setFracNum(clampedDen);
  };

  return (
    <div className="tools-view">
      <div className="section-heading-row">
        <div>
          <h1>Xưởng Đồ Chơi Toán Học</h1>
          <p className="section-sub" style={{ marginTop: 4 }}>
            Chạm, kéo và xoay thử ngay để khám phá bí mật của những con số vui nhộn!
          </p>
        </div>
      </div>

      {/* 3-Lab Segmented Switcher */}
      <div className="lab-switcher" role="tablist" aria-label="Chọn phòng thí nghiệm toán">
        <button
          id="lab-tab-tables"
          type="button"
          role="tab"
          aria-selected={lab === 'tables'}
          className={`lab-tab ${lab === 'tables' ? 'is-active' : ''}`}
          onClick={() => setLab('tables')}
        >
          <span className="lab-label-full">Bảng cửu chương 1–9</span>
          <span className="lab-label-short">Cửu chương</span>
        </button>
        <button
          id="lab-tab-fractions"
          type="button"
          role="tab"
          aria-selected={lab === 'fractions'}
          className={`lab-tab ${lab === 'fractions' ? 'is-active' : ''}`}
          onClick={() => setLab('fractions')}
        >
          <span className="lab-label-full">Xưởng phân số & %</span>
          <span className="lab-label-short">Phân số & %</span>
        </button>
        <button
          id="lab-tab-clock"
          type="button"
          role="tab"
          aria-selected={lab === 'clock'}
          className={`lab-tab ${lab === 'clock' ? 'is-active' : ''}`}
          onClick={() => setLab('clock')}
        >
          <span className="lab-label-full">Đồng hồ tương tác</span>
          <span className="lab-label-short">Đồng hồ</span>
        </button>
      </div>

      {/* LAB 1: Multiplication Table Explorer */}
      {lab === 'tables' && (
        <>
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
                        fill={r % 2 === 0 ? '#10B981' : '#2563EB'}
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
        </>
      )}

      {/* LAB 2: Fraction & Percent Workshop */}
      {lab === 'fractions' && (
        <div className="lab-grid">
          <section className="paper-card lab-stage-card">
            <div className="lab-stage-head">
              <h3>
                Phân số <MathText text={`[[frac:${fracNum}/${fracDen}]]`} />
              </h3>
              <div className="lab-mini-toggle">
                <button
                  type="button"
                  className={`btn btn-sm ${fracStyle === 'pie' ? 'btn-sky' : 'btn-secondary'}`}
                  onClick={() => setFracStyle('pie')}
                >
                  Hình bánh
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${fracStyle === 'bar' ? 'btn-sky' : 'btn-secondary'}`}
                  onClick={() => setFracStyle('bar')}
                >
                  Thanh băng
                </button>
              </div>
            </div>

            <div className="lab-visual-pair">
              <MathVisual
                spec={{
                  kind: 'fraction',
                  items: [{ numerator: fracNum, denominator: fracDen, style: fracStyle }],
                }}
              />
              <MathVisual spec={{ kind: 'percent-grid', percent: percentVal }} />
            </div>

            <div className="lab-eq-grid">
              <div className="lab-eq-card">
                <span className="section-sub">Phân số tối giản</span>
                <strong className="lab-eq-val">
                  <MathText text={`[[frac:${simN}/${simD}]]`} />
                </strong>
              </div>
              <div className="lab-eq-card">
                <span className="section-sub">Số thập phân</span>
                <strong className="lab-eq-val tabular-nums">
                  {formatVNNumber(decimalVal, 2)}
                </strong>
              </div>
              <div className="lab-eq-card">
                <span className="section-sub">Tỉ số phần trăm</span>
                <strong className="lab-eq-val tabular-nums" style={{ color: 'var(--brand-teal-ink)' }}>
                  {percentVal}%
                </strong>
              </div>
            </div>
          </section>

          <aside className="paper-card lab-controls-card">
            <h3>Điều chỉnh phân số</h3>

            <div className="lab-slider-block">
              <div className="lab-slider-head">
                <label htmlFor="frac-num-range">Tử số (phần tô màu)</label>
                <strong className="tabular-nums">{fracNum}</strong>
              </div>
              <input
                id="frac-num-range"
                type="range"
                min={1}
                max={fracDen}
                value={fracNum}
                onChange={(e) => setFracNum(Number(e.target.value))}
                className="lab-range"
              />
            </div>

            <div className="lab-slider-block">
              <div className="lab-slider-head">
                <label htmlFor="frac-den-range">Mẫu số (tổng số phần)</label>
                <strong className="tabular-nums">{fracDen}</strong>
              </div>
              <input
                id="frac-den-range"
                type="range"
                min={2}
                max={12}
                value={fracDen}
                onChange={(e) => updateDen(Number(e.target.value))}
                className="lab-range"
              />
            </div>

            <div className="lab-presets">
              {[
                { n: 1, d: 2, label: '1/2 (50%)' },
                { n: 1, d: 4, label: '1/4 (25%)' },
                { n: 3, d: 4, label: '3/4 (75%)' },
                { n: 2, d: 5, label: '2/5 (40%)' },
                { n: 3, d: 10, label: '3/10 (30%)' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setFracDen(p.d);
                    setFracNum(p.n);
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <button
              id="btn-lab-drill-fractions"
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onStartTopicById('g4-fractions-intro')}
            >
              <span>Luyện tập phân số</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </aside>
        </div>
      )}

      {/* LAB 3: Interactive Analog Clock */}
      {lab === 'clock' && (
        <div className="lab-grid">
          <section className="paper-card lab-stage-card" style={{ alignItems: 'center' }}>
            <div style={{ width: '100%', maxWidth: 320 }}>
              <MathVisual spec={{ kind: 'clock', hours: clockHour, minutes: clockMin }} />
            </div>

            <div className="fact-equation-pill" style={{ width: '100%', maxWidth: 380 }}>
              {clockHour} giờ {String(clockMin).padStart(2, '0')} phút
            </div>

            <div className="lab-eq-grid" style={{ width: '100%' }}>
              <div className="lab-eq-card">
                <span className="section-sub">Cách đọc khác</span>
                <strong style={{ fontSize: '0.96rem' }}>
                  {altReading ?? `${clockHour} giờ ${clockMin} phút`}
                </strong>
              </div>
              <div className="lab-eq-card">
                <span className="section-sub">Góc giữa 2 kim</span>
                <strong className="lab-eq-val tabular-nums">{handAngle}°</strong>
              </div>
            </div>
          </section>

          <aside className="paper-card lab-controls-card">
            <h3>Chỉnh giờ trên đồng hồ</h3>

            <div className="lab-slider-block">
              <div className="lab-slider-head">
                <label htmlFor="clock-hour-range">Kim giờ (màu đỏ)</label>
                <strong className="tabular-nums">{clockHour} giờ</strong>
              </div>
              <input
                id="clock-hour-range"
                type="range"
                min={1}
                max={12}
                value={clockHour}
                onChange={(e) => setClockHour(Number(e.target.value))}
                className="lab-range"
              />
            </div>

            <div className="lab-slider-block">
              <div className="lab-slider-head">
                <label htmlFor="clock-min-range">Kim phút (màu xanh)</label>
                <strong className="tabular-nums">{clockMin} phút</strong>
              </div>
              <input
                id="clock-min-range"
                type="range"
                min={0}
                max={55}
                step={5}
                value={clockMin}
                onChange={(e) => setClockMin(Number(e.target.value))}
                className="lab-range"
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setClockMin((m) => (m === 0 ? 59 : m - 1))}
                >
                  −1 phút
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setClockMin((m) => (m === 59 ? 0 : m + 1))}
                >
                  +1 phút
                </button>
              </div>
            </div>

            <div className="lab-presets">
              {[
                { label: 'Giờ đúng', m: 0 },
                { label: 'Giờ 15', m: 15 },
                { label: 'Giờ rưỡi', m: 30 },
                { label: 'Giờ kém 15', m: 45 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setClockMin(p.m)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <button
              id="btn-lab-drill-clock"
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onStartTopicById('g2-clock-measure')}
            >
              <span>Luyện đọc đồng hồ</span>
              <NavIcon name="arrow-right" size={18} />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
