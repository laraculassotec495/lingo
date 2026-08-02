'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { useUserProgress } from '@/hooks/useUserProgress';
import { ArrowLeft, Crown, Medal } from 'lucide-react';

export default function RankingPage() {
  const { progress, ready, updateRankings } = useUserProgress();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    updateRankings();
  }, [updateRankings]);

  if (!ready || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="w-10 h-10 border-4 border-brand-300 border-t-brand-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col pb-16 sm:pb-0">
        <Header progress={progress} />
        <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6 space-y-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition">
              <ArrowLeft className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            </Link>
            <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Ranking</h1>
          </div>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Crown className="w-8 h-8 text-yellow-500" />
              <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">Top Learners</h2>
            </div>
            <div className="space-y-3">
              {progress.rankings.slice(0, 10).map((user, index) => {
                const isYou = user.name === progress.name;
                const rank = index + 1;
                return (
                  <div
                    key={user.name}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 ${
                      isYou
                        ? 'bg-brand-50 border-brand-200 dark:bg-brand-900/20 dark:border-brand-800'
                        : 'bg-slate-50 border-slate-100 dark:bg-slate-800 dark:border-slate-700'
                    }`}
                  >
                    <div className="w-8 text-center font-extrabold text-slate-500 dark:text-slate-400">
                      {rank <= 3 ? (
                        <Medal
                          className={`w-6 h-6 mx-auto ${
                            rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-slate-400' : 'text-amber-700'
                          }`}
                        />
                      ) : (
                        rank
                      )}
                    </div>
                    <div className="text-3xl">{user.avatar}</div>
                    <div className="flex-1">
                      <div className="font-extrabold text-slate-800 dark:text-slate-100">
                        {user.name} {isYou && <span className="text-xs text-brand-600 dark:text-brand-400">(You)</span>}
                      </div>
                    </div>
                    <div className="font-extrabold text-yellow-600 dark:text-yellow-400">{user.xp} XP</div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
