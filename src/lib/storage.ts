import { UserProgress } from '@/types';
import { getDefaultUser } from './data';

const STORAGE_KEY = 'lingo_progress_v1';

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultUser();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultUser();
    const parsed: UserProgress = JSON.parse(raw);
    return { ...getDefaultUser(), ...parsed };
  } catch {
    return getDefaultUser();
  }
}

export function saveProgress(progress: UserProgress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // storage not available
  }
}

export function resetProgress() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
