import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { MiniQuiz } from '../components/learn/MiniQuiz';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { sound } from '../utils/sound';

export const KPKLesson = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <Link to="/learn" onClick={() => sound.playClick()} className="inline-flex items-center gap-2 text-game-purple font-bold hover:underline">
        <ArrowLeft className="w-5 h-5" />
        <span>Kembali ke Menu Belajar</span>
      </Link>

      <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-slate-100 shadow-game-md space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center text-3xl font-black shadow-game-sm">
            🎯
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-800">
              Belajar KPK (Kelipatan Persekutuan Terkecil)
            </h1>
            <p className="text-slate-500 font-bold text-sm md:text-base">
              KPK adalah kelipatan yang sama (persekutuan) dan bertemu pertama kali (paling kecil).
            </p>
          </div>
        </div>

        {/* Meeting Visual concept */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h4 className="font-bold text-slate-800 text-lg">
            Contoh: Mencari KPK dari <span className="text-rose-600 font-black">4</span> dan <span className="text-rose-600 font-black">6</span>
          </h4>

          <div className="space-y-3 font-semibold text-sm md:text-base">
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Kelipatan 4:</span>
              <span className="font-bold text-slate-800">4 → 8 → <span className="text-purple-600 font-black bg-purple-100 px-2 py-0.5 rounded border border-purple-300">12 💜</span> → 16 → 20...</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block">Kelipatan 6:</span>
              <span className="font-bold text-slate-800">6 → <span className="text-purple-600 font-black bg-purple-100 px-2 py-0.5 rounded border border-purple-300">12 💜</span> → 18 → 24...</span>
            </div>
          </div>

          <div className="bg-rose-100 border-2 border-rose-300 rounded-xl p-4 text-center">
            <span className="font-bold text-rose-900 text-sm block">
              4 dan 6 bertemu pertama kali di angka 12. Maka:
            </span>
            <span className="text-2xl font-black text-rose-700 block mt-1">
              🎯 KPK dari 4 dan 6 = 12
            </span>
          </div>
        </div>

        {/* Mini Quiz */}
        <MiniQuiz
          question="Berapakah KPK dari 2 dan 3?"
          options={[4, 6, 8]}
          correctAnswer={6}
          explanation="Kelipatan 2: 2, 4, 6... Kelipatan 3: 3, 6... Mereka bertemu pertama kali di angka 6!"
        />

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Link to="/play/kpk/levels" onClick={() => sound.playClick()}>
            <Button variant="danger">
              <Gamepad2 className="w-5 h-5" />
              <span>Mainkan Game KPK Sekarang</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
