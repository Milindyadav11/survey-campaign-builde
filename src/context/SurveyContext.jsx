import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  createDefaultQuestion,
  getDefaultSurveyState,
} from '../constants/defaultSurveyState';

const SurveyContext = createContext(null);

export function SurveyProvider({ children }) {
  const [survey, setSurvey] = useState(() => getDefaultSurveyState());
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'styling'
  // previewPageIndex: 0 .. questions.length - 1, or 'thankYou'
  const [previewPage, setPreviewPage] = useState(0);

  const setPageCount = useCallback((rawCount) => {
    const count = Math.max(1, Math.min(20, Number(rawCount) || 1));

    setSurvey((prev) => {
      const currentQuestions = prev.content.questions;
      let nextQuestions;

      if (count > currentQuestions.length) {
        const extra = Array.from(
          { length: count - currentQuestions.length },
          (_, idx) => createDefaultQuestion(currentQuestions.length + idx)
        );
        nextQuestions = [...currentQuestions, ...extra];
      } else if (count < currentQuestions.length) {
        nextQuestions = currentQuestions.slice(0, count);
      } else {
        nextQuestions = currentQuestions;
      }

      return {
        ...prev,
        content: {
          ...prev.content,
          pageCount: count,
          questions: nextQuestions,
        },
      };
    });

    setPreviewPage((prevPage) => {
      if (typeof prevPage === 'number' && prevPage >= count) {
        return count - 1;
      }
      return prevPage;
    });
  }, []);

  const updateQuestion = useCallback((questionIndex, updates) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) =>
        idx === questionIndex ? { ...q, ...updates } : q
      );
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const addQuestionOption = useCallback((questionIndex) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) => {
        if (idx !== questionIndex) return q;
        const nextNum = q.options.length + 1;
        return {
          ...q,
          options: [
            ...q.options,
            {
              id: `opt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              text: `Option ${nextNum}`,
            },
          ],
        };
      });
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const updateQuestionOption = useCallback((questionIndex, optionId, text) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) => {
        if (idx !== questionIndex) return q;
        return {
          ...q,
          options: q.options.map((opt) =>
            opt.id === optionId ? { ...opt, text } : opt
          ),
        };
      });
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const deleteQuestionOption = useCallback((questionIndex, optionId) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) => {
        if (idx !== questionIndex) return q;
        if (q.options.length <= 2) return q; // Enforce minimum 2 options
        return {
          ...q,
          options: q.options.filter((opt) => opt.id !== optionId),
          logic: q.logic.filter((rule) => rule.optionId !== optionId),
        };
      });
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const addLogicRule = useCallback((questionIndex) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) => {
        if (idx !== questionIndex) return q;
        const defaultOptionId = q.options[0]?.id || '';
        const nextTarget =
          questionIndex + 1 < prev.content.questions.length
            ? `page:${questionIndex + 1}`
            : prev.content.thankYou.enabled
            ? 'thankYou'
            : 'close';

        return {
          ...q,
          logic: [
            ...q.logic,
            {
              id: `rule-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              optionId: defaultOptionId,
              target: nextTarget,
              externalUrl: 'https://example.com',
            },
          ],
        };
      });
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const updateLogicRule = useCallback((questionIndex, ruleId, updates) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) => {
        if (idx !== questionIndex) return q;
        return {
          ...q,
          logic: q.logic.map((rule) =>
            rule.id === ruleId ? { ...rule, ...updates } : rule
          ),
        };
      });
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const deleteLogicRule = useCallback((questionIndex, ruleId) => {
    setSurvey((prev) => {
      const questions = prev.content.questions.map((q, idx) => {
        if (idx !== questionIndex) return q;
        return {
          ...q,
          logic: q.logic.filter((rule) => rule.id !== ruleId),
        };
      });
      return {
        ...prev,
        content: { ...prev.content, questions },
      };
    });
  }, []);

  const updateThankYouContent = useCallback((updates) => {
    setSurvey((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        thankYou: {
          ...prev.content.thankYou,
          ...updates,
        },
      },
    }));

    if (updates.enabled === false) {
      setPreviewPage((prevPage) => (prevPage === 'thankYou' ? 0 : prevPage));
    }
  }, []);

  const updateStylingSection = useCallback((section, updates) => {
    setSurvey((prev) => ({
      ...prev,
      styling: {
        ...prev.styling,
        [section]: {
          ...prev.styling[section],
          ...updates,
        },
      },
    }));
  }, []);

  const updateThankYouStyling = useCallback((subSection, updates) => {
    setSurvey((prev) => ({
      ...prev,
      styling: {
        ...prev.styling,
        thankYou: {
          ...prev.styling.thankYou,
          [subSection]: {
            ...prev.styling.thankYou[subSection],
            ...updates,
          },
        },
      },
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    setSurvey(getDefaultSurveyState());
    setPreviewPage(0);
  }, []);

  const value = {
    survey,
    activeTab,
    setActiveTab,
    previewPage,
    setPreviewPage,
    setPageCount,
    updateQuestion,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
    addLogicRule,
    updateLogicRule,
    deleteLogicRule,
    updateThankYouContent,
    updateStylingSection,
    updateThankYouStyling,
    resetToDefaults,
  };

  return (
    <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>
  );
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) {
    throw new Error('useSurvey must be used inside a SurveyProvider');
  }
  return ctx;
}
