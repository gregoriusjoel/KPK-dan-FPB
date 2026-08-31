import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { calculateReward } from '../utils/scoring';
import { getFactors, getMultiples } from '../utils/math';
import { Button } from '../components/common/Button';
import { Star, RotateCcw, ArrowRight, Home } from 'lucide-react';
import { sound } from '../utils/sound';

export const Result = ({
  mode = "KPK",
  numberA = 4,
  numberB = 6,
  target = 12,
  steps = 0,
  mistakes = 0,
  hintsUsed = 0,
  levelId,
  hasNextLevel = false,
  isCustom = false,
  onNextLevel,
  onReplay,
  onLevelComplete
}) => {
  const navigate = useNavigate();
  const reward = calculateReward({ steps, mistakes, hintsUsed, isLevel: !isCustom });

  useEffect(() => {
    sound.playVictory();
    // Fire celebratory confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    if (onLevelComplete) {
      onLevelComplete(reward.xp);
    }
  }, []);

  const isKPK = mode === "KPK";

  // Compute educational breakdown strings
  const factorsA = getFactors(numberA);
  const factorsB = getFactors(numberB);
  const commonFactors = factorsA.filter(f => factorsB.includes(f));

  const multiplesA = getMultiples(numberA, target + numberA * 2);
  const multiplesB = getMultiples(numberB, target + numberB * 2);

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-[9999] bg-slate-900/80 backdrop-blur-md overflow-y-auto p-4 sm:p-6 py-6 sm:py-8 flex justify-center items-start sm:items-center">
      <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 max-w-xl w-full border-4 border-amber-300 shadow-2xl space-y-4 sm:space-y-6 text-center animate-in zoom-in-95 duration-200 my-auto">
        {/* Victory Header */}
        <div className="space-y-1.5 sm:space-y-2">
          <div className="text-4xl sm:text-5xl animate-bounce">🎉</div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
            LEVEL SELESAI!
          </h2>
          <div className="inline-block px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-amber-400 text-slate-900 font-black text-lg sm:text-xl shadow-sm border border-amber-500">
            {mode} dari {numberA} & {numberB} = {target}
          </div>
        </div>


        {/* Stars */}
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`w-8 h-8 ${
                idx < reward.stars
                  ? 'fill-amber-400 text-amber-400 drop-shadow'
                  : 'text-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Stats Grid */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-3 gap-3 text-center">
          <div>
            <span className="text-xs text-slate-500 font-bold block">Langkah</span>
            <span className="text-lg font-black text-slate-800">{steps}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold block">Kesalahan</span>
            <span className="text-lg font-black text-rose-600">{mistakes}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold block">Hint Usages</span>
            <span className="text-lg font-black text-amber-600">{hintsUsed}</span>
          </div>
        </div>

        {/* XP Reward Banner */}
        <div className="bg-amber-100 border-2 border-amber-300 p-3 rounded-2xl font-black text-amber-900 text-xl flex items-center justify-center gap-2 shadow-sm">
          <span>⭐ +{reward.xp} XP</span>
        </div>

        {/* Step-by-Step Educational Explanation */}
        <div className="bg-purple-50/80 p-5 rounded-2xl border-2 border-purple-200 text-left space-y-3">
          <h4 className="font-bold text-game-purpleDark text-base border-b border-purple-200 pb-2">
            💡 Kenapa jawabannya {target}?
          </h4>

          {isKPK ? (
            <div className="text-xs md:text-sm space-y-2 text-slate-700 font-semibold">
              <p>
                Kelipatan {numberA}: <span className="font-bold text-slate-900">{multiplesA.slice(0, 5).join(", ")}...</span>
              </p>
              <p>
                Kelipatan {numberB}: <span className="font-bold text-slate-900">{multiplesB.slice(0, 5).join(", ")}...</span>
              </p>
              <p className="text-purple-900 font-bold">
                Angka persekutuan pertama tempat mereka bertemu adalah <span className="text-purple-700 bg-purple-200 px-2 py-0.5 rounded font-black">{target}</span>.
              </p>
              <p className="text-slate-600 font-bold italic">
                Jadi KPK dari {numberA} dan {numberB} adalah {target}.
              </p>
            </div>
          ) : (
            <div className="text-xs md:text-sm space-y-2 text-slate-700 font-semibold">
              <p>
                Faktor {numberA}: <span className="font-bold text-slate-900">{factorsA.join(", ")}</span>
              </p>
              <p>
                Faktor {numberB}: <span className="font-bold text-slate-900">{factorsB.join(", ")}</span>
              </p>
              <p>
                Faktor yang sama: <span className="font-bold text-slate-900">{commonFactors.join(", ")}</span>
              </p>
              <p className="text-purple-900 font-bold">
                Faktor persekutuan yang paling besar adalah <span className="text-purple-700 bg-purple-200 px-2 py-0.5 rounded font-black">{target}</span>.
              </p>
              <p className="text-slate-600 font-bold italic">
                Jadi FPB dari {numberA} dan {numberB} adalah {target}.
              </p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {onReplay && (
            <Button variant="outline" fullWidth onClick={onReplay}>
              <RotateCcw className="w-5 h-5" />
              <span>MAIN LAGI</span>
            </Button>
          )}

          {hasNextLevel && onNextLevel && (
            <Button variant="primary" fullWidth onClick={onNextLevel}>
              <ArrowRight className="w-5 h-5" />
              <span>LEVEL BERIKUTNYA</span>
            </Button>
          )}

          <Button variant="secondary" fullWidth onClick={() => navigate('/play')}>
            <Home className="w-5 h-5" />
            <span>KEMBALI MENU</span>
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};
