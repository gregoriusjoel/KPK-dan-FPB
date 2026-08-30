import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { VisualDivision } from '../components/learn/VisualDivision';
import { MiniQuiz } from '../components/learn/MiniQuiz';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { sound } from '../utils/sound';

export const FactorLesson = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Top Back Link */}
      <Link to="/learn" onClick={() => sound.playClick()} className="inline-flex items-center gap-2 text-game-purple font-bold hover:underline">
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali ke Menu Belajar</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-slate-100 shadow-game-md space-y-6">
        {/* Title */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center text-3xl font-black shadow-game-sm">
            🔢
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800">
              Belajar Faktor Bilangan
            </h1>
            <p className="text-slate-500 font-bold text-sm md:text-base">
              Faktor adalah bilangan yang dapat membagi habis bilangan lain tanpa sisa.
            </p>
          </div>
        </div>

        {/* Visual Explanation */}
        <VisualDivision number={6} />

        {/* Mini Quiz */}
        <MiniQuiz
          question="Mana yang merupakan faktor dari 12?"
          options={[5, 3, 7]}
          correctAnswer={3}
          explanation="3 adalah faktor dari 12 karena 12 ÷ 3 = 4 tanpa sisa!"
        />

        {/* CTA to Practice FPB */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Link to="/play/fpb/levels" onClick={() => sound.playClick()}>
            <Button variant="primary">
              <Gamepad2 className="w-5 h-5" />
              <span>Mainkan Game FPB</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
