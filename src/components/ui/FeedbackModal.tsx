'use client';

import { cn } from '@/lib/utils';
import { Button } from './Button';

interface FeedbackModalProps {
  isOpen: boolean;
  isCorrect: boolean;
  xp?: number;
  message?: string;
  onContinue: () => void;
}

export function FeedbackModal({ isOpen, isCorrect, xp = 0, message, onContinue }: FeedbackModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
      <div className={cn(
        'w-full sm:w-auto sm:min-w-[360px] p-6 rounded-t-3xl sm:rounded-3xl shadow-2xl pointer-events-auto text-center',
        isCorrect ? 'bg-success text-white' : 'bg-danger text-white'
      )}>
        <div className="text-3xl font-extrabold mb-2">{isCorrect ? 'Correct!' : 'Oops!'}</div>
        {message && <p className="mb-4 opacity-95">{message}</p>}
        {isCorrect && xp > 0 && <div className="text-xl font-bold mb-4">+{xp} XP</div>}
        <Button
          onClick={onContinue}
          className={cn(
            'w-full',
            isCorrect ? 'bg-white text-success hover:bg-slate-100' : 'bg-white text-danger hover:bg-slate-100'
          )}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
