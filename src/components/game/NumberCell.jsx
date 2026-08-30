import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const NumberCell = ({
  number,
  isPosA,
  isPosB,
  hasHistoryA,
  hasHistoryB,
  onClick
}) => {
  const [hoverWho, setHoverWho] = useState(null);

  useEffect(() => {
    const handleCellHover = (e) => {
      const { number: hoverNum, who } = e.detail;
      if (Number(hoverNum) === number) {
        setHoverWho(who);
      } else {
        setHoverWho(null);
      }
    };
    window.addEventListener('cell-hover', handleCellHover);
    return () => window.removeEventListener('cell-hover', handleCellHover);
  }, [number]);

  const isMeeting = (isPosA && isPosB) || (hasHistoryA && hasHistoryB && isPosA && isPosB);

  // Dynamic styling per state - Solid clean colors
  let cellClass = "bg-white text-slate-700 border-2 border-slate-200 hover:border-indigo-600 hover:bg-indigo-50";

  if (isMeeting) {
    cellClass = "bg-purple-600 text-white font-black border-4 border-yellow-300 shadow-md scale-110 z-20 animate-pulse-glow";
  } else if (isPosA) {
    cellClass = "bg-rose-500 text-white font-bold border-2 border-rose-700 shadow-md ring-2 ring-rose-300 z-10";
  } else if (isPosB) {
    cellClass = "bg-blue-600 text-white font-bold border-2 border-blue-800 shadow-md ring-2 ring-blue-300 z-10";
  } else if (hoverWho === "A") {
    cellClass = "bg-rose-100 border-4 border-rose-500 scale-105 shadow-md z-10";
  } else if (hoverWho === "B") {
    cellClass = "bg-blue-100 border-4 border-blue-600 scale-105 shadow-md z-10";
  }

  return (
    <motion.button
      whileHover={{ scale: isMeeting ? 1.15 : 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(number)}
      data-cell-number={number}
      className={`aspect-square rounded-xl md:rounded-2xl flex flex-col items-center justify-center relative font-bold text-sm sm:text-base md:text-lg transition-all select-none ${cellClass}`}
    >
      {/* Target number */}
      <span className={isMeeting ? "text-base md:text-xl drop-shadow" : ""}>
        {number}
      </span>

      {/* Meeting indicator overlay */}
      {isMeeting && (
        <span className="text-xs md:text-sm animate-bounce text-yellow-300 font-extrabold">
          💜 Pertemuan
        </span>
      )}

      {/* Trace History Badges (🔴 ✓ / 🔵 ✓) */}
      {!isMeeting && (
        <div className="absolute top-0.5 right-1 flex items-center gap-0.5 text-xs font-black">
          {hasHistoryA && <span className="text-rose-600 drop-shadow-sm" title="Jejak Amplop A">🔴✓</span>}
          {hasHistoryB && <span className="text-blue-600 drop-shadow-sm" title="Jejak Amplop B">🔵✓</span>}
        </div>
      )}
    </motion.button>
  );
};
