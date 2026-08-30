import React, { useState } from 'react';
import { sound } from '../../utils/sound';

export const MiniQuiz = ({
  question = "Mana yang merupakan faktor dari 12?",
  options = [5, 3, 7],
  correctAnswer = 3,
  explanation = "3 adalah faktor dari 12 karena 12 ÷ 3 = 4 tanpa sisa."
}) => {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (opt) => {
    setSelected(opt);
    setSubmitted(true);

    if (opt === correctAnswer) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const isCorrect = selected === correctAnswer;

  return (
    <div className="bg-white rounded-2xl p-6 border-2 border-slate-100 shadow-game-sm">
      <h5 className="font-bold text-slate-800 text-base md:text-lg mb-4 flex items-center gap-2">
        <span>❓ Mini Kuis</span>
      </h5>
      <p className="text-slate-700 font-bold text-lg mb-4">{question}</p>

      <div className="flex flex-wrap gap-3 mb-4">
        {options.map((opt) => {
          let btnClass = "bg-slate-100 border-2 border-slate-200 text-slate-800 hover:bg-slate-200";
          if (submitted) {
            if (opt === correctAnswer) {
              btnClass = "bg-emerald-500 border-2 border-emerald-700 text-white font-black shadow-game-sm";
            } else if (opt === selected) {
              btnClass = "bg-rose-500 border-2 border-rose-700 text-white font-black shadow-game-sm";
            }
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={submitted}
              className={`px-6 py-3 rounded-xl font-bold text-lg transition-all ${btnClass}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className={`p-4 rounded-xl border-2 ${isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-rose-50 border-rose-300 text-rose-800'}`}>
          <div className="font-black text-lg mb-1">
            {isCorrect ? '🎉 Hebat!' : '🤔 Hampir!'}
          </div>
          <p className="text-sm font-semibold">{explanation}</p>
        </div>
      )}
    </div>
  );
};
