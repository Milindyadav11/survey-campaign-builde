import React from 'react';
import { MousePointerClick } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';
import AppearanceStyling from './AppearanceStyling';
import TextStylingSection from './TextStylingSection';
import OptionListStyling from './OptionListStyling';
import OptionStateStyling from './OptionStateStyling';
import AdditionalCommentStyling from './AdditionalCommentStyling';
import ButtonStylingSection from './ButtonStylingSection';
import CrossButtonStyling from './CrossButtonStyling';
import ThankYouStyling from './ThankYouStyling';

export default function StylingTab() {
  const { survey, updateStylingSection } = useSurvey();

  return (
    <div className="space-y-3">
      <AppearanceStyling />

      <TextStylingSection
        sectionKey="questionTitle"
        title="2. Question Title Styling"
        subtitle="Color, font, size, weight, style, alignment & margins"
      />

      <TextStylingSection
        sectionKey="subtitle"
        title="3. Subtitle Styling"
        subtitle="Description color, typography, alignment & margins"
      />

      <OptionListStyling />

      <OptionStateStyling
        sectionKey="selectedOption"
        title="5. Selected Option Styling"
        subtitle="Active option border, background & typography"
        isSelectedVariant={true}
      />

      <OptionStateStyling
        sectionKey="unselectedOption"
        title="6. Unselected Option Styling"
        subtitle="Default option border, background & typography"
        isSelectedVariant={false}
      />

      <AdditionalCommentStyling />

      <Accordion
        title="8. CTA Button Styling"
        subtitle="Full-width, colors, dimensions, corners & margins"
        icon={MousePointerClick}
      >
        <ButtonStylingSection
          value={survey.styling.ctaButton}
          onChange={(updated) => updateStylingSection('ctaButton', updated)}
        />
      </Accordion>

      <CrossButtonStyling />

      <ThankYouStyling />
    </div>
  );
}
