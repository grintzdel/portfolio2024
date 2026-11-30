export type Searchable = {
  readonly label: string
  readonly keywords: ReadonlyArray<string>
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export const filterCommands = <T extends Searchable>(commands: ReadonlyArray<T>, query: string): T[] => {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  return commands.filter((command) => {
    const haystack = normalize([command.label, ...command.keywords].join(' '))
    return terms.every((term) => haystack.includes(term))
  })
}
