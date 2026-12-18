/**
 * Converts a hex color (#RRGGBB or #RGB) and opacity (0-100) to an rgba() CSS string.
 */
export function hexToRgba(hex, opacityPercent = 100) {
  if (!hex || typeof hex !== 'string') {
    return `rgba(15, 23, 42, ${opacityPercent / 100})`;
  }

  let clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }

  if (!/^[0-9A-Fa-f]{6}$/.test(clean)) {
    return `rgba(15, 23, 42, ${opacityPercent / 100})`;
  }

  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const alpha = Math.max(0, Math.min(1, Number(opacityPercent) / 100));

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Formats an object with { top, bottom, left, right } into CSS margin properties.
 */
export function buildMarginsStyle(margins = {}) {
  return {
    marginTop: `${Number(margins.top || 0)}px`,
    marginBottom: `${Number(margins.bottom || 0)}px`,
    marginLeft: `${Number(margins.left || 0)}px`,
    marginRight: `${Number(margins.right || 0)}px`,
  };
}

/**
 * Formats corner radius { topLeft, topRight, bottomLeft, bottomRight } into CSS borderRadius.
 */
export function buildCornerRadiusStyle(radius = {}) {
  return {
    borderTopLeftRadius: `${Number(radius.topLeft || 0)}px`,
    borderTopRightRadius: `${Number(radius.topRight || 0)}px`,
    borderBottomLeftRadius: `${Number(radius.bottomLeft || 0)}px`,
    borderBottomRightRadius: `${Number(radius.bottomRight || 0)}px`,
  };
}

/**
 * Builds inline typography CSS properties from a text styling configuration object.
 */
export function buildTypographyStyle(config = {}) {
  const resolvedWeight = config.bold
    ? Math.max(Number(config.fontWeight || 700), 700)
    : Number(config.fontWeight || 400);

  return {
    color: config.color || '#0f172a',
    fontFamily: config.fontFamily || 'Inter, system-ui, sans-serif',
    fontSize: `${Number(config.fontSize || 14)}px`,
    fontWeight: resolvedWeight,
    fontStyle: config.italic ? 'italic' : 'normal',
    textDecoration: config.underline ? 'underline' : 'none',
    textAlign: config.alignment || 'left',
    ...buildMarginsStyle(config.margins),
  };
}

/**
 * Builds inline button CSS properties and wrapper alignment from button styling config.
 */
export function buildButtonStyles(config = {}) {
  const alignMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  };

  return {
    wrapperStyle: {
      display: 'flex',
      justifyContent: alignMap[config.alignment] || 'center',
      ...buildMarginsStyle(config.margins),
    },
    buttonStyle: {
      width: config.fullWidth ? '100%' : `${Number(config.width || 160)}px`,
      height: `${Number(config.height || 44)}px`,
      backgroundColor: config.backgroundColor || '#4f46e5',
      color: config.textColor || '#ffffff',
      borderColor: config.borderColor || '#4f46e5',
      borderWidth: `${Number(config.borderWidth ?? 1)}px`,
      borderStyle: 'solid',
      fontFamily: config.fontFamily || 'Inter, system-ui, sans-serif',
      fontSize: `${Number(config.fontSize || 14)}px`,
      fontWeight: config.bold ? 700 : 500,
      fontStyle: config.italic ? 'italic' : 'normal',
      textDecoration: config.underline ? 'underline' : 'none',
      ...buildCornerRadiusStyle(config.cornerRadius),
    },
  };
}
