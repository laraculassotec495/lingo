import { notFound } from 'next/navigation';
import { levels } from '@/lib/data';
import LessonClient from './LessonClient';

export function generateStaticParams() {
  return levels.map((level) => ({ levelId: level.id }));
}

interface LessonPageProps {
  params: { levelId: string };
}

export default function LessonPage({ params }: LessonPageProps) {
  const level = levels.find((l) => l.id === params.levelId);
  if (!level) notFound();
  return <LessonClient level={level!} />;
}
