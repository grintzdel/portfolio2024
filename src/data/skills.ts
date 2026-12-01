import type { SkillGroup } from './types'

export const skillGroups: ReadonlyArray<SkillGroup> = [
  { label: 'Langages', skills: ['TypeScript', 'JavaScript', 'PHP', 'HTML', 'CSS / SCSS'] },
  { label: 'Back-end', skills: ['Node.js', 'NestJS', 'Fastify', 'Symfony', 'Kafka'] },
  { label: 'Front-end', skills: ['React', 'Next.js', 'Tailwind CSS', 'GSAP'] },
  { label: 'Données & infra', skills: ['PostgreSQL', 'MySQL', 'Drizzle', 'Docker', 'Linux'] },
  { label: 'Pratiques', skills: ['Clean Architecture', 'DDD', 'TDD', 'Vitest', 'Jest'] },
  { label: 'Outils & CMS', skills: ['Git', 'GitHub', 'GitLab', 'Figma', 'Shopify', 'WordPress', 'Prismic'] },
]
