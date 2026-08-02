'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';
import { cn, shuffle } from '@/lib/utils';

interface Card {
  id: string;
  text: string;
  image?: string;
  pairId: string;
}

export function MemoryGame({ exercise, onAnswer, disabled }: GameProps) {
  const pairs = exercise.pairs || [];
  const cards = useMemo(
    () =>
      shuffle(
        pairs.flatMap((p) => {
          const pairId = p.left;
          return [
            { id: `${pairId}-l`, text: p.left, pairId },
            { id: `${p.right}-r`, text: p.right, image: p.image, pairId },
          ];
        })
      ),
    [pairs]
  );

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);

  useEffect(() => {
    if (disabled || flipped.length !== 2) return;
    const [a, b] = flipped;
    const cardA = cards.find((c) => c.id === a);
    const cardB = cards.find((c) => c.id === b);
    if (cardA && cardB && cardA.pairId === cardB.pairId && cardA.id !== cardB.id) {
      setMatched((prev) => [...prev, a, b]);
    }
    const timer = setTimeout(() => setFlipped([]), 800);
    return () => clearTimeout(timer);
  }, [flipped, cards, disabled]);

  const flip = (id: string) => {
    if (disabled || flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
    setFlipped((prev) => [...prev, id]);
  };

  const submit = () => {
    if (disabled) return;
    onAnswer(matched.length === cards.length);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const isOpen = flipped.includes(card.id) || matched.includes(card.id);
          return (
            <button
              key={card.id}
              onClick={() => flip(card.id)}
              disabled={disabled || isOpen || flipped.length === 2}
              className={cn(
                'aspect-square flex items-center justify-center rounded-xl border-2 font-bold text-sm transition-all overflow-hidden p-1',
                isOpen
                  ? matched.includes(card.id)
                    ? 'bg-success/20 border-success text-success'
                    : 'bg-brand-50 border-brand-500 dark:bg-brand-900/20'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              )}
            >
              {isOpen ? (
                card.image ? (
                  <img src={card.image} alt={card.text} className="w-full h-full object-contain rounded-lg" />
                ) : (
                  <span className="break-words leading-tight px-1">{card.text}</span>
                )
              ) : (
                '?'
              )}
            </button>
          );
        })}
      </div>
      <Button onClick={submit} disabled={disabled} size="lg" className="w-full">
        Check
      </Button>
    </div>
  );
}
