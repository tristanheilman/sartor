import { describe, it, expect } from 'vitest';
import { bulletSimilarity, DUPLICATE_THRESHOLD } from './merge';
import { BULLET_PAIRS } from './merge-threshold.fixtures';

describe('merge-threshold fixtures', () => {
  it('has enough pairs, both labels and all three kinds', () => {
    expect(BULLET_PAIRS.length).toBeGreaterThanOrEqual(30);
    expect(new Set(BULLET_PAIRS.map((p) => p.label))).toEqual(new Set(['same-fact', 'different-fact']));
    expect(new Set(BULLET_PAIRS.map((p) => p.kind))).toEqual(new Set(['rewording', 'elaboration', 'different']));
  });

  it('includes the FHIR pair cited in bulletSimilarity', () => {
    expect(BULLET_PAIRS.some((p) => p.a === 'Built a FHIR ingestion pipeline' && p.b.includes('40 million'))).toBe(true);
  });

  it.each(BULLET_PAIRS.map((p) => [p.label, p.kind, p.a, p.b] as const))(
    '%s (%s): %s',
    (label, _kind, a, b) => {
      const score = bulletSimilarity(a, b);
      expect(score >= DUPLICATE_THRESHOLD, `score ${score.toFixed(2)} for "${b}"`).toBe(label === 'same-fact');
      // Order of arrival must not change the verdict.
      expect(bulletSimilarity(b, a)).toBeCloseTo(score, 10);
    },
  );
});
