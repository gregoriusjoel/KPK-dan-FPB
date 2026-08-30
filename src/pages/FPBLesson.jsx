import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { MiniQuiz } from '../components/learn/MiniQuiz';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { sound } from '../utils/sound';

export const FPBLesson = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <Link to="/learn" onClick={() => sound.playClick()} className="inline-flex items-center gap-2 text-game-purple font-bold hover:underline">
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali ke Menu Belajar</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-slate-100 shadow-game-md space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500 text-white flex items-center justify-center text-3xl font-black shadow-game-sm">
            🏆
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800">
              Belajar FPB (Faktor Persekutuan Terbesar)
            </h1>
            <p className="text-slate-500 font-bold text-sm md:text-base">
              FPB adalah faktor yang sama (persekutuan) dan bernilai paling besar.
            </p>
          </div>
        </div>

        {/* Step by step visualization */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h4 className="font-bold text-slate-800 text-lg">
            Contoh: Mencari FPB dari <span className="text-indigo-600 font-black">12</span> dan <span className="text-indigo-600 font-black">18</span>
          </h4>

          <div className="space-y-2 text-sm md:text-base font-semibold">
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Faktor dari 12:</span>
              <span className="font-bold text-slate-800">1, 2, 3, 4, <span className="text-indigo-600 font-black bg-indigo-100 px-1 rounded">6</span>, 12</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Faktor dari 18:</span>
              <span className="font-bold text-slate-800">1, 2, 3, <span className="text-indigo-600 font-black bg-indigo-100 px-1 rounded">6</span>, 9, 18</span>
            </div>
          </div>

          <div className="bg-indigo-100 border-2 border-indigo-300 rounded-xl p-4 text-center">
            <span className="font-bold text-indigo-900 text-sm block">
              Faktor yang sama adalah 1, 2, 3, dan 6. Yang paling besar adalah:
            </span>
            <span className="text-2xl font-black text-indigo-700 block mt-1">
              🏆 FPB dari 12 dan 18 = 6
            </span>
          </div>
        </div>

        {/* Mini Quiz */}
        <MiniQuiz
          question="Berapakah FPB dari 8 dan 12?"
          options={[2, 4, 6]}
          correctAnswer={4}
          explanation="Faktor 8 = 1, 2, 4, 8. Faktor 12 = 1, 2, 3, 4, 6, 12. Faktor terbesar yang sama adalah 4!"
        />

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Link to="/play/fpb/levels" onClick={() => sound.playClick()}>
            <Button variant="primary">
              <Gamepad2 className="w-5 h-5" />
              <span>Mainkan Game FPB Sekarang</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
