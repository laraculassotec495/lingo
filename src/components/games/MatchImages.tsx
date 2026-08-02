'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn, shuffle } from '@/lib/utils';

export function MatchImages({ exercise, onAnswer, disabled }: GameProps) {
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
      setMatched((prev: string[]) => [...prev, selectedLeft, right]);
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
          {pairs.map((pair) => (
            <button
              key={pair.left}
              onClick={() => handleLeft(pair.left)}
              disabled={matched.includes(pair.left)}
              className={cn(
                'w-full p-3 rounded-xl border-2 font-bold transition-all',
                matched.includes(pair.left)
                  ? 'bg-success/20 border-success text-success'
                  : selectedLeft === pair.left
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              )}
            >
              {pair.left}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {rightPairs.map((pair) => (
            <button
              key={pair.right}
              onClick={() => handleRight(pair.right)}
              disabled={matched.includes(pair.right)}
              className={cn(
                'w-full p-1 rounded-xl border-2 font-bold transition-all overflow-hidden',
                matched.includes(pair.right)
                  ? 'bg-success/20 border-success'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              )}
            >
              {pair.image ? (
                <img
                  src={pair.image}
                  alt={pair.right}
                  className="w-full h-32 object-contain rounded-lg"
                />
              ) : (
                <span className="block py-3">{pair.right}</span>
              )}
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
