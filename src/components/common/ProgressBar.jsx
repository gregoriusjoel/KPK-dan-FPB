import React from 'react';

export const ProgressBar = ({ progress = 0, color = "bg-game-purple", height = "h-4", showLabel = false, label = "" }) => {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center text-xs md:text-sm font-bold text-slate-600 mb-1">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-200 rounded-full overflow-hidden ${height} p-0.5 border border-slate-300/50 shadow-inner`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-500 ease-out shadow-sm`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
