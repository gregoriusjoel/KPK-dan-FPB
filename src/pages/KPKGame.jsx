import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { kpkLevels } from '../data/kpkLevels';
import { useGame } from '../hooks/useGame';
import { useProgress } from '../hooks/useProgress';
import { Envelope } from '../components/game/Envelope';
import { NumberBoard } from '../components/game/NumberBoard';
import { ScoreBoard } from '../components/game/ScoreBoard';
import { FeedbackMessage } from '../components/game/FeedbackMessage';
import { HintCard } from '../components/game/HintCard';
import { GameOverModal } from '../components/game/GameOverModal';
import { Result } from './Result';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { sound } from '../utils/sound';

export const KPKGame = () => {
  const { levelId } = useParams();
  const navigate = useNavigate();
  const levelNum = parseInt(levelId || "1", 10);
  const currentLevel = kpkLevels.find(l => l.id === levelNum) || kpkLevels[0];

  const { completeLevel } = useProgress();

  const game = useGame({
    defaultA: currentLevel.a,
    defaultB: currentLevel.b,
    defaultMode: "KPK",
    isLevelMode: true
  });

  const [selectedEnvelope, setSelectedEnvelope] = useState(null);

  // Sync game board when level changes
  useEffect(() => {
    game.startGame(currentLevel.a, currentLevel.b, "KPK");
  }, [currentLevel.id]);

  const handleCellClick = (n) => {
    if (selectedEnvelope) {
      game.dropEnvelope(selectedEnvelope, n);
      setSelectedEnvelope(null);
    }
  };

  const handleLevelWin = (earnedXP) => {
    completeLevel("KPK", currentLevel.id, earnedXP);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-2">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link to="/play/kpk/levels" onClick={() => sound.playClick()} className="inline-flex items-center gap-2 text-rose-600 font-bold hover:underline">
          <ArrowLeft className="w-5 h-5" />
          <span>Daftar Level KPK</span>
        </Link>
        <h2 className="text-xl md:text-2xl font-black text-slate-800">
          🎯 Berburu KPK — {currentLevel.title}
        </h2>
        <button
          onClick={() => {
            sound.playClick();
            game.startGame(currentLevel.a, currentLevel.b, "KPK");
          }}
          className="p-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 flex items-center gap-1.5 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">Ulangi</span>
        </button>
      </div>

      {/* Score HUD */}
      <ScoreBoard
        mode="KPK"
        steps={game.steps}
        score={game.score}
        lives={game.lives}
        target={game.target}
      />

      {/* Feedback Banner & Hints */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FeedbackMessage feedback={game.feedback} />
        <HintCard
          hintText={game.activeHint}
          hintsUsed={game.hintsUsed}
          onRequestHint={game.requestHint}
        />
      </div>

      {/* Main Game Interface (Desktop: Envelope A | Board | Envelope B; Mobile: Stacked) */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-6 items-center">
        {/* Left Side: Amplop A */}
        <div className="flex flex-col items-center justify-center bg-white/80 p-4 rounded-3xl border border-slate-200 shadow-sm">
          <Envelope
            who="A"
            number={game.numberA}
            pos={game.posA}
            onDragEnd={(who, num) => num && game.dropEnvelope(who, num)}
            onSelect={() => {
              sound.playClick();
              setSelectedEnvelope(selectedEnvelope === "A" ? null : "A");
            }}
            isSelected={selectedEnvelope === "A"}
          />
        </div>

        {/* Center: Number Board */}
        <NumberBoard
          maxBoard={game.maxBoard}
          posA={game.posA}
          posB={game.posB}
          historyA={game.historyA}
          historyB={game.historyB}
          onCellClick={handleCellClick}
        />

        {/* Right Side: Amplop B */}
        <div className="flex flex-col items-center justify-center bg-white/80 p-4 rounded-3xl border border-slate-200 shadow-sm">
          <Envelope
            who="B"
            number={game.numberB}
            pos={game.posB}
            onDragEnd={(who, num) => num && game.dropEnvelope(who, num)}
            onSelect={() => {
              sound.playClick();
              setSelectedEnvelope(selectedEnvelope === "B" ? null : "B");
            }}
            isSelected={selectedEnvelope === "B"}
          />
        </div>
      </div>

      {/* Result Modal when level complete */}
      {game.status === "success" && (
        <Result
          mode="KPK"
          numberA={game.numberA}
          numberB={game.numberB}
          target={game.target}
          steps={game.steps}
          mistakes={game.mistakes}
          hintsUsed={game.hintsUsed}
          levelId={currentLevel.id}
          hasNextLevel={currentLevel.id < kpkLevels.length}
          onNextLevel={() => {
            const nextLevelObj = kpkLevels.find(l => l.id === currentLevel.id + 1);
            if (nextLevelObj) {
              navigate(`/play/kpk/${nextLevelObj.id}`);
              game.startGame(nextLevelObj.a, nextLevelObj.b, "KPK");
            }
          }}
          onReplay={() => game.startGame(currentLevel.a, currentLevel.b, "KPK")}
          onLevelComplete={handleLevelWin}
        />
      )}


      {/* Game Over Modal when lives are exhausted */}
      {game.status === "failed" && (
        <GameOverModal
          mode="KPK"
          numberA={game.numberA}
          numberB={game.numberB}
          steps={game.steps}
          onReplay={() => game.startGame(currentLevel.a, currentLevel.b, "KPK")}
        />
      )}
    </div>
  );
};

