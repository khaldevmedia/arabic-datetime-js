import { AR_NUMS, type ArabicDigit } from './constants';


const WESTERN_DIGIT_PATTERN = /[0-9]/g;

/** @internal */
export const toArabicDigits = (value: string): string =>
  value.replace(WESTERN_DIGIT_PATTERN, (digit) => AR_NUMS[digit as ArabicDigit]);
