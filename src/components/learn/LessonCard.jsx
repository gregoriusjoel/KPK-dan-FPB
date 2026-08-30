import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { sound } from '../../utils/sound';

export const LessonCard = ({ lesson }) => {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-sm flex flex-col justify-between"
    >
      <div>
        <div className={`w-14 h-14 rounded-2xl ${lesson.color} flex items-center justify-center text-3xl mb-4 shadow-sm font-black`}>
          {lesson.icon}
        </div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-extrabold text-slate-800">{lesson.title}</h3>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            {lesson.difficulty}
          </span>
        </div>
        <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
          {lesson.summary}
        </p>
      </div>

      <Link to={lesson.route} onClick={() => sound.playClick()}>
        <div className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 px-4 rounded-xl text-center shadow-sm transition-all flex items-center justify-center gap-2">
          <span>🚀 Pelajari Materi</span>
        </div>
      </Link>
    </motion.div>
  );
};
