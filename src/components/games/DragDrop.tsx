'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn } from '@/lib/utils';

export function DragDrop({ exercise, onAnswer, disabled }: GameProps) {
  const items = exercise.dragItems || [];
  const correct = (exercise.correctAnswer as string[]) || [];
  const [placed, setPlaced] = useState<(string | null)[]>(() => correct.map(() => null));
  const [pool, setPool] = useState(() => items);

  const place = (item: string, index: number) => {
    if (disabled || placed[index]) return;
    setPlaced((prev) => {
      const next = [...prev];
      next[index] = item;
      return next;
    });
    setPool((prev) => prev.filter((i) => i !== item));
  };

  const remove = (index: number) => {
    if (disabled) return;
    const item = placed[index];
    if (!item) return;
    setPlaced((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
    setPool((prev) => [...prev, item]);
  };

  const submit = () => {
    if (disabled) return;
    onAnswer(placed.every((p, i) => p === correct[i]));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {correct.map((_, i) => (
          <button
            key={i}
            onClick={() => remove(i)}
            disabled={disabled}
            className="w-full min-h-[3rem] p-3 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center font-bold"
          >
            {placed[i] ? (
              <span className="px-3 py-1 rounded-lg bg-brand-100 dark:bg-brand-900/30 text-brand-800">{placed[i]}</span>
            ) : (
              <span className="text-slate-400">Drop here {i + 1}</span>
            )}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {pool.map((item) => (
          <button
            key={item}
            onClick={() => {
              if (disabled) return;
              const firstEmpty = placed.findIndex((p) => !p);
              if (firstEmpty >= 0) place(item, firstEmpty);
            }}
            disabled={disabled}
            className="px-4 py-2 rounded-xl border-2 font-bold border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {item}
          </button>
        ))}
      </div>
      <Button onClick={submit} disabled={disabled || placed.some((p) => !p)} size="lg" className="w-full">
        Check
      </Button>
    </div>
  );
}
