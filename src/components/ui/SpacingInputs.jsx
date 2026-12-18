import React from 'react';

const SIDES = [
  { key: 'top', label: 'Top' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
  { key: 'right', label: 'Right' },
];

export default function SpacingInputs({
  label = 'Margins (px)',
  value = { top: 0, bottom: 0, left: 0, right: 0 },
  onChange,
}) {
  const handleChange = (key, rawVal) => {
    const num = rawVal === '' ? 0 : Number(rawVal);
    onChange({
      ...value,
      [key]: Number.isNaN(num) ? 0 : num,
    });
  };

  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1.5">
        {label}
      </label>
      <div className="grid grid-cols-4 gap-2">
        {SIDES.map(({ key, label: sideLabel }) => (
          <div key={key}>
            <span className="block text-[10px] font-medium text-slate-400 mb-1">
              {sideLabel}
            </span>
            <input
              type="number"
              value={value[key] ?? 0}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
