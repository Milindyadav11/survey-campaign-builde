import React, { useState, useEffect, useRef } from 'react';
import {
  Clock,
  RotateCcw,
  Wifi,
  Battery,
  Signal,
  ExternalLink,
  Smartphone,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import { hexToRgba } from '../../utils/styleHelpers';
import SurveyModalCard from './SurveyModalCard';

export default function MobilePreview() {
  const { survey, previewPage, setPreviewPage } = useSurvey();
  const { content, styling } = survey;

  const [isModalOpen, setIsModalOpen] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [comments, setComments] = useState({});
  const [statusToast, setStatusToast] = useState(null);
  const [delayRemaining, setDelayRemaining] = useState(null);

  const delayTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (delayTimerRef.current) clearInterval(delayTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message, url = null) => {
    setStatusToast({ message, url });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setStatusToast(null);
    }, 4000);
  };

  const handleSelectOption = (questionId, optionId, isMulti) => {
    setSelectedAnswers((prev) => {
      const current = prev[questionId] || [];
      if (isMulti) {
        const exists = current.includes(optionId);
        return {
          ...prev,
          [questionId]: exists
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      }
      return {
        ...prev,
        [questionId]: [optionId],
      };
    });
  };

  const handleCommentChange = (questionId, value) => {
    setComments((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleQuestionCta = (question) => {
    const chosenIds = selectedAnswers[question.id] || [];
    const matchedRule = question.logic.find((rule) =>
      chosenIds.includes(rule.optionId)
    );

    if (matchedRule) {
      if (matchedRule.target.startsWith('page:')) {
        const targetIdx = Number(matchedRule.target.split(':')[1]);
        if (!Number.isNaN(targetIdx) && content.questions[targetIdx]) {
          setPreviewPage(targetIdx);
          showToast(`Logic triggered: Jumped to Question ${targetIdx + 1}`);
          return;
        }
      } else if (matchedRule.target === 'thankYou') {
        if (content.thankYou.enabled) {
          setPreviewPage('thankYou');
          showToast('Logic triggered: Redirected to Thank You Page');
          return;
        }
      } else if (matchedRule.target === 'close') {
        setIsModalOpen(false);
        showToast('Logic triggered: Survey closed');
        return;
      } else if (matchedRule.target === 'url') {
        showToast(
          `Logic triggered: Redirecting to ${matchedRule.externalUrl || 'URL'}`,
          matchedRule.externalUrl
        );
        return;
      }
    }

    // Default sequential flow
    const nextIdx = Number(previewPage) + 1;
    if (nextIdx < content.questions.length) {
      setPreviewPage(nextIdx);
    } else if (content.thankYou.enabled) {
      setPreviewPage('thankYou');
    } else {
      setIsModalOpen(false);
      showToast('Survey completed!');
    }
  };

  const handleThankYouCta = () => {
    const { redirectType, redirectUrl } = content.thankYou;
    if (redirectType === 'restart') {
      setSelectedAnswers({});
      setComments({});
      setPreviewPage(0);
      showToast('Survey restarted');
    } else if (redirectType === 'url') {
      showToast(
        `Redirecting to ${redirectUrl || 'External URL'}`,
        redirectUrl
      );
    } else {
      setIsModalOpen(false);
      showToast('Survey modal closed');
    }
  };

  const handleTestDelay = () => {
    if (delayTimerRef.current) clearInterval(delayTimerRef.current);

    const delayMs = Math.round(
      Math.max(0, Number(styling.appearance.delaySeconds) || 0) * 1000
    );

    if (delayMs === 0) {
      setIsModalOpen(false);
      setTimeout(() => setIsModalOpen(true), 120);
      return;
    }

    setIsModalOpen(false);
    const start = Date.now();
    setDelayRemaining((delayMs / 1000).toFixed(1));

    delayTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const left = Math.max(0, delayMs - elapsed);
      if (left <= 0) {
        clearInterval(delayTimerRef.current);
        delayTimerRef.current = null;
        setDelayRemaining(null);
        setIsModalOpen(true);
      } else {
        setDelayRemaining((left / 1000).toFixed(1));
      }
    }, 100);
  };

  const handleResetPreview = () => {
    if (delayTimerRef.current) {
      clearInterval(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    setDelayRemaining(null);
    setSelectedAnswers({});
    setComments({});
    setPreviewPage(0);
    setIsModalOpen(true);
    setStatusToast(null);
  };

  const backdropRgba = hexToRgba(
    styling.appearance.backdropColor,
    styling.appearance.backdropOpacity
  );

  return (
    <div className="flex flex-col items-center w-full">
      {/* Preview Controls & Page Switcher */}
      <div className="w-full max-w-[400px] mb-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Smartphone className="h-4 w-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-800">
              Live Mobile Preview
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleTestDelay}
              title="Simulate appearance display delay"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-colors"
            >
              <Clock className="h-3 w-3" />
              Test Delay ({styling.appearance.delaySeconds}s)
            </button>
            <button
              type="button"
              onClick={handleResetPreview}
              title="Reset preview selections & reopen"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {/* Page Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {content.questions.map((q, idx) => {
            const active = previewPage === idx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setIsModalOpen(true);
                  setPreviewPage(idx);
                }}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Q{idx + 1}
              </button>
            );
          })}
          {content.thankYou.enabled && (
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(true);
                setPreviewPage('thankYou');
              }}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                previewPage === 'thankYou'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              Thank You
            </button>
          )}
        </div>
      </div>

      {/* Phone Frame */}
      <div className="relative w-[360px] h-[710px] rounded-[46px] border-[10px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden select-none">
        {/* Top Speaker / Dynamic Island */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 h-5 w-24 rounded-full bg-slate-950 flex items-center justify-end pr-2">
          <span className="h-2 w-2 rounded-full bg-slate-800 border border-slate-700" />
        </div>

        {/* Phone Screen */}
        <div className="relative h-full w-full rounded-[36px] bg-slate-100 overflow-hidden flex flex-col">
          {/* Status Bar */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-slate-800 bg-white/80 backdrop-blur-sm">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <Battery className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Simulated Host App Content Underneath Backdrop */}
          <div className="flex-1 p-4 space-y-3 overflow-hidden bg-gradient-to-b from-white to-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="h-2 w-16 rounded bg-slate-100 mt-1.5" />
              </div>
              <div className="h-8 w-8 rounded-full bg-indigo-100" />
            </div>
            <div className="h-28 rounded-2xl bg-indigo-50/80 border border-indigo-100 p-3 flex flex-col justify-between">
              <div className="h-2.5 w-28 rounded bg-indigo-200/80" />
              <div className="h-6 w-20 rounded-lg bg-indigo-200/60" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-20 rounded-xl bg-white border border-slate-200/80 p-3" />
              <div className="h-20 rounded-xl bg-white border border-slate-200/80 p-3" />
            </div>
            <div className="h-32 rounded-2xl bg-white border border-slate-200/80 p-3 space-y-2">
              <div className="h-2.5 w-32 rounded bg-slate-200" />
              <div className="h-2 w-full rounded bg-slate-100" />
              <div className="h-2 w-4/5 rounded bg-slate-100" />
            </div>
          </div>

          {/* Backdrop + Modal Overlay */}
          {isModalOpen ? (
            <div
              style={{ backgroundColor: backdropRgba }}
              className="absolute inset-0 z-20 flex items-center justify-center p-4 overflow-y-auto transition-colors duration-200"
            >
              <div className="w-full my-auto">
                <SurveyModalCard
                  survey={survey}
                  previewPage={previewPage}
                  selectedAnswers={selectedAnswers}
                  comments={comments}
                  onSelectOption={handleSelectOption}
                  onCommentChange={handleCommentChange}
                  onQuestionCta={handleQuestionCta}
                  onThankYouCta={handleThankYouCta}
                  onClose={() => {
                    setIsModalOpen(false);
                    showToast('Survey closed via Cross button');
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/10 p-6 text-center">
              {delayRemaining !== null ? (
                <div className="rounded-2xl bg-white px-5 py-4 shadow-lg border border-slate-200 space-y-1.5">
                  <Clock className="h-6 w-6 text-indigo-600 mx-auto animate-pulse" />
                  <p className="text-xs font-semibold text-slate-800">
                    Waiting for display delay...
                  </p>
                  <p className="text-lg font-bold text-indigo-600 tabular-nums">
                    {delayRemaining}s
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl bg-white/95 backdrop-blur px-5 py-4 shadow-lg border border-slate-200 space-y-2.5">
                  <p className="text-xs font-medium text-slate-600">
                    Survey modal is currently closed.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
                  >
                    Reopen Survey
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Simulated Action Toast */}
          {statusToast && (
            <div className="absolute bottom-6 left-4 right-4 z-30 flex items-center justify-between gap-2 rounded-xl bg-slate-900/95 px-3 py-2 text-[11px] text-white shadow-lg">
              <span className="truncate">{statusToast.message}</span>
              {statusToast.url && (
                <a
                  href={statusToast.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 shrink-0 font-semibold text-indigo-300 hover:text-indigo-200"
                >
                  Open
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}

          {/* Home Indicator */}
          <div className="relative z-30 flex justify-center pb-2 pt-1 pointer-events-none">
            <div className="h-1 w-28 rounded-full bg-slate-900/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
