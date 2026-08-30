import React, { createContext, useState, useEffect, useContext } from 'react';
import { loadProgress, saveProgress, resetProgress as clearStorage } from '../utils/storage';
import { badgesData } from '../data/badges';
import { sound } from '../utils/sound';

export const GameProgressContext = createContext(null);

export const GameProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(() => loadProgress());

  // Check and update badges whenever progress changes
  useEffect(() => {
    saveProgress(progress);
    sound.enabled = progress.soundEnabled;
  }, [progress]);

  const addXP = (amount) => {
    setProgress((prev) => {
      const newXP = prev.totalXP + amount;
      const updated = { ...prev, totalXP: newXP };
      return checkNewBadges(updated);
    });
  };

  const completeLevel = (mode, levelId, rewardXP) => {
    setProgress((prev) => {
      const isKPK = mode === "KPK";
      const completedList = isKPK ? prev.completedKPKLevels : prev.completedFPBLevels;
      const alreadyCompleted = completedList.includes(levelId);
      const newCompleted = alreadyCompleted ? completedList : [...completedList, levelId];

      const currentMaxLevel = isKPK ? prev.kpkLevel : prev.fpbLevel;
      const nextMaxLevel = Math.max(currentMaxLevel, levelId + 1);

      const updated = {
        ...prev,
        totalXP: prev.totalXP + (alreadyCompleted ? Math.floor(rewardXP / 2) : rewardXP),
        [isKPK ? "completedKPKLevels" : "completedFPBLevels"]: newCompleted,
        [isKPK ? "kpkLevel" : "fpbLevel"]: nextMaxLevel,
        statistics: {
          ...prev.statistics,
          gamesPlayed: prev.statistics.gamesPlayed + 1,
          gamesWon: prev.statistics.gamesWon + 1,
        }
      };
      return checkNewBadges(updated);
    });
  };

  const recordMove = (isCorrect) => {
    setProgress((prev) => ({
      ...prev,
      statistics: {
        ...prev.statistics,
        correctMoves: prev.statistics.correctMoves + (isCorrect ? 1 : 0),
        totalMistakes: prev.statistics.totalMistakes + (isCorrect ? 0 : 1),
      }
    }));
  };

  const toggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      sound.enabled = nextSound;
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const resetAllProgress = () => {
    const defaultData = clearStorage();
    setProgress(defaultData);
  };

  const checkNewBadges = (currentProgress) => {
    const newlyUnlocked = [...(currentProgress.unlockedBadges || [])];
    let changed = false;

    badgesData.forEach((b) => {
      if (!newlyUnlocked.includes(b.id)) {
        if (b.unlockedByDefault || (b.condition && b.condition(currentProgress))) {
          newlyUnlocked.push(b.id);
          changed = true;
        }
      }
    });

    if (changed) {
      return { ...currentProgress, unlockedBadges: newlyUnlocked };
    }
    return currentProgress;
  };

  return (
    <GameProgressContext.Provider
      value={{
        progress,
        addXP,
        completeLevel,
        recordMove,
        toggleSound,
        resetAllProgress,
      }}
    >
      {children}
    </GameProgressContext.Provider>
  );
};
