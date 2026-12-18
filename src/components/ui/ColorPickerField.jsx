import React from 'react';

export default function ColorPickerField({ label, value, onChange }) {
  const safeColor = /^#[0-9A-Fa-f]{6}$/.test(value) ? value : '#000000';

  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-slate-600 mb-1.5">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
        <input
          type="color"
          value={safeColor}
          onChange={(e) => onChange(e.target.value)}
          className="h-6 w-6 rounded border border-slate-200 shrink-0"
          aria-label={label || 'Color picker'}
        />
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          maxLength={7}
          className="w-full min-w-0 bg-transparent text-xs font-mono text-slate-700 uppercase focus:outline-none"
        />
      </div>
    </div>
  );
}
