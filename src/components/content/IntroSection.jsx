import React from 'react';
import { Layers, Minus, Plus } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';

export default function IntroSection() {
  const { survey, setPageCount } = useSurvey();
  const { pageCount } = survey.content;

  return (
    <Accordion
      title="A. Introduction Page"
      subtitle="Configure overall survey structure and total question pages"
      badge={`${pageCount} ${pageCount === 1 ? 'Page' : 'Pages'}`}
      icon={Layers}
      defaultOpen={true}
    >
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
          <div>
            <label
              htmlFor="survey-page-count"
              className="block text-xs font-semibold text-slate-800"
            >
              Number of Survey Pages
            </label>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Each page represents one question (minimum 1 page).
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setPageCount(pageCount - 1)}
              disabled={pageCount <= 1}
              aria-label="Decrease survey pages"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <input
              id="survey-page-count"
              type="number"
              min={1}
              max={20}
              value={pageCount}
              onChange={(e) => setPageCount(e.target.value)}
              className="h-8 w-14 rounded-lg border border-slate-200 bg-white text-center text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={() => setPageCount(pageCount + 1)}
              disabled={pageCount >= 20}
              aria-label="Increase survey pages"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
          <span className="font-medium text-slate-600">Active Flow:</span>
          {Array.from({ length: pageCount }, (_, i) => (
            <span
              key={i}
              className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700"
            >
              Q{i + 1}
            </span>
          ))}
          {survey.content.thankYou.enabled && (
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
              Thank You
            </span>
          )}
        </div>
      </div>
    </Accordion>
  );
}
