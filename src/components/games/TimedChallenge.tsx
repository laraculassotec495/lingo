'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn } from '@/lib/utils';

function timeLimitForDifficulty(timeLimit: number, difficulty?: string): number {
  switch (difficulty) {
    case 'easy':
      return Math.round(timeLimit * 1.5);
    case 'hard':
      return Math.round(timeLimit * 0.75);
    default:
      return timeLimit;
  }
}

export function TimedChallenge({ exercise, onAnswer, disabled, difficulty }: GameProps) {
  const options = exercise.options || [];
  const correctSet = new Set((exercise.correctAnswer as string[]) || []);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(timeLimitForDifficulty(exercise.timeLimit || 10, difficulty));
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (disabled || finished) return;
    if (timeLeft <= 0) {
      submit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t: number) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, finished, disabled]);

  const toggle = (option: string) => {
    if (disabled || finished) return;
    const next = new Set(selected);
    if (next.has(option)) next.delete(option);
    else next.add(option);
    setSelected(next);
  };

  const submit = () => {
    if (disabled || finished) return;
    setFinished(true);
    const allCorrect = Array.from(correctSet).every((c) => selected.has(c)) &&
      Array.from(selected).every((s) => correctSet.has(s));
    onAnswer(allCorrect);
  };

  return (
    <div className="space-y-6">
      <div className="text-center font-bold text-xl">
        Time left: <span className={timeLeft <= 3 ? 'text-danger' : 'text-brand-600'}>{timeLeft}s</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => toggle(option)}
            disabled={disabled || finished}
            className={cn(
              'p-3 rounded-xl border-2 font-bold transition-all',
              selected.has(option)
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <Button onClick={submit} disabled={disabled || finished} size="lg" className="w-full">
        Submit
      </Button>
    </div>
  );
}
