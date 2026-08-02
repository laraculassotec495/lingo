'use client';

import { useState, useMemo, type FC } from 'react';
import { Difficulty, Exercise } from '@/types';
import { Button } from '@/components/ui/Button';
import { FeedbackModal } from '@/components/ui/FeedbackModal';
import { MatchImages } from './MatchImages';
import { MatchWords } from './MatchWords';
import { DragDrop } from './DragDrop';
import { FillBlank } from './FillBlank';
import { ListenSelect } from './ListenSelect';
import { MemoryGame } from './MemoryGame';
import { MultipleChoice } from './MultipleChoice';
import { OrderWords } from './OrderWords';
import { TimedChallenge } from './TimedChallenge';
import { TrueFalse } from './TrueFalse';


export interface GameProps {
  exercise: Exercise;
  onAnswer: (correct: boolean, bonusXp?: number) => void;
  disabled?: boolean;
  difficulty?: Difficulty;
}

interface ExerciseRendererProps {
  exercise: Exercise;
  completedIds: string[];
  hearts: number;
  onComplete: (correct: boolean, revealed?: boolean) => void;
  canUseHint?: boolean;
  hintsRemaining?: number;
  difficulty?: Difficulty;
}

function getAnswerPreview(exercise: Exercise): string {
  switch (exercise.type) {
    case 'multiple-choice':
    case 'listen-select':
      return String(exercise.correctAnswer);
    case 'true-false':
      return exercise.correctAnswer ? 'True' : 'False';
    case 'order-words':
    case 'drag-drop':
    case 'timed-challenge':
      return (exercise.correctAnswer as string[]).join(' ');
    case 'fill-blank':
      return (exercise.blanks || []).map((b) => b.answer).join(' / ');
    case 'match-images':
    case 'match-words':
    case 'memory':
      return (exercise.pairs || []).map((p) => `${p.left} = ${p.right}`).join(', ');
    default:
      return '';
  }
}

export function ExerciseRenderer({ exercise, completedIds, hearts, onComplete, canUseHint = true, hintsRemaining, difficulty = 'medium' }: ExerciseRendererProps) {
  const [feedback, setFeedback] = useState<{ open: boolean; correct: boolean; message?: string } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const alreadyDone = useMemo(() => completedIds.includes(exercise.id), [completedIds, exercise.id]);

  const handleAnswer = (correct: boolean, bonusXp = 0, message?: string) => {
    if (alreadyDone) {
      onComplete(true);
      return;
    }
    setFeedback({ open: true, correct, message });
  };

  const handleContinue = () => {
    if (!feedback) return;
    const correct = feedback.correct;
    setFeedback(null);
    onComplete(correct);
  };

  const gameComponents: Record<Exercise['type'], FC<GameProps>> = {
    'match-images': MatchImages,
    'match-words': MatchWords,
    'order-words': OrderWords,
    'multiple-choice': MultipleChoice,
    'fill-blank': FillBlank,
    'drag-drop': DragDrop,
    memory: MemoryGame,
    'true-false': TrueFalse,
    'timed-challenge': TimedChallenge,
    'listen-select': ListenSelect,
  };

  const GameComponent = gameComponents[exercise.type];

  if (alreadyDone) {
    return (
      <div className="text-center py-10">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-slate-100">Already completed!</h2>
        <p className="text-slate-600 dark:text-slate-300 mb-6">You earned XP for this exercise earlier.</p>
        <Button onClick={() => onComplete(true)} size="lg">
          Continue
        </Button>
      </div>
    );
  }

  if (hearts <= 0) {
    return (
      <div className="text-center py-10">
        <div className="text-5xl mb-4">💔</div>
        <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-slate-100">Out of hearts!</h2>
        <p className="text-slate-600 dark:text-slate-300 mb-6">Take a break or refill your hearts.</p>
        <Button onClick={() => window.location.reload()} size="lg">
          Refill Hearts
        </Button>
      </div>
    );
  }

  return (
    <div className="relative">
      <GameComponent exercise={exercise} onAnswer={handleAnswer} disabled={revealed} difficulty={difficulty} />
      <div className="mt-4 flex flex-col gap-3">
        {!revealed ? (
          <Button
            onClick={() => setRevealed(true)}
            variant="outline"
            size="sm"
            className="w-full"
            disabled={!canUseHint}
          >
            💡 Show answer {hintsRemaining !== undefined && `(${hintsRemaining} left)`}
          </Button>
        ) : (
          <>
            <div className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-center">
              <p className="text-sm font-bold text-yellow-800 dark:text-yellow-300 uppercase tracking-wide mb-1">Answer</p>
              <p className="text-lg font-extrabold text-slate-800 dark:text-slate-100">{getAnswerPreview(exercise)}</p>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-2">Revealing the answer lets you continue, but you won&apos;t earn XP for this exercise.</p>
            </div>
            <Button onClick={() => onComplete(true, true)} size="lg" className="w-full">
              Continue
            </Button>
          </>
        )}
      </div>
      {feedback && (
        <FeedbackModal
          isOpen={feedback.open}
          isCorrect={feedback.correct}
          xp={feedback.correct ? 10 : 0}
          message={feedback.message}
          onContinue={handleContinue}
        />
      )}
    </div>
  );
}
