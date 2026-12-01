import { describe, expect, it } from 'vitest'

import { Locale, pathForLocale } from './locale'

describe('pathForLocale', () => {
  it('serves French without a prefix', () => {
    expect(pathForLocale(Locale.FR)).toBe('/')
  })

  it('serves English under /en/', () => {
    expect(pathForLocale(Locale.EN)).toBe('/en/')
  })
})
