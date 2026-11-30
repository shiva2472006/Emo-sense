import React, { useState } from 'react';
import {
  CONFUSION_CLASSES,
  FULL_CLASS_NAMES,
  CONFUSION_MATRIX,
} from '../data/evaluationData';

export const ConfusionMatrix: React.FC = () => {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number; val: number } | null>(null);

  // Helper to calculate cell background intensity
  const getCellColor = (val: number, isDiagonal: boolean) => {
    if (isDiagonal) {
      // 81 to 88
      if (val >= 86) return 'bg-[#1e293b] text-white font-bold';
      if (val >= 83) return 'bg-[#334155] text-white font-bold';
      return 'bg-[#475569] text-white font-bold';
    }
    // Off-diagonal errors
    if (val === 0) return 'bg-white text-slate-300';
    if (val <= 2) return 'bg-slate-100/70 text-slate-700';
    if (val <= 4) return 'bg-slate-200/80 text-slate-800';
    return 'bg-blue-100 text-blue-900 font-medium';
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5">
      {/* Title */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
          CONFUSION MATRIX (FUSED MODEL)
        </h3>
        <span className="text-[11px] text-slate-400 font-mono">
          N = 700 test utterances
        </span>
      </div>

      {/* Grid Container */}
      <div className="flex flex-col items-center select-none overflow-x-auto pb-1">
        {/* Table */}
        <div className="inline-block min-w-[340px]">
          {/* Column Headers */}
          <div className="flex items-center text-xs font-semibold text-slate-600 mb-1">
            <div className="w-10 text-right pr-2 text-slate-400 font-mono text-[11px]" />
            {CONFUSION_CLASSES.map((cls) => (
              <div
                key={`col-${cls}`}
                className="w-10 text-center font-mono text-[11px] text-slate-700 py-1"
                title={`Predicted: ${FULL_CLASS_NAMES[cls]}`}
              >
                {cls}
              </div>
            ))}
          </div>

          {/* Matrix Rows */}
          {CONFUSION_MATRIX.map((row, rowIdx) => {
            const actualClass = CONFUSION_CLASSES[rowIdx];
            return (
              <div key={`row-${actualClass}`} className="flex items-center mb-1">
                {/* Row Header */}
                <div
                  className="w-10 text-right pr-2 font-mono text-[11px] font-semibold text-slate-700"
                  title={`Actual: ${FULL_CLASS_NAMES[actualClass]}`}
                >
                  {actualClass}
                </div>

                {/* Cells */}
                {row.map((val, colIdx) => {
                  const isDiagonal = rowIdx === colIdx;
                  const predictedClass = CONFUSION_CLASSES[colIdx];
                  const isSelected = selectedCell?.row === rowIdx && selectedCell?.col === colIdx;

                  return (
                    <div
                      key={`cell-${rowIdx}-${colIdx}`}
                      onClick={() => setSelectedCell({ row: rowIdx, col: colIdx, val })}
                      className={`w-10 h-9 flex items-center justify-center text-xs rounded-xs mx-[1px] cursor-pointer transition-all duration-100 ${getCellColor(
                        val,
                        isDiagonal
                      )} ${isSelected ? 'ring-2 ring-blue-500 scale-105 z-10 shadow-xs' : 'hover:opacity-90'}`}
                      title={`Actual: ${FULL_CLASS_NAMES[actualClass]} → Predicted: ${FULL_CLASS_NAMES[predictedClass]}: ${val}`}
                    >
                      {val}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Footer Subtitle */}
        <div className="mt-3 text-[11px] text-slate-500 font-normal">
          Rows: actual emotion • Columns: predicted emotion
        </div>
      </div>

      {/* Selected Cell Detail Callout */}
      {selectedCell && (
        <div className="mt-4 p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 text-xs flex items-center justify-between">
          <div className="text-slate-700">
            <span className="font-semibold text-slate-900">
              {FULL_CLASS_NAMES[CONFUSION_CLASSES[selectedCell.row]]}
            </span>
            <span className="text-slate-400 mx-1.5">→</span>
            <span>Predicted as </span>
            <span className="font-semibold text-slate-900">
              {FULL_CLASS_NAMES[CONFUSION_CLASSES[selectedCell.col]]}
            </span>
            <span className="text-slate-400 mx-1.5">•</span>
            <span className="font-mono font-bold text-blue-700">{selectedCell.val} samples</span>
            <span className="text-slate-500 ml-1">
              ({selectedCell.row === selectedCell.col ? 'Correctly classified' : 'Misclassified'})
            </span>
          </div>
          <button
            onClick={() => setSelectedCell(null)}
            className="text-[11px] text-slate-400 hover:text-slate-700 underline"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};
