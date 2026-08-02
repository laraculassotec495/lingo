'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { ExerciseRenderer } from '@/components/games/ExerciseRenderer';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { QuestionTooltip } from '@/components/ui/QuestionTooltip';
import { useUserProgress, heartsForDifficulty } from '@/hooks/useUserProgress';
import { Level } from '@/types';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, RotateCcw, Home, Trophy } from 'lucide-react';
import { Difficulty } from '@/types';

function hintsForDifficulty(difficulty: Difficulty): number {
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

interface LessonClientProps {
  level: Level;
}

export default function LessonClient({ level }: LessonClientProps) {
  const {
    progress,
    ready,
    completeExercise,
    loseHeart,
    refillHearts,
    completeLevel,
    updateRankings,
  } = useUserProgress();

  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [mounted, setMounted] = useState(false);

  const maxHints = hintsForDifficulty(progress.difficulty);
  const hintsRemaining = Math.max(0, maxHints - hintsUsed);

  useEffect(() => {
    setMounted(true);
    refillHearts();
  }, [level.id, refillHearts]);

  const exercise = level.exercises[index];

  const handleAnswer = (correct: boolean, revealed = false) => {
    if (!exercise) return;
    const firstTime = !progress.completedExercises.includes(exercise.id);

    if (revealed) {
      setHintsUsed((h) => h + 1);
      if (index + 1 >= level.exercises.length) {
        if (!progress.completedLevels.includes(level.id)) completeLevel(level.id);
        setFinished(true);
        updateRankings();
      } else {
        setIndex((i) => i + 1);
      }
      return;
    }

    if (correct) {
      if (firstTime) completeExercise(exercise.id, 10, mistakes === 0);
      setScore((s) => s + 10);
      if (index + 1 >= level.exercises.length) {
        if (!progress.completedLevels.includes(level.id)) completeLevel(level.id);
        setFinished(true);
        updateRankings();
      } else {
        setIndex((i) => i + 1);
      }
    } else {
      if (firstTime && progress.hearts > 0) loseHeart();
      setMistakes((m) => m + 1);
    }
  };

  if (!ready || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="w-10 h-10 border-4 border-brand-300 border-t-brand-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (finished) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-4xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">Lesson Complete!</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          You finished <span className="font-bold">{level.title}</span>
        </p>
        <div className="grid grid-cols-2 gap-4 mb-8 w-full max-w-xs">
          <div className="bg-yellow-100 dark:bg-yellow-900/20 rounded-2xl p-4">
            <div className="text-2xl font-extrabold text-yellow-700 dark:text-yellow-300">{score} XP</div>
            <div className="text-xs font-bold uppercase text-yellow-800 dark:text-yellow-400">Earned</div>
          </div>
          <div
            className={cn(
              'rounded-2xl p-4',
              mistakes === 0 ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
            )}
          >
            <div className="text-2xl font-extrabold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1">
              {mistakes === 0 ? (
                <CheckCircle2 className="w-6 h-6 text-success" />
              ) : (
                <XCircle className="w-6 h-6 text-danger" />
              )}
              {mistakes === 0 ? 'Perfect' : mistakes}
            </div>
            <div className="text-xs font-bold uppercase text-slate-600 dark:text-slate-400">Mistakes</div>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/">
            <Button variant="outline">
              <Home className="w-4 h-4 mr-1" /> Home
            </Button>
          </Link>
          <Link href="/ranking">
            <Button>
              <Trophy className="w-4 h-4 mr-1" /> Ranking
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (progress.hearts <= 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 px-4 text-center">
        <div className="text-6xl mb-4">💔</div>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">Out of Hearts</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-6">Take a short break and try again.</p>
        <Button onClick={refillHearts} size="lg">
          <RotateCcw className="w-5 h-5 mr-2" /> Refill Hearts
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      <Header progress={progress} />
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <div className="mb-6">
          <ProgressBar value={index} max={level.exercises.length} label={level.title} />
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">
            Question {index + 1} of {level.exercises.length}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6 text-lg">
            {exercise?.question}
            <QuestionTooltip text={exercise?.questionEs} />
          </p>
          {exercise && (
            <ExerciseRenderer
              key={exercise.id}
              exercise={exercise}
              completedIds={progress.completedExercises}
              hearts={progress.hearts}
              onComplete={handleAnswer}
              canUseHint={hintsRemaining > 0}
              hintsRemaining={hintsRemaining}
              difficulty={progress.difficulty}
            />
          )}
        </div>
      </main>
    </div>
  );
}
