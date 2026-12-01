import type { YearMonth } from '@/data/types'

import { DEFAULT_LOCALE, type Locale } from '../i18n/locale'

const monthFormatters: Record<Locale, Intl.DateTimeFormat> = {
  fr: new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }),
}

const words = {
  fr: { present: 'aujourd’hui', year: 'an', years: 'ans', month: 'mois', months: 'mois' },
  en: { present: 'present', year: 'yr', years: 'yrs', month: 'mo', months: 'mos' },
} as const satisfies Record<Locale, Record<string, string>>

const parse = (value: YearMonth) => {
  const [year, month] = value.split('-').map(Number)
  return { year: year ?? 0, month: month ?? 1 }
}

export const formatMonth = (value: YearMonth, locale: Locale = DEFAULT_LOCALE) => {
  const { year, month } = parse(value)
  return monthFormatters[locale].format(new Date(Date.UTC(year, month - 1)))
}

export const formatPeriod = (start: YearMonth, end?: YearMonth, locale: Locale = DEFAULT_LOCALE) =>
  `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : words[locale].present}`

export const formatDuration = (start: YearMonth, end: YearMonth, locale: Locale = DEFAULT_LOCALE) => {
  const from = parse(start)
  const to = parse(end)
  const total = Math.max(1, (to.year - from.year) * 12 + (to.month - from.month))
  const years = Math.floor(total / 12)
  const months = total % 12
  const w = words[locale]
  const parts = [
    years > 0 ? `${years} ${years > 1 ? w.years : w.year}` : '',
    months > 0 ? `${months} ${months > 1 ? w.months : w.month}` : '',
  ]
  return parts.filter(Boolean).join(' ')
}
