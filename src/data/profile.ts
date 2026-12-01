import type { Profile } from './types'

export const profile: Profile = {
  name: 'Mathis Oudin',
  role: { fr: 'Développeur Full-Stack TypeScript', en: 'Full-Stack TypeScript Developer' },
  status: {
    fr: 'NestJS & Next.js · Alternant en Mastère Lead Développeur',
    en: 'NestJS & Next.js · Work-study, Lead Developer master’s',
  },
  summary: {
    fr: 'Ce que j’aime dans le développement, c’est créer des choses utiles, bien pensées et qui tiennent la route. Je prends le temps de soigner mon code, de réfléchir à l’architecture et de progresser grâce aux principes du Software Craftsmanship. Les technologies évoluent vite : ce qui m’anime, c’est de les explorer pour construire des projets durables, pas juste à la mode.',
    en: 'What I love about development is building things that are useful, well thought out and built to last. I take the time to care for my code, think through the architecture and keep improving through Software Craftsmanship principles. Technology moves fast: what drives me is exploring it to build projects that endure, not just ones that are trendy.',
  },
  email: 'mathis.oudin42@gmail.com',
  socials: [
    { network: 'LinkedIn', url: 'https://linkedin.com/in/mathis-oudin-mmi' },
    { network: 'GitHub', url: 'https://github.com/grintzdel' },
  ],
}
