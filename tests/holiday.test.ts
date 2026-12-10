import { describe, expect, it } from 'vitest';
import { isHolidaySeason } from '../shared/utils/holiday';

describe('isHolidaySeason', () => {
  it('returns false just before December 10', () => {
    expect(isHolidaySeason(new Date(2026, 11, 9, 23, 59))).toBe(false);
  });

  it('returns true from December 10 through December 31', () => {
    expect(isHolidaySeason(new Date(2026, 11, 10, 0, 0))).toBe(true);
    expect(isHolidaySeason(new Date(2026, 11, 25, 12, 0))).toBe(true);
    expect(isHolidaySeason(new Date(2026, 11, 31, 23, 59))).toBe(true);
  });

  it('returns true from January 1 through January 10', () => {
    expect(isHolidaySeason(new Date(2027, 0, 1, 0, 0))).toBe(true);
    expect(isHolidaySeason(new Date(2027, 0, 10, 23, 59))).toBe(true);
  });

  it('returns false from January 11 onward and in other months', () => {
    expect(isHolidaySeason(new Date(2027, 0, 11, 0, 0))).toBe(false);
    expect(isHolidaySeason(new Date(2026, 6, 15, 12, 0))).toBe(false);
  });
});
