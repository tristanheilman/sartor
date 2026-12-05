import { describe, it, expect } from 'vitest';
import { bulletSimilarity } from '../parse/merge';
import { BULLET_PAIRS } from '../parse/merge-threshold.fixtures';
import { formatSweep, sweepThresholds, SWEEP_THRESHOLDS } from './merge-threshold';

// Run the sweep with: npm run eval -- merge-threshold
// (`eval` already passes --disableConsoleIntercept, so the table prints.)
describe('duplicate-bullet threshold sweep', () => {
  it('prints false merges and missed duplicates at each threshold', () => {
    const rows = sweepThresholds(BULLET_PAIRS);
    console.log(`\n${formatSweep(rows, BULLET_PAIRS)}\n`);
    expect(rows.map((r) => r.threshold)).toEqual(SWEEP_THRESHOLDS);
  });

  it('prints each pair score', () => {
    const scores = BULLET_PAIRS.map((p) => bulletSimilarity(p.a, p.b));
    console.log(
      BULLET_PAIRS.map((p, i) => `${scores[i]!.toFixed(2)} ${p.label} ${p.kind} :: ${p.a} || ${p.b}`).join('\n'),
    );
    expect(scores).toHaveLength(BULLET_PAIRS.length);
  });
});
