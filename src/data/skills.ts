import type { SkillGroup } from './types'

export const skillGroups: ReadonlyArray<SkillGroup> = [
  { label: { fr: 'Langages', en: 'Languages' }, skills: ['TypeScript', 'JavaScript', 'PHP', 'HTML', 'SCSS'] },
  { label: { fr: 'Back-end', en: 'Back end' }, skills: ['Node.js', 'Symfony'] },
  { label: { fr: 'Front-end', en: 'Front end' }, skills: ['React', 'Next.js', 'Tailwind CSS', 'GSAP'] },
  { label: { fr: 'Données & infra', en: 'Data & infra' }, skills: ['MySQL', 'Docker', 'Linux'] },
  {
    label: { fr: 'Outils & CMS', en: 'Tools & CMS' },
    skills: ['Git', 'GitHub', 'GitLab', 'Figma', 'Shopify', 'WordPress', 'Prismic'],
  },
]
