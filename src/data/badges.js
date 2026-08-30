export const badgesData = [
  {
    id: "novice",
    name: "🏅 Pemula",
    description: "Memulai petualangan berburu angka pertama kali.",
    icon: "🌱",
    unlockedByDefault: true,
  },
  {
    id: "kpk_explorer",
    name: "🎯 KPK Explorer",
    description: "Menyelesaikan minimal 3 level KPK.",
    icon: "🎯",
    condition: (p) => p.completedKPKLevels && p.completedKPKLevels.length >= 3,
  },
  {
    id: "fpb_hunter",
    name: "🏆 FPB Hunter",
    description: "Menyelesaikan minimal 3 level FPB.",
    icon: "🏆",
    condition: (p) => p.completedFPBLevels && p.completedFPBLevels.length >= 3,
  },
  {
    id: "math_star",
    name: "⭐ Math Star",
    description: "Mencapai total perolehan 300+ XP.",
    icon: "⭐",
    condition: (p) => p.totalXP >= 300,
  },
  {
    id: "streak_5",
    name: "🔥 5x Streak",
    description: "Bermain selama 5 hari berturut-turut.",
    icon: "🔥",
    condition: (p) => p.streak >= 5,
  },
  {
    id: "master",
    name: "👑 Master KPK & FPB",
    description: "Menyelesaikan seluruh level KPK dan FPB.",
    icon: "👑",
    condition: (p) => p.completedKPKLevels && p.completedKPKLevels.length >= 6 && p.completedFPBLevels && p.completedFPBLevels.length >= 6,
  }
];
