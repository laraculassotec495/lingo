'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/ranking', icon: Trophy, label: 'Ranking' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 sm:hidden">
      <div className="max-w-3xl mx-auto flex justify-around py-2">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors',
                active ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400 dark:text-slate-500'
              )}
            >
              <link.icon className="w-6 h-6" />
              <span className="text-[10px] font-bold">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
