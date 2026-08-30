/**
 * Utility perhitungan skor, XP, dan bintang permainan
 */

export const SCORE_RULES = {
  VALID_MOVE: 10,
  TARGET_HIT: 50,
  NO_MISTAKE_BONUS: 20,
  NO_HINT_BONUS: 10,
  LEVEL_COMPLETION: 25,
};

/**
 * Menghitung total XP perolehan dan jumlah bintang (1-5) dari hasil ronde
 * @param {object} params
 * @param {number} params.steps
 * @param {number} params.mistakes
 * @param {number} params.hintsUsed
 * @param {boolean} params.isLevel
 * @returns {{ xp: number, stars: number, breakdown: object }}
 */
export function calculateReward({ steps, mistakes, hintsUsed, isLevel = false }) {
  let xp = SCORE_RULES.TARGET_HIT;
  
  // Bonus valid moves (per pergerakan sukses minimal)
  xp += SCORE_RULES.VALID_MOVE * 2;

  if (isLevel) {
    xp += SCORE_RULES.LEVEL_COMPLETION;
  }

  if (mistakes === 0) {
    xp += SCORE_RULES.NO_MISTAKE_BONUS;
  } else {
    xp = Math.max(20, xp - mistakes * 5);
  }

  if (hintsUsed === 0) {
    xp += SCORE_RULES.NO_HINT_BONUS;
  } else {
    xp = Math.max(20, xp - hintsUsed * 5);
  }

  // Hitung jumlah bintang (1 - 5 bintang)
  let stars = 5;
  if (mistakes >= 1) stars -= 1;
  if (mistakes >= 3) stars -= 1;
  if (hintsUsed >= 2) stars -= 1;
  if (steps > 15) stars -= 1;
  stars = Math.max(1, stars);

  return {
    xp,
    stars,
    breakdown: {
      targetHit: SCORE_RULES.TARGET_HIT,
      noMistakesBonus: mistakes === 0 ? SCORE_RULES.NO_MISTAKE_BONUS : 0,
      noHintBonus: hintsUsed === 0 ? SCORE_RULES.NO_HINT_BONUS : 0,
      levelBonus: isLevel ? SCORE_RULES.LEVEL_COMPLETION : 0,
    }
  };
}

/**
 * Menghitung Level akun berdasarkan Total XP
 * Every 100 XP = 1 Account Level
 */
export function getPlayerLevel(totalXP) {
  const level = Math.floor(totalXP / 100) + 1;
  const currentLevelXP = totalXP % 100;
  const progressPercent = Math.min(100, Math.floor((currentLevelXP / 100) * 100));
  return {
    level,
    currentLevelXP,
    nextLevelXP: 100,
    progressPercent,
  };
}
