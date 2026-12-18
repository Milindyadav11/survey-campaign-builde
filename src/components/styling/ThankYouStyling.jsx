import React from 'react';
import { Award } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';
import TypographyControls from '../ui/TypographyControls';
import SpacingInputs from '../ui/SpacingInputs';
import ButtonStylingSection from './ButtonStylingSection';

export default function ThankYouStyling() {
  const { survey, updateThankYouStyling } = useSurvey();
  const { thankYou } = survey.styling;

  return (
    <Accordion
      title="10. Thank You Page Styling"
      subtitle="Title, subtitle, media dimensions & Thank You CTA"
      icon={Award}
    >
      <div className="space-y-5">
        {/* Title Styling */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Thank You Title
          </h4>
          <TypographyControls
            value={thankYou.title}
            onChange={(updated) => updateThankYouStyling('title', updated)}
            showColor={true}
            colorLabel="Color"
            showWeight={true}
            showMargins={true}
          />
        </div>

        {/* Subtitle Styling */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Thank You Subtitle
          </h4>
          <TypographyControls
            value={thankYou.subtitle}
            onChange={(updated) => updateThankYouStyling('subtitle', updated)}
            showColor={true}
            colorLabel="Color"
            showWeight={true}
            showMargins={true}
          />
        </div>

        {/* Image / Media Styling */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Image / Media Styling
          </h4>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Width ({thankYou.media.widthUnit})
              </label>
              <div className="flex rounded-lg border border-slate-200 bg-white overflow-hidden focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
                <input
                  type="number"
                  min={20}
                  max={thankYou.media.widthUnit === '%' ? 100 : 320}
                  value={thankYou.media.width}
                  onChange={(e) =>
                    updateThankYouStyling('media', {
                      width: Math.max(10, Number(e.target.value) || 80),
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none"
                />
                <select
                  value={thankYou.media.widthUnit}
                  onChange={(e) =>
                    updateThankYouStyling('media', {
                      widthUnit: e.target.value,
                      width: e.target.value === '%' ? 60 : 112,
                    })
                  }
                  className="border-l border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-600 focus:outline-none"
                >
                  <option value="px">px</option>
                  <option value="%">%</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Height (px)
              </label>
              <input
                type="number"
                min={20}
                max={320}
                value={thankYou.media.height}
                onChange={(e) =>
                  updateThankYouStyling('media', {
                    height: Math.max(20, Number(e.target.value) || 80),
                  })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <SpacingInputs
            label="Media Margins (px)"
            value={thankYou.media.margins}
            onChange={(margins) => updateThankYouStyling('media', { margins })}
          />
        </div>

        {/* Thank You Button Styling */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Thank You Button Styling
          </h4>
          <ButtonStylingSection
            value={thankYou.button}
            onChange={(updated) => updateThankYouStyling('button', updated)}
          />
        </div>
      </div>
    </Accordion>
  );
}
