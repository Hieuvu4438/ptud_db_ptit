import type { TopicId } from '../../types/quiz';
import type { TopicTheory } from '../../types/theory';
import { THEORY_PART_1 } from './theoryPart1';
import { THEORY_PART_2 } from './theoryPart2';
import { THEORY_PART_3 } from './theoryPart3';

export const TOPIC_THEORIES: readonly TopicTheory[] = [
  ...THEORY_PART_1,
  ...THEORY_PART_2,
  ...THEORY_PART_3,
];

export const TOPIC_THEORY_MAP: Record<TopicId, TopicTheory> = TOPIC_THEORIES.reduce(
  (acc, item) => {
    acc[item.topicId] = item;
    return acc;
  },
  {} as Record<TopicId, TopicTheory>
);
