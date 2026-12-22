import type { CountingIcon, VisualSpec } from '../types/math';

function SmallToken({ icon, cx, cy, r, color }: { icon: CountingIcon; cx: number; cy: number; r: number; color: string }) {
  if (icon === 'star') {
    const pts = Array.from({ length: 10 }, (_, i) => {
      const ang = (Math.PI * i) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.48;
      return `${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`;
    }).join(' ');
    return <polygon points={pts} fill={color} stroke="#B8760A" strokeWidth="1" strokeLinejoin="round" />;
  }
  if (icon === 'flower') {
    return (
      <g>
        {[0, 72, 144, 216, 288].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <circle key={deg} cx={cx + Math.cos(rad) * r * 0.46} cy={cy + Math.sin(rad) * r * 0.46} r={r * 0.42} fill={color} />;
        })}
        <circle cx={cx} cy={cy} r={r * 0.34} fill="#FCD16C" />
      </g>
    );
  }
  if (icon === 'duck') {
    return (
      <g>
        <ellipse cx={cx} cy={cy + r * 0.2} rx={r * 0.72} ry={r * 0.5} fill={color} stroke="#B78D1F" strokeWidth="1" />
        <circle cx={cx - r * 0.32} cy={cy - r * 0.3} r={r * 0.42} fill={color} stroke="#B78D1F" strokeWidth="1" />
        <polygon points={`${cx - r * 0.7},${cy - r * 0.32} ${cx - r * 1.02},${cy - r * 0.22} ${cx - r * 0.7},${cy - r * 0.14}`} fill="#E87A2C" />
        <circle cx={cx - r * 0.42} cy={cy - r * 0.36} r={r * 0.09} fill="#34261E" />
      </g>
    );
  }
  if (icon === 'candy') {
    return (
      <g>
        <polygon points={`${cx - r * 0.95},${cy - r * 0.38} ${cx - r * 0.45},${cy} ${cx - r * 0.95},${cy + r * 0.38}`} fill="#F5A623" />
        <polygon points={`${cx + r * 0.95},${cy - r * 0.38} ${cx + r * 0.45},${cy} ${cx + r * 0.95},${cy + r * 0.38}`} fill="#F5A623" />
        <circle cx={cx} cy={cy} r={r * 0.58} fill={color} stroke="#fff" strokeWidth="1.2" />
      </g>
    );
  }
  // apple
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.1} r={r * 0.72} fill={color} stroke="#A83A2C" strokeWidth="1" />
      <path d={`M${cx} ${cy - r * 0.6} C${cx + r * 0.1} ${cy - r * 0.98} ${cx + r * 0.35} ${cy - r * 1.02} ${cx + r * 0.3} ${cy - r * 0.85}`} stroke="#5D4037" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx={cx + r * 0.32} cy={cy - r * 0.66} rx={r * 0.28} ry={r * 0.14} transform={`rotate(-25 ${cx + r * 0.32} ${cy - r * 0.66})`} fill="#2D965B" />
    </g>
  );
}

