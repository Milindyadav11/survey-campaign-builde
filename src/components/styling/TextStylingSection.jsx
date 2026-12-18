import React from 'react';
import { Type } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import Accordion from '../ui/Accordion';
import TypographyControls from '../ui/TypographyControls';

export default function TextStylingSection({
  sectionKey,
  title,
  subtitle,
}) {
  const { survey, updateStylingSection } = useSurvey();
  const value = survey.styling[sectionKey];

  return (
    <Accordion title={title} subtitle={subtitle} icon={Type}>
      <TypographyControls
        value={value}
        onChange={(updated) => updateStylingSection(sectionKey, updated)}
        showColor={true}
        colorLabel="Color"
        showWeight={true}
        showMargins={true}
      />
    </Accordion>
  );
}
