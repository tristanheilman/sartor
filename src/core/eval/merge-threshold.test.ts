import { describe, it, expect } from 'vitest';
import { BULLET_PAIRS } from '../parse/merge-threshold.fixtures';
import { formatSweep, sweepThresholds, SWEEP_THRESHOLDS } from './merge-threshold';

// Run only the sweep with:
//   npx vitest run src/core/eval/merge-threshold --disableConsoleIntercept
describe('duplicate-bullet threshold sweep', () => {
  it('prints false merges and missed duplicates at each threshold', () => {
    const rows = sweepThresholds(BULLET_PAIRS);
    console.log(`\n${formatSweep(rows, BULLET_PAIRS)}\n`);
    expect(rows.map((r) => r.threshold)).toEqual(SWEEP_THRESHOLDS);
  });
});
