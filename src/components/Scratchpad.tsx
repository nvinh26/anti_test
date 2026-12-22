import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';

interface ScratchpadProps {
  questionId: string;
}

const PEN_COLORS = [
  { hex: '#0F172A', label: 'Đen' },
  { hex: '#2563EB', label: 'Xanh' },
  { hex: '#F43F5E', label: 'Hồng đỏ' },
];

export function Scratchpad({ questionId }: ScratchpadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [inkColor, setInkColor] = useState(PEN_COLORS[0].hex);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width));
    const h = 185;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, [questionId]);

  const getPoint = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.stroke();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  return (
    <div className="scratchpad-panel" aria-label="Bảng nháp tính toán">
      <div className="scratchpad-toolbar">
        <span className="scratchpad-title">Bảng nháp (viết tay hoặc dùng chuột)</span>
        <div className="scratchpad-controls">
          {PEN_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              className={`scratchpad-swatch ${inkColor === c.hex ? 'is-active' : ''}`}
              style={{ backgroundColor: c.hex }}
              onClick={() => setInkColor(c.hex)}
              aria-label={`Chọn bút màu ${c.label}`}
            />
          ))}
          <button
            id="btn-clear-scratchpad"
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={clearCanvas}
          >
            Xóa nháp
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        id="scratchpad-canvas"
        className="scratchpad-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
    </div>
  );
}
