import { toArabicDigits } from './arabicNumerals';
import { isValidDate } from './validators';

const VALID_FORMATS = new Set(['H', 'HM', 'HMS', 'HMSF']);

type AcceptedFormat = 'H' | 'HM' | 'HMS' | 'HMSF';

const normalizeFormat = (format: string): AcceptedFormat => {
  const value = format.toUpperCase();
  if (!VALID_FORMATS.has(value)) {
    throw new Error(
      "ArabicTime class error: Invalid format string passed to the class method 'time'. Valid values are 'HMSF', 'HMS', 'HM' and 'H'."
    );
  }
  return value as AcceptedFormat;
};

export class ArabicTime {
  #time!: Date;
  #hour!: string;
  #minute!: string;
  #second!: string;
  #milliseconds!: string;

  constructor(timeObject: Date) {
    this.setTime(timeObject);
  }

  get timeObject(): Date {
    return new Date(this.#time);
  }

  set timeObject(value: Date) {
    this.setTime(value);
  }

  time(format: string = 'HMS', separator: string = ':'): string {
    this.assertString(format, 'format', 'time');
    this.assertString(separator, 'separator', 'time');

    const normalizedFormat = normalizeFormat(format);
    const formattedParts: string[] = [];

    if (normalizedFormat.includes('H')) {
      formattedParts.push(toArabicDigits(this.#hour));
    }
    if (normalizedFormat.includes('M')) {
      formattedParts.push(toArabicDigits(this.#minute));
    }
    if (normalizedFormat.includes('S')) {
      formattedParts.push(toArabicDigits(this.#second));
    }
    if (normalizedFormat.includes('F')) {
      formattedParts.push(toArabicDigits(this.#milliseconds));
    }

    return formattedParts.join(separator);
  }

  private setTime(value: unknown): void {
    if (!isValidDate(value)) {
      const message = value instanceof Date
        ? "ArabicTime class error: The parameter passed as timeObject is an invalid Date. Only valid Date objects are allowed."
        : "ArabicTime class error: The parameter passed as timeObject is not a Date. Only Date objects are allowed.";
      throw new TypeError(message);
    }

    this.#time = new Date(value);
    this.#hour = this.#time.getHours().toString();
    this.#minute = this.#time.getMinutes().toString();
    this.#second = this.#time.getSeconds().toString();
    this.#milliseconds = this.#time.getMilliseconds().toString().padStart(3, '0');
  }

  private assertString(value: unknown, parameterName: string, methodName: string): asserts value is string {
    if (typeof value !== 'string') {
      throw new TypeError(
        `ArabicTime class error: The '${parameterName}' parameter passed to the class method '${methodName}' is not a string.`
      );
    }
  }
}
