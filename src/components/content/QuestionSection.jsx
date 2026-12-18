import React from 'react';
import {
  HelpCircle,
  Plus,
  Trash2,
  GitBranch,
  Eye,
  MessageSquarePlus,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';
import ToggleSwitch from '../ui/ToggleSwitch';

export default function QuestionSection({ question, index, totalQuestions }) {
  const {
    survey,
    previewPage,
    setPreviewPage,
    updateQuestion,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
    addLogicRule,
    updateLogicRule,
    deleteLogicRule,
  } = useSurvey();

  const canDeleteOption = question.options.length > 2;
  const isCurrentlyPreviewed = previewPage === index;

  return (
    <Accordion
      title={`Question ${index + 1}`}
      subtitle={question.title || 'Untitled question'}
      badge={`${question.options.length} options`}
      icon={HelpCircle}
      defaultOpen={index === 0}
      headerRight={
        <button
          type="button"
          onClick={() => setPreviewPage(index)}
          title="Jump mobile preview to this question"
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
            isCurrentlyPreviewed
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
          }`}
        >
          <Eye className="h-3 w-3" />
          {isCurrentlyPreviewed ? 'Previewing' : 'Preview'}
        </button>
      }
    >
      {/* Title & Subtitle */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Title
          </label>
          <input
            type="text"
            value={question.title}
            onChange={(e) => updateQuestion(index, { title: e.target.value })}
            placeholder="Enter question title..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Subtitle / Description
          </label>
          <textarea
            rows={2}
            value={question.subtitle}
            onChange={(e) =>
              updateQuestion(index, { subtitle: e.target.value })
            }
            placeholder="Enter optional question description..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
          />
        </div>
      </div>

      {/* Options */}
      <div className="space-y-2.5 pt-1 border-t border-slate-200/70">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-700">
              Options
            </span>
            <span className="ml-1.5 text-[11px] text-slate-400">
              (Min 2 required)
            </span>
          </div>
          <button
            type="button"
            onClick={() => addQuestionOption(index)}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Option
          </button>
        </div>

        <div className="space-y-2">
          {question.options.map((opt, optIdx) => (
            <div key={opt.id} className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-200/70 text-[11px] font-semibold text-slate-600">
                {optIdx + 1}
              </span>
              <input
                type="text"
                value={opt.text}
                onChange={(e) =>
                  updateQuestionOption(index, opt.id, e.target.value)
                }
                placeholder={`Option ${optIdx + 1}`}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => deleteQuestionOption(index, opt.id)}
                disabled={!canDeleteOption}
                title={
                  canDeleteOption
                    ? 'Delete option'
                    : 'Minimum 2 options required'
                }
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Comments Toggle */}
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <div className="flex items-center gap-2 mb-1">
          <MessageSquarePlus className="h-3.5 w-3.5 text-indigo-600" />
          <span className="text-xs font-semibold text-slate-700">
            Additional Comments
          </span>
        </div>
        <ToggleSwitch
          checked={question.enableComments}
          onChange={(val) => updateQuestion(index, { enableComments: val })}
          description="Show an open-ended comment input field below options"
          size="sm"
        />
      </div>

      {/* Conditional Logic */}
      <div className="space-y-2.5 pt-1 border-t border-slate-200/70">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5 text-indigo-600" />
            <span className="text-xs font-semibold text-slate-700">
              Conditional Logic
            </span>
          </div>
          <button
            type="button"
            onClick={() => addLogicRule(index)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Condition
          </button>
        </div>

        {question.logic.length === 0 ? (
          <p className="text-[11px] text-slate-500 rounded-lg border border-dashed border-slate-200 bg-white/60 px-3 py-2">
            No conditions set. Clicking CTA proceeds sequentially to the next page.
          </p>
        ) : (
          <div className="space-y-2">
            {question.logic.map((rule) => (
              <div
                key={rule.id}
                className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                    If Option Selected
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteLogicRule(index, rule.id)}
                    className="text-slate-400 hover:text-rose-600 transition-colors"
                    title="Remove condition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-medium text-slate-500 mb-1">
                      When user picks
                    </label>
                    <select
                      value={rule.optionId}
                      onChange={(e) =>
                        updateLogicRule(index, rule.id, {
                          optionId: e.target.value,
                        })
                      }
                      className="w-full rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
                    >
                      {question.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.text || 'Untitled option'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-medium text-slate-500 mb-1">
                      Then redirect to
                    </label>
                    <select
                      value={rule.target}
                      onChange={(e) =>
                        updateLogicRule(index, rule.id, {
                          target: e.target.value,
                        })
                      }
                      className="w-full rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
                    >
                      {Array.from({ length: totalQuestions }, (_, qIdx) => (
                        <option
                          key={qIdx}
                          value={`page:${qIdx}`}
                          disabled={qIdx === index}
                        >
                          Question {qIdx + 1}
                          {qIdx === index ? ' (Current)' : ''}
                        </option>
                      ))}
                      {survey.content.thankYou.enabled && (
                        <option value="thankYou">Thank You Page</option>
                      )}
                      <option value="close">Close Survey Modal</option>
                      <option value="url">External URL</option>
                    </select>
                  </div>
                </div>

                {rule.target === 'url' && (
                  <input
                    type="url"
                    value={rule.externalUrl || ''}
                    onChange={(e) =>
                      updateLogicRule(index, rule.id, {
                        externalUrl: e.target.value,
                      })
                    }
                    placeholder="https://example.com"
                    className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit / CTA Button Text */}
      <div className="pt-1 border-t border-slate-200/70">
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Submit / CTA Button Text
        </label>
        <input
          type="text"
          value={question.ctaText}
          onChange={(e) => updateQuestion(index, { ctaText: e.target.value })}
          placeholder="Next"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </Accordion>
  );
}
