import React, { useState } from 'react';
import { XCircle, Upload, Trash2 } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import { CROSS_STYLES } from '../../constants/defaultSurveyState';
import Accordion from '../ui/Accordion';
import ToggleSwitch from '../ui/ToggleSwitch';
import ColorPickerField from '../ui/ColorPickerField';
import SpacingInputs from '../ui/SpacingInputs';
import CrossIconRenderer from '../preview/CrossIconRenderer';

export default function CrossButtonStyling() {
  const { survey, updateStylingSection } = useSurvey();
  const value = survey.styling.crossButton;
  const [uploadError, setUploadError] = useState('');

  const update = (patch) => updateStylingSection('crossButton', patch);

  const handleIconUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');

    const isAllowed = /\.(svg|png|jpe?g|gif|webp)$/i.test(file.name);
    if (!isAllowed) {
      setUploadError('Please upload an SVG, PNG, JPG, GIF, or WebP icon.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      update({
        customIcon: reader.result,
        customIconName: file.name,
      });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <Accordion
      title="9. Cross Button Styling"
      subtitle="Close button visibility, SVG preset, custom icon & sizing"
      badge={value.enabled ? 'Visible' : 'Hidden'}
      icon={XCircle}
    >
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <ToggleSwitch
          checked={value.enabled}
          onChange={(enabled) => update({ enabled })}
          label="Enable Cross (Close) Button"
          description="Allow users to dismiss the survey modal"
        />
      </div>

      {value.enabled && (
        <div className="space-y-4">
          {/* Predefined SVG Styles */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-2">
              Predefined Cross Button Style
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CROSS_STYLES.map((preset) => {
                const isActive = !value.customIcon && value.style === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      update({
                        style: preset.id,
                        customIcon: null,
                        customIconName: '',
                      })
                    }
                    className={`flex flex-col items-center justify-center gap-2 rounded-lg border p-2.5 transition-all ${
                      isActive
                        ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <CrossIconRenderer
                      config={{
                        ...value,
                        style: preset.id,
                        customIcon: null,
                        size: 24,
                      }}
                    />
                    <span className="text-[11px] font-medium text-slate-700">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload Custom Icon */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Upload Custom Cross Icon (Image / SVG)
            </label>
            {value.customIcon ? (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={value.customIcon}
                    alt="Custom close icon"
                    className="h-7 w-7 rounded object-contain border border-slate-100 bg-slate-50 p-0.5 shrink-0"
                  />
                  <span className="text-xs font-medium text-slate-700 truncate">
                    {value.customIconName || 'custom-icon'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    update({ customIcon: null, customIconName: '' })
                  }
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  title="Remove custom icon"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <label className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2.5 text-xs font-medium text-slate-600 cursor-pointer hover:border-indigo-400 hover:text-indigo-600 transition-colors">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload SVG / PNG / JPG</span>
                <input
                  type="file"
                  accept=".svg,.png,.jpg,.jpeg,.gif,.webp,image/*"
                  onChange={handleIconUpload}
                  className="hidden"
                />
              </label>
            )}
            {uploadError && (
              <p className="mt-1 text-[11px] font-medium text-rose-600">
                {uploadError}
              </p>
            )}
          </div>

          {/* Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <ColorPickerField
              label="Cross Color"
              value={value.crossColor}
              onChange={(crossColor) => update({ crossColor })}
            />
            <ColorPickerField
              label="Fill Color"
              value={value.fillColor}
              onChange={(fillColor) => update({ fillColor })}
            />
            <ColorPickerField
              label="Stroke Color"
              value={value.strokeColor}
              onChange={(strokeColor) => update({ strokeColor })}
            />
          </div>

          {/* Size */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Size (px)
            </label>
            <input
              type="number"
              min={16}
              max={64}
              value={value.size}
              onChange={(e) =>
                update({ size: Math.max(16, Number(e.target.value) || 24) })
              }
              className="w-28 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <SpacingInputs
            label="Margins (px)"
            value={value.margins}
            onChange={(margins) => update({ margins })}
          />
        </div>
      )}
    </Accordion>
  );
}
