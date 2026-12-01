export const Locale = {
  FR: 'fr',
  EN: 'en',
} as const

export type Locale = (typeof Locale)[keyof typeof Locale]

export type Localized = Readonly<Record<Locale, string>>

export const DEFAULT_LOCALE: Locale = Locale.FR

export const locales: ReadonlyArray<Locale> = Object.values(Locale)

export const pathForLocale = (locale: Locale) => (locale === DEFAULT_LOCALE ? '/' : `/${locale}/`)
