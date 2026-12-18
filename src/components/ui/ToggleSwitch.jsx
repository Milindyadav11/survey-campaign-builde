import React from 'react';

export default function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  size = 'md',
}) {
  const isSmall = size === 'sm';

  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
      {(label || description) && (
        <div className="min-w-0">
          {label && (
            <span className="block text-xs font-medium text-slate-700">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-[11px] text-slate-500 mt-0.5">
              {description}
            </span>
          )}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 ${
          checked ? 'bg-indigo-600' : 'bg-slate-300'
        } ${isSmall ? 'h-5 w-9' : 'h-6 w-11'}`}
      >
        <span
          className={`inline-block transform rounded-full bg-white shadow transition-transform duration-200 ${
            isSmall ? 'h-3.5 w-3.5' : 'h-4 w-4'
          } ${
            checked
              ? isSmall
                ? 'translate-x-4'
                : 'translate-x-6'
              : 'translate-x-1'
          }`}
        />
      </button>
    </label>
  );
}
