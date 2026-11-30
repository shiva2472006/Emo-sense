import React from 'react';
import { MODALITY_ACCURACY } from '../data/evaluationData';

export const ModalityComparison: React.FC = () => {
  return (
    <div className="space-y-3">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-1 border-b border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
          ACCURACY BY MODALITY
        </h4>
      </div>

      {/* Modality Horizontal Bars */}
      <div className="space-y-2.5">
        {MODALITY_ACCURACY.map((item) => (
          <div key={item.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-700 font-medium">{item.name}</span>
              <span className="font-mono font-bold text-slate-800 text-[11px]">
                {item.accuracy.toFixed(1)}%
              </span>
            </div>

            <div className="h-6 bg-slate-100 rounded-md overflow-hidden flex items-center p-0.5">
              <div
                className={`h-full rounded-sm flex items-center justify-end px-2 text-white font-mono text-[10px] font-semibold transition-all duration-500 ${item.color}`}
                style={{ width: `${item.accuracy}%` }}
              >
                {item.accuracy.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Caption text */}
      <p className="text-[11px] text-slate-500 pt-1 italic">
        Late fusion outperforms both unimodal baselines (+8.5% over text, +12.5% over speech).
      </p>
    </div>
  );
};
