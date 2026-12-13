import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTIONS,
  PTIT_BASE_QUESTIONS_BY_TOPIC,
  PTIT_QUESTIONS_BY_TOPIC,
  QUESTION_MAP,
  QUESTIONS_BY_BANK,
  QUESTIONS_BY_TOPIC,
  SOURCED_QUESTIONS_BY_TOPIC,
} from '../data/questions';
import {
  HIGH_YIELD_IDS_BY_TOPIC,
  HIGH_YIELD_PER_TOPIC,
  HIGH_YIELD_QUESTION_IDS,
} from '../data/highYieldSelection';
import {
  computeCuratedExamStats,
  CURATED_EXAM_PAPERS,
  STANDARD_EXAM_IDS,
} from '../data/curatedExams';
import { PTIT_PHOTO_QUESTIONS } from '../data/questions/photoQuestions';
import { TOPIC_THEORIES, TOPIC_THEORY_MAP } from '../data/theory';
import { TOPICS } from '../data/topics';

const LAZY_OPTION_REGEX =
  /^(tất cả (các )?(đáp án|phương án)|cả [a-d] và [a-d]|không có (đáp án|phương án) nào)/i;

describe('PTIT MAD Multi-Bank Question Integrity', () => {
  it('includes the original banks and every imported photo question', () => {
    expect(TOPICS).toHaveLength(12);
    expect(PTIT_PHOTO_QUESTIONS.length).toBeGreaterThan(0);
    expect(QUESTIONS_BY_BANK['ptit-curated']).toHaveLength(360 + PTIT_PHOTO_QUESTIONS.length);
    expect(QUESTIONS_BY_BANK['official-sources']).toHaveLength(240);
    expect(ALL_QUESTIONS).toHaveLength(600 + PTIT_PHOTO_QUESTIONS.length);

    for (const topic of TOPICS) {
      const imported = PTIT_PHOTO_QUESTIONS.filter((q) => q.topicId === topic.id);
      expect(PTIT_BASE_QUESTIONS_BY_TOPIC[topic.id]).toHaveLength(30);
      expect(PTIT_QUESTIONS_BY_TOPIC[topic.id]).toHaveLength(30 + imported.length);
      expect(SOURCED_QUESTIONS_BY_TOPIC[topic.id]).toHaveLength(20);
      expect(QUESTIONS_BY_TOPIC[topic.id]).toHaveLength(50 + imported.length);
      for (const question of imported) {
        expect(PTIT_QUESTIONS_BY_TOPIC[topic.id]).toContainEqual({ ...question, bankId: 'ptit-curated' });
      }
    }
  });

  it('has unique IDs, unique stems, valid 4 options, Socratic hints, shuffle-safe explanations, and valid sources on Bank 2', () => {
    const ids = new Set<string>();
    const stems = new Set<string>();

    for (const q of ALL_QUESTIONS) {
      expect(ids.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
      ids.add(q.id);

      const normStem = q.question.trim().toLowerCase();
      expect(stems.has(normStem), `Duplicate stem in ${q.id}`).toBe(false);
      stems.add(normStem);

      expect(q.options).toHaveLength(4);
      const optSet = new Set(q.options.map((o) => o.trim().toLowerCase().replace(/\s+/g, ' ')));
      expect(optSet.size, `Duplicate options in ${q.id}`).toBe(4);

      for (const opt of q.options) {
        expect(opt.trim().length).toBeGreaterThan(2);
        expect(LAZY_OPTION_REGEX.test(opt.trim()), `Lazy option in ${q.id}: "${opt}"`).toBe(false);
      }

      expect([0, 1, 2, 3]).toContain(q.correctIndex);
      expect(q.hint?.trim().length ?? 0, `Missing/short hint in ${q.id}`).toBeGreaterThanOrEqual(35);
      expect(q.explanation.trim().length, `Short explanation in ${q.id}`).toBeGreaterThanOrEqual(80);
      expect(q.theory.trim().length, `Short theory in ${q.id}`).toBeGreaterThanOrEqual(50);
      expect(q.examTip.trim().length, `Short examTip in ${q.id}`).toBeGreaterThanOrEqual(30);

      const metaText = `${q.hint ?? ''} ${q.explanation} ${q.theory} ${q.examTip}`;
      expect(
        /(?:đáp án|phương án|lựa chọn)\s+[A-D](?![\p{L}\p{N}])/iu.test(metaText),
        `Hardcoded option letter in ${q.id}`
      ).toBe(false);
      expect(
        /\*\*[^*]+\*\*/.test(`${q.question} ${metaText} ${q.options.join(' ')}`),
        `Raw markdown bold in ${q.id}`
      ).toBe(false);

      if (q.bankId === 'official-sources' || q.id.startsWith('MAD-PHOTO-')) {
        expect(q.source, `Missing source metadata on ${q.id}`).toBeDefined();
        expect(q.source!.name.trim().length).toBeGreaterThan(3);
        expect(q.source!.url).toMatch(/^https:\/\/[^\s]+$/i);
        expect(q.source!.license.trim().length).toBeGreaterThan(2);
      }
    }
  });

  it('enforces psychometric anti-length-bias across every topic and both banks', () => {
    for (const [bankName, map] of [
      ['ptit-curated', PTIT_QUESTIONS_BY_TOPIC],
      ['official-sources', SOURCED_QUESTIONS_BY_TOPIC],
    ] as const) {
      let bankLongest = 0;
      let bankTotal = 0;
      let bankRatioSum = 0;

      for (const topic of TOPICS) {
        const qs = map[topic.id].filter((q) => !q.correctIndices);
        let topicLongest = 0;
        let topicRatioSum = 0;

        for (const q of qs) {
          bankTotal += 1;
          const lens = q.options.map((o) => o.trim().length);
          const corr = lens[q.correctIndex];
          const dists = lens.filter((_, i) => i !== q.correctIndex);
          const avgDist = dists.reduce((a, b) => a + b, 0) / 3;
          const maxDist = Math.max(...dists);
          const ratio = corr / avgDist;

          expect(ratio, `${q.id} option length ratio too high (${ratio.toFixed(2)}x)`).toBeLessThanOrEqual(1.35);
          expect(ratio, `${q.id} option length ratio too low (${ratio.toFixed(2)}x)`).toBeGreaterThanOrEqual(0.6);

          topicRatioSum += ratio;
          bankRatioSum += ratio;
          if (corr > maxDist) {
            topicLongest += 1;
            bankLongest += 1;
          }
        }

        const topicLongestPct = topicLongest / qs.length;
        const topicAvgRatio = topicRatioSum / qs.length;
        expect(
          topicLongestPct,
          `[${bankName}] ${topic.id} strictly-longest rate ${(topicLongestPct * 100).toFixed(1)}% > 40%`
        ).toBeLessThanOrEqual(0.4);
        expect(topicAvgRatio, `[${bankName}] ${topic.id} avg ratio ${topicAvgRatio.toFixed(2)}x`).toBeGreaterThanOrEqual(0.88);
        expect(topicAvgRatio, `[${bankName}] ${topic.id} avg ratio ${topicAvgRatio.toFixed(2)}x`).toBeLessThanOrEqual(1.12);
      }

      const bankLongestPct = bankLongest / bankTotal;
      const bankAvgRatio = bankRatioSum / bankTotal;
      expect(bankLongestPct, `[${bankName}] bank longest rate`).toBeGreaterThanOrEqual(0.15);
      expect(bankLongestPct, `[${bankName}] bank longest rate`).toBeLessThanOrEqual(0.35);
      expect(bankAvgRatio, `[${bankName}] bank avg ratio`).toBeGreaterThanOrEqual(0.92);
      expect(bankAvgRatio, `[${bankName}] bank avg ratio`).toBeLessThanOrEqual(1.08);
    }
  });

  it('covers 100% of syllabus keywords in EACH bank independently', () => {
    for (const [bankName, map] of [
      ['ptit-curated', PTIT_BASE_QUESTIONS_BY_TOPIC],
      ['official-sources', SOURCED_QUESTIONS_BY_TOPIC],
    ] as const) {
      for (const topic of TOPICS) {
        const qs = map[topic.id];
        const allowed = new Set(topic.keywords);
        const counts = new Map<string, number>();
        for (const kw of topic.keywords) counts.set(kw, 0);

        for (const q of qs) {
          expect(q.keywords.length, `Missing keywords on ${q.id}`).toBeGreaterThan(0);
          for (const kw of q.keywords) {
            expect(allowed.has(kw), `Invalid keyword "${kw}" on ${q.id}`).toBe(true);
            counts.set(kw, (counts.get(kw) ?? 0) + 1);
          }
        }

        const minRequired = bankName === 'ptit-curated' ? 2 : 1;
        for (const [kw, count] of counts.entries()) {
          expect(
            count,
            `[${bankName}] Keyword "${kw}" in ${topic.id} covered only ${count}x`
          ).toBeGreaterThanOrEqual(minRequired);
        }
      }
    }
  });

  it('maintains balanced difficulty split and balanced A/B/C/D distribution in both banks', () => {
    const ptitCorrect = [0, 0, 0, 0];
    const srcCorrect = [0, 0, 0, 0];

    for (const topic of TOPICS) {
      const ptitQs = PTIT_BASE_QUESTIONS_BY_TOPIC[topic.id];
      const pDiff = { easy: 0, medium: 0, hard: 0 };
      for (const q of ptitQs) {
        pDiff[q.difficulty] += 1;
        ptitCorrect[q.correctIndex] += 1;
      }
      expect(pDiff).toEqual({ easy: 10, medium: 13, hard: 7 });

      const srcQs = SOURCED_QUESTIONS_BY_TOPIC[topic.id];
      const sDiff = { easy: 7, medium: 8, hard: 5 };
      const actualSDiff = { easy: 0, medium: 0, hard: 0 };
      const topicCorrect = [0, 0, 0, 0];
      for (const q of srcQs) {
        actualSDiff[q.difficulty] += 1;
        srcCorrect[q.correctIndex] += 1;
        topicCorrect[q.correctIndex] += 1;
      }
      expect(actualSDiff).toEqual(sDiff);
      expect(topicCorrect).toEqual([5, 5, 5, 5]);
    }

    for (const count of ptitCorrect) {
      const ratio = count / 360;
      expect(ratio).toBeGreaterThanOrEqual(0.2);
      expect(ratio).toBeLessThanOrEqual(0.3);
    }
    expect(srcCorrect).toEqual([60, 60, 60, 60]);
  });

  it('provides authoritative Theory Study guides covering 100% of keywords across all 12 topics', () => {
    expect(TOPIC_THEORIES).toHaveLength(12);
    for (const topic of TOPICS) {
      const guide = TOPIC_THEORY_MAP[topic.id];
      expect(guide, `Missing theory guide for ${topic.id}`).toBeDefined();
      expect(guide.learningObjectives.length).toBeGreaterThanOrEqual(3);
      expect(guide.examChecklist.length).toBeGreaterThanOrEqual(4);
      expect(guide.references.length).toBeGreaterThanOrEqual(2);
      for (const ref of guide.references) {
        expect(ref.url).toMatch(/^https:\/\/[^\s]+$/i);
      }

      const covered = new Set(guide.sections.flatMap((s) => [...s.keywords]));
      for (const kw of topic.keywords) {
        expect(covered.has(kw), `Theory ${topic.id} missing keyword "${kw}"`).toBe(true);
      }
    }
  });

  it('validates all 8 curated exam papers strictly reference existing bank questions with disjoint standard exams', () => {
    expect(CURATED_EXAM_PAPERS).toHaveLength(8);
    const paperIds = new Set<string>();
    const standardSeen = new Set<string>();

    for (const paper of CURATED_EXAM_PAPERS) {
      expect(paperIds.has(paper.id), `Duplicate paper id: ${paper.id}`).toBe(false);
      paperIds.add(paper.id);

      const inPaper = new Set<string>();
      for (const qId of paper.questionIds) {
        expect(QUESTION_MAP[qId], `Missing question ${qId} in ${paper.id}`).toBeDefined();
        expect(inPaper.has(qId), `Duplicate question ${qId} in ${paper.id}`).toBe(false);
        inPaper.add(qId);
      }

      const stats = computeCuratedExamStats(paper, QUESTION_MAP);
      expect(stats.total).toBe(paper.questionIds.length);
      expect(stats.topicCounts).toHaveLength(12);

      if ((STANDARD_EXAM_IDS as readonly string[]).includes(paper.id)) {
        expect(paper.questionIds).toHaveLength(50);
        for (const qId of paper.questionIds) {
          expect(standardSeen.has(qId), `Overlap ${qId} in ${paper.id}`).toBe(false);
          standardSeen.add(qId);
        }
      }
    }

    expect(standardSeen.size).toBe(200);

    // Verify focused exams meet their exact blueprint guarantees
    const multiPaper = CURATED_EXAM_PAPERS.find((p) => p.id === 'exam-multi-answer')!;
    const allMultiIds = ALL_QUESTIONS.filter((q) => Boolean(q.correctIndices)).map((q) => q.id);
    expect(multiPaper.questionIds).toHaveLength(allMultiIds.length);
    for (const qId of multiPaper.questionIds) {
      expect(QUESTION_MAP[qId].correctIndices?.length ?? 0).toBeGreaterThanOrEqual(2);
    }

    const codePaper = CURATED_EXAM_PAPERS.find((p) => p.id === 'exam-code-debug')!;
    for (const qId of codePaper.questionIds) {
      expect(Boolean(QUESTION_MAP[qId].codeSnippet)).toBe(true);
    }

    const photoPaper = CURATED_EXAM_PAPERS.find((p) => p.id === 'exam-photo-core')!;
    for (const qId of photoPaper.questionIds) {
      expect(qId.startsWith('MAD-PHOTO-')).toBe(true);
    }
  });

  it('validates the per-topic high-yield exam selection (30 questions per topic, 100% keyword coverage)', () => {
    expect(HIGH_YIELD_QUESTION_IDS).toHaveLength(HIGH_YIELD_PER_TOPIC * 12);
    const seen = new Set<string>();

    for (const topic of TOPICS) {
      const ids = HIGH_YIELD_IDS_BY_TOPIC[topic.id];
      expect(ids, `Topic ${topic.id} high-yield count`).toHaveLength(HIGH_YIELD_PER_TOPIC);
      const covered = new Set<string>();
      for (const id of ids) {
        const q = QUESTION_MAP[id];
        expect(q, `Missing high-yield question ${id}`).toBeDefined();
        expect(q.topicId, `${id} wrong topic`).toBe(topic.id);
        expect(seen.has(id), `Duplicate high-yield question ${id}`).toBe(false);
        seen.add(id);
        for (const kw of q.keywords) covered.add(kw);
      }
      for (const kw of topic.keywords) {
        expect(covered.has(kw), `High-yield ${topic.id} missing keyword "${kw}"`).toBe(true);
      }
    }
  });
});
