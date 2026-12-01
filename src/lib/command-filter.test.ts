import { describe, expect, it } from 'vitest'

import { filterCommands } from './command-filter'

const commands = [
  { id: 'print', label: 'Imprimer le CV', keywords: ['pdf'] },
  { id: 'email', label: 'Copier l’adresse e-mail', keywords: ['contact', 'mail'] },
  { id: 'theme', label: 'Thème sombre', keywords: ['dark'] },
]

const ids = (query: string) => filterCommands(commands, query).map(({ id }) => id)

describe('filterCommands', () => {
  it('returns every command for a blank query', () => {
    expect(ids('   ')).toEqual(['print', 'email', 'theme'])
  })

  it('matches the label regardless of case', () => {
    expect(ids('IMPRIMER')).toEqual(['print'])
  })

  it('matches regardless of accents', () => {
    expect(ids('theme')).toEqual(['theme'])
  })

  it('matches keywords', () => {
    expect(ids('pdf')).toEqual(['print'])
  })

  it('requires every term of the query to match', () => {
    expect(ids('copier contact')).toEqual(['email'])
    expect(ids('copier pdf')).toEqual([])
  })
})
