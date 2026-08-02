'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn } from '@/lib/utils';

export function MultipleChoice({ exercise, onAnswer, disabled }: GameProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    if (disabled) return;
    setSelected(option);
  };

  const handleSubmit = () => {
    if (disabled || !selected) return;
    const correct = selected === exercise.correctAnswer;
    onAnswer(correct);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {exercise.options?.map((option) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            disabled={disabled}
            className={cn(
              'p-4 rounded-xl border-2 font-bold text-left transition-all',
              selected === option
                ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300'
                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <Button onClick={handleSubmit} disabled={disabled || !selected} size="lg" className="w-full">
        Check
      </Button>
    </div>
  );
}
