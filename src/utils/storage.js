/**
 * Utility LocalStorage persistence untuk simpan data progress pemain
 */

const STORAGE_KEY = "berburu-kpk-fpb-progress";

export const DEFAULT_PROGRESS = {
  totalXP: 0,
  kpkLevel: 1,
  fpbLevel: 1,
  completedKPKLevels: [],
  completedFPBLevels: [],
  unlockedBadges: ["novice"],
  statistics: {
    gamesPlayed: 0,
    gamesWon: 0,
    correctMoves: 0,
    totalMistakes: 0,
    hintsUsed: 0
  },
  streak: 1,
  lastPlayedDate: new Date().toISOString().split("T")[0],
  soundEnabled: true
};

/**
 * Memuat progress dari LocalStorage
 */
export function loadProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(data);
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch (error) {
    console.error("Gagal membaca LocalStorage progress:", error);
    return DEFAULT_PROGRESS;
  }
}

/**
 * Menyimpan progress ke LocalStorage
 */
export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Gagal menyimpan progress ke LocalStorage:", error);
  }
}

/**
 * Mereset progress ke state default
 */
export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Gagal mereset LocalStorage:", error);
  }
  return DEFAULT_PROGRESS;
}
