import { useState } from 'react';

interface CurvePreviewProps {
  points?: number[];
  metricLabel: string;
  metricValue: string;
  title: string;
  interactive?: boolean;
}

const DEFAULT_POINTS = [62, 68, 74, 79, 83, 86, 89, 91, 92];

export function CurvePreview({
  points,
  metricLabel,
  metricValue,
  title,
  interactive = false,
}: CurvePreviewProps) {
  const data = points && points.length >= 2 ? points : DEFAULT_POINTS;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 400;
  const height = 220;
  const padX = 28;
  const padY = 26;

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const span = maxVal - minVal || 1;

  const coords = data.map((val, idx) => {
    const x = padX + (idx / (data.length - 1)) * (width - padX * 2);
    const y = height - padY - ((val - minVal) / span) * (height - padY * 2);
    return { x, y, val, epoch: idx + 1 };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`;

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : coords[coords.length - 1];

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col justify-between p-4 select-none">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="text-slate-500 truncate">{metricLabel} Progression</span>
        <span className="font-mono tabular-nums font-semibold text-blue-600 shrink-0">
          {interactive && hoveredIdx !== null
            ? `Epoch ${activePoint.epoch}: ${activePoint.val}`
            : metricValue}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`Validation metric curve for ${title}`}
      >
        {/* Subtle horizontal coordinate lines */}
        {[0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padY + (1 - ratio) * (height - padY * 2);
          return (
            <line
              key={ratio}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          );
        })}

        {/* Area fill under curve */}
        <path d={areaPath} fill="#2563EB" fillOpacity="0.08" />

        {/* Primary curve */}
        <path
          d={linePath}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data nodes */}
        {coords.map((pt, idx) => {
          const isHighlighted = idx === (hoveredIdx ?? coords.length - 1);
          return (
            <g key={pt.epoch}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHighlighted ? 4.5 : 2.75}
                fill={isHighlighted ? '#2563EB' : '#FFFFFF'}
                stroke="#2563EB"
                strokeWidth="1.75"
              />
              {interactive && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={14}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              )}
            </g>
          );
        })}
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400">
        <span>Epoch 1</span>
        <span>Epoch {data.length}</span>
      </div>
    </div>
  );
}
