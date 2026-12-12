import type { Question, TopicId } from '../../types/quiz';
import { MAD_API_QUESTIONS } from './madApi';
import { MAD_ARCH_QUESTIONS } from './madArch';
import { MAD_ASYNC_QUESTIONS } from './madAsync';
import { MAD_DATA_QUESTIONS } from './madData';
import { MAD_DEVICE_QUESTIONS } from './madDevice';
import { MAD_FLOW_QUESTIONS } from './madFlow';
import { MAD_MVP_QUESTIONS } from './madMvp';
import { MAD_RELEASE_QUESTIONS } from './madRelease';
import { MAD_SEC_QUESTIONS } from './madSec';
import { MAD_TEAM_QUESTIONS } from './madTeam';
import { MAD_TEST_QUESTIONS } from './madTest';
import { MAD_UXUI_QUESTIONS } from './madUxui';

export const QUESTIONS_BY_TOPIC: Record<TopicId, readonly Question[]> = {
  'MAD-MVP': MAD_MVP_QUESTIONS,
  'MAD-ARCH': MAD_ARCH_QUESTIONS,
  'MAD-TEAM': MAD_TEAM_QUESTIONS,
  'MAD-UXUI': MAD_UXUI_QUESTIONS,
  'MAD-FLOW': MAD_FLOW_QUESTIONS,
  'MAD-API': MAD_API_QUESTIONS,
  'MAD-DATA': MAD_DATA_QUESTIONS,
  'MAD-ASYNC': MAD_ASYNC_QUESTIONS,
  'MAD-DEVICE': MAD_DEVICE_QUESTIONS,
  'MAD-SEC': MAD_SEC_QUESTIONS,
  'MAD-TEST': MAD_TEST_QUESTIONS,
  'MAD-RELEASE': MAD_RELEASE_QUESTIONS,
};

export const ALL_QUESTIONS: readonly Question[] = [
  ...MAD_MVP_QUESTIONS,
  ...MAD_ARCH_QUESTIONS,
  ...MAD_TEAM_QUESTIONS,
  ...MAD_UXUI_QUESTIONS,
  ...MAD_FLOW_QUESTIONS,
  ...MAD_API_QUESTIONS,
  ...MAD_DATA_QUESTIONS,
  ...MAD_ASYNC_QUESTIONS,
  ...MAD_DEVICE_QUESTIONS,
  ...MAD_SEC_QUESTIONS,
  ...MAD_TEST_QUESTIONS,
  ...MAD_RELEASE_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>
);
