import React, { useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import { getPlayerLevel } from '../utils/scoring';
import { badgesData } from '../data/badges';
import { ProgressBar } from '../components/common/ProgressBar';
import { BadgeCard } from '../components/progress/BadgeCard';
import { StatsOverview } from '../components/progress/StatsOverview';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Award, RotateCcw, Trophy } from 'lucide-react';
import { sound } from '../utils/sound';

export const Progress = () => {
  const { progress, resetAllProgress } = useProgress();
  const playerLvl = getPlayerLevel(progress.totalXP);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const handleConfirmReset = () => {
    sound.playClick();
    resetAllProgress();
    setIsResetModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 flex items-center justify-center gap-2">
          <span>🏆 PROGRES SAYA</span>
        </h1>
        <p className="text-slate-500 font-bold text-base md:text-lg">
          Pantau statistik perolehan XP, level, dan koleksi lencanamu!
        </p>
      </div>

      {/* Account Level Card - Solid Indigo */}
      <div className="bg-indigo-600 rounded-3xl p-6 md:p-8 text-white shadow-xl border-4 border-indigo-500 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center text-3xl font-black shadow-game-sm shrink-0">
              👑
            </div>
            <div>
              <span className="text-amber-300 font-bold text-sm block">LEVEL AKUN</span>
              <h2 className="text-3xl font-black">Level {playerLvl.level}</h2>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-center font-black text-xl text-yellow-300">
            ⭐ {progress.totalXP} Total XP
          </div>
        </div>

        <ProgressBar
          progress={playerLvl.progressPercent}
          color="bg-amber-400"
          height="h-5"
          showLabel
          label={`Progress ke Level ${playerLvl.level + 1}`}
        />
      </div>

      {/* Mode Completion Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-game-sm space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-800 text-lg">🎯 Mode KPK</h4>
            <span className="font-black text-rose-600 text-sm">Level Max {progress.kpkLevel}</span>
          </div>
          <ProgressBar progress={Math.min(100, Math.floor((progress.completedKPKLevels.length / 6) * 100))} color="bg-rose-500" height="h-4" showLabel label="Kelengkapan Level KPK" />
        </div>

        <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-game-sm space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-800 text-lg">🏆 Mode FPB</h4>
            <span className="font-black text-blue-600 text-sm">Level Max {progress.fpbLevel}</span>
          </div>
          <ProgressBar progress={Math.min(100, Math.floor((progress.completedFPBLevels.length / 6) * 100))} color="bg-blue-600" height="h-4" showLabel label="Kelengkapan Level FPB" />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-game-sm space-y-4">
        <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
          <span>📊 Statistik Permainan</span>
        </h3>
        <StatsOverview statistics={progress.statistics || {}} />
      </div>

      {/* Badges Collection */}
      <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-game-sm space-y-4">
        <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
          <span>🏅 Koleksi Badge</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {badgesData.map((b) => {
            const isUnlocked = progress.unlockedBadges && progress.unlockedBadges.includes(b.id);
            return <BadgeCard key={b.id} badge={b} isUnlocked={isUnlocked} />;
          })}
        </div>
      </div>

      {/* Reset Progress Button */}
      <div className="pt-4 flex justify-center">
        <Button variant="danger" size="sm" onClick={() => setIsResetModalOpen(true)}>
          <RotateCcw className="w-4 h-4" />
          <span>🔄 Reset Progress</span>
        </Button>
      </div>

      {/* Confirm Reset Modal */}
      <Modal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        title="⚠️ Reset Progress Permainan?"
      >
        <div className="space-y-4">
          <p className="text-slate-600 font-medium">
            Apakah kamu yakin ingin mereset seluruh data progress, XP, level, dan badge? Tindakan ini tidak dapat dibatalkan.
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setIsResetModalOpen(false)}>
              Batal
            </Button>
            <Button variant="danger" size="sm" onClick={handleConfirmReset}>
              Ya, Reset Progress
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
