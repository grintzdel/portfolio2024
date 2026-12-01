import type { Localized } from '@/i18n/locale'

export type YearMonth = `${number}-${number}`

export type SocialNetwork = 'GitHub' | 'LinkedIn'

export type Profile = {
  readonly name: string
  readonly role: Localized
  readonly status: Localized
  readonly summary: Localized
  readonly email: string
  readonly socials: ReadonlyArray<{ readonly network: SocialNetwork; readonly url: string }>
}

export type Experience = {
  readonly company: string
  readonly url?: string
  readonly position: Localized
  readonly contract: Localized
  readonly workplace: Localized
  readonly start: YearMonth
  readonly end?: YearMonth
  readonly summary: Localized
  readonly missions: ReadonlyArray<Localized>
  readonly achievements: ReadonlyArray<Localized>
  readonly stack: ReadonlyArray<string>
}

export type Project = {
  readonly name: Localized
  readonly context: Localized
  readonly description: Localized
  readonly highlights: ReadonlyArray<Localized>
  readonly stack: ReadonlyArray<string>
  readonly url?: string
  readonly repository?: string
}

export type Education = {
  readonly degree: Localized
  readonly school: string
  readonly location: string
  readonly url: string
  readonly description: Localized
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
  readonly label: Localized
  readonly skills: ReadonlyArray<string>
}
