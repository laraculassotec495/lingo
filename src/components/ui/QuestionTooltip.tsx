'use client';

import { useState } from 'react';
import { Languages } from 'lucide-react';

interface QuestionTooltipProps {
  text?: string;
}

export function QuestionTooltip({ text }: QuestionTooltipProps) {
  const [show, setShow] = useState(false);

  if (!text) return null;

  return (
    <span className="relative inline-block align-middle ml-2">
      <button
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300 focus:outline-none"
        aria-label="Traducción al español"
      >
        <Languages className="w-5 h-5" />
      </button>
      {show && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs px-3 py-2 bg-slate-800 dark:bg-slate-900 text-white text-sm rounded-lg shadow-lg z-50">
          {text}
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-800 dark:border-t-slate-900" />
        </span>
      )}
    </span>
  );
}
