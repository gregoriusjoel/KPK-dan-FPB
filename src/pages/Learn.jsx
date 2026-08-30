import React from 'react';
import { lessonsData } from '../data/lessons';
import { LessonCard } from '../components/learn/LessonCard';

export const Learn = () => {
  return (
    <div className="space-y-8 py-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 flex items-center justify-center gap-2">
          <span>📚 Yuk Belajar!</span>
        </h1>
        <p className="text-slate-500 font-bold text-base md:text-lg max-w-xl mx-auto">
          Kenali faktor, kelipatan, FPB, dan KPK secara visual sebelum mulai bermain.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessonsData.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
};
