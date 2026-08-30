import React from 'react';
import { motion } from 'framer-motion';

export const BadgeCard = ({ badge, isUnlocked = false }) => {
  return (
    <motion.div
      whileHover={{ y: isUnlocked ? -4 : 0 }}
      className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all ${
        isUnlocked
          ? 'bg-white border-amber-300 shadow-game-sm'
          : 'bg-slate-100/70 border-slate-200 opacity-60 grayscale'
      }`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
        isUnlocked ? 'bg-amber-100 text-amber-600 border border-amber-200' : 'bg-slate-200 text-slate-400'
      }`}>
        {isUnlocked ? badge.icon : '🔒'}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-slate-800 text-base">{badge.name}</h4>
          {isUnlocked && (
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
              Terbuka
            </span>
          )}
        </div>
        <p className="text-slate-500 text-xs font-medium mt-1">
          {badge.description}
        </p>
      </div>
    </motion.div>
  );
};
