import React from 'react';
import { HeartLives } from './HeartLives';

export const ScoreBoard = ({ mode = "KPK", steps = 0, score = 0, target = "?", lives = 3 }) => {
  return (
    <div className="bg-white/95 rounded-2xl p-4 border-2 border-slate-100 shadow-game-sm grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
      {/* Mode & Target */}
      <div className="bg-purple-50 rounded-xl p-2.5 border border-purple-100 flex flex-col justify-center">
        <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">Mode Game</span>
        <span className="text-lg md:text-xl font-black text-game-purpleDark">{mode}</span>
      </div>

      {/* Steps */}
      <div className="bg-sky-50 rounded-xl p-2.5 border border-sky-100 flex flex-col justify-center">
        <span className="text-xs font-bold text-sky-600 uppercase tracking-wide">Langkah</span>
        <span className="text-lg md:text-xl font-black text-sky-700">{steps}</span>
      </div>

      {/* Score / XP */}
      <div className="bg-amber-50 rounded-xl p-2.5 border border-amber-100 flex flex-col justify-center">
        <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">Skor XP</span>
        <span className="text-lg md:text-xl font-black text-amber-700">⭐ {score}</span>
      </div>

      {/* Target & Lives */}
      <div className="bg-rose-50 rounded-xl p-2.5 border border-rose-100 flex flex-col justify-center items-center">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-wide mb-1">Kesempatan</span>
        <HeartLives lives={lives} />
      </div>
    </div>
  );
};
