'use client';

import { Heart } from 'lucide-react';

export function Hearts({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <Heart
          key={i}
          className={`w-5 h-5 ${i < count ? 'text-danger fill-danger' : 'text-slate-300 dark:text-slate-600'}`}
        />
      ))}
    </div>
  );
}
