import { TOPICS } from '../src/data/topics';
import {
  ALL_QUESTIONS,
  PTIT_BASE_QUESTIONS_BY_TOPIC,
  PTIT_QUESTIONS_BY_TOPIC,
  QUESTIONS_BY_BANK,
  SOURCED_QUESTIONS_BY_TOPIC,
} from '../src/data/questions';
import { PTIT_PHOTO_QUESTIONS } from '../src/data/questions/photoQuestions';
import { isOptionIndex } from '../src/lib/answers';
import type { Question, TopicId } from '../src/types/quiz';

const EXPECTED_PTIT_PER_TOPIC = 30;
const EXPECTED_SOURCED_PER_TOPIC = 20;
const MIN_EXPLANATION_LEN = 60;
const MIN_THEORY_LEN = 45;
const MIN_TIP_LEN = 25;

let hasError = false;

function fail(msg: string) {
  console.error(`ERROR: ${msg}`);
  hasError = true;
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const seenIds = new Set<string>();
const seenStems = new Map<string, string>();
const correctDist: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
const difficultyDist: Record<string, number> = { easy: 0, medium: 0, hard: 0 };

function validateBankCollection(
  label: string,
  byTopic: Record<TopicId, readonly Question[]>,
  expectedPerTopic: (topicId: TopicId) => number,
  requireSource: boolean
) {
  const bankCorrect: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
  let bankTotal = 0;
  let singleAnswerCount = 0;

  for (const topic of TOPICS) {
    const list = byTopic[topic.id] ?? [];
    const expectedCount = expectedPerTopic(topic.id);
    if (list.length !== expectedCount) {
      fail(`[${label}] Topic ${topic.id} has ${list.length} questions (expected ${expectedCount})`);
    }

    const kwCounts = new Map<string, number>();
    for (const kw of topic.keywords) kwCounts.set(kw, 0);

    for (const q of list) {
      bankTotal += 1;
      if (seenIds.has(q.id)) {
        fail(`Duplicate question ID: ${q.id}`);
      }
      seenIds.add(q.id);

      const stem = normalizeText(q.question);
      if (seenStems.has(stem)) {
        fail(`Duplicate question stem between ${seenStems.get(stem)} and ${q.id}`);
      }
      seenStems.set(stem, q.id);

      if (q.question.trim().length < 20) {
        fail(`Question ${q.id} stem is too short`);
      }

      if (q.options.length !== 4) {
        fail(`Question ${q.id} must have exactly 4 options`);
      }

      const optSet = new Set<string>();
      q.options.forEach((opt, idx) => {
        const trimmed = opt.trim();
        if (!trimmed) fail(`Question ${q.id} option ${idx} is empty`);
        const norm = trimmed.toLowerCase().replace(/\s+/g, ' ');
        if (optSet.has(norm)) fail(`Question ${q.id} has duplicate options`);
        optSet.add(norm);
      });

      if (!isOptionIndex(q.correctIndex)) {
        fail(`Question ${q.id} has invalid correctIndex: ${q.correctIndex}`);
      } else if (q.correctIndices) {
        const keys = new Set(q.correctIndices);
        if (
          keys.size !== q.correctIndices.length || keys.size < 2 ||
          !keys.has(q.correctIndex) || !q.correctIndices.every(isOptionIndex)
        ) {
          fail(`Question ${q.id} has invalid multiple-answer key`);
        }
      } else {
        singleAnswerCount += 1;
        correctDist[q.correctIndex] += 1;
        bankCorrect[q.correctIndex] += 1;
      }

      difficultyDist[q.difficulty] = (difficultyDist[q.difficulty] ?? 0) + 1;

      if (q.id.startsWith('MAD-PHOTO-') && (q.hint?.trim().length ?? 0) < 35) {
        fail(`Question ${q.id} hint is missing or too short`);
      }

      if (q.explanation.trim().length < MIN_EXPLANATION_LEN) {
        fail(`Question ${q.id} explanation too short (${q.explanation.trim().length} chars)`);
      }
      if (q.theory.trim().length < MIN_THEORY_LEN) {
        fail(`Question ${q.id} theory too short (${q.theory.trim().length} chars)`);
      }
      if (q.examTip.trim().length < MIN_TIP_LEN) {
        fail(`Question ${q.id} examTip too short (${q.examTip.trim().length} chars)`);
      }

      const combinedMeta = `${q.hint ?? ''} ${q.explanation} ${q.theory} ${q.examTip}`;
      if (/(?:đáp án|phương án|lựa chọn)\s+[A-D](?![\p{L}\p{N}])/iu.test(combinedMeta)) {
        fail(`Question ${q.id} contains hardcoded option-letter reference (not shuffle-safe)`);
      }
      if (/\*\*[^*]+\*\*/.test(`${q.question} ${combinedMeta} ${q.options.join(' ')}`)) {
        fail(`Question ${q.id} contains raw Markdown **bold** syntax`);
      }

      if (requireSource || q.id.startsWith('MAD-PHOTO-')) {
        if (!q.source) {
          fail(`Sourced question ${q.id} is missing source metadata`);
        } else {
          if (!q.source.name.trim()) fail(`Question ${q.id} has empty source.name`);
          if (!/^https:\/\/[^\s]+$/i.test(q.source.url)) {
            fail(`Question ${q.id} has invalid source.url: "${q.source.url}"`);
          }
          if (!q.source.license.trim()) fail(`Question ${q.id} has empty source.license`);
        }
      }

      if (q.keywords.length === 0) {
        fail(`Question ${q.id} has no keywords`);
      }
      for (const kw of q.keywords) {
        if (!kwCounts.has(kw)) {
          fail(`Question ${q.id} uses unknown keyword "${kw}" not in topic ${q.topicId}`);
        } else {
          kwCounts.set(kw, (kwCounts.get(kw) ?? 0) + 1);
        }
      }
    }

    const missing = [...kwCounts.entries()].filter(([, c]) => c === 0).map(([k]) => k);
    if (missing.length > 0) {
      fail(`[${label}] Topic ${topic.id} has uncovered keywords: ${missing.join(', ')}`);
    }
  }

  for (const idx of [0, 1, 2, 3]) {
    const ratio = bankCorrect[idx] / (singleAnswerCount || 1);
    if (ratio < 0.2 || ratio > 0.3) {
      fail(`[${label}] Correct answer index ${idx} unbalanced: ${(ratio * 100).toFixed(1)}%`);
    }
  }

  console.log(`- ${label}: ${bankTotal} questions (${bankTotal - singleAnswerCount} multiple-answer) | single-answer A/B/C/D:`, bankCorrect);
}

console.log('\n=== PTIT MAD Multi-Bank Validation ===');
for (const topic of TOPICS) {
  const baseCount = PTIT_BASE_QUESTIONS_BY_TOPIC[topic.id].length;
  if (baseCount !== EXPECTED_PTIT_PER_TOPIC) {
    fail(`Original PTIT topic ${topic.id} has ${baseCount} questions (expected ${EXPECTED_PTIT_PER_TOPIC})`);
  }
}

validateBankCollection(
  'Bộ 1 · Biên soạn PTIT',
  PTIT_QUESTIONS_BY_TOPIC,
  (topicId) => EXPECTED_PTIT_PER_TOPIC + PTIT_PHOTO_QUESTIONS.filter((question) => question.topicId === topicId).length,
  false
);
validateBankCollection('Bộ 2 · Nguồn chính thống', SOURCED_QUESTIONS_BY_TOPIC, () => EXPECTED_SOURCED_PER_TOPIC, true);

console.log(
  `Total questions: ${ALL_QUESTIONS.length} (PTIT: ${QUESTIONS_BY_BANK['ptit-curated'].length}, Sourced: ${QUESTIONS_BY_BANK['official-sources'].length})`
);
console.log('Overall difficulty distribution:', difficultyDist);
console.log('Overall correctIndex distribution (A/B/C/D):', correctDist);

if (hasError) {
  console.error('\nVALIDATION FAILED.');
  process.exit(1);
} else {
  console.log('\nALL MULTI-BANK VALIDATION CHECKS PASSED!');
}
