import React from 'react';
import { Button } from '../common/Button';
import { Lightbulb } from 'lucide-react';

export const HintCard = ({ hintText = "", hintsUsed = 0, onRequestHint }) => {
  return (
    <div className="bg-amber-50/80 rounded-2xl border-2 border-amber-200 p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-amber-400 text-slate-900 rounded-xl font-bold shadow-game-sm">
          <Lightbulb className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h5 className="font-bold text-amber-900 text-sm md:text-base">
            Butuh Bantuan?
          </h5>
          <p className="text-xs md:text-sm text-amber-700 font-medium">
            {hintText || "Klik tombol petunjuk jika kamu kebingungan."}
          </p>
        </div>
      </div>

      <Button
        variant="accent"
        size="sm"
        disabled={hintsUsed >= 3}
        onClick={onRequestHint}
      >
        <span>💡 Petunjuk ({3 - hintsUsed} tersisa)</span>
      </Button>
    </div>
  );
};
