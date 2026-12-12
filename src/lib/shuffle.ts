import type { Question } from '../types/quiz';

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

export function buildOptionOrder(
  shouldShuffle: boolean,
  rng: () => number = Math.random
): readonly [number, number, number, number] {
  if (!shouldShuffle) {
    return [0, 1, 2, 3];
  }
  const shuffled = shuffleArray([0, 1, 2, 3], rng);
  return [shuffled[0], shuffled[1], shuffled[2], shuffled[3]];
}

export function getDisplayedCorrectIndex(
  question: Question,
  optionOrder: readonly [number, number, number, number]
): number {
  return optionOrder.indexOf(question.correctIndex);
}

export function formatTimer(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationVietnamese(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0;
  if (safe < 60) {
    return `${safe} giây`;
  }
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hours > 0) {
    return `${hours}g ${mins}p`;
  }
  return secs > 0 ? `${mins}p ${secs}s` : `${mins} phút`;
}

export function getLocalIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function computeStudyStreak(
  studyDays: readonly string[],
  today: Date = new Date()
): number {
  if (studyDays.length === 0) return 0;
  const daySet = new Set(studyDays);

  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayIso = getLocalIsoDate(cursor);

  // Allow streak to continue if studied today OR yesterday (hasn't studied yet today)
  if (!daySet.has(todayIso)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!daySet.has(getLocalIsoDate(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (daySet.has(getLocalIsoDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function foldVietnameseAccents(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}
