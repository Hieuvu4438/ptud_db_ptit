import type { Question, QuestionBankId, RawQuestion, TopicId } from '../../types/quiz';
import { MAD_API_QUESTIONS } from './madApi';
import { PTIT_PHOTO_QUESTIONS } from './photoQuestions';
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
import { SRC_API_QUESTIONS } from '../sourcedQuestions/srcApi';
import { SRC_ARCH_QUESTIONS } from '../sourcedQuestions/srcArch';
import { SRC_ASYNC_QUESTIONS } from '../sourcedQuestions/srcAsync';
import { SRC_DATA_QUESTIONS } from '../sourcedQuestions/srcData';
import { SRC_DEVICE_QUESTIONS } from '../sourcedQuestions/srcDevice';
import { SRC_FLOW_QUESTIONS } from '../sourcedQuestions/srcFlow';
import { SRC_MVP_QUESTIONS } from '../sourcedQuestions/srcMvp';
import { SRC_RELEASE_QUESTIONS } from '../sourcedQuestions/srcRelease';
import { SRC_SEC_QUESTIONS } from '../sourcedQuestions/srcSec';
import { SRC_TEAM_QUESTIONS } from '../sourcedQuestions/srcTeam';
import { SRC_TEST_QUESTIONS } from '../sourcedQuestions/srcTest';
import { SRC_UXUI_QUESTIONS } from '../sourcedQuestions/srcUxui';

function tagBank(list: readonly RawQuestion[], bankId: QuestionBankId): Question[] {
  return list.map((q) => ({ ...q, bankId }));
}

export const PTIT_BASE_QUESTIONS_BY_TOPIC: Record<TopicId, readonly Question[]> = {
  'MAD-MVP': tagBank(MAD_MVP_QUESTIONS, 'ptit-curated'),
  'MAD-ARCH': tagBank(MAD_ARCH_QUESTIONS, 'ptit-curated'),
  'MAD-TEAM': tagBank(MAD_TEAM_QUESTIONS, 'ptit-curated'),
  'MAD-UXUI': tagBank(MAD_UXUI_QUESTIONS, 'ptit-curated'),
  'MAD-FLOW': tagBank(MAD_FLOW_QUESTIONS, 'ptit-curated'),
  'MAD-API': tagBank(MAD_API_QUESTIONS, 'ptit-curated'),
  'MAD-DATA': tagBank(MAD_DATA_QUESTIONS, 'ptit-curated'),
  'MAD-ASYNC': tagBank(MAD_ASYNC_QUESTIONS, 'ptit-curated'),
  'MAD-DEVICE': tagBank(MAD_DEVICE_QUESTIONS, 'ptit-curated'),
  'MAD-SEC': tagBank(MAD_SEC_QUESTIONS, 'ptit-curated'),
  'MAD-TEST': tagBank(MAD_TEST_QUESTIONS, 'ptit-curated'),
  'MAD-RELEASE': tagBank(MAD_RELEASE_QUESTIONS, 'ptit-curated'),
};

const photoQuestions = tagBank(PTIT_PHOTO_QUESTIONS, 'ptit-curated');

export const PTIT_QUESTIONS_BY_TOPIC = { ...PTIT_BASE_QUESTIONS_BY_TOPIC };
for (const question of photoQuestions) {
  PTIT_QUESTIONS_BY_TOPIC[question.topicId] = [
    ...PTIT_QUESTIONS_BY_TOPIC[question.topicId],
    question,
  ];
}

export const SOURCED_QUESTIONS_BY_TOPIC: Record<TopicId, readonly Question[]> = {
  'MAD-MVP': tagBank(SRC_MVP_QUESTIONS, 'official-sources'),
  'MAD-ARCH': tagBank(SRC_ARCH_QUESTIONS, 'official-sources'),
  'MAD-TEAM': tagBank(SRC_TEAM_QUESTIONS, 'official-sources'),
  'MAD-UXUI': tagBank(SRC_UXUI_QUESTIONS, 'official-sources'),
  'MAD-FLOW': tagBank(SRC_FLOW_QUESTIONS, 'official-sources'),
  'MAD-API': tagBank(SRC_API_QUESTIONS, 'official-sources'),
  'MAD-DATA': tagBank(SRC_DATA_QUESTIONS, 'official-sources'),
  'MAD-ASYNC': tagBank(SRC_ASYNC_QUESTIONS, 'official-sources'),
  'MAD-DEVICE': tagBank(SRC_DEVICE_QUESTIONS, 'official-sources'),
  'MAD-SEC': tagBank(SRC_SEC_QUESTIONS, 'official-sources'),
  'MAD-TEST': tagBank(SRC_TEST_QUESTIONS, 'official-sources'),
  'MAD-RELEASE': tagBank(SRC_RELEASE_QUESTIONS, 'official-sources'),
};

export const QUESTIONS_BY_TOPIC: Record<TopicId, readonly Question[]> = {
  'MAD-MVP': [...PTIT_QUESTIONS_BY_TOPIC['MAD-MVP'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-MVP']],
  'MAD-ARCH': [...PTIT_QUESTIONS_BY_TOPIC['MAD-ARCH'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-ARCH']],
  'MAD-TEAM': [...PTIT_QUESTIONS_BY_TOPIC['MAD-TEAM'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-TEAM']],
  'MAD-UXUI': [...PTIT_QUESTIONS_BY_TOPIC['MAD-UXUI'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-UXUI']],
  'MAD-FLOW': [...PTIT_QUESTIONS_BY_TOPIC['MAD-FLOW'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-FLOW']],
  'MAD-API': [...PTIT_QUESTIONS_BY_TOPIC['MAD-API'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-API']],
  'MAD-DATA': [...PTIT_QUESTIONS_BY_TOPIC['MAD-DATA'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-DATA']],
  'MAD-ASYNC': [...PTIT_QUESTIONS_BY_TOPIC['MAD-ASYNC'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-ASYNC']],
  'MAD-DEVICE': [...PTIT_QUESTIONS_BY_TOPIC['MAD-DEVICE'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-DEVICE']],
  'MAD-SEC': [...PTIT_QUESTIONS_BY_TOPIC['MAD-SEC'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-SEC']],
  'MAD-TEST': [...PTIT_QUESTIONS_BY_TOPIC['MAD-TEST'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-TEST']],
  'MAD-RELEASE': [...PTIT_QUESTIONS_BY_TOPIC['MAD-RELEASE'], ...SOURCED_QUESTIONS_BY_TOPIC['MAD-RELEASE']],
};

export const QUESTIONS_BY_BANK: Record<QuestionBankId, readonly Question[]> = {
  'ptit-curated': Object.values(PTIT_QUESTIONS_BY_TOPIC).flat(),
  'official-sources': Object.values(SOURCED_QUESTIONS_BY_TOPIC).flat(),
};

export const ALL_QUESTIONS: readonly Question[] = [
  ...QUESTIONS_BY_BANK['ptit-curated'],
  ...QUESTIONS_BY_BANK['official-sources'],
];

export const QUESTION_MAP: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>
);
