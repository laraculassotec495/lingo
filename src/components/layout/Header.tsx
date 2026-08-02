'use client';

import Link from 'next/link';
import { XPBar } from '@/components/ui/XPBar';
import { Hearts } from '@/components/ui/Hearts';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { UserProgress } from '@/types';
import { heartsForDifficulty } from '@/hooks/useUserProgress';

export function Header({ progress }: { progress: UserProgress }) {
  const maxHearts = heartsForDifficulty(progress.difficulty);
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-2xl font-extrabold text-brand-600 dark:text-brand-400">
          lingo
        </Link>
        <div className="flex-1">
          <XPBar xp={progress.xp} level={progress.level} />
        </div>
        <div className="flex items-center gap-2">
          <Hearts count={progress.hearts} max={maxHearts} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
