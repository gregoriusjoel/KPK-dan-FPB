import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { kpkLevels } from '../data/kpkLevels';
import { fpbLevels } from '../data/fpbLevels';
import { useProgress } from '../hooks/useProgress';
import { ArrowLeft, Lock, Star } from 'lucide-react';
import { sound } from '../utils/sound';

export const LevelSelection = () => {
  const { mode = "kpk" } = useParams();
  const isKPK = mode.toLowerCase() === "kpk";
  const levels = isKPK ? kpkLevels : fpbLevels;

  const { progress } = useProgress();
  const maxUnlockedLevel = isKPK ? progress.kpkLevel : progress.fpbLevel;
  const completedList = isKPK ? progress.completedKPKLevels : progress.completedFPBLevels;

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link to="/play" onClick={() => sound.playClick()} className="inline-flex items-center gap-2 text-game-purple font-bold hover:underline">
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </Link>
        <h1 className="text-2xl md:text-3xl font-black text-slate-800 flex items-center gap-2">
          <span>{isKPK ? '🎯 Level KPK' : '🏆 Level FPB'}</span>
        </h1>
        <div className="w-20" />
      </div>

      {/* Levels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {levels.map((lvl) => {
          const isUnlocked = lvl.id <= maxUnlockedLevel;
          const isCompleted = completedList.includes(lvl.id);

          return (
            <motion.div
              key={lvl.id}
              whileHover={{ y: isUnlocked ? -4 : 0 }}
              className={`rounded-3xl p-6 border-2 flex flex-col justify-between transition-all ${
                isUnlocked
                  ? 'bg-white border-slate-200 shadow-game-md'
                  : 'bg-slate-100/70 border-slate-200 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-black text-lg text-slate-800">{lvl.title}</span>
                  {isUnlocked ? (
                    isCompleted ? (
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 font-black text-xs rounded-full flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" /> Selesai
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-amber-100 text-amber-700 font-bold text-xs rounded-full">
                        {lvl.difficulty}
                      </span>
                    )
                  ) : (
                    <span className="p-1.5 bg-slate-200 text-slate-500 rounded-full">
                      <Lock className="w-4 h-4" />
                    </span>
                  )}
                </div>

                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 mb-4 font-bold text-slate-700 text-center text-lg">
                  Angka {lvl.a} & {lvl.b}
                </div>

                <p className="text-slate-500 text-xs font-medium mb-6">
                  {lvl.description}
                </p>
              </div>

              {isUnlocked ? (
                <Link to={`/play/${mode.toLowerCase()}/${lvl.id}`} onClick={() => sound.playClick()}>
                  <button className={`w-full py-3 px-4 rounded-xl font-bold text-white shadow-game-sm transition-all ${
                    isKPK ? 'bg-rose-500 hover:bg-rose-600' : 'bg-blue-600 hover:bg-blue-700'
                  }`}>
                    🚀 Mainkan Level {lvl.id}
                  </button>
                </Link>
              ) : (
                <button disabled className="w-full py-3 px-4 rounded-xl font-bold bg-slate-300 text-slate-500 cursor-not-allowed">
                  🔒 Terkunci
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
