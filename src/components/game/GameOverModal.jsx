import React from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Button } from '../common/Button';
import { RotateCcw, Home, Frown } from 'lucide-react';
import { sound } from '../../utils/sound';

export const GameOverModal = ({
  mode = "KPK",
  numberA,
  numberB,
  steps = 0,
  onReplay
}) => {
  const navigate = useNavigate();

  const handleReplay = () => {
    sound.playClick();
    if (onReplay) onReplay();
  };

  const handleBackMenu = () => {
    sound.playClick();
    navigate('/play');
  };

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-[9999] bg-slate-900/80 backdrop-blur-md overflow-y-auto p-4 sm:p-6 py-6 sm:py-8 flex justify-center items-start sm:items-center">
      <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 max-w-lg w-full border-4 border-rose-400 shadow-2xl space-y-4 sm:space-y-6 text-center animate-in zoom-in-95 duration-200 my-auto">
        {/* Header Emoji */}
        <div className="space-y-1.5 sm:space-y-2">
          <div className="text-4xl sm:text-5xl animate-bounce">😮</div>
          <h2 className="text-2xl sm:text-3xl font-black text-rose-600">
            KESEMPATAN HABIS!
          </h2>
          <p className="text-slate-600 font-extrabold text-xs sm:text-sm md:text-base">
            Jangan khawatir, gagal adalah bagian dari belajar! Kamu bisa mencoba lagi.
          </p>
        </div>


        {/* Level Info Banner */}
        <div className="bg-rose-50 border-2 border-rose-200 p-4 rounded-2xl space-y-1 text-center">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wide block">
            Mode {mode} — Angka {numberA} & {numberB}
          </span>
          <span className="text-slate-700 font-bold text-sm block">
            Langkah yang dilakukan: <span className="text-slate-900 font-black">{steps}</span>
          </span>
        </div>

        {/* Encouraging Tip */}
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-left text-xs md:text-sm font-semibold text-amber-900 flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <span className="font-extrabold block mb-0.5">Tips Berburu:</span>
            <span>
              {mode === "KPK"
                ? `Cari kelipatan dari ${numberA} dan ${numberB} dengan perlahan. Gunakan fitur Petunjuk 💡 jika kamu merasa bingung!`
                : `Cari faktor yang dapat membagi ${numberA} dan ${numberB} tanpa sisa.`}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button variant="danger" fullWidth onClick={handleReplay}>
            <RotateCcw className="w-5 h-5" />
            <span>🔄 ULANGI LEVEL</span>
          </Button>

          <Button variant="outline" fullWidth onClick={handleBackMenu}>
            <Home className="w-5 h-5" />
            <span>🏠 KEMBALI MENU</span>
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};
