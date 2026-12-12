import { TOPICS } from '../src/data/topics';
import { ALL_QUESTIONS } from '../src/data/questions';

const EXPECTED_PER_TOPIC = 30;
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
const topicCounts = new Map<string, number>();
const correctDist: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
const difficultyDist: Record<string, number> = { easy: 0, medium: 0, hard: 0 };
const keywordCounts = new Map<string, Map<string, number>>();

for (const topic of TOPICS) {
  topicCounts.set(topic.id, 0);
  const kwMap = new Map<string, number>();
  for (const kw of topic.keywords) {
    kwMap.set(kw, 0);
  }
  keywordCounts.set(topic.id, kwMap);
}

for (const q of ALL_QUESTIONS) {
  if (seenIds.has(q.id)) {
    fail(`Duplicate question ID: ${q.id}`);
  }
  seenIds.add(q.id);

  const expectedPrefix = `${q.topicId}-`;
  if (!q.id.startsWith(expectedPrefix)) {
    fail(`Question ${q.id} does not match topicId ${q.topicId}`);
  }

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
    if (!trimmed) {
      fail(`Question ${q.id} option ${idx} is empty`);
    }
    const norm = trimmed.toLowerCase().replace(/\s+/g, ' ');
    if (optSet.has(norm)) {
      fail(`Question ${q.id} has duplicate options`);
    }
    optSet.add(norm);
  });

  if (![0, 1, 2, 3].includes(q.correctIndex)) {
    fail(`Question ${q.id} has invalid correctIndex: ${q.correctIndex}`);
  } else {
    correctDist[q.correctIndex] += 1;
  }

  difficultyDist[q.difficulty] = (difficultyDist[q.difficulty] ?? 0) + 1;

  if (q.explanation.trim().length < MIN_EXPLANATION_LEN) {
    fail(`Question ${q.id} explanation too short (${q.explanation.trim().length} chars)`);
  }
  if (q.theory.trim().length < MIN_THEORY_LEN) {
    fail(`Question ${q.id} theory too short (${q.theory.trim().length} chars)`);
  }
  if (q.examTip.trim().length < MIN_TIP_LEN) {
    fail(`Question ${q.id} examTip too short (${q.examTip.trim().length} chars)`);
  }

  const combinedMeta = `${q.explanation} ${q.theory} ${q.examTip}`;
  if (/(?:đáp án|phương án|lựa chọn)\s+[A-D](?![\p{L}\p{N}])/iu.test(combinedMeta)) {
    fail(`Question ${q.id} contains hardcoded option-letter reference (not shuffle-safe)`);
  }
  if (/\*\*[^*]+\*\*/.test(`${q.question} ${combinedMeta} ${q.options.join(' ')}`)) {
    fail(`Question ${q.id} contains raw Markdown **bold** syntax`);
  }

  topicCounts.set(q.topicId, (topicCounts.get(q.topicId) ?? 0) + 1);

  const topicKwMap = keywordCounts.get(q.topicId);
  if (!topicKwMap) {
    fail(`Unknown topicId on ${q.id}: ${q.topicId}`);
  } else {
    if (q.keywords.length === 0) {
      fail(`Question ${q.id} has no keywords`);
    }
    for (const kw of q.keywords) {
      if (!topicKwMap.has(kw)) {
        fail(`Question ${q.id} uses unknown keyword "${kw}" not in topic ${q.topicId}`);
      } else {
        topicKwMap.set(kw, (topicKwMap.get(kw) ?? 0) + 1);
      }
    }
  }
}

console.log(`\n=== PTIT MAD Question Bank Validation ===`);
console.log(`Total questions: ${ALL_QUESTIONS.length} (expected: ${TOPICS.length * EXPECTED_PER_TOPIC})`);
console.log(`Difficulty distribution:`, difficultyDist);
console.log(`Correct index distribution (A/B/C/D):`, correctDist);

for (const topic of TOPICS) {
  const count = topicCounts.get(topic.id) ?? 0;
  if (count !== EXPECTED_PER_TOPIC) {
    fail(`Topic ${topic.id} has ${count} questions (expected ${EXPECTED_PER_TOPIC})`);
  }
  const kwMap = keywordCounts.get(topic.id)!;
  const missing: string[] = [];
  const low: string[] = [];
  for (const [kw, kwCount] of kwMap.entries()) {
    if (kwCount === 0) missing.push(kw);
    else if (kwCount < 2) low.push(`${kw}(${kwCount})`);
  }
  if (missing.length > 0) {
    fail(`Topic ${topic.id} has uncovered keywords: ${missing.join(', ')}`);
  }
  if (low.length > 0) {
    console.warn(`WARN: Topic ${topic.id} has low-coverage keywords (<2): ${low.join(', ')}`);
  }
}

const total = ALL_QUESTIONS.length || 1;
for (const idx of [0, 1, 2, 3]) {
  const ratio = correctDist[idx] / total;
  if (ratio < 0.18 || ratio > 0.32) {
    fail(`Correct answer index ${idx} is unbalanced: ${(ratio * 100).toFixed(1)}%`);
  }
}

if (hasError) {
  console.error('\nVALIDATION FAILED.');
  process.exit(1);
} else {
  console.log('\nALL VALIDATION CHECKS PASSED!');
}
