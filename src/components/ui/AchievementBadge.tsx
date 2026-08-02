'use client';

import { cn } from '@/lib/utils';
import { Achievement } from '@/types';

export function AchievementBadge({ achievement }: { achievement: Achievement }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center p-3 rounded-xl text-center transition-opacity',
        achievement.unlocked ? 'opacity-100' : 'opacity-40 grayscale'
      )}
    >
      <div className="text-3xl mb-1">{achievement.icon}</div>
      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{achievement.title}</div>
      <div className="text-[10px] text-slate-500 dark:text-slate-400">{achievement.description}</div>
    </div>
  );
}
