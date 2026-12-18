import React, { useState } from 'react';
import { Sparkles, Upload, Trash2, Eye, CheckCircle2 } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import { REDIRECT_OPTIONS } from '../../constants/defaultSurveyState';
import Accordion from '../ui/Accordion';
import ToggleSwitch from '../ui/ToggleSwitch';

// Lightweight valid Lottie JSON animation (animated checkmark pulse) for instant testing
const SAMPLE_LOTTIE_DATA = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 120,
  h: 120,
  nm: 'SuccessPulse',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Circle',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [60, 60, 100] },
            { t: 20, s: [105, 105, 100] },
            { t: 35, s: [95, 95, 100] },
            { t: 60, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [88, 88] },
          nm: 'Ellipse',
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.31, 0.275, 0.898, 1] },
          o: { a: 0, k: 15 },
          nm: 'Fill',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.31, 0.275, 0.898, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          nm: 'Stroke',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Check',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [0, 0, 100] },
            { t: 18, s: [110, 110, 100] },
            { t: 30, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'sh',
          ks: {
            a: 0,
            k: {
              i: [
                [0, 0],
                [0, 0],
                [0, 0],
              ],
              o: [
                [0, 0],
                [0, 0],
                [0, 0],
              ],
              v: [
                [-18, 2],
                [-5, 15],
                [20, -14],
              ],
              c: false,
            },
          },
          nm: 'Path',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.31, 0.275, 0.898, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 7 },
          lc: 2,
          lj: 2,
          nm: 'Stroke',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

export default function ThankYouSection() {
  const { survey, previewPage, setPreviewPage, updateThankYouContent } =
    useSurvey();
  const { thankYou } = survey.content;
  const [uploadError, setUploadError] = useState('');

  const handleMediaUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');

    const fileName = file.name.toLowerCase();
    const isLottie =
      fileName.endsWith('.json') || file.type === 'application/json';
    const isImage = /\.(png|jpe?g|gif)$/i.test(fileName);

    if (!isLottie && !isImage) {
      setUploadError(
        'Unsupported file format. Please upload PNG, JPG, JPEG, GIF, or Lottie (.json).'
      );
      return;
    }

    const reader = new FileReader();
    if (isLottie) {
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== 'object' || !parsed.layers) {
            setUploadError('Invalid Lottie JSON file (missing animation layers).');
            return;
          }
          updateThankYouContent({
            media: { type: 'lottie', name: file.name, data: parsed },
          });
        } catch {
          setUploadError('Could not parse JSON file. Please upload a valid Lottie JSON.');
        }
      };
      reader.readAsText(file);
    } else {
      reader.onload = () => {
        updateThankYouContent({
          media: { type: 'image', name: file.name, data: reader.result },
        });
      };
      reader.readAsDataURL(file);
    }

    event.target.value = '';
  };

  return (
    <Accordion
      title="C. Thank You Page"
      subtitle="Optional completion screen with media & redirect"
      badge={thankYou.enabled ? 'Enabled' : 'Disabled'}
      icon={Sparkles}
      defaultOpen={true}
      headerRight={
        thankYou.enabled ? (
          <button
            type="button"
            onClick={() => setPreviewPage('thankYou')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
              previewPage === 'thankYou'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
            }`}
          >
            <Eye className="h-3 w-3" />
            {previewPage === 'thankYou' ? 'Previewing' : 'Preview'}
          </button>
        ) : null
      }
    >
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <ToggleSwitch
          checked={thankYou.enabled}
          onChange={(enabled) => updateThankYouContent({ enabled })}
          label="Enable Thank You Page"
          description="Display a confirmation screen after the last question"
        />
      </div>

      {thankYou.enabled && (
        <div className="space-y-3.5">
          {/* Upload Media */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Upload Media (PNG, JPG, JPEG, GIF, Lottie .json)
              </label>
              {!thankYou.media && (
                <button
                  type="button"
                  onClick={() =>
                    updateThankYouContent({
                      media: {
                        type: 'lottie',
                        name: 'sample-success.json',
                        data: SAMPLE_LOTTIE_DATA,
                      },
                    })
                  }
                  className="text-[11px] font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Load sample Lottie
                </button>
              )}
            </div>

            {thankYou.media ? (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {thankYou.media.type === 'image' ? (
                    <img
                      src={thankYou.media.data}
                      alt={thankYou.media.name}
                      className="h-10 w-10 rounded-md object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-800 truncate">
                      {thankYou.media.name}
                    </p>
                    <p className="text-[11px] text-slate-500 uppercase">
                      {thankYou.media.type === 'lottie'
                        ? 'Lottie Animation'
                        : 'Image / GIF'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateThankYouContent({ media: null })}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  title="Remove media"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-slate-200 bg-white px-4 py-4 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-colors">
                <Upload className="h-5 w-5 text-slate-400" />
                <span className="text-xs font-medium text-slate-700">
                  Click to upload image, GIF, or Lottie JSON
                </span>
                <span className="text-[11px] text-slate-400">
                  PNG, JPG, JPEG, GIF, .JSON
                </span>
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.gif,.json,application/json,image/png,image/jpeg,image/gif"
                  onChange={handleMediaUpload}
                  className="hidden"
                />
              </label>
            )}

            {uploadError && (
              <p className="mt-1.5 text-[11px] font-medium text-rose-600">
                {uploadError}
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Thank You Title
            </label>
            <input
              type="text"
              value={thankYou.title}
              onChange={(e) => updateThankYouContent({ title: e.target.value })}
              placeholder="Thank you for your feedback!"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Subtitle */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Thank You Subtitle / Description
            </label>
            <textarea
              rows={2}
              value={thankYou.subtitle}
              onChange={(e) =>
                updateThankYouContent({ subtitle: e.target.value })
              }
              placeholder="Enter description..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* CTA Button & Redirect */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-200/70">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                CTA Button Text
              </label>
              <input
                type="text"
                value={thankYou.ctaText}
                onChange={(e) =>
                  updateThankYouContent({ ctaText: e.target.value })
                }
                placeholder="Done"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Redirect Action
              </label>
              <select
                value={thankYou.redirectType}
                onChange={(e) =>
                  updateThankYouContent({ redirectType: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {REDIRECT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {thankYou.redirectType === 'url' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                External Redirect URL
              </label>
              <input
                type="url"
                value={thankYou.redirectUrl}
                onChange={(e) =>
                  updateThankYouContent({ redirectUrl: e.target.value })
                }
                placeholder="https://example.com"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          )}
        </div>
      )}
    </Accordion>
  );
}
