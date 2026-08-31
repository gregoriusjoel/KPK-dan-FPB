import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGame } from '../hooks/useGame';
import { validateNumbers } from '../utils/math';
import { Envelope } from '../components/game/Envelope';
import { NumberBoard } from '../components/game/NumberBoard';
import { ScoreBoard } from '../components/game/ScoreBoard';
import { FeedbackMessage } from '../components/game/FeedbackMessage';
import { HintCard } from '../components/game/HintCard';
import { GameOverModal } from '../components/game/GameOverModal';
import { Result } from './Result';
import { Button } from '../components/common/Button';
import { ArrowLeft, Dices, Play } from 'lucide-react';
import { sound } from '../utils/sound';

export const CustomGame = () => {
  const [inputA, setInputA] = useState("4");
  const [inputB, setInputB] = useState("6");
  const [selectedMode, setSelectedMode] = useState("KPK");
  const [errorMsg, setErrorMsg] = useState("");

  const game = useGame({
    defaultA: 4,
    defaultB: 6,
    defaultMode: "KPK",
    isLevelMode: false
  });

  const [selectedEnvelope, setSelectedEnvelope] = useState(null);

  const handleStartCustom = (modeToStart) => {
    const val = validateNumbers(inputA, inputB);
    if (!val.valid) {
      sound.playWrong();
      setErrorMsg(val.message);
      return;
    }
    setErrorMsg("");
    setSelectedMode(modeToStart);
    game.startGame(inputA, inputB, modeToStart);
  };

  const handleCellClick = (n) => {
    if (selectedEnvelope) {
      game.dropEnvelope(selectedEnvelope, n);
      setSelectedEnvelope(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-2">
      {/* Back Link */}
      <div className="flex items-center justify-between">
        <Link to="/play" onClick={() => sound.playClick()} className="inline-flex items-center gap-2 text-game-purple font-bold hover:underline">
          <ArrowLeft className="w-5 h-5" />
          <span>Pilih Permainan</span>
        </Link>
        <h1 className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
          <span>🎲 Kustom Soal Sendiri</span>
        </h1>
        <div className="w-20" />
      </div>

      {/* Input Panel */}
      <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-game-md space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-700 text-sm mb-1">
              🔴 Angka A
            </label>
            <input
              type="number"
              min="1"
              value={inputA}
              onChange={(e) => setInputA(e.target.value)}
              placeholder="Contoh: 4"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl text-center font-black text-xl text-slate-800 focus:border-game-purple focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 text-sm mb-1">
              🔵 Angka B
            </label>
            <input
              type="number"
              min="1"
              value={inputB}
              onChange={(e) => setInputB(e.target.value)}
              placeholder="Contoh: 6"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-2xl text-center font-black text-xl text-slate-800 focus:border-game-purple focus:outline-none"
            />
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl font-bold text-rose-700 text-sm text-center">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="danger" onClick={() => handleStartCustom("KPK")}>
            <Play className="w-5 h-5" />
            <span>MULAI KPK</span>
          </Button>
          <Button variant="secondary" onClick={() => handleStartCustom("FPB")}>
            <Play className="w-5 h-5" />
            <span>MULAI FPB</span>
          </Button>
        </div>
      </div>

      {/* Game Board & Controls */}
      <ScoreBoard
        mode={game.mode}
        steps={game.steps}
        score={game.score}
        lives={game.lives}
        target={game.target}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FeedbackMessage feedback={game.feedback} />
        <HintCard
          hintText={game.activeHint}
          hintsUsed={game.hintsUsed}
          onRequestHint={game.requestHint}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-6 items-center">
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

        <NumberBoard
          maxBoard={game.maxBoard}
          posA={game.posA}
          posB={game.posB}
          historyA={game.historyA}
          historyB={game.historyB}
          onCellClick={handleCellClick}
        />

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

      {game.status === "success" && (
        <Result
          mode={game.mode}
          numberA={game.numberA}
          numberB={game.numberB}
          target={game.target}
          steps={game.steps}
          mistakes={game.mistakes}
          hintsUsed={game.hintsUsed}
          isCustom={true}
          onReplay={() => handleStartCustom(game.mode)}
        />
      )}

      {/* Game Over Modal when lives are exhausted */}
      {game.status === "failed" && (
        <GameOverModal
          mode={game.mode}
          numberA={game.numberA}
          numberB={game.numberB}
          steps={game.steps}
          onReplay={() => handleStartCustom(game.mode)}
        />
      )}
    </div>
  );
};

