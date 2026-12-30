import { describe, expect, it } from '@jest/globals';
import { ZonedDateTime } from '../lib/zoneddatetime';
import '../lib/temporal';

describe('ZonedDateTime.toString smallestUnit', () => {
  const zoned = ZonedDateTime.from('2001-02-03T04:05:06[UTC]');

  it('does not present all Temporal units as valid values for an unknown unit', () => {
    expect(() => zoned.toString({ smallestUnit: '' })).toThrow(/smallestUnit.*not a recognized Temporal unit/i);
  });

  it('still rejects hours and accepts minutes', () => {
    expect(() => zoned.toString({ smallestUnit: 'hours' })).toThrow(RangeError);
    expect(zoned.toString({ smallestUnit: 'minutes' })).toBe('2001-02-03T04:05+00:00[UTC]');
  });
});
