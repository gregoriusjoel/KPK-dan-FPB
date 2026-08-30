import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const VisualDivision = ({ number = 6 }) => {
  const steps = [
    { div: 1, res: 6, isFactor: true },
    { div: 2, res: 3, isFactor: true },
    { div: 3, res: 2, isFactor: true },
    { div: 4, res: "1 sisa 2", isFactor: false },
    { div: 5, res: "1 sisa 1", isFactor: false },
    { div: 6, res: 1, isFactor: true },
  ];

  const factors = steps.filter(s => s.isFactor).map(s => s.div);

  return (
    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-inner">
      <h4 className="font-bold text-slate-800 text-lg mb-4 text-center">
        🔎 Mencari Faktor dari <span className="text-game-purple text-2xl font-black">{number}</span>
      </h4>

      {/* Step by step division cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {steps.map((s, idx) => (
          <motion.div
            key={s.div}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
            className={`p-3 rounded-xl border-2 flex items-center justify-between ${
              s.isFactor ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-700 opacity-60'
            }`}
          >
            <span className="font-bold text-base">
              {number} ÷ {s.div} = {s.res}
            </span>
            <span className="font-black text-lg">
              {s.isFactor ? '✓' : '✕'}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-amber-100/80 border-2 border-amber-300 rounded-xl p-4 text-center">
        <span className="font-bold text-amber-900 text-sm block mb-1">
          Maka, Faktor dari {number} adalah:
        </span>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {factors.map((f) => (
            <span key={f} className="px-3 py-1 bg-amber-400 text-slate-900 font-black rounded-lg text-lg shadow-sm">
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
