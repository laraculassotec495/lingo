'use client';

import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { speak, cn } from '@/lib/utils';

export function ListenSelect({ exercise, onAnswer, disabled }: GameProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handlePlay = () => {
    if (!disabled && exercise.audioText) speak(exercise.audioText);
  };

  const handleSelect = (option: string) => {
    if (disabled) return;
    setSelected(option);
  };

  const submit = () => {
    if (disabled || !selected) return;
    onAnswer(selected === exercise.correctAnswer);
  };

  return (
    <div className="space-y-6">
      <Button onClick={handlePlay} disabled={disabled} variant="outline" size="lg" className="w-full text-xl">
        <Volume2 className="w-6 h-6 mr-2" /> Play audio
      </Button>
      <div className="grid grid-cols-1 gap-3">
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
      <Button onClick={submit} disabled={disabled || !selected} size="lg" className="w-full">
        Check
      </Button>
    </div>
  );
}
