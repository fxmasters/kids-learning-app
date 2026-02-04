import { useState, useCallback } from 'react';

export interface GameState {
  currentScore: number;
  streak: number;
  totalQuestions: number;
  correctAnswers: number;
  isGameActive: boolean;
  currentQuestionIndex: number;
}

export function useGameState(totalQuestions: number = 5) {
  const [gameState, setGameState] = useState<GameState>({
    currentScore: 0,
    streak: 0,
    totalQuestions,
    correctAnswers: 0,
    isGameActive: true,
    currentQuestionIndex: 0,
  });

  const addScore = useCallback((points: number) => {
    setGameState(prev => ({
      ...prev,
      currentScore: prev.currentScore + points,
    }));
  }, []);

  const incrementStreak = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      streak: prev.streak + 1,
      correctAnswers: prev.correctAnswers + 1,
    }));
  }, []);

  const resetStreak = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      streak: 0,
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1,
    }));
  }, []);

  const endGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isGameActive: false,
    }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState({
      currentScore: 0,
      streak: 0,
      totalQuestions,
      correctAnswers: 0,
      isGameActive: true,
      currentQuestionIndex: 0,
    });
  }, [totalQuestions]);

  return {
    gameState,
    addScore,
    incrementStreak,
    resetStreak,
    nextQuestion,
    endGame,
    resetGame,
  };
}

export function useProgress() {
  const [progress, setProgress] = useState({
    alphabetsCompleted: [] as string[],
    fruitsCompleted: [] as string[],
    animalsCompleted: [] as string[],
    totalPoints: 0,
    currentStreak: 0,
    badges: [] as string[],
  });

  const completeAlphabet = useCallback((id: string) => {
    setProgress(prev => ({
      ...prev,
      alphabetsCompleted: prev.alphabetsCompleted.includes(id)
        ? prev.alphabetsCompleted
        : [...prev.alphabetsCompleted, id],
    }));
  }, []);

  const completeFruit = useCallback((id: string) => {
    setProgress(prev => ({
      ...prev,
      fruitsCompleted: prev.fruitsCompleted.includes(id)
        ? prev.fruitsCompleted
        : [...prev.fruitsCompleted, id],
    }));
  }, []);

  const completeAnimal = useCallback((id: string) => {
    setProgress(prev => ({
      ...prev,
      animalsCompleted: prev.animalsCompleted.includes(id)
        ? prev.animalsCompleted
        : [...prev.animalsCompleted, id],
    }));
  }, []);

  const addPoints = useCallback((points: number) => {
    setProgress(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + points,
    }));
  }, []);

  const updateStreak = useCallback((streak: number) => {
    setProgress(prev => ({
      ...prev,
      currentStreak: streak,
    }));
  }, []);

  const addBadge = useCallback((badge: string) => {
    setProgress(prev => ({
      ...prev,
      badges: prev.badges.includes(badge) ? prev.badges : [...prev.badges, badge],
    }));
  }, []);

  return {
    progress,
    completeAlphabet,
    completeFruit,
    completeAnimal,
    addPoints,
    updateStreak,
    addBadge,
  };
}
