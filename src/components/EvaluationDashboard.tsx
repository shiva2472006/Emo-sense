import React from 'react';
import { EVALUATION_METRICS } from '../data/evaluationData';
import { ConfusionMatrix } from './ConfusionMatrix';
import { ModalityComparison } from './ModalityComparison';
import { TrainingCurve } from './TrainingCurve';

export const EvaluationDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top 4 Metric KPI Cards Matching Figure 4.2 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1: Accuracy (fused) */}
        <div className="bg-white rounded-xl border border-sky-100 p-5 shadow-xs transition-shadow hover:shadow-sm">
          <div className="text-3xl sm:text-4xl font-extrabold text-[#1d4ed8] tracking-tight">
            {EVALUATION_METRICS.accuracy}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-1">
            Accuracy (fused)
          </div>
        </div>

        {/* Card 2: Precision (macro) */}
        <div className="bg-white rounded-xl border border-sky-100 p-5 shadow-xs transition-shadow hover:shadow-sm">
          <div className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            {EVALUATION_METRICS.precision}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-1">
            Precision (macro)
          </div>
        </div>

        {/* Card 3: Recall (macro) */}
        <div className="bg-white rounded-xl border border-sky-100 p-5 shadow-xs transition-shadow hover:shadow-sm">
          <div className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            {EVALUATION_METRICS.recall}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-1">
            Recall (macro)
          </div>
        </div>

        {/* Card 4: F1-score (macro) */}
        <div className="bg-white rounded-xl border border-sky-100 p-5 shadow-xs transition-shadow hover:shadow-sm">
          <div className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            {EVALUATION_METRICS.f1Score}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-1">
            F1-score (macro)
          </div>
        </div>
      </div>

      {/* Main Bottom Two Cards Matching Figure 4.2 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Bottom Left Card: Confusion Matrix */}
        <div className="lg:col-span-6">
          <ConfusionMatrix />
        </div>

        {/* Bottom Right Card: Accuracy by Modality & Training Curve */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200/90 shadow-xs p-5 space-y-5">
          <ModalityComparison />
          <TrainingCurve />
        </div>
      </div>

      {/* Dataset Benchmark Methodology Banner */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-800">Evaluated Corpora:</span>
          <span>RAVDESS (Speech Prosody) & IEMOCAP (Dyadic Conversational Interactions)</span>
        </div>
        <div className="text-slate-500 font-mono text-[11px]">
          5-Fold Cross-Validation • AdamW (lr=2e-5) • Batch Size 32
        </div>
      </div>
    </div>
  );
};
