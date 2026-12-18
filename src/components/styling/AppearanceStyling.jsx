import React from 'react';
import { Palette } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';
import ColorPickerField from '../ui/ColorPickerField';
import CornerRadiusInputs from '../ui/CornerRadiusInputs';

export default function AppearanceStyling() {
  const { survey, updateStylingSection } = useSurvey();
  const { appearance } = survey.styling;

  const update = (patch) => updateStylingSection('appearance', patch);

  return (
    <Accordion
      title="1. Appearance"
      subtitle="Card background, corners, display delay & backdrop"
      icon={Palette}
      defaultOpen={true}
    >
      <ColorPickerField
        label="Background Color"
        value={appearance.backgroundColor}
        onChange={(backgroundColor) => update({ backgroundColor })}
      />

      <CornerRadiusInputs
        label="Corner Radius (px)"
        value={appearance.cornerRadius}
        onChange={(cornerRadius) => update({ cornerRadius })}
      />

      <div className="pt-1 border-t border-slate-200/70">
        <label className="block text-xs font-medium text-slate-600 mb-1.5">
          Display Delay (seconds)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            max={60}
            step={0.5}
            value={appearance.delaySeconds}
            onChange={(e) =>
              update({
                delaySeconds: Math.max(0, Number(e.target.value) || 0),
              })
            }
            className="w-28 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <span className="text-[11px] text-slate-500">
            Use "Test Delay" above the preview to simulate popup timing.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-200/70">
        <ColorPickerField
          label="Backdrop Color"
          value={appearance.backdropColor}
          onChange={(backdropColor) => update({ backdropColor })}
        />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-slate-600">
              Backdrop Opacity
            </label>
            <span className="text-xs font-semibold text-indigo-600">
              {appearance.backdropOpacity}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={appearance.backdropOpacity}
            onChange={(e) =>
              update({ backdropOpacity: Number(e.target.value) })
            }
            className="w-full accent-indigo-600 cursor-pointer mt-1.5"
          />
        </div>
      </div>
    </Accordion>
  );
}
