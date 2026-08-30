import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const FeedbackMessage = ({ feedback }) => {
  if (!feedback || !feedback.text) return null;

  const typeStyles = {
    info: "bg-blue-50 border-blue-300 text-blue-800",
    ok: "bg-emerald-50 border-emerald-400 text-emerald-800",
    bad: "bg-rose-50 border-rose-300 text-rose-800",
    meet: "bg-purple-50 border-purple-400 text-purple-900 shadow-glow-purple",
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={feedback.text}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className={`p-4 rounded-2xl border-2 text-center font-bold text-sm md:text-base shadow-sm ${typeStyles[feedback.type] || typeStyles.info}`}
      >
        {feedback.text}
      </motion.div>
    </AnimatePresence>
  );
};
