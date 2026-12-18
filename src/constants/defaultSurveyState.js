export const FONT_OPTIONS = [
  { label: 'Inter', value: 'Inter, system-ui, sans-serif' },
  { label: 'Poppins', value: 'Poppins, system-ui, sans-serif' },
  { label: 'Roboto', value: 'Roboto, system-ui, sans-serif' },
  { label: 'Open Sans', value: '"Open Sans", system-ui, sans-serif' },
  { label: 'Montserrat', value: 'Montserrat, system-ui, sans-serif' },
  { label: 'Lato', value: 'Lato, system-ui, sans-serif' },
  { label: 'Playfair Display', value: '"Playfair Display", Georgia, serif' },
  { label: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
  { label: 'Georgia (Serif)', value: 'Georgia, serif' },
  { label: 'Monospace', value: 'ui-monospace, SFMono-Regular, monospace' },
];

export const FONT_WEIGHT_OPTIONS = [
  { label: 'Light (300)', value: '300' },
  { label: 'Regular (400)', value: '400' },
  { label: 'Medium (500)', value: '500' },
  { label: 'SemiBold (600)', value: '600' },
  { label: 'Bold (700)', value: '700' },
  { label: 'ExtraBold (800)', value: '800' },
];

export const OPTION_LAYOUTS = [
  { id: 'radio', label: 'Radio Style', description: 'Circular selector + label' },
  { id: 'checkbox', label: 'Checkbox Style', description: 'Square multi-select box' },
  { id: 'filled', label: 'Filled Option', description: 'Full-width card tile' },
  { id: 'alternative', label: 'Alternative Layout', description: '2-column pill grid' },
];

export const CROSS_STYLES = [
  { id: 'minimal', label: 'Minimal X' },
  { id: 'circular', label: 'Circular Filled' },
  { id: 'square', label: 'Outlined Square' },
];

export const REDIRECT_OPTIONS = [
  { value: 'close', label: 'Close Modal' },
  { value: 'restart', label: 'Restart Survey' },
  { value: 'url', label: 'External URL' },
];

export const createDefaultQuestion = (index) => {
  const qNum = index + 1;
  const presets = [
    {
      title: 'How satisfied are you with our mobile app experience?',
      subtitle: 'Your honest feedback helps us improve future updates.',
      options: [
        { id: `q${qNum}-opt-1`, text: 'Very Satisfied' },
        { id: `q${qNum}-opt-2`, text: 'Somewhat Satisfied' },
        { id: `q${qNum}-opt-3`, text: 'Neutral' },
        { id: `q${qNum}-opt-4`, text: 'Needs Improvement' },
      ],
      enableComments: true,
      ctaText: 'Next',
    },
    {
      title: 'Which feature do you use most often?',
      subtitle: 'Select the option that best matches your workflow.',
      options: [
        { id: `q${qNum}-opt-1`, text: 'Quick Analytics Dashboard' },
        { id: `q${qNum}-opt-2`, text: 'Real-time Notifications' },
        { id: `q${qNum}-opt-3`, text: 'Team Collaboration' },
      ],
      enableComments: false,
      ctaText: 'Submit Feedback',
    },
  ];

  const preset = presets[index];
  if (preset) {
    return {
      id: `question-${qNum}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...preset,
      logic: [],
    };
  }

  return {
    id: `question-${qNum}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: `Question ${qNum}: What would you like to share with us?`,
    subtitle: 'Please select one of the options below.',
    options: [
      { id: `q${qNum}-opt-1-${Date.now()}`, text: 'Option 1' },
      { id: `q${qNum}-opt-2-${Date.now()}`, text: 'Option 2' },
    ],
    enableComments: false,
    logic: [],
    ctaText: 'Next',
  };
};

export const getDefaultSurveyState = () => ({
  content: {
    pageCount: 2,
    questions: [createDefaultQuestion(0), createDefaultQuestion(1)],
    thankYou: {
      enabled: true,
      media: null, // { type: 'image' | 'lottie', name: string, data: string | object }
      title: 'Thank you for your feedback!',
      subtitle: 'We appreciate you taking the time to help us build a better experience.',
      ctaText: 'Done',
      redirectType: 'close', // 'url' | 'restart' | 'close'
      redirectUrl: 'https://example.com',
    },
  },
  styling: {
    appearance: {
      backgroundColor: '#ffffff',
      cornerRadius: {
        topLeft: 20,
        topRight: 20,
        bottomLeft: 20,
        bottomRight: 20,
      },
      delaySeconds: 0,
      backdropColor: '#0f172a',
      backdropOpacity: 55,
    },
    questionTitle: {
      color: '#0f172a',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 18,
      fontWeight: '700',
      bold: true,
      italic: false,
      underline: false,
      alignment: 'left',
      margins: { top: 4, bottom: 6, left: 0, right: 0 },
    },
    subtitle: {
      color: '#64748b',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 13,
      fontWeight: '400',
      bold: false,
      italic: false,
      underline: false,
      alignment: 'left',
      margins: { top: 0, bottom: 16, left: 0, right: 0 },
    },
    optionList: {
      layout: 'radio',
      optionHeight: 44,
      bulletSpacing: 10,
      optionSpacing: 10,
      cornerRadius: 10,
    },
    selectedOption: {
      borderColor: '#4f46e5',
      textColor: '#312e81',
      backgroundColor: '#eef2ff',
      borderWidth: 2,
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 14,
      fontWeight: '600',
      bold: false,
      italic: false,
      underline: false,
      alignment: 'left',
    },
    unselectedOption: {
      borderColor: '#e2e8f0',
      textColor: '#334155',
      backgroundColor: '#ffffff',
      borderWidth: 1,
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 14,
      fontWeight: '500',
      bold: false,
      italic: false,
      underline: false,
      alignment: 'left',
    },
    additionalComment: {
      borderColor: '#cbd5e1',
      textColor: '#1e293b',
      backgroundColor: '#f8fafc',
      borderWidth: 1,
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 13,
      fontWeight: '400',
      bold: false,
      italic: false,
      underline: false,
      alignment: 'left',
    },
    ctaButton: {
      fullWidth: true,
      borderColor: '#4f46e5',
      textColor: '#ffffff',
      backgroundColor: '#4f46e5',
      fontFamily: 'Inter, system-ui, sans-serif',
      fontSize: 14,
      bold: true,
      italic: false,
      underline: false,
      height: 44,
      width: 180,
      borderWidth: 1,
      cornerRadius: {
        topLeft: 10,
        topRight: 10,
        bottomLeft: 10,
        bottomRight: 10,
      },
      alignment: 'center',
      margins: { top: 16, bottom: 0, left: 0, right: 0 },
    },
    crossButton: {
      enabled: true,
      style: 'circular',
      customIcon: null,
      customIconName: '',
      crossColor: '#475569',
      fillColor: '#f1f5f9',
      strokeColor: '#cbd5e1',
      size: 28,
      margins: { top: 12, bottom: 0, left: 0, right: 12 },
    },
    thankYou: {
      title: {
        color: '#0f172a',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 20,
        fontWeight: '700',
        bold: true,
        italic: false,
        underline: false,
        alignment: 'center',
        margins: { top: 8, bottom: 6, left: 0, right: 0 },
      },
      subtitle: {
        color: '#64748b',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 13,
        fontWeight: '400',
        bold: false,
        italic: false,
        underline: false,
        alignment: 'center',
        margins: { top: 0, bottom: 16, left: 0, right: 0 },
      },
      media: {
        width: 112,
        widthUnit: 'px',
        height: 112,
        margins: { top: 4, bottom: 12, left: 0, right: 0 },
      },
      button: {
        fullWidth: true,
        borderColor: '#4f46e5',
        textColor: '#ffffff',
        backgroundColor: '#4f46e5',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 14,
        bold: true,
        italic: false,
        underline: false,
        height: 42,
        width: 180,
        borderWidth: 1,
        cornerRadius: {
          topLeft: 10,
          topRight: 10,
          bottomLeft: 10,
          bottomRight: 10,
        },
        alignment: 'center',
        margins: { top: 8, bottom: 0, left: 0, right: 0 },
      },
    },
  },
});
