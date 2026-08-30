import React from 'react';
import { motion } from 'framer-motion';

export const CharacterMascot = ({ emotion = "happy", message = "" }) => {
  // Emotion emojis / icons
  const mascots = {
    happy: "🦊",
    thinking: "🤔",
    excited: "🎉",
    sad: "😅",
  };

  return (
    <div className="flex items-center gap-3">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-300 to-yellow-400 border-2 border-white shadow-game-sm flex items-center justify-center text-3xl select-none"
      >
        {mascots[emotion] || mascots.happy}
      </motion.div>
      {message && (
        <div className="bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm text-xs md:text-sm font-bold text-slate-700 relative">
          <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-6 border-t-transparent border-r-8 border-r-white border-b-6 border-b-transparent" />
          {message}
        </div>
      )}
    </div>
  );
};
