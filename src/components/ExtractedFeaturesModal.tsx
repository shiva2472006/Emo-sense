import React from 'react';
import { X, Activity, Cpu, BarChart2, Layers } from 'lucide-react';
import { ExtractedFeatures } from '../types/emotion';

interface ExtractedFeaturesModalProps {
  isOpen: boolean;
  onClose: () => void;
  features: ExtractedFeatures;
  transcript: string;
}

export const ExtractedFeaturesModal: React.FC<ExtractedFeaturesModalProps> = ({
  isOpen,
  onClose,
  features,
  transcript,
}) => {
  if (!isOpen) return null;

  // 40 MFCC mock coefficient values for scientific visualization
  const mfccCoeffs = [
    -12.4, 28.1, 14.5, -8.2, 19.3, 5.6, -11.2, 8.4, 3.2, -6.5,
    14.2, 9.8, -4.1, 7.3, 2.9, -1.8, 6.4, 3.1, -5.2, 4.0,
    -2.1, 3.8, 1.4, -3.2, 2.1, 0.9, -1.8, 2.4, 1.1, -0.8,
    1.6, 0.7, -1.2, 1.4, 0.5, -0.6, 0.9, 0.4, -0.3, 0.5,
  ];

  const chromaNotes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const chromaWeights = [0.45, 0.82, 0.31, 0.74, 0.22, 0.39, 0.65, 0.91, 0.28, 0.52, 0.19, 0.34];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-600" />
            <h3 className="font-semibold text-slate-800 text-sm">
              Extracted Feature Representations & Embeddings
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Section 1: Acoustic Vector Space (MFCC) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-600" />
                <span>40-Dimensional MFCC Spectrum (Speech Branch 1D-CNN)</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">16 kHz • 25ms window</span>
            </div>
            
            <div className="h-16 bg-slate-900 rounded-lg p-2.5 flex items-end gap-[3px]">
              {mfccCoeffs.map((c, idx) => {
                const heightPct = Math.min(100, Math.max(12, Math.abs(c) * 2.8));
                const isPositive = c >= 0;
                return (
                  <div
                    key={idx}
                    title={`MFCC[${idx}]: ${c.toFixed(1)}`}
                    className="flex-1 flex flex-col justify-end h-full group relative"
                  >
                    <div
                      className={`w-full rounded-t-xs transition-all ${
                        isPositive ? 'bg-sky-400 group-hover:bg-sky-300' : 'bg-amber-400 group-hover:bg-amber-300'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500">
              {features.mfcc}. Coefficients 0–12 capture vocal tract resonance formants; coefficients 13–39 preserve spectral envelope harmonics.
            </p>
          </div>

          {/* Section 2: Chroma & Pitch Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-lg p-3 space-y-2">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>12-Bin Chroma Profile</span>
              </span>
              <div className="flex items-end gap-1 h-12 pt-1">
                {chromaNotes.map((note, idx) => (
                  <div key={note} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className="w-full bg-indigo-500/80 rounded-t-xs"
                      style={{ height: `${chromaWeights[idx] * 100}%` }}
                    />
                    <span className="text-[9px] font-mono text-slate-500">{note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-3 space-y-2">
              <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                <span>Prosodic Metrics</span>
              </span>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-500">Pitch (F0):</span>
                  <span className="font-medium text-slate-800">{features.pitch}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Acoustic Energy:</span>
                  <span className="font-medium text-slate-800">{features.energy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Spectral Contrast:</span>
                  <span className="font-medium text-slate-800">{features.spectralContrast}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: DistilBERT Text Embedding Space */}
          <div className="space-y-2 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Text Representation: {features.textEmbedding}
              </span>
              <span className="text-[11px] font-mono text-slate-400">768 dimensions • 6 Transformer Layers</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs text-slate-700 leading-relaxed font-mono">
              [CLS] {transcript} [SEP]
            </div>
            <p className="text-[11px] text-slate-500">
              Self-attention heads capture contextual dependencies, amplifying negative affect indicators and emotional punctuation into high-salience activations.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-md text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-colors shadow-2xs"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
