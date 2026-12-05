import { bulletSimilarity } from '../parse/merge';
import type { BulletPair } from '../parse/merge-threshold.fixtures';

export interface SweepRow {
  threshold: number;
  /** `different-fact` pairs scored at or above the threshold: a bullet lost. */
  falseMerges: number;
  /** `same-fact` pairs scored below it: a duplicate left in. */
  missedDuplicates: number;
}

/** 0.40 to 0.80 in steps of 0.05, built from hundredths to avoid float drift. */
export const SWEEP_THRESHOLDS = Array.from({ length: 9 }, (_, i) => (40 + i * 5) / 100);

export function sweepThresholds(pairs: BulletPair[], thresholds: number[] = SWEEP_THRESHOLDS): SweepRow[] {
  const scored = pairs.map((p) => ({ label: p.label, score: bulletSimilarity(p.a, p.b) }));
  return thresholds.map((threshold) => ({
    threshold,
    // Same comparison `planBullets` makes: below the threshold is "new".
    falseMerges: scored.filter((s) => s.label === 'different-fact' && s.score >= threshold).length,
    missedDuplicates: scored.filter((s) => s.label === 'same-fact' && s.score < threshold).length,
  }));
}

export function formatSweep(rows: SweepRow[], pairs: BulletPair[]): string {
  const same = pairs.filter((p) => p.label === 'same-fact').length;
  return [
    `Duplicate-bullet threshold sweep: ${pairs.length} pairs (${same} same-fact, ${pairs.length - same} different-fact)`,
    '',
    '| Threshold | False merges | Missed duplicates |',
    '| --------- | ------------ | ----------------- |',
    ...rows.map((r) => `| ${r.threshold.toFixed(2)} | ${r.falseMerges} | ${r.missedDuplicates} |`),
  ].join('\n');
}
