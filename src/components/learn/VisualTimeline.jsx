import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const VisualTimeline = ({ baseNumber = 4, count = 6 }) => {
  const multiples = Array.from({ length: count }, (_, i) => baseNumber * (i + 1));
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-inner">
      <h4 className="font-bold text-slate-800 text-lg mb-4 text-center">
        🏃 Visual Timeline Kelipatan <span className="text-game-blue text-2xl font-black">{baseNumber}</span>
      </h4>

      {/* Interactive jump line */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto py-4 px-2">
        {multiples.map((num, idx) => {
          const isActive = idx <= activeStep;
          return (
            <React.Fragment key={num}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setActiveStep(idx)}
                className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex flex-col items-center justify-center font-black text-base md:text-lg border-2 transition-all relative shrink-0 ${
                  isActive
                    ? 'bg-game-blue text-white border-blue-700 shadow-game-sm scale-105'
                    : 'bg-white text-slate-400 border-slate-200'
                }`}
              >
                {idx === activeStep && (
                  <motion.span
                    layoutId="mascot-jump"
                    className="absolute -top-6 text-xl"
                  >
                    🐰
                  </motion.span>
                )}
                {num}
              </motion.button>
              {idx < multiples.length - 1 && (
                <span className="text-slate-300 font-bold text-lg shrink-0">→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Summary */}
      <div className="bg-blue-100/80 border-2 border-blue-300 rounded-xl p-4 text-center mt-4">
        <span className="font-bold text-blue-900 text-sm block mb-1">
          Kelipatan {baseNumber} adalah:
        </span>
        <div className="font-black text-blue-800 text-lg">
          {multiples.join(", ")}...
        </div>
      </div>
    </div>
  );
};
