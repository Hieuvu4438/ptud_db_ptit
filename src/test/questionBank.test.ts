import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS, QUESTIONS_BY_TOPIC } from '../data/questions';
import { TOPICS } from '../data/topics';

const LAZY_OPTION_REGEX =
  /^(tất cả (các )?(đáp án|phương án)|cả [a-d] và [a-d]|không có (đáp án|phương án) nào)/i;

describe('PTIT MAD Question Bank Integrity (360 questions)', () => {
  it('contains exactly 360 questions (30 per topic across 12 topics)', () => {
    expect(TOPICS).toHaveLength(12);
    expect(ALL_QUESTIONS).toHaveLength(360);

    for (const topic of TOPICS) {
      expect(QUESTIONS_BY_TOPIC[topic.id]).toHaveLength(30);
    }
  });

  it('has unique IDs, unique stems, valid 4 unique options, and no lazy filler options', () => {
    const ids = new Set<string>();
    const stems = new Set<string>();

    for (const q of ALL_QUESTIONS) {
      expect(ids.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
      ids.add(q.id);

      const normStem = q.question.trim().toLowerCase();
      expect(stems.has(normStem), `Duplicate stem in ${q.id}`).toBe(false);
      stems.add(normStem);

      expect(q.options).toHaveLength(4);
      const optSet = new Set(q.options.map((o) => o.trim().toLowerCase()));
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
    }
  });

  it('covers 100% of syllabus keywords across all 12 topics (>= 2 questions per keyword)', () => {
    for (const topic of TOPICS) {
      const qs = QUESTIONS_BY_TOPIC[topic.id];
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

      for (const [kw, count] of counts.entries()) {
        expect(count, `Keyword "${kw}" in ${topic.id} covered only ${count}x`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('maintains balanced difficulty split and balanced A/B/C/D answer distribution', () => {
    const correctCounts = [0, 0, 0, 0];

    for (const topic of TOPICS) {
      const qs = QUESTIONS_BY_TOPIC[topic.id];
      const diff = { easy: 0, medium: 0, hard: 0 };
      for (const q of qs) {
        diff[q.difficulty] += 1;
        correctCounts[q.correctIndex] += 1;
      }
      expect(diff.easy, `${topic.id} easy count`).toBe(10);
      expect(diff.medium, `${topic.id} medium count`).toBe(13);
      expect(diff.hard, `${topic.id} hard count`).toBe(7);
    }

    for (const count of correctCounts) {
      const ratio = count / ALL_QUESTIONS.length;
      expect(ratio).toBeGreaterThanOrEqual(0.2);
      expect(ratio).toBeLessThanOrEqual(0.3);
    }
  });
});
