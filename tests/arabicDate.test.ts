import { describe, expect, it } from 'vitest';
import { ArabicDate } from '../src/arabicDate';

const buildDate = (): Date => new Date(1980, 7, 16, 12, 30, 45, 123);

describe('ArabicDate', () => {
  it('renders each group-specific format with Western numerals by default', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(arabicDate.syriacNames()).toBe('16 آب 1980');
    expect(arabicDate.roman1Names()).toBe('16 أغسطس 1980');
    expect(arabicDate.roman2Names()).toBe('16 غشت 1980');
    expect(arabicDate.roman3Names()).toBe('16 أغشت 1980');
    expect(arabicDate.frenchNames()).toBe('16 أوت 1980');
  });

  it('switches to Eastern numerals when requested', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(arabicDate.syriacNames(true)).toBe('١٦ آب ١٩٨٠');
    expect(arabicDate.roman1Names(true)).toBe('١٦ أغسطس ١٩٨٠');
  });

  it('validates boolean inputs for east_nums toggles', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(() => arabicDate.syriacNames('yes' as unknown as boolean)).toThrow(/must be a boolean/);
  });

  it('returns dual names with parentheses and optional Eastern numerals', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(arabicDate.dualNames('syriac', 'roman1')).toBe('16 آب (أغسطس) 1980');
    expect(arabicDate.dualNames('ROMAN1', 'SYRIAC', true)).toBe('١٦ أغسطس (آب) ١٩٨٠');
  });

  it('throws when dual names use unknown, duplicate, or invalid arguments', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(() => arabicDate.dualNames('unknown', 'syriac')).toThrow(/Unknown first group name/i);
    expect(() => arabicDate.dualNames('syriac', 'unknown')).toThrow(/Unknown second group name/i);
    expect(() => arabicDate.dualNames('syriac', 'SYRIAC')).toThrow(/should not be identical/i);
    expect(() => arabicDate.dualNames('syriac', 'roman1', 'yes' as unknown as boolean)).toThrow(/must be a boolean/);
  });

  it('infers group and default numeral preference from country codes', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(arabicDate.byCountryCode('SY')).toBe('١٦ آب ١٩٨٠');
    expect(arabicDate.byCountryCode('DZ')).toBe('16 أوت 1980');
  });

  it('allows overriding the numeral preference for country-based formatting', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(arabicDate.byCountryCode('SY', false)).toBe('16 آب 1980');
    expect(arabicDate.byCountryCode('DZ', true)).toBe('١٦ أوت ١٩٨٠');
  });

  it('validates country code inputs', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(() => arabicDate.byCountryCode('')).toThrow(/Unknown country code ''/);
    expect(() => arabicDate.byCountryCode('invalid')).toThrow(/Unknown country code 'invalid'/);
    expect(() => arabicDate.byCountryCode('SY', 'yes' as unknown as boolean)).toThrow(/must be a boolean/);
  });

  it('renders numeric format using Eastern numerals with configurable separators', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(arabicDate.easternNumericDate()).toBe('١٦/٨/١٩٨٠');
    expect(arabicDate.easternNumericDate('-')).toBe('١٦-٨-١٩٨٠');
  });

  it('guards against invalid separators', () => {
    const arabicDate = new ArabicDate(buildDate());
    expect(() => arabicDate.easternNumericDate(123 as unknown as string)).toThrow(/not a string/);
  });

  it('exposes defensive copies of the underlying date instance', () => {
    const arabicDate = new ArabicDate(buildDate());
    const copy = arabicDate.dateObject;
    copy.setFullYear(2000);
    expect(arabicDate.dateObject.getFullYear()).toBe(1980);

    const updated = new Date(buildDate());
    updated.setDate(1);
    arabicDate.dateObject = updated;
    expect(arabicDate.syriacNames()).toBe('1 آب 1980');
  });

  it('rejects invalid or non-date inputs', () => {
    expect(() => new ArabicDate(new Date('invalid') as Date)).toThrow(/invalid Date/);
    expect(() => new ArabicDate(42 as unknown as Date)).toThrow(/is not a Date/);

    const arabicDate = new ArabicDate(buildDate());
    expect(() => {
      arabicDate.dateObject = new Date('invalid') as Date;
    }).toThrow(/invalid Date/);
  });
});
