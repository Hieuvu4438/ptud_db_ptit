import type { OptionIndex, QuestionAttempt, RawQuestion } from '../types/quiz';

export function isOptionIndex(value: unknown): value is OptionIndex {
  return value === 0 || value === 1 || value === 2 || value === 3;
}

export function getCorrectOptionIndices(question: RawQuestion): readonly number[] {
  return question.correctIndices ?? [question.correctIndex];
}

export function getSelectedDisplayIndices(attempt: QuestionAttempt): readonly number[] {
  if (attempt.selectedDisplayIndices) return attempt.selectedDisplayIndices;
  return attempt.selectedDisplayIndex === null ? [] : [attempt.selectedDisplayIndex];
}

export function hasSelectedOptions(attempt: QuestionAttempt | undefined): boolean {
  return attempt !== undefined && getSelectedDisplayIndices(attempt).length > 0;
}
