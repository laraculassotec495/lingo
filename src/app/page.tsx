'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AchievementBadge } from '@/components/ui/AchievementBadge';
import { Button } from '@/components/ui/Button';
import { useUserProgress } from '@/hooks/useUserProgress';
import { levels } from '@/lib/data';
import { Lock, CheckCircle2, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const { progress, ready, totalXp, updateRankings } = useUserProgress();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    updateRankings();
  }, [updateRankings]);

  if (!ready || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-300 border-t-brand-600 rounded-full animate-spin" />
      </div>
    );
  }

  const completedLevelCount = progress.completedLevels.length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col pb-16 sm:pb-0">
        <Header progress={progress} />
        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 space-y-8">
          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 mb-1">
              Welcome back, {progress.name}! 👋
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mb-4">Keep up your streak and learn something new today.</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-brand-50 dark:bg-brand-900/20 rounded-2xl p-3">
                <div className="text-2xl font-extrabold text-brand-600">{totalXp}</div>
                <div className="text-xs font-bold text-brand-800 dark:text-brand-300 uppercase">Total XP</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl p-3">
                <div className="text-2xl font-extrabold text-yellow-600">{progress.level}</div>
                <div className="text-xs font-bold text-yellow-800 dark:text-yellow-300 uppercase">Level</div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-3">
                <div className="text-2xl font-extrabold text-danger">{progress.hearts}</div>
                <div className="text-xs font-bold text-red-800 dark:text-red-300 uppercase">Hearts</div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-3">Your Progress</h2>
            <ProgressBar value={completedLevelCount} max={levels.length} label="Levels completed" />
          </section>

          <section>
            <h2 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-4">Levels</h2>
            <div className="space-y-4">
              {levels.map((level, index) => {
                const locked = index > 0 && !progress.completedLevels.includes(levels[index - 1].id);
                const completed = progress.completedLevels.includes(level.id);
                const started = level.exercises.some((e) => progress.completedExercises.includes(e.id));
                return (
                  <div
                    key={level.id}
                    className={cn(
                      'relative rounded-3xl p-5 border-2 transition-all',
                      locked
                        ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-70'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center text-3xl', level.color)}>
                        {level.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">{level.title}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{level.description}</p>
                      </div>
                      {locked ? (
                        <Lock className="w-6 h-6 text-slate-400" />
                      ) : completed ? (
                        <CheckCircle2 className="w-8 h-8 text-success" />
                      ) : (
                        <Link href={`/lesson/${level.id}`}>
                          <Button size="sm">
                            {started ? 'Continue' : 'Start'} <Play className="w-4 h-4 ml-1" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-3">Achievements</h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {progress.achievements.map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </section>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
