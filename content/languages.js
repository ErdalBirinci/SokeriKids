// Language registry. To add or swap a language: add one entry here, add a folder
// content/i18n/<code>/ with the nine content modules, add scripts/lint-terms/<code>.js,
// run `node scripts/verify.mjs` and `node tests/run.mjs`, then set enabled to true.
//
// Fields:
//   nativeName     name of the language written in that language
//   dir            "ltr" or "rtl"
//   locale         BCP 47 tag used for Intl and toLocaleUpperCase
//   enabled        only enabled languages are shown and checked for completeness
//   isDefault      true only for English
//   nativeReviewed false until a native speaker has checked the content
//   lengthFactor   relative text length compared with English
//   wordsearch     enabled, alphabet (uppercase letters) and normalize function name
//   fontClass      CSS class that selects the system font stack for this language
export default [
  {
    code: 'en',
    nativeName: 'English',
    dir: 'ltr',
    locale: 'en',
    enabled: true,
    isDefault: true,
    nativeReviewed: false,
    lengthFactor: 1.0,
    wordsearch: { enabled: true, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', normalize: 'en' },
    fontClass: 'font-latin'
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    dir: 'ltr',
    locale: 'tr',
    enabled: false,
    isDefault: false,
    nativeReviewed: false,
    lengthFactor: 1.15,
    wordsearch: { enabled: true, alphabet: 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ', normalize: 'tr' },
    fontClass: 'font-latin'
  },
  {
    code: 'fi',
    nativeName: 'Suomi',
    dir: 'ltr',
    locale: 'fi',
    enabled: false,
    isDefault: false,
    nativeReviewed: false,
    lengthFactor: 1.25,
    wordsearch: { enabled: true, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ', normalize: 'fi' },
    fontClass: 'font-latin'
  },
  {
    code: 'es',
    nativeName: 'Español',
    dir: 'ltr',
    locale: 'es',
    enabled: false,
    isDefault: false,
    nativeReviewed: false,
    lengthFactor: 1.25,
    wordsearch: { enabled: true, alphabet: 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', normalize: 'es' },
    fontClass: 'font-latin'
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    dir: 'ltr',
    locale: 'de',
    enabled: false,
    isDefault: false,
    nativeReviewed: false,
    lengthFactor: 1.3,
    wordsearch: { enabled: true, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ', normalize: 'de' },
    fontClass: 'font-latin'
  },
  {
    code: 'fr',
    nativeName: 'Français',
    dir: 'ltr',
    locale: 'fr',
    enabled: false,
    isDefault: false,
    nativeReviewed: false,
    lengthFactor: 1.3,
    wordsearch: { enabled: true, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', normalize: 'fr' },
    fontClass: 'font-latin'
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    dir: 'rtl',
    locale: 'ar',
    enabled: false,
    isDefault: false,
    nativeReviewed: false,
    lengthFactor: 1.0,
    wordsearch: { enabled: false, alphabet: '', normalize: 'ar' },
    fontClass: 'font-arabic'
  }
];
