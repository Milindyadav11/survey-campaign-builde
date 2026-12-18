import React from 'react';
import {
  FileText,
  Paintbrush,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SurveyProvider, useSurvey } from './context/SurveyContext';
import ContentTab from './components/content/ContentTab';
import StylingTab from './components/styling/StylingTab';
import MobilePreview from './components/preview/MobilePreview';

function BuilderWorkspace() {
  const { activeTab, setActiveTab, resetToDefaults } = useSurvey();

  return (
    <div className="min-h-screen bg-slate-100/80 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                Survey Campaign Builder
              </h1>
              <p className="text-xs text-slate-500">
                Configure content &amp; styling with instant mobile preview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              <Zap className="h-3 w-3 fill-emerald-500 text-emerald-600" />
              Live Sync Active
            </span>

            <button
              type="button"
              onClick={resetToDefaults}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
          </div>
        </div>
      </header>

      {/* Main Split-Screen Layout */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Side: Configuration Panel */}
          <section className="lg:col-span-7 flex flex-col">
            {/* Navigation Tabs */}
            <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setActiveTab('content')}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  activeTab === 'content'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <FileText className="h-4 w-4" />
                1. Content
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('styling')}
                className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                  activeTab === 'styling'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Paintbrush className="h-4 w-4" />
                2. Styling
              </button>
            </div>

            {/* Active Tab Panel */}
            <div>{activeTab === 'content' ? <ContentTab /> : <StylingTab />}</div>
          </section>

          {/* Right Side: Sticky Live Mobile Preview */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 flex justify-center">
            <MobilePreview />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SurveyProvider>
      <BuilderWorkspace />
    </SurveyProvider>
  );
}