function CountingVisual({ groups, showComparison }: Extract<VisualSpec, { kind: 'counting' }>) {
  if (showComparison && groups.length === 2) {
    const drawSide = (g: typeof groups[0], offsetX: number) => {
      const cols = 5;
      const cell = 30;
      const startX = offsetX + 18;
      const startY = 34;
      return (
        <g>
          <rect x={offsetX} y={10} width={182} height={106} rx={14} fill="#FFFDFA" stroke="#E4DAC7" strokeWidth="2" />
          <text x={offsetX + 91} y={28} textAnchor="middle" fontSize="13" fontWeight="800" fill="#6D5E4C">
            {g.count} {g.icon === 'apple' ? 'táo' : 'sao'}
          </text>
          {Array.from({ length: g.count }, (_, idx) => {
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            return (
              <SmallToken
                key={idx}
                icon={g.icon}
                cx={startX + col * cell + 14}
                cy={startY + row * 34 + 18}
                r={11.5}
                color={g.color}
              />
            );
          })}
        </g>
      );
    };
    return (
      <svg viewBox="0 0 430 128" role="img" aria-label={`So sánh ${groups[0].count} và ${groups[1].count}`}>
        {drawSide(groups[0], 4)}
        <circle cx={215} cy={63} r={19} fill="#FDF1D8" stroke="#E8B95B" strokeWidth="2" />
        <text x={215} y={70} textAnchor="middle" fontSize="20" fontWeight="800" fill="#8C5904">?</text>
        {drawSide(groups[1], 244)}
      </svg>
    );
  }

  const g = groups[0];
  const cols = Math.min(8, Math.max(5, Math.ceil(Math.sqrt(g.count * 2))));
  const rows = Math.ceil(g.count / cols);
  const gapX = 44;
  const gapY = 44;
  const width = Math.max(240, cols * gapX + 36);
  const height = rows * gapY + 28;
  const startX = (width - (cols - 1) * gapX) / 2;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Có ${g.count} ${g.label ?? 'đồ vật'}`}>
      {Array.from({ length: g.count }, (_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        return (
          <SmallToken
            key={i}
            icon={g.icon}
            cx={startX + col * gapX}
            cy={34 + row * gapY}
            r={14}
            color={g.color}
          />
        );
      })}
    </svg>
  );
}

function TenFrameVisual({ firstCount, secondCount, operation }: Extract<VisualSpec, { kind: 'ten-frame' }>) {
  const cell = 46;
  const startX = 45;
  const startY = 20;
  return (
    <svg viewBox="0 0 320 132" role="img" aria-label="Khung 10 ô minh họa phép tính">
      <rect x={startX} y={startY} width={cell * 5} height={cell * 2} rx={14} fill="#FFFFFF" stroke="#B7C8BF" strokeWidth="2.8" />
      {[1, 2, 3, 4].map((c) => (
        <line key={c} x1={startX + c * cell} y1={startY} x2={startX + c * cell} y2={startY + cell * 2} stroke="#D8E3DD" strokeWidth="2" />
      ))}
      <line x1={startX} y1={startY + cell} x2={startX + cell * 5} y2={startY + cell} stroke="#D8E3DD" strokeWidth="2" />

      {Array.from({ length: 10 }, (_, idx) => {
        const col = idx % 5;
        const row = Math.floor(idx / 5);
        const cx = startX + col * cell + cell / 2;
        const cy = startY + row * cell + cell / 2;
        if (operation === 'add') {
          if (idx < firstCount) {
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy + 2} r={14.5} fill="#146E44" />
                <circle cx={cx} cy={cy} r={14.5} fill="#1E9E63" />
                <circle cx={cx - 4.5} cy={cy - 4.5} r={3.6} fill="rgba(255,255,255,0.42)" />
              </g>
            );
          }
          if (idx < firstCount + secondCount) {
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy + 2} r={14.5} fill="#C27006" />
                <circle cx={cx} cy={cy} r={14.5} fill="#F5A623" />
                <circle cx={cx - 4.5} cy={cy - 4.5} r={3.6} fill="rgba(255,255,255,0.48)" />
              </g>
            );
          }
          return null;
        }
        // sub
        if (idx < firstCount) {
          const crossed = idx >= firstCount - secondCount;
          return (
            <g key={idx}>
              <circle cx={cx} cy={cy + 2} r={14.5} fill={crossed ? '#D7A39C' : '#145EA3'} />
              <circle cx={cx} cy={cy} r={14.5} fill={crossed ? '#FDE4E1' : '#1C7ED6'} stroke={crossed ? '#E25648' : 'none'} strokeWidth={crossed ? '2' : '0'} />
              {!crossed && <circle cx={cx - 4.5} cy={cy - 4.5} r={3.6} fill="rgba(255,255,255,0.4)" />}
              {crossed && (
                <>
                  <line x1={cx - 8} y1={cy - 8} x2={cx + 8} y2={cy + 8} stroke="#C9382A" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1={cx + 8} y1={cy - 8} x2={cx - 8} y2={cy + 8} stroke="#C9382A" strokeWidth="3.2" strokeLinecap="round" />
                </>
              )}
            </g>
          );
        }
        return null;
      })}
    </svg>
  );
}

function PlaceValueVisual({ a, b, operator }: Extract<VisualSpec, { kind: 'place-value' }>) {
  const drawBlocks = (n: number, ox: number, label: string, fillTen: string, fillOne: string) => {
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    return (
      <g>
        <rect x={ox} y={8} width={156} height={114} rx={12} fill="#FFFDFA" stroke="#E2D7C5" strokeWidth="2" />
        <text x={ox + 78} y={26} textAnchor="middle" fontSize="13" fontWeight="800" fill="#5D4F3E">
          {label} ({tens} chục, {ones} đv)
        </text>
        {Array.from({ length: Math.min(tens, 9) }, (_, i) => (
          <rect key={`t-${i}`} x={ox + 12 + i * 11} y={36} width={8} height={54} rx={2.5} fill={fillTen} />
        ))}
        {Array.from({ length: ones }, (_, i) => (
          <rect
            key={`o-${i}`}
            x={ox + 116 + (i % 3) * 11}
            y={78 - Math.floor(i / 3) * 12}
            width={9}
            height={9}
            rx={2}
            fill={fillOne}
          />
        ))}
        <text x={ox + 78} y={110} textAnchor="middle" fontSize="14" fontWeight="800" fill="#2E241C">{n}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 380 130" role="img" aria-label={`Mô hình chục và đơn vị cho ${a} ${operator} ${b}`}>
      {drawBlocks(a, 6, 'Số thứ nhất', '#2D965B', '#73C997')}
      <text x={190} y={72} textAnchor="middle" fontSize="28" fontWeight="800" fill="#7A654D">
        {operator === '-' ? '−' : '+'}
      </text>
      {drawBlocks(b, 218, 'Số thứ hai', '#3988C9', '#82BBE8')}
    </svg>
  );
}

function ColumnMathVisual({ a, b, operator }: Extract<VisualSpec, { kind: 'column-math' }>) {
  return (
    <svg viewBox="0 0 220 124" role="img" aria-label={`Đặt tính dọc ${a} ${operator} ${b}`}>
      <rect x={44} y={8} width={132} height={108} rx={16} fill="#FFFDFA" stroke="#E1D6C3" strokeWidth="2" />
      <text x={146} y={42} textAnchor="end" fontSize="28" fontWeight="800" fill="#32251C" style={{ fontVariantNumeric: 'tabular-nums' }}>{a}</text>
      <text x={72} y={74} textAnchor="middle" fontSize="26" fontWeight="800" fill="#2D965B">
        {operator === '-' ? '−' : operator}
      </text>
      <text x={146} y={74} textAnchor="end" fontSize="28" fontWeight="800" fill="#32251C" style={{ fontVariantNumeric: 'tabular-nums' }}>{b}</text>
      <line x1={62} y1={84} x2={156} y2={84} stroke="#4A3C2E" strokeWidth="3" strokeLinecap="round" />
      <text x={146} y={108} textAnchor="end" fontSize="22" fontWeight="800" fill="#A08B73">?</text>
    </svg>
  );
}

function EqualGroupsVisual({ groups, perGroup, icon }: Extract<VisualSpec, { kind: 'equal-groups' }>) {
  const boxW = Math.min(110, Math.max(70, perGroup <= 4 ? 76 : 94));
  const gap = 10;
  const cols = Math.min(groups, 5);
  const totalW = cols * boxW + (cols - 1) * gap + 20;
  const tokenCols = perGroup <= 4 ? 2 : 3;
  const tokenRows = Math.ceil(perGroup / tokenCols);
  const boxH = Math.max(70, tokenRows * 24 + 26);

  return (
    <svg viewBox={`0 0 ${totalW} ${boxH + 22}`} role="img" aria-label={`${groups} nhóm, mỗi nhóm ${perGroup} đồ vật`}>
      {Array.from({ length: groups }, (_, gi) => {
        const bx = 10 + gi * (boxW + gap);
        return (
          <g key={gi}>
            <rect x={bx} y={10} width={boxW} height={boxH} rx={14} fill="#FFFDFA" stroke="#D5C8B3" strokeWidth="2" strokeDasharray="5 3" />
            {Array.from({ length: perGroup }, (_, pi) => {
              const tc = pi % tokenCols;
              const tr = Math.floor(pi / tokenCols);
              const spacingX = (boxW - 22) / (tokenCols - 1);
              const cx = bx + 11 + tc * spacingX + (tokenCols === 2 ? 9 : 0);
              const cy = 28 + tr * 22;
              return (
                <SmallToken
                  key={pi}
                  icon={icon}
                  cx={Math.min(bx + boxW - 14, Math.max(bx + 14, cx))}
                  cy={cy}
                  r={8.5}
                  color={icon === 'apple' ? '#E05A47' : icon === 'candy' ? '#E8739B' : '#F5A623'}
                />
              );
            })}
            <text x={bx + boxW / 2} y={boxH + 6} textAnchor="middle" fontSize="11" fontWeight="800" fill="#7D6C58">
              Nhóm {gi + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ClockVisual({ hours, minutes }: Extract<VisualSpec, { kind: 'clock' }>) {
  const cx = 110;
  const cy = 96;
  const r = 74;
  const minAngle = ((minutes / 60) * 360 - 90) * (Math.PI / 180);
  const hourAngle = ((((hours % 12) + minutes / 60) / 12) * 360 - 90) * (Math.PI / 180);

  return (
    <svg viewBox="0 0 220 192" role="img" aria-label={`Đồng hồ chỉ ${hours} giờ ${minutes} phút`}>
      <circle cx={cx} cy={cy} r={r + 8} fill="#F3E6D1" stroke="#CFAF82" strokeWidth="3" />
      <circle cx={cx} cy={cy} r={r} fill="#FFFDFA" stroke="#E0D5C1" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const num = i === 0 ? 12 : i;
        const ang = (i * 30 - 90) * (Math.PI / 180);
        const tx = cx + Math.cos(ang) * (r - 17);
        const ty = cy + Math.sin(ang) * (r - 17) + 5;
        const x1 = cx + Math.cos(ang) * (r - 6);
        const y1 = cy + Math.sin(ang) * (r - 6);
        const x2 = cx + Math.cos(ang) * r;
        const y2 = cy + Math.sin(ang) * r;
        return (
          <g key={num}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8B7660" strokeWidth="2" />
            <text x={tx} y={ty} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#3B2D22">{num}</text>
          </g>
        );
      })}
      {/* Hour hand */}
      <line x1={cx} y1={cy} x2={cx + Math.cos(hourAngle) * 38} y2={cy + Math.sin(hourAngle) * 38} stroke="#E05A47" strokeWidth="6" strokeLinecap="round" />
      {/* Minute hand */}
      <line x1={cx} y1={cy} x2={cx + Math.cos(minAngle) * 52} y2={cy + Math.sin(minAngle) * 52} stroke="#2B74B8" strokeWidth="4" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill="#3B2D22" />
    </svg>
  );
}

function RulerVisual({ lengthCm, label }: Extract<VisualSpec, { kind: 'ruler' }>) {
  const maxCm = 12;
  const startX = 28;
  const step = 28;
  const rulerW = maxCm * step + 16;
  const pencilW = lengthCm * step;

  return (
    <svg viewBox="0 0 400 112" role="img" aria-label={`${label} dài ${lengthCm} cm`}>
      {/* Pencil */}
      <rect x={startX} y={18} width={Math.max(16, pencilW - 14)} height={20} rx={3} fill="#F5A623" stroke="#C78008" strokeWidth="1.5" />
      <rect x={startX} y={18} width={12} height={20} rx={3} fill="#E87D8C" stroke="#C45364" strokeWidth="1.2" />
      <polygon points={`${startX + pencilW - 14},18 ${startX + pencilW},28 ${startX + pencilW - 14},38`} fill="#F4DEC0" stroke="#C78008" strokeWidth="1.2" />
      <polygon points={`${startX + pencilW - 4},25 ${startX + pencilW},28 ${startX + pencilW - 4},31`} fill="#3E3228" />
      <line x1={startX + pencilW} y1={38} x2={startX + pencilW} y2={58} stroke="#E05A47" strokeWidth="2" strokeDasharray="3 2" />

      {/* Ruler */}
      <rect x={startX - 8} y={56} width={rulerW} height={42} rx={6} fill="#FBF2DA" stroke="#CEB075" strokeWidth="2" />
      {Array.from({ length: maxCm + 1 }, (_, i) => {
        const x = startX + i * step;
        return (
          <g key={i}>
            <line x1={x} y1={56} x2={x} y2={72} stroke="#5B4935" strokeWidth="1.8" />
            <text x={x} y={90} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4A3A28">{i}</text>
          </g>
        );
      })}
      <text x={startX + rulerW - 14} y={90} textAnchor="end" fontSize="10" fontWeight="700" fill="#8C7458">cm</text>
    </svg>
  );
}

function ShapeIdVisual({ shape }: Extract<VisualSpec, { kind: 'shape-id' }>) {
  return (
    <svg viewBox="0 0 220 140" role="img" aria-label="Hình học cần nhận biết">
      {shape === 'square' && <rect x={60} y={20} width={100} height={100} rx={6} fill="#D9F0E3" stroke="#2D965B" strokeWidth="4" />}
      {shape === 'rectangle' && <rect x={30} y={32} width={160} height={76} rx={6} fill="#DCEEFB" stroke="#2E81C4" strokeWidth="4" />}
      {shape === 'triangle' && <polygon points="110,18 40,120 180,120" fill="#FDEAC7" stroke="#E09416" strokeWidth="4" strokeLinejoin="round" />}
      {shape === 'circle' && <circle cx={110} cy={70} r={52} fill="#FBE0DA" stroke="#D9533F" strokeWidth="4" />}
    </svg>
  );
}

function GeometryVisual({ shape, dims, showGrid }: Extract<VisualSpec, { kind: 'geometry' }>) {
  if (shape === 'square') {
    const size = 104;
    const x = 90;
    const y = 26;
    return (
      <svg viewBox="0 0 300 156" role="img" aria-label={`Hình vuông cạnh ${dims.side}`}>
        <rect x={x} y={y} width={size} height={size} fill="#E0F3E8" stroke="#2D965B" strokeWidth="3.5" />
        {showGrid &&
          Array.from({ length: showGrid.cols - 1 }, (_, i) => (
            <line key={`v${i}`} x1={x + ((i + 1) * size) / showGrid.cols} y1={y} x2={x + ((i + 1) * size) / showGrid.cols} y2={y + size} stroke="#9BD3B2" strokeWidth="1.2" />
          ))}
        {showGrid &&
          Array.from({ length: showGrid.rows - 1 }, (_, i) => (
            <line key={`h${i}`} x1={x} y1={y + ((i + 1) * size) / showGrid.rows} x2={x + size} y2={y + ((i + 1) * size) / showGrid.rows} stroke="#9BD3B2" strokeWidth="1.2" />
          ))}
        <text x={x + size / 2} y={y + size + 20} textAnchor="middle" fontSize="14" fontWeight="800" fill="#1F5F3B">{dims.side}</text>
      </svg>
    );
  }
  if (shape === 'rectangle') {
    const w = 164;
    const h = 92;
    const x = 58;
    const y = 24;
    return (
      <svg viewBox="0 0 300 148" role="img" aria-label={`Hình chữ nhật dài ${dims.width}, rộng ${dims.height}`}>
        <rect x={x} y={y} width={w} height={h} fill="#DFEFFB" stroke="#2E81C4" strokeWidth="3.5" />
        {showGrid &&
          Array.from({ length: showGrid.cols - 1 }, (_, i) => (
            <line key={`v${i}`} x1={x + ((i + 1) * w) / showGrid.cols} y1={y} x2={x + ((i + 1) * w) / showGrid.cols} y2={y + h} stroke="#9DC5E8" strokeWidth="1.2" />
          ))}
        {showGrid &&
          Array.from({ length: showGrid.rows - 1 }, (_, i) => (
            <line key={`h${i}`} x1={x} y1={y + ((i + 1) * h) / showGrid.rows} x2={x + w} y2={y + ((i + 1) * h) / showGrid.rows} stroke="#9DC5E8" strokeWidth="1.2" />
          ))}
        <text x={x + w / 2} y={y + h + 21} textAnchor="middle" fontSize="14" fontWeight="800" fill="#1B5585">{dims.width}</text>
        <text x={x + w + 10} y={y + h / 2 + 5} textAnchor="start" fontSize="14" fontWeight="800" fill="#1B5585">{dims.height}</text>
      </svg>
    );
  }
  if (shape === 'triangle') {
    return (
      <svg viewBox="0 0 300 156" role="img" aria-label={`Tam giác đáy ${dims.base}, chiều cao ${dims.height}`}>
        <polygon points="145,22 52,124 238,124" fill="#FDEAC7" stroke="#DC9214" strokeWidth="3.5" strokeLinejoin="round" />
        <line x1={145} y1={22} x2={145} y2={124} stroke="#C94B37" strokeWidth="2.5" strokeDasharray="5 4" />
        <rect x={145} y={114} width={10} height={10} fill="none" stroke="#C94B37" strokeWidth="2" />
        <text x={154} y={80} fontSize="13.5" fontWeight="800" fill="#A93424">h = {dims.height}</text>
        <text x={145} y={145} textAnchor="middle" fontSize="14" fontWeight="800" fill="#8C5904">đáy = {dims.base}</text>
      </svg>
    );
  }
  if (shape === 'trapezoid') {
    return (
      <svg viewBox="0 0 310 160" role="img" aria-label={`Hình thang đáy lớn ${dims.bottom}, đáy bé ${dims.top}, cao ${dims.height}`}>
        <polygon points="94,34 216,34 256,126 54,126" fill="#E1F4F1" stroke="#26877E" strokeWidth="3.5" strokeLinejoin="round" />
        <line x1={94} y1={34} x2={94} y2={126} stroke="#C94B37" strokeWidth="2.5" strokeDasharray="5 4" />
        <text x={155} y={24} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#1C605A">{dims.top}</text>
        <text x={155} y={146} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#1C605A">{dims.bottom}</text>
        <text x={102} y={84} fontSize="13.5" fontWeight="800" fill="#A93424">h = {dims.height}</text>
      </svg>
    );
  }
  // circle
  return (
    <svg viewBox="0 0 260 156" role="img" aria-label={`Hình tròn bán kính ${dims.r}`}>
      <circle cx={130} cy={78} r={56} fill="#FBE1DC" stroke="#D9533F" strokeWidth="3.5" />
      <line x1={130} y1={78} x2={186} y2={78} stroke="#2E81C4" strokeWidth="3" strokeLinecap="round" />
      <circle cx={130} cy={78} r={4} fill="#3B2D22" />
      <text x={158} y={69} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#1B5585">r = {dims.r}</text>
    </svg>
  );
}

function BarModelVisual({ bars }: Extract<VisualSpec, { kind: 'bar-model' }>) {
  const maxSeg = Math.max(...bars.map((b) => b.segments), 1);
  return (
    <svg viewBox={`0 0 400 ${bars.length * 46 + 24}`} role="img" aria-label="Sơ đồ đoạn thẳng">
      {bars.map((bar, bi) => {
        const y = 16 + bi * 46;
        const unitW = Math.min(54, 210 / maxSeg);
        return (
          <g key={bi}>
            <text x={12} y={y + 21} fontSize="13.5" fontWeight="800" fill="#3B2D22">{bar.label}</text>
            {Array.from({ length: bar.segments }, (_, si) => (
              <rect
                key={si}
                x={82 + si * unitW}
                y={y + 4}
                width={unitW - 3}
                height={26}
                rx={6}
                fill={bar.color}
                fillOpacity="0.88"
              />
            ))}
            {bar.valueLabel && (
              <text x={90 + bar.segments * unitW} y={y + 22} fontSize="13" fontWeight="800" fill="#5B4935">
                {bar.valueLabel}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function FractionVisual({ items }: Extract<VisualSpec, { kind: 'fraction' }>) {
  const drawPie = (num: number, den: number, cx: number, cy: number, r: number, label?: string) => (
    <g>
      {Array.from({ length: den }, (_, i) => {
        const a1 = (i / den) * Math.PI * 2 - Math.PI / 2;
        const a2 = ((i + 1) / den) * Math.PI * 2 - Math.PI / 2;
        const x1 = cx + Math.cos(a1) * r;
        const y1 = cy + Math.sin(a1) * r;
        const x2 = cx + Math.cos(a2) * r;
        const y2 = cy + Math.sin(a2) * r;
        const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
        return <path key={i} d={d} fill={i < num ? '#E05A47' : '#F4ECE0'} stroke="#FFFFFF" strokeWidth="2.2" />;
      })}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#C5B49A" strokeWidth="2" />
      {label && <text x={cx} y={cy + r + 18} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#4E3F31">{label}</text>}
    </g>
  );

  const drawBar = (num: number, den: number, x: number, y: number, w: number, h: number, label?: string) => (
    <g>
      {Array.from({ length: den }, (_, i) => (
        <rect
          key={i}
          x={x + (i * w) / den}
          y={y}
          width={w / den}
          height={h}
          fill={i < num ? '#2E81C4' : '#F4ECE0'}
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      ))}
      <rect x={x} y={y} width={w} height={h} rx={4} fill="none" stroke="#B7A78E" strokeWidth="2" />
      {label && <text x={x + w + 12} y={y + h / 2 + 5} fontSize="14" fontWeight="800" fill="#4E3F31">{label}</text>}
    </g>
  );

  if (items.length === 1) {
    const it = items[0];
    if ((it.style ?? 'pie') === 'pie') {
      return (
        <svg viewBox="0 0 220 140" role="img" aria-label={`Hình tròn phân số ${it.numerator} phần ${it.denominator}`}>
          {drawPie(it.numerator, it.denominator, 110, 66, 52, it.label)}
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 340 84" role="img" aria-label={`Thanh phân số ${it.numerator} phần ${it.denominator}`}>
        {drawBar(it.numerator, it.denominator, 30, 22, 240, 38, it.label)}
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 360 ${items.length * 52 + 16}`} role="img" aria-label="So sánh phân số trực quan">
      {items.map((it, idx) => (
        <g key={idx}>{drawBar(it.numerator, it.denominator, 26, 16 + idx * 50, 240, 34, it.label)}</g>
      ))}
    </svg>
  );
}

