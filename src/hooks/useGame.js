import { useState, useCallback } from 'react';
import { gcd, lcm, isFactor, isMultiple } from '../utils/math';
import { sound } from '../utils/sound';

export function useGame({ defaultA = 4, defaultB = 6, defaultMode = "KPK", isLevelMode = false } = {}) {
  const [mode, setMode] = useState(defaultMode);
  const [numberA, setNumberA] = useState(defaultA);
  const [numberB, setNumberB] = useState(defaultB);

  const [target, setTarget] = useState(() => (defaultMode === "KPK" ? lcm(defaultA, defaultB) : gcd(defaultA, defaultB)));
  const [maxBoard, setMaxBoard] = useState(() => {
    if (defaultMode === "KPK") {
      const targetLcm = lcm(defaultA, defaultB);
      return Math.max(30, Math.min(100, targetLcm + 12));
    }
    return Math.max(20, Math.max(defaultA, defaultB));
  });

  const [posA, setPosA] = useState(null);
  const [posB, setPosB] = useState(null);
  const [historyA, setHistoryA] = useState([]);
  const [historyB, setHistoryB] = useState([]);

  const [steps, setSteps] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [lives, setLives] = useState(3);
  const [status, setStatus] = useState("playing"); // "idle" | "playing" | "success" | "failed"

  const [feedback, setFeedback] = useState({
    text: defaultMode === "KPK"
      ? `🎯 Cari kelipatan ${defaultA} dan ${defaultB}. Seret amplop ke papan!`
      : `🎯 Cari faktor ${defaultA} dan ${defaultB}. Seret amplop ke papan!`,
    type: "info"
  });

  const [activeHint, setActiveHint] = useState("");

  const startGame = useCallback((newA, newB, newMode) => {
    const numA = Number(newA);
    const numB = Number(newB);
    const m = newMode || mode;

    setNumberA(numA);
    setNumberB(numB);
    setMode(m);

    const calculatedTarget = m === "KPK" ? lcm(numA, numB) : gcd(numA, numB);
    setTarget(calculatedTarget);

    let boardLimit;
    if (m === "KPK") {
      boardLimit = Math.max(30, Math.min(120, calculatedTarget + 12));
    } else {
      boardLimit = Math.max(20, Math.max(numA, numB));
    }
    setMaxBoard(boardLimit);

    setPosA(null);
    setPosB(null);
    setHistoryA([]);
    setHistoryB([]);
    setSteps(0);
    setScore(0);
    setMistakes(0);
    setHintsUsed(0);
    setLives(3);
    setStatus("playing");
    setActiveHint("");

    setFeedback({
      text: m === "KPK"
        ? `🎯 Seret Amplop A (🔴) ke kelipatan ${numA} dan Amplop B (🔵) ke kelipatan ${numB}.`
        : `🎯 Seret Amplop A (🔴) ke faktor ${numA} dan Amplop B (🔵) ke faktor ${numB}.`,
      type: "info"
    });
  }, [mode]);

  const dropEnvelope = useCallback((who, n) => {
    if (status !== "playing") return;

    setSteps((prev) => prev + 1);

    const num = Number(n);
    let isValid = false;

    if (mode === "KPK") {
      isValid = who === "A" ? isMultiple(num, numberA) : isMultiple(num, numberB);
    } else {
      isValid = who === "A" ? isFactor(num, numberA) : isFactor(num, numberB);
    }

    if (!isValid) {
      sound.playWrong();
      setMistakes((prev) => prev + 1);

      setLives((prevLives) => {
        const nextLives = prevLives - 1;
        if (nextLives <= 0) {
          setStatus("failed");
          setFeedback({
            text: `😮 Kesempatanmu sudah habis! Ayo mengulang dan coba lagi.`,
            type: "bad"
          });
          return 0;
        }
        return nextLives;
      });

      let msgText = "";
      if (mode === "KPK") {
        const targetNum = who === "A" ? numberA : numberB;
        msgText = `❌ Belum tepat! ${num} bukan kelipatan ${targetNum}. Coba cari angka kelipatan ${targetNum}!`;
      } else {
        const targetNum = who === "A" ? numberA : numberB;
        msgText = `🤔 Belum tepat! ${num} bukan faktor dari ${targetNum} karena ${targetNum} tidak bisa dibagi ${num} tanpa sisa.`;
      }

      setFeedback({ text: msgText, type: "bad" });
      return;
    }


    // Valid placement
    sound.playCorrect();
    setScore((prev) => prev + 10);

    let nextPosA = posA;
    let nextPosB = posB;

    if (who === "A") {
      nextPosA = num;
      setPosA(num);
      setHistoryA((prev) => (prev.includes(num) ? prev : [...prev, num]));
    } else {
      nextPosB = num;
      setPosB(num);
      setHistoryB((prev) => (prev.includes(num) ? prev : [...prev, num]));
    }

    setFeedback({
      text: `👍 Pintar! Amplop ${who} berada di angka ${num}.`,
      type: "ok"
    });

    // Check meeting state
    if (nextPosA !== null && nextPosB !== null) {
      if (nextPosA === nextPosB) {
        const meetingNum = nextPosA;
        if (meetingNum === target) {
          sound.playVictory();
          setScore((prev) => prev + 50);
          setStatus("success");
          setFeedback({
            text: `🎉 YEAY! Selamat! Kamu menemukan ${mode} dari ${numberA} dan ${numberB} yaitu ${target}!`,
            type: "ok"
          });
        } else {
          sound.playHint();
          if (mode === "KPK") {
            setFeedback({
              text: `💜 Amplop A & B bertemu di ${meetingNum}! Namun ini bukan pertemuan pertama. Cari angka yang lebih kecil!`,
              type: "meet"
            });
          } else {
            setFeedback({
              text: `💜 Amplop A & B bertemu di ${meetingNum}! Namun masih ada faktor persekutuan yang lebih besar.`,
              type: "meet"
            });
          }
          // Reset positions to encourage finding target while preserving marks history
          setPosA(null);
          setPosB(null);
        }
      }
    }
  }, [mode, numberA, numberB, posA, posB, status, target]);

  const requestHint = useCallback(() => {
    if (hintsUsed >= 3) {
      setActiveHint("💡 Kamu sudah menggunakan semua petunjuk untuk level ini!");
      return;
    }

    sound.playHint();
    const nextHintCount = hintsUsed + 1;
    setHintsUsed(nextHintCount);

    if (mode === "KPK") {
      if (nextHintCount === 1) {
        setActiveHint(`💡 PETUNJUK 1: Kelipatan ${numberA} dimulai dari ${numberA}, ${numberA * 2}, ${numberA * 3}... Tuliskan beberapa kelipatan!`);
      } else if (nextHintCount === 2) {
        setActiveHint(`💡 PETUNJUK 2: KPK dari ${numberA} dan ${numberB} adalah angka terkecil yang bisa dibagi habis oleh keduanya.`);
      } else {
        setActiveHint(`💡 PETUNJUK 3: Cari angka ${target} pada papan!`);
      }
    } else {
      if (nextHintCount === 1) {
        setActiveHint(`💡 PETUNJUK 1: Faktor ${numberA} adalah angka-angka yang bisa membagi ${numberA} tanpa sisa.`);
      } else if (nextHintCount === 2) {
        setActiveHint(`💡 PETUNJUK 2: Cari angka yang merupakan faktor dari ${numberA} dan juga faktor dari ${numberB}.`);
      } else {
        setActiveHint(`💡 PETUNJUK 3: FPB dari ${numberA} dan ${numberB} adalah angka ${target}.`);
      }
    }
  }, [hintsUsed, mode, numberA, numberB, target]);

  return {
    mode,
    numberA,
    numberB,
    target,
    maxBoard,
    posA,
    posB,
    historyA,
    historyB,
    steps,
    score,
    mistakes,
    hintsUsed,
    lives,
    status,
    feedback,
    activeHint,
    startGame,
    dropEnvelope,
    requestHint,
  };
}
