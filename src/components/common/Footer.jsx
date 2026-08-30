import React from 'react';

export const Footer = () => {
  return (
    <footer className="mt-16 bg-white border-t border-slate-200 py-8 px-4 text-center">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-bold text-lg text-game-purpleDark">
          <span>🎯 Berburu KPK & FPB</span>
        </div>
        <p className="text-slate-500 text-sm font-medium">
          Belajar matematika jadi lebih mudah, seru, dan menyenangkan! ✨
        </p>
        <p className="text-slate-400 text-xs font-semibold">
          © 2026 Berburu KPK & FPB
        </p>
      </div>
    </footer>
  );
};
