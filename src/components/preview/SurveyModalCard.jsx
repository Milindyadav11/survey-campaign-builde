import React from 'react';
import { Check } from 'lucide-react';
import {
  buildButtonStyles,
  buildCornerRadiusStyle,
  buildMarginsStyle,
  buildTypographyStyle,
} from '../../utils/styleHelpers';
import CrossIconRenderer from './CrossIconRenderer';
import LottieRenderer from './LottieRenderer';

export default function SurveyModalCard({
  survey,
  previewPage,
  selectedAnswers,
  comments,
  onSelectOption,
  onCommentChange,
  onQuestionCta,
  onThankYouCta,
  onClose,
}) {
  const { content, styling } = survey;
  const { appearance, crossButton } = styling;
  const isThankYou = previewPage === 'thankYou' && content.thankYou.enabled;
  const currentQuestion =
    !isThankYou && content.questions[previewPage]
      ? content.questions[previewPage]
      : content.questions[0];

  const cardStyle = {
    backgroundColor: appearance.backgroundColor || '#ffffff',
    ...buildCornerRadiusStyle(appearance.cornerRadius),
  };

  const renderCrossButton = () => {
    if (!crossButton.enabled) return null;
    return (
      <div
        className="flex justify-end"
        style={buildMarginsStyle(crossButton.margins)}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close survey"
          className="inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95 focus:outline-none"
        >
          <CrossIconRenderer config={crossButton} />
        </button>
      </div>
    );
  };

  if (isThankYou) {
    const tyContent = content.thankYou;
    const tyStyling = styling.thankYou;
    const titleStyle = buildTypographyStyle(tyStyling.title);
    const subtitleStyle = buildTypographyStyle(tyStyling.subtitle);
    const { wrapperStyle: btnWrapperStyle, buttonStyle } = buildButtonStyles(
      tyStyling.button
    );

    const mediaStyle = {
      width: `${tyStyling.media.width}${tyStyling.media.widthUnit || 'px'}`,
      height: `${tyStyling.media.height}px`,
      ...buildMarginsStyle(tyStyling.media.margins),
    };

    return (
      <div
        style={cardStyle}
        className="relative w-full shadow-2xl overflow-hidden transition-all duration-200"
      >
        {renderCrossButton()}

        <div className="px-5 pb-5 pt-2">
          {tyContent.media && (
            <div className="flex justify-center">
              {tyContent.media.type === 'lottie' ? (
                <LottieRenderer data={tyContent.media.data} style={mediaStyle} />
              ) : (
                <img
                  src={tyContent.media.data}
                  alt={tyContent.media.name || 'Thank you media'}
                  style={{ ...mediaStyle, objectFit: 'contain' }}
                />
              )}
            </div>
          )}

          <h3 style={titleStyle} className="leading-snug break-words">
            {tyContent.title || 'Thank you!'}
          </h3>

          {tyContent.subtitle && (
            <p style={subtitleStyle} className="leading-relaxed break-words">
              {tyContent.subtitle}
            </p>
          )}

          <div style={btnWrapperStyle}>
            <button
              type="button"
              onClick={onThankYouCta}
              style={buttonStyle}
              className="inline-flex items-center justify-center px-4 transition-opacity hover:opacity-90 active:scale-[0.99]"
            >
              {tyContent.ctaText || 'Done'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Question Page Rendering
  const layout = styling.optionList.layout; // 'radio' | 'checkbox' | 'filled' | 'alternative'
  const isCheckbox = layout === 'checkbox';
  const isAlternative = layout === 'alternative';
  const showBullet = layout === 'radio' || layout === 'checkbox';

  const currentSelection = selectedAnswers[currentQuestion.id] || [];
  const currentComment = comments[currentQuestion.id] || '';

  const titleStyle = buildTypographyStyle(styling.questionTitle);
  const subtitleStyle = buildTypographyStyle(styling.subtitle);
  const { wrapperStyle: ctaWrapperStyle, buttonStyle: ctaButtonStyle } =
    buildButtonStyles(styling.ctaButton);

  const commentStyle = {
    borderColor: styling.additionalComment.borderColor,
    color: styling.additionalComment.textColor,
    backgroundColor: styling.additionalComment.backgroundColor,
    borderWidth: `${Number(styling.additionalComment.borderWidth ?? 1)}px`,
    borderStyle: 'solid',
    fontFamily: styling.additionalComment.fontFamily,
    fontSize: `${Number(styling.additionalComment.fontSize || 13)}px`,
    fontWeight: styling.additionalComment.bold
      ? Math.max(Number(styling.additionalComment.fontWeight || 700), 700)
      : Number(styling.additionalComment.fontWeight || 400),
    fontStyle: styling.additionalComment.italic ? 'italic' : 'normal',
    textDecoration: styling.additionalComment.underline ? 'underline' : 'none',
    textAlign: styling.additionalComment.alignment || 'left',
  };

  return (
    <div
      style={cardStyle}
      className="relative w-full shadow-2xl overflow-hidden transition-all duration-200"
    >
      {renderCrossButton()}

      <div className={`px-5 pb-5 ${crossButton.enabled ? 'pt-1' : 'pt-5'}`}>
        {/* Progress pill */}
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-slate-900/5 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            Question {Number(previewPage) + 1} of {content.questions.length}
          </span>
        </div>

        {/* Title */}
        <h3 style={titleStyle} className="leading-snug break-words">
          {currentQuestion.title || 'Untitled Question'}
        </h3>

        {/* Subtitle */}
        {currentQuestion.subtitle && (
          <p style={subtitleStyle} className="leading-relaxed break-words">
            {currentQuestion.subtitle}
          </p>
        )}

        {/* Options */}
        <div
          style={{
            display: isAlternative ? 'grid' : 'flex',
            flexDirection: isAlternative ? undefined : 'column',
            gridTemplateColumns: isAlternative
              ? 'repeat(2, minmax(0, 1fr))'
              : undefined,
            gap: `${Number(styling.optionList.optionSpacing || 0)}px`,
          }}
        >
          {currentQuestion.options.map((opt) => {
            const isSelected = currentSelection.includes(opt.id);
            const stateStyle = isSelected
              ? styling.selectedOption
              : styling.unselectedOption;

            const resolvedWeight = stateStyle.bold
              ? Math.max(Number(stateStyle.fontWeight || 700), 700)
              : Number(stateStyle.fontWeight || 400);

            const optionCardStyle = {
              minHeight: `${Number(styling.optionList.optionHeight || 44)}px`,
              borderRadius: `${Number(styling.optionList.cornerRadius || 0)}px`,
              borderColor: stateStyle.borderColor,
              color: stateStyle.textColor,
              backgroundColor: stateStyle.backgroundColor,
              borderWidth: `${Number(stateStyle.borderWidth ?? 1)}px`,
              borderStyle: 'solid',
              fontFamily: stateStyle.fontFamily,
              fontSize: `${Number(stateStyle.fontSize || 14)}px`,
              fontWeight: resolvedWeight,
              fontStyle: stateStyle.italic ? 'italic' : 'normal',
              textDecoration: stateStyle.underline ? 'underline' : 'none',
              gap: showBullet
                ? `${Number(styling.optionList.bulletSpacing || 0)}px`
                : '0px',
            };

            const justifyMap = {
              left: 'flex-start',
              center: 'center',
              right: 'flex-end',
            };

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onSelectOption(currentQuestion.id, opt.id, isCheckbox)
                }
                style={{
                  ...optionCardStyle,
                  justifyContent: justifyMap[stateStyle.alignment] || 'flex-start',
                  textAlign: stateStyle.alignment || 'left',
                }}
                className="flex items-center w-full px-3 py-2 transition-all duration-150 focus:outline-none"
              >
                {showBullet && (
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                      isCheckbox ? 'rounded-[4px]' : 'rounded-full'
                    }`}
                    style={{
                      borderColor: isSelected
                        ? styling.selectedOption.borderColor
                        : styling.unselectedOption.borderColor,
                      backgroundColor: isSelected
                        ? styling.selectedOption.borderColor
                        : 'transparent',
                    }}
                  >
                    {isSelected &&
                      (isCheckbox ? (
                        <Check className="h-3 w-3 text-white stroke-[3]" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      ))}
                  </span>
                )}
                <span className="break-words leading-snug">
                  {opt.text || 'Option'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Additional Comments */}
        {currentQuestion.enableComments && (
          <div className="mt-3">
            <textarea
              rows={2}
              value={currentComment}
              onChange={(e) =>
                onCommentChange(currentQuestion.id, e.target.value)
              }
              placeholder="Add additional comments..."
              style={commentStyle}
              className="w-full rounded-lg px-3 py-2 resize-none focus:outline-none transition-colors"
            />
          </div>
        )}

        {/* CTA Button */}
        <div style={ctaWrapperStyle}>
          <button
            type="button"
            onClick={() => onQuestionCta(currentQuestion)}
            style={ctaButtonStyle}
            className="inline-flex items-center justify-center px-4 transition-opacity hover:opacity-90 active:scale-[0.99]"
          >
            {currentQuestion.ctaText || 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
