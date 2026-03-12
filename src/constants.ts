/** @internal */
export const AR_NUMS = {
  "0": "٠",
  "1": "١",
  "2": "٢",
  "3": "٣",
  "4": "٤",
  "5": "٥",
  "6": "٦",
  "7": "٧",
  "8": "٨",
  "9": "٩"
} as const;

/** @internal */
export type ArabicDigit = keyof typeof AR_NUMS;

/** @internal */
export const MONTH_GROUP_NAMES = [
  "syriac",
  "roman1",
  "roman2",
  "roman3",
  "french"
] as const;

/** @internal */
export type MonthGroupName = (typeof MONTH_GROUP_NAMES)[number];

/** @internal */
export const COUNTRY_CODES = [
  "IQ",
  "JO",
  "LB",
  "PS",
  "SO",
  "SY",
  "BH",
  "KM",
  "DJ",
  "EG",
  "KW",
  "LY",
  "OM",
  "QA",
  "SA",
  "SD",
  "AE",
  "YE",
  "MA",
  "MR",
  "DZ",
  "TN"
] as const;

/** @internal */
export type CountryCode = (typeof COUNTRY_CODES)[number];

/** @internal */
export const isCountryCode = (value: string): value is CountryCode =>
  COUNTRY_CODES.includes(value as CountryCode);

/** @internal */
export type MonthGroup = {
  readonly eastNums: boolean;
  readonly months: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ];
  readonly countries: readonly CountryCode[];
};

/** @internal */
export const MONTH_GROUPS: Record<MonthGroupName, MonthGroup> = {
  syriac: {
    eastNums: true,
    months: [
      "كانون الثاني",
      "شباط",
      "آذار",
      "نيسان",
      "أيار",
      "حزيران",
      "تموز",
      "آب",
      "أيلول",
      "تشرين الأول",
      "تشرين الثاني",
      "كانون الأول"
    ] as const,
    countries: ["IQ", "JO", "LB", "PS", "SY"] as const
  },
  roman1: {
    eastNums: true,
    months: [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر"
    ] as const,
    countries: ["BH", "KM", "DJ", "EG", "KW", "LY", "OM", "QA", "SA", "SO", "SD", "AE", "YE"] as const
  },
  roman2: {
    eastNums: false,
    months: [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "ماي",
      "يونيو",
      "يوليوز",
      "غشت",
      "شتنبر",
      "أكتوبر",
      "نونبر",
      "دجنبر"
    ] as const,
    countries: ["MA"] as const
  },
  roman3: {
    eastNums: false,
    months: [
      "يناير",
      "فبراير",
      "مارس",
      "إبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغشت",
      "شتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر"
    ] as const,
    countries: ["MR"] as const
  },
  french: {
    eastNums: false,
    months: [
      "جانفي",
      "فيفري",
      "مارس",
      "أفريل",
      "ماي",
      "جوان",
      "جويلية",
      "أوت",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر"
    ] as const,
    countries: ["DZ", "TN"] as const
  }
};
