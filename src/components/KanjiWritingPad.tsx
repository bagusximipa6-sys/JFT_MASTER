import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Undo2 } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface KanjiWritingPadProps {
  kanji: string;
  targetStrokes?: number;
  readingHint?: string;
  size?: number;
  defaultShowGuide?: boolean;
  onStrokeCountChange?: (count: number) => void;
}

export const KanjiWritingPad: React.FC<KanjiWritingPadProps> = ({
  kanji,
  targetStrokes,
  readingHint,
  size = 260,
  defaultShowGuide = true,
  onStrokeCountChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const activeStrokeRef = useRef<Point[] | null>(null);
  const [showGuide, setShowGuide] = useState(defaultShowGuide);
  const [showGrid, setShowGrid] = useState(true);
  const [isDark, setIsDark] = useState(false);

  // Sync dark mode state with <html> class changes
  useEffect(() => {
    const checkDark = () =>
      setIsDark(document.documentElement.classList.contains('dark'));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Reset canvas whenever kanji changes
  useEffect(() => {
    setStrokes([]);
    activeStrokeRef.current = null;
    onStrokeCountChange?.(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kanji]);

  const redraw = useCallback(
    (currentActiveStroke?: Point[] | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const targetPx = Math.round(size * dpr);
      if (canvas.width !== targetPx || canvas.height !== targetPx) {
        canvas.width = targetPx;
        canvas.height = targetPx;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      // Background paper
      ctx.fillStyle = isDark ? '#10131A' : '#FAF9F6';
      ctx.fillRect(0, 0, size, size);

      // Japanese genkouyoushi 4-quadrant guide grid
      if (showGrid) {
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(161, 161, 170, 0.2)' : 'rgba(120, 113, 108, 0.22)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);

        // Vertical & horizontal center lines
        ctx.beginPath();
        ctx.moveTo(size / 2, 8);
        ctx.lineTo(size / 2, size - 8);
        ctx.moveTo(8, size / 2);
        ctx.lineTo(size - 8, size / 2);
        ctx.stroke();

        // Subtle diagonal balance lines
        ctx.strokeStyle = isDark ? 'rgba(161, 161, 170, 0.1)' : 'rgba(120, 113, 108, 0.12)';
        ctx.beginPath();
        ctx.moveTo(12, 12);
        ctx.lineTo(size - 12, size - 12);
        ctx.moveTo(size - 12, 12);
        ctx.lineTo(12, size - 12);
        ctx.stroke();
        ctx.restore();
      }

      // Ghost trace guide character
      if (showGuide) {
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(244, 244, 245, 0.14)' : 'rgba(28, 25, 23, 0.13)';
        ctx.font = `700 ${Math.round(size * 0.72)}px "Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(kanji, size / 2, size / 2 + size * 0.03);
        ctx.restore();
      }

      // User ink strokes
      const drawStrokePath = (pts: Point[]) => {
        if (pts.length === 0) return;
        ctx.save();
        ctx.strokeStyle = isDark ? '#F4F4F5' : '#18181B';
        ctx.fillStyle = isDark ? '#F4F4F5' : '#18181B';
        ctx.lineWidth = Math.max(7, size * 0.034);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i].x + pts[i + 1].x) / 2;
            const my = (pts[i].y + pts[i + 1].y) / 2;
            ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
          }
          const last = pts[pts.length - 1];
          ctx.lineTo(last.x, last.y);
          ctx.stroke();
        }
        ctx.restore();
      };

      for (const s of strokes) {
        drawStrokePath(s);
      }
      if (currentActiveStroke && currentActiveStroke.length > 0) {
        drawStrokePath(currentActiveStroke);
      }

      ctx.restore();
    },
    [isDark, kanji, showGrid, showGuide, size, strokes]
  );

  useEffect(() => {
    redraw(activeStrokeRef.current);
  }, [redraw]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * size,
      y: ((e.clientY - rect.top) / rect.height) * size,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getPointerPos(e);
    activeStrokeRef.current = [pt];
    redraw(activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    const pt = getPointerPos(e);
    activeStrokeRef.current.push(pt);
    redraw(activeStrokeRef.current);
  };

  const finishStroke = () => {
    if (!activeStrokeRef.current) return;
    const completed = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (completed.length > 0) {
      setStrokes((prev) => {
        const next = [...prev, completed];
        onStrokeCountChange?.(next.length);
        return next;
      });
    }
  };

  const handleUndo = () => {
    setStrokes((prev) => {
      const next = prev.slice(0, -1);
      onStrokeCountChange?.(next.length);
      return next;
    });
  };

  const handleClear = () => {
    activeStrokeRef.current = null;
    setStrokes([]);
    onStrokeCountChange?.(0);
  };

  const strokeMatch =
    typeof targetStrokes === 'number' && strokes.length === targetStrokes;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-full flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
        <span className="font-mono-num">
          Goresan:{' '}
          <strong
            className={
              strokeMatch
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-stone-900 dark:text-zinc-100'
            }
          >
            {strokes.length}
          </strong>
          {typeof targetStrokes === 'number' ? ` / ${targetStrokes} coretan` : ''}
        </span>
        {readingHint && (
          <span className="font-jp text-xs text-stone-500 dark:text-zinc-400">
            {readingHint}
          </span>
        )}
      </div>

      <div
        className="relative overflow-hidden rounded-xl border border-stone-300 dark:border-zinc-700"
        style={{ width: size, height: size }}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          aria-label={`Kanvas latihan menulis ${kanji}`}
          className="block h-full w-full touch-none cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleUndo}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={handleClear}
          disabled={strokes.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-40 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Hapus</span>
        </button>

        <button
          type="button"
          onClick={() => setShowGuide((g) => !g)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            showGuide
              ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300'
              : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
          }`}
        >
          {showGuide ? (
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{showGuide ? 'Panduan: Aktif' : 'Uji Ingatan (Tanpa Panduan)'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowGrid((g) => !g)}
          className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {showGrid ? 'Grid: On' : 'Grid: Off'}
        </button>
      </div>
    </div>
  );
};
