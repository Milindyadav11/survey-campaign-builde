import React from 'react';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from 'lucide-react';
import { FONT_OPTIONS } from '../../constants/defaultSurveyState';
import ColorPickerField from '../ui/ColorPickerField';
import CornerRadiusInputs from '../ui/CornerRadiusInputs';
import SpacingInputs from '../ui/SpacingInputs';
import ToggleSwitch from '../ui/ToggleSwitch';

export default function ButtonStylingSection({ value, onChange }) {
  const update = (patch) => onChange({ ...value, ...patch });

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <ToggleSwitch
          checked={value.fullWidth}
          onChange={(fullWidth) => update({ fullWidth })}
          label="Occupy Full Width"
          description="Stretch button across 100% of modal container width"
          size="sm"
        />
      </div>

      {/* Colors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <ColorPickerField
          label="Background"
          value={value.backgroundColor}
          onChange={(backgroundColor) => update({ backgroundColor })}
        />
        <ColorPickerField
          label="Text Color"
          value={value.textColor}
          onChange={(textColor) => update({ textColor })}
        />
        <ColorPickerField
          label="Border Color"
          value={value.borderColor}
          onChange={(borderColor) => update({ borderColor })}
        />
      </div>

      {/* Font & Size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Font Size (px)
          </label>
          <input
            type="number"
            min={10}
            max={32}
            value={value.fontSize}
            onChange={(e) =>
              update({ fontSize: Math.max(10, Number(e.target.value) || 14) })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Font Style & Alignment */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Font Style
          </label>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => update({ bold: !value.bold })}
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

      {/* Dimensions & Border Width */}
      <div className="grid grid-cols-3 gap-2.5">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Height (px)
          </label>
          <input
            type="number"
            min={28}
            max={96}
            value={value.height}
            onChange={(e) =>
              update({ height: Math.max(28, Number(e.target.value) || 40) })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Width (px)
          </label>
          <input
            type="number"
            min={60}
            max={340}
            disabled={value.fullWidth}
            value={value.width}
            onChange={(e) =>
              update({ width: Math.max(60, Number(e.target.value) || 140) })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Border (px)
          </label>
          <input
            type="number"
            min={0}
            max={10}
            value={value.borderWidth}
            onChange={(e) =>
              update({
                borderWidth: Math.max(0, Number(e.target.value) || 0),
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <CornerRadiusInputs
        label="Corner Radius (px)"
        value={value.cornerRadius}
        onChange={(cornerRadius) => update({ cornerRadius })}
      />

      <SpacingInputs
        label="Margins (px)"
        value={value.margins}
        onChange={(margins) => update({ margins })}
      />
    </div>
  );
}
