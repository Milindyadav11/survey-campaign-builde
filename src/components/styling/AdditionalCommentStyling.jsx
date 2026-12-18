import React from 'react';
import { MessageSquare } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';
import ColorPickerField from '../ui/ColorPickerField';
import TypographyControls from '../ui/TypographyControls';

export default function AdditionalCommentStyling() {
  const { survey, updateStylingSection } = useSurvey();
  const value = survey.styling.additionalComment;

  const update = (patch) => updateStylingSection('additionalComment', patch);

  return (
    <Accordion
      title="7. Additional Comment Styling"
      subtitle="Comment box border, colors, font & alignment"
      icon={MessageSquare}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ColorPickerField
          label="Border Color"
          value={value.borderColor}
          onChange={(borderColor) => update({ borderColor })}
        />
        <ColorPickerField
          label="Background Color"
          value={value.backgroundColor}
          onChange={(backgroundColor) => update({ backgroundColor })}
        />
        <ColorPickerField
          label="Text Color"
          value={value.textColor}
          onChange={(textColor) => update({ textColor })}
        />
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Border Width (px)
          </label>
          <input
            type="number"
            min={0}
            max={10}
            value={value.borderWidth}
            onChange={(e) =>
              update({ borderWidth: Math.max(0, Number(e.target.value) || 0) })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/70">
        <TypographyControls
          value={{ ...value, color: value.textColor }}
          onChange={(updated) => {
            const { color, ...rest } = updated;
            update(rest);
          }}
          showColor={false}
          showWeight={true}
          showMargins={false}
        />
      </div>
    </Accordion>
  );
}
