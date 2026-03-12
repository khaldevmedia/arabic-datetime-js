import { describe, expect, it } from 'vitest';
import { ArabicTime } from '../src/arabicTime';

const buildTime = (): Date => new Date(1980, 7, 16, 12, 30, 45, 987);

describe('ArabicTime', () => {
  it('renders time with default HMS format and colon separator', () => {
    const arabicTime = new ArabicTime(buildTime());
    expect(arabicTime.time()).toBe('١٢:٣٠:٤٥');
  });

  it('supports partial formats and custom separators', () => {
    const arabicTime = new ArabicTime(buildTime());
    expect(arabicTime.time('H')).toBe('١٢');
    expect(arabicTime.time('HM')).toBe('١٢:٣٠');
    expect(arabicTime.time('HM', '/')).toBe('١٢/٣٠');
  });

  it('includes milliseconds when requested', () => {
    const arabicTime = new ArabicTime(buildTime());
    expect(arabicTime.time('HMSF', '-') ).toBe('١٢-٣٠-٤٥-٩٨٧');
  });

  it('captures millisecond precision when using HMSF with default separator', () => {
    const arabicTime = new ArabicTime(buildTime());
    expect(arabicTime.time('HMSF')).toBe('١٢:٣٠:٤٥:٩٨٧');
  });

  it('rejects unsupported formats or separators that are not strings', () => {
    const arabicTime = new ArabicTime(buildTime());
    expect(() => arabicTime.time('XYZ')).toThrow(/Invalid format string/);
    expect(() => arabicTime.time('H', 123 as unknown as string)).toThrow(/not a string/);
  });

  it('returns defensive copies of the underlying Date', () => {
    const arabicTime = new ArabicTime(buildTime());
    const copy = arabicTime.timeObject;
    copy.setHours(0);
    expect(arabicTime.time()).toBe('١٢:٣٠:٤٥');

    const replacement = new Date(buildTime());
    replacement.setHours(1, 2, 3, 4);
    arabicTime.timeObject = replacement;
    expect(arabicTime.time()).toBe('١:٢:٣');
  });

  it('throws when initialized with invalid dates', () => {
    expect(() => new ArabicTime(new Date('invalid') as Date)).toThrow(/invalid Date/);
    expect(() => new ArabicTime(42 as unknown as Date)).toThrow(/is not a Date/);
  });
});
