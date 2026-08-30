import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { VisualTimeline } from '../components/learn/VisualTimeline';
import { MiniQuiz } from '../components/learn/MiniQuiz';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { sound } from '../utils/sound';

export const MultipleLesson = () => {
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
          <div className="w-14 h-14 rounded-2xl bg-sky-400 text-white flex items-center justify-center text-3xl font-black shadow-game-sm">
            ✖️
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800">
              Belajar Kelipatan Bilangan
            </h1>
            <p className="text-slate-500 font-bold text-sm md:text-base">
              Kelipatan adalah hasil perkalian suatu bilangan dengan bilangan bulat (1, 2, 3, dst).
            </p>
          </div>
        </div>

        {/* Visual Timeline Animation */}
        <VisualTimeline baseNumber={4} count={6} />

        {/* Mini Quiz */}
        <MiniQuiz
          question="Mana yang merupakan kelipatan dari 5?"
          options={[12, 15, 18]}
          correctAnswer={15}
          explanation="15 adalah kelipatan dari 5 karena 5 × 3 = 15!"
        />

        {/* CTA */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Link to="/play/kpk/levels" onClick={() => sound.playClick()}>
            <Button variant="secondary">
              <Gamepad2 className="w-5 h-5" />
              <span>Mainkan Game KPK</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
