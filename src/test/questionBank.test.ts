import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTIONS,
  PTIT_BASE_QUESTIONS_BY_TOPIC,
  PTIT_QUESTIONS_BY_TOPIC,
  QUESTIONS_BY_BANK,
  QUESTIONS_BY_TOPIC,
  SOURCED_QUESTIONS_BY_TOPIC,
} from '../data/questions';
import { PTIT_PHOTO_QUESTIONS } from '../data/questions/photoQuestions';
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

  it('has unique IDs, unique stems across both banks, valid 4 options, shuffle-safe explanations, and valid source citations on Bank 2', () => {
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
      expect(q.explanation.trim().length, `Short explanation in ${q.id}`).toBeGreaterThanOrEqual(80);
      expect(q.theory.trim().length, `Short theory in ${q.id}`).toBeGreaterThanOrEqual(50);
      expect(q.examTip.trim().length, `Short examTip in ${q.id}`).toBeGreaterThanOrEqual(30);

      const metaText = `${q.explanation} ${q.theory} ${q.examTip}`;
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
      const sDiff = { easy: 0, medium: 0, hard: 0 };
      const topicCorrect = [0, 0, 0, 0];
      for (const q of srcQs) {
        sDiff[q.difficulty] += 1;
        srcCorrect[q.correctIndex] += 1;
        topicCorrect[q.correctIndex] += 1;
      }
      expect(sDiff).toEqual({ easy: 7, medium: 8, hard: 5 });
      expect(topicCorrect).toEqual([5, 5, 5, 5]);
    }

    for (const count of ptitCorrect) {
      const ratio = count / 360;
      expect(ratio).toBeGreaterThanOrEqual(0.2);
      expect(ratio).toBeLessThanOrEqual(0.3);
    }
    expect(srcCorrect).toEqual([60, 60, 60, 60]);
  });
});
