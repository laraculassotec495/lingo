'use client';

import { Button } from '@/components/ui/Button';
import { GameProps } from './ExerciseRenderer';

export function TrueFalse({ exercise, onAnswer, disabled }: GameProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Button onClick={() => !disabled && onAnswer(exercise.correctAnswer === true)} disabled={disabled} size="lg" variant="secondary">
          True
        </Button>
        <Button onClick={() => !disabled && onAnswer(exercise.correctAnswer === false)} disabled={disabled} size="lg" variant="danger">
          False
        </Button>
      </div>
    </div>
  );
}
