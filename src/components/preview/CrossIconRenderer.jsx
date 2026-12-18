import React from 'react';

export default function CrossIconRenderer({ config }) {
  const {
    style = 'circular',
    customIcon,
    crossColor = '#475569',
    fillColor = '#f1f5f9',
    strokeColor = '#cbd5e1',
    size = 28,
  } = config;

  const numericSize = Math.max(16, Number(size) || 28);

  if (customIcon) {
    return (
      <img
        src={customIcon}
        alt="Close"
        style={{
          width: `${numericSize}px`,
          height: `${numericSize}px`,
          objectFit: 'contain',
        }}
      />
    );
  }

  if (style === 'minimal') {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17 7L7 17M7 7L17 17"
          stroke={crossColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (style === 'square') {
    return (
      <svg
        width={numericSize}
        height={numericSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="6"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d="M18.5 9.5L9.5 18.5M9.5 9.5L18.5 18.5"
          stroke={crossColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Default: 'circular'
  return (
    <svg
      width={numericSize}
      height={numericSize}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="14"
        cy="14"
        r="12.5"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <path
        d="M18 10L10 18M10 10L18 18"
        stroke={crossColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
