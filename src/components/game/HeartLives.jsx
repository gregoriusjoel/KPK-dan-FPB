import React from 'react';
import { motion } from 'framer-motion';

export const HeartLives = ({ lives = 3 }) => {
  const maxLives = 3;
  const hearts = Array.from({ length: maxLives });

  return (
    <div className="flex items-center gap-1">
      {hearts.map((_, idx) => {
        const isFilled = idx < lives;
        return (
          <motion.span
            key={idx}
            initial={{ scale: 0.8 }}
            animate={{ scale: isFilled ? [1, 1.2, 1] : 0.9 }}
            transition={{ duration: 0.3 }}
            className={`text-xl md:text-2xl ${isFilled ? 'text-rose-500 drop-shadow' : 'text-slate-300 opacity-40'}`}
          >
            ❤️
          </motion.span>
        );
      })}
    </div>
  );
};
