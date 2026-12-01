import type { SkillGroup } from './types'

export const skillGroups: ReadonlyArray<SkillGroup> = [
  {
    label: { fr: 'Langages', en: 'Languages' },
    skills: ['TypeScript', 'JavaScript', 'Go', 'Rust', 'Swift', 'Kotlin', 'C++'],
  },
  {
    label: { fr: 'Back-end', en: 'Back end' },
    skills: ['Node.js', 'NestJS', 'Fastify', 'API REST', 'Kafka', 'Microservices'],
  },
  {
    label: { fr: 'Front-end', en: 'Front end' },
    skills: ['React', 'Next.js', 'TanStack Query', 'Redux', 'MUI', 'Tailwind CSS'],
  },
  {
    label: { fr: 'Données & infra', en: 'Data & infra' },
    skills: ['PostgreSQL', 'Drizzle', 'Neon', 'SQLite', 'Docker', 'Cloudflare R2'],
  },
  {
    label: { fr: 'Architecture & qualité', en: 'Architecture & quality' },
    skills: ['Clean Architecture', 'Ports & Adapters', 'DDD', 'CQRS', 'TDD', 'Vitest', 'Jest'],
  },
  {
    label: { fr: 'Temps réel & embarqué', en: 'Real-time & embedded' },
    skills: ['WebRTC', 'wgpu', 'ESP32', 'LoRa', 'MQTT'],
  },
  {
    label: { fr: 'Outils', en: 'Tools' },
    skills: ['Git', 'GitHub Actions', 'GitLab CI', 'Figma', 'Shopify'],
  },
]
