import { describe, expect, it } from 'vitest';
import { toArabicDigits } from '../src/arabicNumerals';
import { COUNTRY_CODES, MONTH_GROUPS, MONTH_GROUP_NAMES, isCountryCode } from '../src/constants';
import { isValidDate } from '../src/validators';

describe('Utility helpers', () => {
  it('converts only Western digits to Eastern digits', () => {
    expect(toArabicDigits('1234567890')).toBe('١٢٣٤٥٦٧٨٩٠');
    expect(toArabicDigits('Year 1980, Month 08')).toBe('Year ١٩٨٠, Month ٠٨');
  });

  it('lists month groups with 12 months each', () => {
    for (const name of MONTH_GROUP_NAMES) {
      const group = MONTH_GROUPS[name];
      expect(group.months).toHaveLength(12);
      expect(group.months[0]).toBeTypeOf('string');
    }
  });

  it('enumerates ISO-style country codes with no duplicates', () => {
    expect(COUNTRY_CODES.length).toBeGreaterThan(0);
    const unique = new Set(COUNTRY_CODES);
    expect(unique.size).toBe(COUNTRY_CODES.length);
    expect(isCountryCode('SY')).toBe(true);
    expect(isCountryCode('xx'.toUpperCase())).toBe(false);
  });

  it('detects valid and invalid Date instances', () => {
    expect(isValidDate(new Date())).toBe(true);
    expect(isValidDate(new Date('invalid'))).toBe(false);
    expect(isValidDate('1990-01-01')).toBe(false);
  });
});
