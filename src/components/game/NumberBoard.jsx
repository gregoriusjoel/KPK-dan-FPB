import React from 'react';
import { NumberCell } from './NumberCell';

export const NumberBoard = ({
  maxBoard = 40,
  posA,
  posB,
  historyA = [],
  historyB = [],
  onCellClick
}) => {
  const cells = Array.from({ length: maxBoard }, (_, i) => i + 1);

  return (
    <div className="bg-white/95 rounded-3xl p-4 md:p-6 shadow-game-md border-2 border-slate-100">
      {/* Board Header Legend */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
        <h4 className="font-bold text-sm md:text-base text-slate-700 flex items-center gap-2">
          <span>🗺️ Papan Angka</span>
          <span className="text-xs text-slate-400 font-normal">(1 s/d {maxBoard})</span>
        </h4>
        <div className="flex items-center gap-3 text-xs md:text-sm font-semibold">
          <span className="flex items-center gap-1 text-rose-600">🔴 Amplop A</span>
          <span className="flex items-center gap-1 text-blue-600">🔵 Amplop B</span>
          <span className="flex items-center gap-1 text-purple-600">💜 Pertemuan</span>
        </div>
      </div>

      {/* Responsive Grid Cells */}
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 md:gap-3 max-h-[480px] overflow-y-auto p-1">
        {cells.map((n) => (
          <NumberCell
            key={n}
            number={n}
            isPosA={posA === n}
            isPosB={posB === n}
            hasHistoryA={historyA.includes(n)}
            hasHistoryB={historyB.includes(n)}
            onClick={onCellClick}
          />
        ))}
      </div>
    </div>
  );
};
