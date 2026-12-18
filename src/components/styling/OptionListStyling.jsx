import React from 'react';
import { ListChecks } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import { OPTION_LAYOUTS } from '../../constants/defaultSurveyState';
import Accordion from '../ui/Accordion';

export default function OptionListStyling() {
  const { survey, updateStylingSection } = useSurvey();
  const { optionList } = survey.styling;

  const update = (patch) => updateStylingSection('optionList', patch);

  return (
    <Accordion
      title="4. Option List Style"
      subtitle="Layout mode, dimensions, spacing & corner radius"
      icon={ListChecks}
    >
      <div>
        <label className="block text-xs font-medium text-slate-600 mb-2">
          Option Layout
        </label>
        <div className="grid grid-cols-2 gap-2">
          {OPTION_LAYOUTS.map((mode) => {
            const active = optionList.layout === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => update({ layout: mode.id })}
                className={`rounded-lg border p-2.5 text-left transition-all ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="text-xs font-semibold text-slate-800">
                  {mode.label}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {mode.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-200/70">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Option Height (px)
          </label>
          <input
            type="number"
            min={28}
            max={120}
            value={optionList.optionHeight}
            onChange={(e) =>
              update({
                optionHeight: Math.max(28, Number(e.target.value) || 40),
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Corner Radius (px)
          </label>
          <input
            type="number"
            min={0}
            max={50}
            value={optionList.cornerRadius}
            onChange={(e) =>
              update({
                cornerRadius: Math.max(0, Number(e.target.value) || 0),
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Bullet Spacing (px)
          </label>
          <input
            type="number"
            min={0}
            max={40}
            value={optionList.bulletSpacing}
            onChange={(e) =>
              update({
                bulletSpacing: Math.max(0, Number(e.target.value) || 0),
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Option Spacing (px)
          </label>
          <input
            type="number"
            min={0}
            max={40}
            value={optionList.optionSpacing}
            onChange={(e) =>
              update({
                optionSpacing: Math.max(0, Number(e.target.value) || 0),
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </Accordion>
  );
}
