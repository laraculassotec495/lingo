export type Difficulty = 'easy' | 'medium' | 'hard';

export type GameType =
  | 'match-images'
  | 'match-words'
  | 'order-words'
  | 'multiple-choice'
  | 'fill-blank'
  | 'drag-drop'
  | 'memory'
  | 'true-false'
  | 'timed-challenge'
  | 'listen-select';

export interface VocabItem {
  id: string;
  word: string;
  translation: string;
  emoji?: string;
  icon?: string;
}

export interface Exercise {
  id: string;
  type: GameType;
  question: string;
  questionEs?: string;
  correctAnswer: string | string[] | boolean;
  options?: string[];
  pairs?: { left: string; right: string; image?: string }[];
  words?: string[];
  sentence?: string;
  blanks?: { text: string; answer: string }[];
  dragItems?: string[];
  timeLimit?: number;
  audioText?: string;
}

export interface Level {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  vocabulary: VocabItem[];
  exercises: Exercise[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface UserProgress {
  name: string;
  avatar: string;
  xp: number;
  level: number;
  hearts: number;
  difficulty: Difficulty;
  streak: number;
  lastPlayedAt: string;
  completedLevels: string[];
  completedExercises: string[];
  achievements: Achievement[];
  rankings: { name: string; xp: number; avatar: string }[];
}
