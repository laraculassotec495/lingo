'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';

export function FillBlank({ exercise, onAnswer, disabled }: GameProps) {
  const blanks = exercise.blanks || [];
  const [values, setValues] = useState<string[]>(() => blanks.map(() => ''));

  const submit = () => {
    if (disabled) return;
    const correct = blanks.every((b, i) => b.answer.toLowerCase().trim() === values[i].toLowerCase().trim());
    onAnswer(correct);
  };

  const sentenceParts = exercise.sentence?.split('____') || [];

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-lg leading-loose">
        {sentenceParts.map((part, i) => (
          <span key={i}>
            {part}
            {i < blanks.length && (
              <input
                type="text"
                value={values[i]}
                disabled={disabled}
                onChange={(e) => {
                  if (disabled) return;
                  const next = [...values];
                  next[i] = e.target.value;
                  setValues(next);
                }}
                className="w-32 mx-1 px-2 py-1 rounded-lg border-2 border-brand-300 dark:border-brand-700 bg-white dark:bg-slate-900 text-center font-bold"
              />
            )}
          </span>
        ))}
      </div>
      <Button onClick={submit} disabled={disabled || values.some((v) => !v.trim())} size="lg" className="w-full">
        Check
      </Button>
    </div>
  );
}
