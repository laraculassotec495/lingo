import { useState, useEffect, useCallback } from 'react';
import { UserProgress, Achievement, Difficulty } from '@/types';
import { loadProgress, saveProgress } from '@/lib/storage';
import { getDefaultUser } from '@/lib/data';

const xpForLevel = (level: number) => 100 * level;

export function heartsForDifficulty(difficulty: Difficulty): number {
  switch (difficulty) {
    case 'easy':
      return 5;
    case 'medium':
      return 3;
    case 'hard':
      return 1;
    default:
      return 3;
  }
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(getDefaultUser());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) saveProgress(progress);
  }, [progress, ready]);

  const addXp = useCallback((amount: number) => {
    setProgress((prev: UserProgress) => {
      let xp = prev.xp + amount;
      let level = prev.level;
      while (xp >= xpForLevel(level)) {
        xp -= xpForLevel(level);
        level += 1;
      }
      return { ...prev, xp, level };
    });
  }, []);

  const loseHeart = useCallback(() => {
    setProgress((prev: UserProgress) => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
  }, []);

  const refillHearts = useCallback(() => {
    setProgress((prev: UserProgress) => ({ ...prev, hearts: heartsForDifficulty(prev.difficulty) }));
  }, []);

  const completeExercise = useCallback((exerciseId: string, xpReward: number, perfect: boolean) => {
    setProgress((prev: UserProgress) => {
      const completed = new Set(prev.completedExercises);
      const firstTime = !completed.has(exerciseId);
      completed.add(exerciseId);
      const achievements = [...prev.achievements];

      if (firstTime) {
        unlockIfMissing(achievements, 'first-lesson');
        if (perfect) unlockIfMissing(achievements, 'perfect-lesson');
      }

      const updated: UserProgress = {
        ...prev,
        xp: firstTime ? prev.xp + xpReward : prev.xp,
        completedExercises: Array.from(completed),
        achievements,
        lastPlayedAt: new Date().toISOString(),
      };

      let level = updated.level;
      let xp = updated.xp;
      while (xp >= xpForLevel(level)) {
        xp -= xpForLevel(level);
        level += 1;
      }
      updated.xp = xp;
      updated.level = level;

      if (level >= 5) unlockIfMissing(updated.achievements, 'level-5');

      return updated;
    });
  }, []);

  const completeLevel = useCallback((levelId: string) => {
    setProgress((prev: UserProgress) => {
      const completed = new Set(prev.completedLevels);
      completed.add(levelId);
      const achievements = [...prev.achievements];
      if (completed.size >= 4) unlockIfMissing(achievements, 'collector');
      return {
        ...prev,
        completedLevels: Array.from(completed),
        achievements,
      };
    });
  }, []);

  const updateProfile = useCallback((name: string, avatar: string) => {
    setProgress((prev: UserProgress) => {
      const rankings = prev.rankings.map((r: { name: string; xp: number; avatar: string }) =>
        r.name === 'You' ? { ...r, name, avatar } : r
      );
      return { ...prev, name, avatar, rankings };
    });
  }, []);

  const updateRankings = useCallback(() => {
    setProgress((prev: UserProgress) => {
      const youIndex = prev.rankings.findIndex((r: { name: string }) => r.name === prev.name);
      const rankings = [...prev.rankings];
      const totalXp = prev.xp + prev.level * 100;
      if (youIndex >= 0) {
        rankings[youIndex] = { ...rankings[youIndex], xp: totalXp };
      } else {
        rankings.push({ name: prev.name, xp: totalXp, avatar: prev.avatar });
      }
      rankings.sort((a: { xp: number }, b: { xp: number }) => b.xp - a.xp);
      return { ...prev, rankings };
    });
  }, []);

  const updateDifficulty = useCallback((difficulty: Difficulty) => {
    setProgress((prev: UserProgress) => ({ ...prev, difficulty }));
  }, []);

  const reset = useCallback(() => {
    setProgress(getDefaultUser());
  }, []);

  return {
    progress,
    ready,
    addXp,
    loseHeart,
    refillHearts,
    completeExercise,
    completeLevel,
    updateProfile,
    updateRankings,
    updateDifficulty,
    reset,
    totalXp: progress.level * 100 + progress.xp,
  };
}

function unlockIfMissing(achievements: Achievement[], id: string) {
  const ach = achievements.find((a: Achievement) => a.id === id);
  if (ach) ach.unlocked = true;
}
