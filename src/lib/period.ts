import type { YearMonth } from '@/data/types'

const monthFormatter = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric', timeZone: 'UTC' })

const parse = (value: YearMonth) => {
  const [year, month] = value.split('-').map(Number)
  return { year: year ?? 0, month: month ?? 1 }
}

export const formatMonth = (value: YearMonth) => {
  const { year, month } = parse(value)
  return monthFormatter.format(new Date(Date.UTC(year, month - 1)))
}

export const formatPeriod = (start: YearMonth, end?: YearMonth) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : 'aujourd’hui'}`

export const formatDuration = (start: YearMonth, end: YearMonth) => {
  const from = parse(start)
  const to = parse(end)
  const total = Math.max(1, (to.year - from.year) * 12 + (to.month - from.month))
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = [years > 0 ? `${years} ${years > 1 ? 'ans' : 'an'}` : '', months > 0 ? `${months} mois` : '']
  return parts.filter(Boolean).join(' ')
}
