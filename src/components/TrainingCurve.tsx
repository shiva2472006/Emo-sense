import React, { useState } from 'react';
import { TRAINING_CURVE_DATA } from '../data/evaluationData';

export const TrainingCurve: React.FC = () => {
  const [hoveredEpoch, setHoveredEpoch] = useState<number | null>(null);

  // SVG coordinate calculations
  // Width 400, Height 140, Padding: Left 30, Right 20, Top 15, Bottom 25
  const svgWidth = 440;
  const svgHeight = 150;
  const padLeft = 32;
  const padRight = 16;
  const padTop = 16;
  const padBottom = 24;

  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;

  const minAcc = 50;
  const maxAcc = 95;

  const getX = (epoch: number) => padLeft + ((epoch - 1) / 49) * chartW;
  const getY = (val: number) => padTop + chartH - ((val - minAcc) / (maxAcc - minAcc)) * chartH;

  // Build SVG paths
  const trainingPath = TRAINING_CURVE_DATA.reduce((acc, pt, idx) => {
    const x = getX(pt.epoch);
    const y = getY(pt.training);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const valPath = TRAINING_CURVE_DATA.reduce((acc, pt, idx) => {
    const x = getX(pt.epoch);
    const y = getY(pt.validation);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const activePoint = hoveredEpoch !== null ? TRAINING_CURVE_DATA[hoveredEpoch - 1] : TRAINING_CURVE_DATA[49];

  return (
    <div className="space-y-2 pt-2 border-t border-slate-100">
      {/* Header and Legend */}
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
          TRAINING CURVE
        </h4>
        <div className="flex items-center gap-3 text-[11px] font-medium">
          <span className="flex items-center gap-1 text-[#f06449]">
            <span className="w-3.5 h-[2px] bg-[#f06449] inline-block" />
            <span>training</span>
          </span>
          <span className="flex items-center gap-1 text-[#3b82f6]">
            <span className="w-3.5 h-[2px] bg-[#3b82f6] inline-block" />
            <span>validation</span>
          </span>
        </div>
      </div>

      {/* SVG Line Chart */}
      <div className="relative w-full bg-slate-50/60 rounded-lg p-2 border border-slate-200/70">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-36 overflow-visible"
          onMouseLeave={() => setHoveredEpoch(null)}
        >
          {/* Subtle Grid Lines */}
          {[60, 70, 80, 90].map((level) => {
            const y = getY(level);
            return (
              <g key={`grid-${level}`}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="text-[9px] fill-slate-400 font-mono"
                >
                  {level}%
                </text>
              </g>
            );
          })}

          {/* Training Curve (Orange/Coral) */}
          <path
            d={trainingPath}
            fill="none"
            stroke="#f06449"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Validation Curve (Blue) */}
          <path
            d={valPath}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Hover Guides & Scrubber */}
          {activePoint && (
            <g>
              <line
                x1={getX(activePoint.epoch)}
                y1={padTop}
                x2={getX(activePoint.epoch)}
                y2={padTop + chartH}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {/* Training Dot */}
              <circle
                cx={getX(activePoint.epoch)}
                cy={getY(activePoint.training)}
                r="3.5"
                fill="#f06449"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              {/* Validation Dot */}
              <circle
                cx={getX(activePoint.epoch)}
                cy={getY(activePoint.validation)}
                r="3.5"
                fill="#3b82f6"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Interactive overlay rects for hover detection */}
          {TRAINING_CURVE_DATA.map((pt) => {
            const x = getX(pt.epoch);
            return (
              <rect
                key={`hit-${pt.epoch}`}
                x={x - chartW / 100}
                y={padTop}
                width={chartW / 50}
                height={chartH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredEpoch(pt.epoch)}
              />
            );
          })}

          {/* X Axis Labels matching screenshot */}
          <text
            x={padLeft}
            y={svgHeight - 6}
            className="text-[10px] fill-slate-400 font-mono"
          >
            epoch 1
          </text>
          <text
            x={svgWidth - padRight}
            y={svgHeight - 6}
            textAnchor="end"
            className="text-[10px] fill-slate-400 font-mono"
          >
            epoch 50
          </text>
        </svg>

        {/* Hover readout info */}
        {activePoint && (
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 font-mono">
            <span>Epoch: {activePoint.epoch}/50</span>
            <div className="flex gap-3">
              <span className="text-[#f06449] font-semibold">
                Train: {activePoint.training}%
              </span>
              <span className="text-[#3b82f6] font-semibold">
                Val: {activePoint.validation}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
