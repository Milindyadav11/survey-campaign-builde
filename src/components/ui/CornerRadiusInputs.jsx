import React from 'react';

const CORNERS = [
  { key: 'topLeft', label: 'Top Left' },
  { key: 'topRight', label: 'Top Right' },
  { key: 'bottomLeft', label: 'Bottom Left' },
  { key: 'bottomRight', label: 'Bottom Right' },
];

export default function CornerRadiusInputs({
  label = 'Corner Radius (px)',
  value = { topLeft: 0, topRight: 0, bottomLeft: 0, bottomRight: 0 },
  onChange,
}) {
  const handleChange = (key, rawVal) => {
    const num = Math.max(0, Number(rawVal) || 0);
    onChange({
      ...value,
      [key]: num,
    });
  };

  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1.5">
        {label}
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {CORNERS.map(({ key, label: cornerLabel }) => (
          <div key={key}>
            <span className="block text-[10px] font-medium text-slate-400 mb-1">
              {cornerLabel}
            </span>
            <input
              type="number"
              min={0}
              max={100}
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
