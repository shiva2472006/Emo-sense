import React from 'react';
import { Sparkles, BarChart3, Radio } from 'lucide-react';

export type ActiveTab = 'detection' | 'evaluation';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  return (
    <header className="bg-[#1e293b] text-white border-b border-slate-700/60 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 gap-3">
          {/* Brand Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                EmoSense
              </span>
              <span className="mx-2.5 text-slate-400 font-light text-base">|</span>
              <span className="text-sm sm:text-base font-normal text-slate-200">
                {activeTab === 'detection'
                  ? 'Multimodal Emotion Detection'
                  : 'Model Evaluation Dashboard'}
              </span>
            </div>
          </div>

          {/* Navigation & Metadata */}
          <div className="flex items-center justify-between sm:justify-end gap-4">
            {/* View Switcher Tabs */}
            <div className="flex items-center p-0.5 bg-slate-900/60 rounded-lg border border-slate-700/80">
              <button
                type="button"
                onClick={() => onTabChange('detection')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'detection'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>Detection</span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('evaluation')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  activeTab === 'evaluation'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Evaluation</span>
              </button>
            </div>

            {/* Right Subtitle Text Matching Screenshots */}
            <div className="hidden md:block text-xs text-slate-300 font-mono">
              {activeTab === 'detection' ? (
                <span>Speech + Text • Late-Fusion Model • v1.0</span>
              ) : (
                <span>Datasets: RAVDESS • IEMOCAP • 7 emotion classes</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