function PercentGridVisual({ percent }: Extract<VisualSpec, { kind: 'percent-grid' }>) {
  const cell = 14;
  const gap = 2;
  const startX = (220 - (10 * cell + 9 * gap)) / 2;
  const startY = 12;
  return (
    <svg viewBox="0 0 220 184" role="img" aria-label={`Lưới 100 ô tô màu ${percent}%`}>
      {Array.from({ length: 100 }, (_, i) => {
        const col = Math.floor(i / 10);
        const row = i % 10;
        const filled = i < percent;
        return (
          <rect
            key={i}
            x={startX + col * (cell + gap)}
            y={startY + row * (cell + gap)}
            width={cell}
            height={cell}
            rx={3}
            fill={filled ? '#2D965B' : '#EFE7D8'}
          />
        );
      })}
    </svg>
  );
}

function MotionVisual({ distance, speed, time, vehicle }: Extract<VisualSpec, { kind: 'motion' }>) {
  const vLabel = vehicle === 'bike' ? 'Xe đạp' : vehicle === 'car' ? 'Ô tô' : 'Tàu hỏa';
  return (
    <svg viewBox="0 0 400 112" role="img" aria-label={`Sơ đồ chuyển động ${vLabel}`}>
      {/* Road */}
      <line x1={38} y1={72} x2={362} y2={72} stroke="#8D7B68" strokeWidth="6" strokeLinecap="round" />
      <line x1={48} y1={72} x2={352} y2={72} stroke="#FAF6EE" strokeWidth="2" strokeDasharray="10 10" />
      <circle cx={38} cy={72} r={8} fill="#2D965B" />
      <circle cx={362} cy={72} r={8} fill="#E05A47" />
      <text x={38} y={96} textAnchor="middle" fontSize="12" fontWeight="800" fill="#2D965B">A</text>
      <text x={362} y={96} textAnchor="middle" fontSize="12" fontWeight="800" fill="#C93E2B">B</text>

      {/* Distance brace */}
      <path d="M40 24 Q200 6 360 24" fill="none" stroke="#3988C9" strokeWidth="2.5" strokeDasharray="6 4" />
      <rect x={144} y={8} width={112} height={24} rx={12} fill="#E1F0FB" stroke="#3988C9" strokeWidth="1.5" />
      <text x={200} y={24} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1C5B8E">
        s = {distance ?? '?'}
      </text>

      {/* Vehicle pill */}
      <rect x={118} y={40} width={164} height={26} rx={10} fill="#FDEBC8" stroke="#E09416" strokeWidth="1.8" />
      <text x={200} y={57} textAnchor="middle" fontSize="12" fontWeight="800" fill="#7E4F03">
        {vLabel} · v = {speed ?? '?'}
      </text>

      <text x={200} y={98} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#5D4D3B">
        Thời gian: t = {time ?? '?'}
      </text>
    </svg>
  );
}

export function MathVisual({ spec }: { spec: VisualSpec }) {
  if (spec.kind === 'none') return null;

  return (
    <div className="visual-stage">
      {spec.kind === 'counting' && <CountingVisual {...spec} />}
      {spec.kind === 'ten-frame' && <TenFrameVisual {...spec} />}
      {spec.kind === 'place-value' && <PlaceValueVisual {...spec} />}
      {spec.kind === 'column-math' && <ColumnMathVisual {...spec} />}
      {spec.kind === 'equal-groups' && <EqualGroupsVisual {...spec} />}
      {spec.kind === 'clock' && <ClockVisual {...spec} />}
      {spec.kind === 'ruler' && <RulerVisual {...spec} />}
      {spec.kind === 'shape-id' && <ShapeIdVisual {...spec} />}
      {spec.kind === 'geometry' && <GeometryVisual {...spec} />}
      {spec.kind === 'bar-model' && <BarModelVisual {...spec} />}
      {spec.kind === 'fraction' && <FractionVisual {...spec} />}
      {spec.kind === 'percent-grid' && <PercentGridVisual {...spec} />}
      {spec.kind === 'motion' && <MotionVisual {...spec} />}
    </div>
  );
}
