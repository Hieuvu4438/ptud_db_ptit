import { TOPICS } from '../src/data/topics';
import {
  ALL_QUESTIONS,
  PTIT_BASE_QUESTIONS_BY_TOPIC,
  PTIT_QUESTIONS_BY_TOPIC,
  QUESTION_MAP,
  QUESTIONS_BY_BANK,
  SOURCED_QUESTIONS_BY_TOPIC,
} from '../src/data/questions';
import {
  HIGH_YIELD_IDS_BY_TOPIC,
  HIGH_YIELD_PER_TOPIC,
  HIGH_YIELD_QUESTION_IDS,
} from '../src/data/highYieldSelection';
import {
  computeCuratedExamStats,
  CURATED_EXAM_PAPERS,
  STANDARD_EXAM_IDS,
} from '../src/data/curatedExams';
import { PTIT_PHOTO_QUESTIONS } from '../src/data/questions/photoQuestions';
import { isOptionIndex } from '../src/lib/answers';
import { TOPIC_THEORIES, TOPIC_THEORY_MAP } from '../src/data/theory';
import type { Question, TopicId } from '../src/types/quiz';

const EXPECTED_PTIT_PER_TOPIC = 30;
const EXPECTED_SOURCED_PER_TOPIC = 20;
const MIN_HINT_LEN = 35;
const MIN_EXPLANATION_LEN = 80;
const MIN_THEORY_LEN = 50;
const MIN_TIP_LEN = 30;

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
  let bankStrictlyLongest = 0;
  let bankRatioSum = 0;

  for (const topic of TOPICS) {
    const list = byTopic[topic.id] ?? [];
    const expectedCount = expectedPerTopic(topic.id);
    if (list.length !== expectedCount) {
      fail(`[${label}] Topic ${topic.id} has ${list.length} questions (expected ${expectedCount})`);
    }

    const kwCounts = new Map<string, number>();
    for (const kw of topic.keywords) kwCounts.set(kw, 0);

    let topicLongest = 0;
    let topicSingleAnswerCount = 0;
    let topicRatioSum = 0;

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
      const optLens: number[] = [];
      q.options.forEach((opt, idx) => {
        const trimmed = opt.trim();
        if (!trimmed) fail(`Question ${q.id} option ${idx} is empty`);
        optLens.push(trimmed.length);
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
        topicSingleAnswerCount += 1;
        correctDist[q.correctIndex] += 1;
        bankCorrect[q.correctIndex] += 1;

        const corrLen = optLens[q.correctIndex];
        const distLens = optLens.filter((_, idx) => idx !== q.correctIndex);
        const avgDist = distLens.reduce((a, b) => a + b, 0) / distLens.length;
        const maxDist = Math.max(...distLens);
        const ratio = corrLen / (avgDist || 1);
        topicRatioSum += ratio;
        bankRatioSum += ratio;
        if (corrLen > maxDist) {
          topicLongest += 1;
          bankStrictlyLongest += 1;
        }
        if (ratio > 1.35 || ratio < 0.60) {
          fail(
            `Question ${q.id} fails option length balance (ratio=${ratio.toFixed(2)}x, opts=[${optLens.join(',')}])`
          );
        }
      }

      difficultyDist[q.difficulty] = (difficultyDist[q.difficulty] ?? 0) + 1;

      if (!q.hint || q.hint.trim().length < MIN_HINT_LEN) {
        fail(`Question ${q.id} missing or short hint (${q.hint?.trim().length ?? 0} chars)`);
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

    const topicLongestRatio = topicLongest / (topicSingleAnswerCount || 1);
    const topicAvgRatio = topicRatioSum / (topicSingleAnswerCount || 1);
    if (topicLongestRatio > 0.40) {
      fail(
        `[${label}] Topic ${topic.id} has length bias: correct is strictly longest in ${(topicLongestRatio * 100).toFixed(1)}% of questions (max 40%)`
      );
    }
    if (topicAvgRatio < 0.88 || topicAvgRatio > 1.12) {
      fail(
        `[${label}] Topic ${topic.id} avg option length ratio out of bounds: ${topicAvgRatio.toFixed(2)}x`
      );
    }
  }

  for (const idx of [0, 1, 2, 3]) {
    const ratio = bankCorrect[idx] / (singleAnswerCount || 1);
    if (ratio < 0.2 || ratio > 0.3) {
      fail(`[${label}] Correct answer index ${idx} unbalanced: ${(ratio * 100).toFixed(1)}%`);
    }
  }

  const bankLongestPct = (bankStrictlyLongest / (singleAnswerCount || 1)) * 100;
  const bankAvgRatio = bankRatioSum / (singleAnswerCount || 1);
  if (bankLongestPct < 15 || bankLongestPct > 35) {
    fail(
      `[${label}] Overall strictly-longest rate unbalanced: ${bankLongestPct.toFixed(1)}% (target 15–35%)`
    );
  }
  if (bankAvgRatio < 0.92 || bankAvgRatio > 1.08) {
    fail(`[${label}] Overall avg option length ratio out of bounds: ${bankAvgRatio.toFixed(2)}x`);
  }

  console.log(
    `- ${label}: ${bankTotal} questions (${bankTotal - singleAnswerCount} multiple-answer) | single-answer A/B/C/D: ${JSON.stringify(bankCorrect)} | strictlyLongest: ${bankStrictlyLongest}/${singleAnswerCount} (${bankLongestPct.toFixed(1)}%) | avgRatio: ${bankAvgRatio.toFixed(2)}x`
  );
}

function validateTheoryGuides() {
  if (TOPIC_THEORIES.length !== TOPICS.length) {
    fail(`Expected ${TOPICS.length} theory guides, found ${TOPIC_THEORIES.length}`);
  }
  for (const topic of TOPICS) {
    const guide = TOPIC_THEORY_MAP[topic.id];
    if (!guide) {
      fail(`Missing theory guide for ${topic.id}`);
      continue;
    }
    if (guide.learningObjectives.length < 3) {
      fail(`Theory ${topic.id} has fewer than 3 learning objectives`);
    }
    if (guide.examChecklist.length < 4) {
      fail(`Theory ${topic.id} has fewer than 4 exam checklist items`);
    }
    if (guide.references.length < 2) {
      fail(`Theory ${topic.id} has fewer than 2 official references`);
    }
    for (const ref of guide.references) {
      if (!/^https:\/\/[^\s]+$/i.test(ref.url)) {
        fail(`Theory ${topic.id} has invalid reference URL: ${ref.url}`);
      }
    }
    const covered = new Set<string>();
    for (const sec of guide.sections) {
      for (const kw of sec.keywords) {
        if (!topic.keywords.includes(kw)) {
          fail(`Theory ${topic.id} section ${sec.id} references unknown keyword "${kw}"`);
        }
        covered.add(kw);
      }
    }
    const missingKw = topic.keywords.filter((kw) => !covered.has(kw));
    if (missingKw.length > 0) {
      fail(`Theory ${topic.id} does not cover keywords: ${missingKw.join(', ')}`);
    }
  }
  console.log(`- Theory Study Guides: ${TOPIC_THEORIES.length}/12 topics validated (100% keyword coverage)`);
}

function validateCuratedExams() {
  const seenPaperIds = new Set<string>();
  const standardQuestionIds = new Set<string>();
  let standardExpectedTotal = 0;

  for (const paper of CURATED_EXAM_PAPERS) {
    if (seenPaperIds.has(paper.id)) {
      fail(`Duplicate curated exam ID: ${paper.id}`);
    }
    seenPaperIds.add(paper.id);

    const uniqueInPaper = new Set<string>();
    for (const qId of paper.questionIds) {
      if (!QUESTION_MAP[qId]) {
        fail(`Curated exam ${paper.id} references unknown question ID: ${qId}`);
      }
      if (uniqueInPaper.has(qId)) {
        fail(`Curated exam ${paper.id} contains duplicate question ID: ${qId}`);
      }
      uniqueInPaper.add(qId);
    }

    const stats = computeCuratedExamStats(paper, QUESTION_MAP);
    if (stats.total !== paper.questionIds.length) {
      fail(`Curated exam ${paper.id} resolved ${stats.total}/${paper.questionIds.length} questions`);
    }
    if (stats.topicCounts.length !== TOPICS.length) {
      fail(`Curated exam ${paper.id} covers only ${stats.topicCounts.length}/12 topics`);
    }

    if ((STANDARD_EXAM_IDS as readonly string[]).includes(paper.id)) {
      standardExpectedTotal += paper.questionIds.length;
      for (const qId of paper.questionIds) {
        if (standardQuestionIds.has(qId)) {
          fail(`Standard exam ${paper.id} overlaps with another standard exam on question ${qId}`);
        }
        standardQuestionIds.add(qId);
      }
    }
  }

  console.log(
    `- Curated Exam Papers: ${CURATED_EXAM_PAPERS.length} papers validated (4 standard disjoint = ${standardQuestionIds.size}/${standardExpectedTotal} unique Qs, all 12/12 topics covered)`
  );
}

function validateHighYieldSelection() {
  const seen = new Set<string>();
  for (const topic of TOPICS) {
    const ids = HIGH_YIELD_IDS_BY_TOPIC[topic.id] ?? [];
    if (ids.length !== HIGH_YIELD_PER_TOPIC) {
      fail(
        `High-yield selection for ${topic.id} has ${ids.length} questions (expected ${HIGH_YIELD_PER_TOPIC})`
      );
    }
    const covered = new Set<string>();
    for (const id of ids) {
      const q = QUESTION_MAP[id];
      if (!q) {
        fail(`High-yield selection for ${topic.id} references unknown question ${id}`);
        continue;
      }
      if (q.topicId !== topic.id) {
        fail(`High-yield question ${id} belongs to ${q.topicId}, not ${topic.id}`);
      }
      if (seen.has(id)) {
        fail(`Duplicate high-yield question ID: ${id}`);
      }
      seen.add(id);
      for (const kw of q.keywords) covered.add(kw);
    }
    const missingKw = topic.keywords.filter((kw) => !covered.has(kw));
    if (missingKw.length > 0) {
      fail(`High-yield selection for ${topic.id} misses keywords: ${missingKw.join(', ')}`);
    }
  }
  console.log(
    `- High-Yield Per-Topic Selection: ${HIGH_YIELD_QUESTION_IDS.length} questions (${HIGH_YIELD_PER_TOPIC}/topic × 12 topics, 100% keyword coverage)`
  );
}

console.log('\n=== PTIT MAD Multi-Bank & Theory Validation ===');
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
validateTheoryGuides();
validateCuratedExams();
validateHighYieldSelection();

console.log(
  `Total questions: ${ALL_QUESTIONS.length} (PTIT: ${QUESTIONS_BY_BANK['ptit-curated'].length}, Sourced: ${QUESTIONS_BY_BANK['official-sources'].length})`
);
console.log('Overall difficulty distribution:', difficultyDist);
console.log('Overall correctIndex distribution (A/B/C/D):', correctDist);

if (hasError) {
  console.error('\nVALIDATION FAILED.');
  process.exit(1);
} else {
  console.log('\nALL MULTI-BANK, ANTI-BIAS & THEORY VALIDATION CHECKS PASSED!');
}
