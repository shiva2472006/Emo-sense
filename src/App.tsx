/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header, ActiveTab } from './components/Header';
import { MultimodalDetection } from './components/MultimodalDetection';
import { EvaluationDashboard } from './components/EvaluationDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('detection');

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Top Navigation Bar Matching Figure 4.1 & 4.2 */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'detection' ? (
          <MultimodalDetection />
        ) : (
          <EvaluationDashboard />
        )}
      </main>

      {/* Subtle Academic Footer */}
      <footer className="border-t border-slate-200/80 bg-white/60 py-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">EmoSense</span>
            <span>·</span>
            <span>Multimodal Emotion Recognition Architecture</span>
            <span>·</span>
            <span className="font-mono text-[11px]">1D-CNN (Acoustic) + DistilBERT (Lexical)</span>
          </div>
          <div className="text-[11px] text-slate-400">
            Figure 4.1 & 4.2 Benchmark Implementation
          </div>
        </div>
      </footer>
    </div>
  );
}
