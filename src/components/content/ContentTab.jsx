import React from 'react';
import { useSurvey } from '../../context/SurveyContext';
import IntroSection from './IntroSection';
import QuestionSection from './QuestionSection';
import ThankYouSection from './ThankYouSection';

export default function ContentTab() {
  const { survey } = useSurvey();
  const { questions } = survey.content;

  return (
    <div className="space-y-4">
      <IntroSection />

      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            B. Question Pages ({questions.length})
          </h3>
        </div>
        {questions.map((question, idx) => (
          <QuestionSection
            key={question.id}
            question={question}
            index={idx}
            totalQuestions={questions.length}
          />
        ))}
      </div>

      <ThankYouSection />
    </div>
  );
}
