'use client';

import { ProgressBar } from './ProgressBar';

interface XPBarProps {
  xp: number;
  level: number;
}

export function XPBar({ xp, level }: XPBarProps) {
  const xpNeeded = level * 100;
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-400 text-slate-900 font-extrabold shadow">
        {level}
      </div>
      <div className="flex-1">
        <ProgressBar value={xp} max={xpNeeded} colorClass="bg-yellow-400" label={`XP: ${xp}/${xpNeeded}`} />
      </div>
    </div>
  );
}
