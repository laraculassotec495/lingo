'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn, shuffle } from '@/lib/utils';

export function MatchWords({ exercise, onAnswer, disabled }: GameProps) {
  const pairs = exercise.pairs || [];
  const rightPairs = useMemo(() => shuffle(pairs), [pairs]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);

  const handleLeft = (left: string) => {
    if (disabled || matched.includes(left)) return;
    setSelectedLeft(left);
  };

  const handleRight = (right: string) => {
    if (disabled || !selectedLeft) return;
    const match = pairs.find((p) => p.left === selectedLeft && p.right === right);
    if (match) {
      setMatched((prev) => [...prev, selectedLeft, right]);
    }
    setSelectedLeft(null);
  };

  const submit = () => {
    if (disabled) return;
    const allMatched = pairs.every((p) => matched.includes(p.left) && matched.includes(p.right));
    onAnswer(allMatched);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          {pairs.map((p) => (
            <button
              key={p.left}
              onClick={() => handleLeft(p.left)}
              disabled={matched.includes(p.left)}
              className={cn(
                'w-full p-3 rounded-xl border-2 font-bold transition-all',
                matched.includes(p.left)
                  ? 'bg-success/20 border-success text-success'
                  : selectedLeft === p.left
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              )}
            >
              {p.left}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {rightPairs.map((p) => (
            <button
              key={p.right}
              onClick={() => handleRight(p.right)}
              disabled={matched.includes(p.right)}
              className={cn(
                'w-full p-3 rounded-xl border-2 font-bold transition-all',
                matched.includes(p.right)
                  ? 'bg-success/20 border-success text-success'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              )}
            >
              {p.right}
            </button>
          ))}
        </div>
      </div>
      <Button onClick={submit} disabled={disabled} size="lg" className="w-full">
        Check
      </Button>
    </div>
  );
}
