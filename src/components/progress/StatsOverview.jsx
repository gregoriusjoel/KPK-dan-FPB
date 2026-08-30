import React from 'react';

export const StatsOverview = ({ statistics }) => {
  const statsList = [
    { label: "Permainan Dimainkan", value: statistics.gamesPlayed || 0, icon: "🎮", color: "bg-blue-50 text-blue-700" },
    { label: "Level Dimenangkan", value: statistics.gamesWon || 0, icon: "🏆", color: "bg-amber-50 text-amber-700" },
    { label: "Langkah Benar", value: statistics.correctMoves || 0, icon: "🎯", color: "bg-emerald-50 text-emerald-700" },
    { label: "Total Kesalahan", value: statistics.totalMistakes || 0, icon: "😅", color: "bg-rose-50 text-rose-700" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {statsList.map((st) => (
        <div key={st.label} className={`p-4 rounded-2xl border border-slate-100 shadow-sm text-center ${st.color}`}>
          <span className="text-2xl mb-1 block">{st.icon}</span>
          <span className="text-2xl font-black block">{st.value}</span>
          <span className="text-xs font-bold opacity-80">{st.label}</span>
        </div>
      ))}
    </div>
  );
};
