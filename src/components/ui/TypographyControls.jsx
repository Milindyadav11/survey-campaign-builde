import React from 'react';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from 'lucide-react';
import { FONT_OPTIONS, FONT_WEIGHT_OPTIONS } from '../../constants/defaultSurveyState';
import ColorPickerField from './ColorPickerField';
import SpacingInputs from './SpacingInputs';

export default function TypographyControls({
  value,
  onChange,
  showColor = true,
  colorLabel = 'Text Color',
  showWeight = true,
  showMargins = true,
}) {
  const update = (patch) => onChange({ ...value, ...patch });

  const handleToggleBold = () => {
    const nextBold = !value.bold;
    if (showWeight) {
      update({
        bold: nextBold,
        fontWeight: nextBold ? '700' : '400',
      });
    } else {
      update({ bold: nextBold });
    }
  };

  const handleWeightChange = (newWeight) => {
    update({
      fontWeight: newWeight,
      bold: Number(newWeight) >= 700,
    });
  };

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {showColor && (
          <ColorPickerField
            label={colorLabel}
            value={value.color}
            onChange={(color) => update({ color })}
          />
        )}

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Font Family
          </label>
          <select
            value={value.fontFamily}
            onChange={(e) => update({ fontFamily: e.target.value })}
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {FONT_OPTIONS.map((font) => (
              <option key={font.label} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Font Size (px)
          </label>
          <input
            type="number"
            min={8}
            max={48}
            value={value.fontSize}
            onChange={(e) =>
              update({ fontSize: Math.max(8, Number(e.target.value) || 12) })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {showWeight && (
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Font Weight
            </label>
            <select
              value={value.fontWeight || '400'}
              onChange={(e) => handleWeightChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {FONT_WEIGHT_OPTIONS.map((w) => (
                <option key={w.value} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Font Style
          </label>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={handleToggleBold}
              title="Bold"
              className={`rounded-md p-1.5 transition-colors ${
                value.bold
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Bold className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => update({ italic: !value.italic })}
              title="Italic"
              className={`rounded-md p-1.5 transition-colors ${
                value.italic
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Italic className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => update({ underline: !value.underline })}
              title="Underline"
              className={`rounded-md p-1.5 transition-colors ${
                value.underline
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Underline className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Alignment
          </label>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            {[
              { id: 'left', icon: AlignLeft, label: 'Left' },
              { id: 'center', icon: AlignCenter, label: 'Center' },
              { id: 'right', icon: AlignRight, label: 'Right' },
            ].map(({ id, icon: AlignIcon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => update({ alignment: id })}
                title={label}
                className={`rounded-md p-1.5 transition-colors ${
                  value.alignment === id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <AlignIcon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {showMargins && (
        <SpacingInputs
          label="Margins (px)"
          value={value.margins}
          onChange={(margins) => update({ margins })}
        />
      )}
    </div>
  );
}
