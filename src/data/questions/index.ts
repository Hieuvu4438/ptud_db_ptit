import type { Question, TopicId } from '../../types/quiz';

export const ALL_QUESTIONS: readonly Question[] = [];

export const QUESTIONS_BY_TOPIC: Record<TopicId, readonly Question[]> = {
  'MAD-MVP': [],
  'MAD-ARCH': [],
  'MAD-TEAM': [],
  'MAD-UXUI': [],
  'MAD-FLOW': [],
  'MAD-API': [],
  'MAD-DATA': [],
  'MAD-ASYNC': [],
  'MAD-DEVICE': [],
  'MAD-SEC': [],
  'MAD-TEST': [],
  'MAD-RELEASE': [],
};

export const QUESTION_MAP: Record<string, Question> = {};
