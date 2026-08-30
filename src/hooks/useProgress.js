import { useContext } from 'react';
import { GameProgressContext } from '../context/GameProgressContext';

export function useProgress() {
  const context = useContext(GameProgressContext);
  if (!context) {
    throw new Error("useProgress harus digunakan di dalam GameProgressProvider");
  }
  return context;
}
