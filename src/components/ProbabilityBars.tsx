import React from 'react';
import { EmotionProbability } from '../types/emotion';

interface ProbabilityBarsProps {
  probabilities: EmotionProbability[];
  primaryEmotion: string;
}

export const ProbabilityBars: React.FC<ProbabilityBarsProps> = ({
  probabilities,
  primaryEmotion,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5">
      {/* Card Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <span className="text-blue-600 font-extrabold">3 •</span>
          <span>CLASS PROBABILITIES</span>
        </h3>
        <span className="text-[11px] text-slate-400 font-mono">
          Late-Fusion Softmax Output
        </span>
      </div>

      {/* 3 Column Grid Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: Speech Branch */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pb-1 border-b border-slate-100">
            <span>Speech branch (1D-CNN)</span>
          </div>

          <div className="space-y-1.5">
            {probabilities.map((item) => {
              const isPrimary = item.emotion === primaryEmotion;
              return (
                <div
                  key={`speech-${item.emotion}`}
                  className="flex items-center justify-between gap-2 text-xs py-0.5"
                >
                  <span className={`w-16 truncate font-medium ${isPrimary ? 'text-slate-900 font-semibold' : 'text-slate-600'}`}>
                    {item.emotion}
                  </span>

                  {/* Horizontal Bar */}
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden flex items-center">
                    <div
                      className="h-full bg-amber-700/80 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(3, item.speechBranch))}%` }}
                    />
                  </div>

                  {/* Value */}
                  <span className={`w-12 text-right font-mono text-[11px] ${isPrimary ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>
                    {item.speechBranch.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Text Branch */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pb-1 border-b border-slate-100">
            <span>Text branch (DistilBERT)</span>
          </div>

          <div className="space-y-1.5">
            {probabilities.map((item) => {
              const isPrimary = item.emotion === primaryEmotion;
              return (
                <div
                  key={`text-${item.emotion}`}
                  className="flex items-center justify-between gap-2 text-xs py-0.5"
                >
                  <span className={`w-16 truncate font-medium ${isPrimary ? 'text-slate-900 font-semibold' : 'text-slate-600'}`}>
                    {item.emotion}
                  </span>

                  {/* Horizontal Bar */}
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden flex items-center">
                    <div
                      className="h-full bg-indigo-600/75 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(3, item.textBranch))}%` }}
                    />
                  </div>

                  {/* Value */}
                  <span className={`w-12 text-right font-mono text-[11px] ${isPrimary ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>
                    {item.textBranch.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 3: Fused Output */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pb-1 border-b border-slate-100">
            <span>Fused output (Softmax)</span>
          </div>

          <div className="space-y-1.5">
            {probabilities.map((item) => {
              const isPrimary = item.emotion === primaryEmotion;
              return (
                <div
                  key={`fused-${item.emotion}`}
                  className={`flex items-center justify-between gap-2 text-xs py-0.5 rounded px-1 -mx-1 ${
                    isPrimary ? 'bg-blue-50/60' : ''
                  }`}
                >
                  <span className={`w-16 truncate font-medium ${isPrimary ? 'text-blue-900 font-bold' : 'text-slate-600'}`}>
                    {item.emotion}
                  </span>

                  {/* Horizontal Bar */}
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden flex items-center">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isPrimary ? 'bg-blue-600' : 'bg-blue-400/80'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(3, item.fused))}%` }}
                    />
                  </div>

                  {/* Value */}
                  <span className={`w-12 text-right font-mono text-[11px] ${isPrimary ? 'text-blue-700 font-bold' : 'text-slate-500'}`}>
                    {item.fused.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
