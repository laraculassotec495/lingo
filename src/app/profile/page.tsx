'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AchievementBadge } from '@/components/ui/AchievementBadge';
import { useUserProgress } from '@/hooks/useUserProgress';
import { levels } from '@/lib/data';
import { Difficulty } from '@/types';
import { ArrowLeft, RotateCcw } from 'lucide-react';

const avatars = ['🦉', '🦁', '🦊', '🐱', '🐶', '🐼', '🐨', '🐯', '🐸', '🐙'];

const difficulties: { value: Difficulty; label: string; hints: number }[] = [
  { value: 'easy', label: 'Easy', hints: 5 },
  { value: 'medium', label: 'Medium', hints: 3 },
  { value: 'hard', label: 'Hard', hints: 1 },
];

export default function ProfilePage() {
  const { progress, ready, updateProfile, reset, updateDifficulty, totalXp } = useUserProgress();
  const [name, setName] = useState(progress.name);
  const [avatar, setAvatar] = useState(progress.avatar);
  const [difficulty, setDifficulty] = useState<Difficulty>(progress.difficulty);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setName(progress.name);
    setAvatar(progress.avatar);
    setDifficulty(progress.difficulty);
  }, [progress.name, progress.avatar, progress.difficulty]);

  const handleSave = () => {
    updateProfile(name || 'Learner', avatar);
    if (difficulty !== progress.difficulty) {
      updateDifficulty(difficulty);
    }
  };

  const handleReset = () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      reset();
    }
  };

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
        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 space-y-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition">
              <ArrowLeft className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            </Link>
            <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Profile</h1>
          </div>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm text-center">
            <div className="text-7xl mb-3">{avatar}</div>
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{progress.name}</h2>
            <p className="text-slate-500 dark:text-slate-400">Level {progress.level} · {totalXp} XP</p>
          </section>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">Edit Profile</h3>
            <div>
              <label className="block text-sm font-bold text-slate-600 dark:text-slate-300 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">Avatar</label>
              <div className="flex flex-wrap gap-3">
                {avatars.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAvatar(a)}
                    className={`text-3xl p-3 rounded-2xl border-2 transition ${
                      avatar === a
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-600 dark:text-slate-300 mb-2">Difficulty</label>
              <div className="grid grid-cols-3 gap-3">
                {difficulties.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setDifficulty(d.value)}
                    className={`px-4 py-3 rounded-2xl border-2 font-bold text-sm transition ${
                      difficulty === d.value
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {d.label}
                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">{d.hints} hints</span>
                  </button>
                ))}
              </div>
            </div>
            <Button onClick={handleSave} className="w-full">
              Save Changes
            </Button>
          </section>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-3">Level Progress</h3>
            <div className="space-y-3">
              {levels.map((level) => {
                const completed = progress.completedLevels.includes(level.id);
                const total = level.exercises.length;
                const done = level.exercises.filter((e) => progress.completedExercises.includes(e.id)).length;
                return (
                  <div key={level.id}>
                    <div className="flex justify-between text-sm font-bold text-slate-600 dark:text-slate-300 mb-1">
                      <span>{level.title}</span>
                      <span>{completed ? 'Completed' : `${done}/${total}`}</span>
                    </div>
                    <ProgressBar value={done} max={total} colorClass={completed ? 'bg-success' : level.color} />
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-3">Achievements</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {progress.achievements.map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mb-3">Account</h3>
            <Button onClick={handleReset} variant="danger" className="w-full">
              <RotateCcw className="w-5 h-5 mr-2" /> Reset Progress
            </Button>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">This will clear all XP, hearts, completed lessons and achievements.</p>
          </section>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
