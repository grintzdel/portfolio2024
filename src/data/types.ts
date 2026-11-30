export type YearMonth = `${number}-${number}`

export type SocialNetwork = 'GitHub' | 'LinkedIn'

export type Profile = {
  readonly name: string
  readonly role: string
  readonly status: string
  readonly summary: string
  readonly email: string
  readonly socials: ReadonlyArray<{ readonly network: SocialNetwork; readonly url: string }>
}

export type Experience = {
  readonly company: string
  readonly url?: string
  readonly position: string
  readonly contract: string
  readonly workplace: string
  readonly start: YearMonth
  readonly end?: YearMonth
  readonly summary: string
  readonly missions: ReadonlyArray<string>
  readonly achievements: ReadonlyArray<string>
  readonly stack: ReadonlyArray<string>
}

export type Project = {
  readonly name: string
  readonly context: string
  readonly description: string
  readonly highlights: ReadonlyArray<string>
  readonly stack: ReadonlyArray<string>
  readonly url?: string
  readonly repository?: string
}

export type Education = {
  readonly degree: string
  readonly school: string
  readonly location: string
  readonly url: string
  readonly description: string
  readonly start: YearMonth
  readonly end?: YearMonth
}

export type Certificate = {
  readonly name: string
  readonly issuer: string
  readonly year: number
  readonly url: string
}

export type SkillGroup = {
  readonly label: string
  readonly skills: ReadonlyArray<string>
}
