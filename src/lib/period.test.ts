import { describe, expect, it } from 'vitest'

import { formatDuration, formatMonth, formatPeriod } from './period'

describe('formatMonth', () => {
  it('formats a year-month as an abbreviated French month and year', () => {
    expect(formatMonth('2025-09')).toBe('sept. 2025')
  })

  it('keeps short month names unabbreviated', () => {
    expect(formatMonth('2025-08')).toBe('août 2025')
  })
})

describe('formatPeriod', () => {
  it('joins start and end months with an en dash', () => {
    expect(formatPeriod('2025-04', '2025-08')).toBe('avr. 2025 – août 2025')
  })

  it('reads as ongoing when there is no end', () => {
    expect(formatPeriod('2025-09')).toBe('sept. 2025 – aujourd’hui')
  })
})

describe('formatDuration', () => {
  it('counts months under a year', () => {
    expect(formatDuration('2025-04', '2025-08')).toBe('4 mois')
  })

  it('counts whole years without months', () => {
    expect(formatDuration('2022-09', '2025-09')).toBe('3 ans')
  })

  it('uses the singular for one year and combines years with months', () => {
    expect(formatDuration('2024-01', '2025-03')).toBe('1 an 2 mois')
  })

  it('never reports less than one month', () => {
    expect(formatDuration('2025-04', '2025-04')).toBe('1 mois')
  })
})

describe('in English', () => {
  it('formats months with English abbreviations', () => {
    expect(formatMonth('2025-09', 'en')).toBe('Sep 2025')
  })

  it('reads as ongoing with "present"', () => {
    expect(formatPeriod('2025-09', undefined, 'en')).toBe('Sep 2025 – present')
  })

  it('pluralises years and abbreviates months', () => {
    expect(formatDuration('2022-09', '2025-11', 'en')).toBe('3 yrs 2 mos')
  })

  it('uses the singular for one year and one month', () => {
    expect(formatDuration('2024-01', '2025-02', 'en')).toBe('1 yr 1 mo')
  })
})
