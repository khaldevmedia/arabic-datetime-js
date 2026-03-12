import { MONTH_GROUPS, MONTH_GROUP_NAMES, isCountryCode, type MonthGroupName } from './constants';
import { toArabicDigits } from './arabicNumerals';
import { isValidDate } from './validators';

export class ArabicDate {
  #date!: Date;
  #year!: string;
  #monthIndex!: number;
  #day!: string;

  constructor(dateObject: Date) {
    this.setDate(dateObject);
  }

  get dateObject(): Date {
    return new Date(this.#date);
  }

  set dateObject(value: Date) {
    this.setDate(value);
  }

  syriacNames(eastNums: boolean = false): string {
    this.assertBoolean(eastNums, 'syriacNames');
    return this.composeGroupFormat('syriac', eastNums);
  }

  roman1Names(eastNums: boolean = false): string {
    this.assertBoolean(eastNums, 'roman1Names');
    return this.composeGroupFormat('roman1', eastNums);
  }

  roman2Names(eastNums: boolean = false): string {
    this.assertBoolean(eastNums, 'roman2Names');
    return this.composeGroupFormat('roman2', eastNums);
  }

  roman3Names(eastNums: boolean = false): string {
    this.assertBoolean(eastNums, 'roman3Names');
    return this.composeGroupFormat('roman3', eastNums);
  }

  frenchNames(eastNums: boolean = false): string {
    this.assertBoolean(eastNums, 'frenchNames');
    return this.composeGroupFormat('french', eastNums);
  }

  dualNames(first: string, second: string, eastNums: boolean = false): string {
    this.assertString(first, 'first', 'dualNames');
    this.assertString(second, 'second', 'dualNames');
    this.assertBoolean(eastNums, 'dualNames');

    const normalizedFirst = this.normalizeGroupName(first, 'first', 'dualNames');
    const normalizedSecond = this.normalizeGroupName(second, 'second', 'dualNames');

    if (normalizedFirst === normalizedSecond) {
      throw new Error(
        "ArabicDate class error: The first group name and the second group name should not be identical in the parameters passed to the method 'dualNames'."
      );
    }

    const day = this.formatDay(eastNums);
    const year = this.formatYear(eastNums);
    const firstMonth = MONTH_GROUPS[normalizedFirst].months[this.#monthIndex];
    const secondMonth = MONTH_GROUPS[normalizedSecond].months[this.#monthIndex];

    return `${day} ${firstMonth} (${secondMonth}) ${year}`;
  }

  byCountryCode(countryCode: string, eastNums?: boolean): string {
    this.assertString(countryCode, 'country_code', 'byCountryCode');

    if (eastNums !== undefined) {
      this.assertBoolean(eastNums, 'byCountryCode');
    }

    const normalizedCode = countryCode.trim().toUpperCase();
    if (!normalizedCode) {
      throw new Error(
        "ArabicDate class error: Unknown country code '' passed to the class method 'byCountryCode'."
      );
    }

    if (!isCountryCode(normalizedCode)) {
      throw new Error(
        `ArabicDate class error: Unknown country code '${countryCode}' passed to the class method 'byCountryCode'.`
      );
    }

    for (const groupName of MONTH_GROUP_NAMES) {
      const group = MONTH_GROUPS[groupName];
      if (group.countries.includes(normalizedCode)) {
        const east = eastNums ?? group.eastNums;
        return this.composeGroupFormat(groupName, east);
      }
    }

    throw new Error(
      `ArabicDate class error: Unknown country code '${countryCode}' passed to the class method 'byCountryCode'.`
    );
  }

  easternNumericDate(separator: string = '/'): string {
    this.assertString(separator, 'separator', 'easternNumericDate');
    const month = (this.#monthIndex + 1).toString();
    return [this.#day, month, this.#year].map(toArabicDigits).join(separator);
  }

  private setDate(value: unknown): void {
    if (!isValidDate(value)) {
      const message = value instanceof Date
        ? "ArabicDate class error: The parameter passed as dateObject is an invalid Date. Only valid Date objects are allowed."
        : "ArabicDate class error: The parameter passed as dateObject is not a Date. Only Date objects are allowed.";
      throw new TypeError(message);
    }

    this.#date = new Date(value);
    this.#year = this.#date.getFullYear().toString();
    this.#monthIndex = this.#date.getMonth();
    this.#day = this.#date.getDate().toString();
  }

  private composeGroupFormat(groupName: MonthGroupName, eastNums: boolean): string {
    const day = this.formatDay(eastNums);
    const month = MONTH_GROUPS[groupName].months[this.#monthIndex];
    const year = this.formatYear(eastNums);
    return `${day} ${month} ${year}`;
  }

  private formatDay(eastNums: boolean): string {
    return eastNums ? toArabicDigits(this.#day) : this.#day;
  }

  private formatYear(eastNums: boolean): string {
    return eastNums ? toArabicDigits(this.#year) : this.#year;
  }

  private assertBoolean(value: unknown, methodName: string): asserts value is boolean {
    if (typeof value !== 'boolean') {
      throw new TypeError(
        `ArabicDate class error: east_nums must be a boolean. '${String(value)}' is not a boolean and was passed to the class method '${methodName}'.`
      );
    }
  }

  private assertString(value: unknown, parameterName: string, methodName: string): asserts value is string {
    if (typeof value !== 'string') {
      throw new TypeError(
        `ArabicDate class error: The '${parameterName}' parameter passed to the class method '${methodName}' is not a string.`
      );
    }
  }

  private normalizeGroupName(value: string, descriptor: string, methodName: string): MonthGroupName {
    const normalized = value.trim().toLowerCase();
    const match = MONTH_GROUP_NAMES.find((group) => group === normalized);

    if (!match) {
      throw new Error(
        `ArabicDate class error: Unknown ${descriptor} group name '${value}' passed to the class method '${methodName}'.`
      );
    }

    return match;
  }
}
