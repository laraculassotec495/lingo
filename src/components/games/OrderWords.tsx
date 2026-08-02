'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn, shuffle } from '@/lib/utils';

export function OrderWords({ exercise, onAnswer, disabled }: GameProps) {
  const [available, setAvailable] = useState(() => shuffle(exercise.words || []));
  const [selected, setSelected] = useState<string[]>([]);

  const addWord = (word: string) => {
    if (disabled) return;
    setAvailable((prev: string[]) => {
      const idx = prev.indexOf(word);
      return prev.filter((_: string, i: number) => i !== idx);
    });
    setSelected((prev: string[]) => [...prev, word]);
  };

  const removeWord = (index: number) => {
    if (disabled) return;
    const word = selected[index];
    if (!word) return;
    setSelected((prev: string[]) => prev.filter((_: string, i: number) => i !== index));
    setAvailable((prev: string[]) => [...prev, word]);
  };

  const reset = () => {
    if (disabled) return;
    setSelected([]);
    setAvailable(shuffle(exercise.words || []) as string[]);
  };

  const submit = () => {
    if (disabled) return;
    const correctArray = exercise.correctAnswer as string[];
    const correct = selected.join(' ') === correctArray.join(' ');
    onAnswer(correct);
  };

  return (
    <div className="space-y-6">
      <div className="min-h-[3rem] p-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex flex-wrap gap-2">
        {selected.length === 0 && <span className="text-slate-400">Tap words to build the sentence</span>}
        {selected.map((word, i) => (
          <button
            key={`${word}-${i}`}
            onClick={() => removeWord(i)}
            disabled={disabled}
            className="px-3 py-1 rounded-lg bg-brand-100 text-brand-800 font-bold dark:bg-brand-900/30"
          >
            {word}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {available.map((word, i) => (
          <button
            key={`${word}-${i}`}
            onClick={() => addWord(word)}
            disabled={disabled}
            className={cn(
              'px-4 py-2 rounded-xl border-2 font-bold transition-all',
              'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            )}
          >
            {word}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <Button onClick={reset} disabled={disabled} variant="outline" className="flex-1">
          Reset
        </Button>
        <Button onClick={submit} disabled={disabled || selected.length === 0} className="flex-1">
          Check
        </Button>
      </div>
    </div>
  );
}
