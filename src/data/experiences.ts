import type { Experience } from './types'

const remote = { fr: 'À distance', en: 'Remote' } as const

export const experiences: ReadonlyArray<Experience> = [
  {
    company: 'Boonty',
    url: 'https://boonty.io',
    position: { fr: 'Développeur Full-Stack NestJS & Next.js', en: 'Full-Stack Developer, NestJS & Next.js' },
    contract: { fr: 'Alternance', en: 'Work-study' },
    workplace: remote,
    start: '2025-09',
    summary: {
      fr: 'Startup qui transforme chaque paiement en récompense instantanée pour fidéliser les clients.',
      en: 'Start-up that turns every payment into an instant reward to build customer loyalty.',
    },
    missions: [
      { fr: 'Analyser l’architecture existante', en: 'Analyse the existing architecture' },
      {
        fr: 'Développer des API REST NestJS en Clean Architecture et DDD',
        en: 'Build NestJS REST APIs with Clean Architecture and DDD',
      },
      {
        fr: 'Développer le front-end Next.js (TanStack Query, Axios, Redux) en architecture hexagonale',
        en: 'Build the Next.js front end (TanStack Query, Axios, Redux) with hexagonal architecture',
      },
    ],
    achievements: [
      {
        fr: 'Module d’analytics pour les magasins à destination des modérateurs : statistiques, comparaisons, graphiques et tableaux',
        en: 'Store analytics module for moderators: statistics, comparisons, charts and tables',
      },
    ],
    stack: ['TypeScript', 'NestJS', 'Next.js', 'React', 'Drizzle', 'Neon', 'Vitest', 'Clean Architecture', 'DDD'],
  },
  {
    company: 'Beetrip',
    url: 'https://beetrip.pro',
    position: { fr: 'Développeur Full-Stack Node.js & Next.js', en: 'Full-Stack Developer, Node.js & Next.js' },
    contract: { fr: 'Stage · 16 semaines', en: 'Internship · 16 weeks' },
    workplace: remote,
    start: '2025-04',
    end: '2025-08',
    summary: {
      fr: 'CRM en ligne pour les agences de voyage, construit en microservices.',
      en: 'Online CRM for travel agencies, built as microservices.',
    },
    missions: [
      {
        fr: 'Prendre en main la stack, les outils et l’architecture',
        en: 'Get up to speed with the stack, tooling and architecture',
      },
      {
        fr: 'Développer des API REST en microservices Node.js (Fastify)',
        en: 'Build REST APIs as Node.js (Fastify) microservices',
      },
      { fr: 'Développer le front-end Next.js avec MUI et Axios', en: 'Build the Next.js front end with MUI and Axios' },
    ],
    achievements: [
      { fr: 'API d’emailing avec un broker Kafka', en: 'Emailing API backed by a Kafka broker' },
      { fr: 'Éditeur WYSIWYG en React avec TipTap et son API', en: 'React WYSIWYG editor with TipTap, and its API' },
      {
        fr: 'API et interface d’administration pour personnaliser la marque de chaque agence',
        en: 'API and admin interface to customise each agency’s branding',
      },
      { fr: 'Page de maintenance', en: 'Maintenance page' },
    ],
    stack: ['TypeScript', 'Node.js', 'Fastify', 'Next.js', 'React', 'MUI', 'PostgreSQL', 'Kafka', 'Jest', 'Docker'],
  },
  {
    company: 'Axome',
    url: 'https://axome.com',
    position: { fr: 'Intégrateur Shopify', en: 'Shopify Developer' },
    contract: { fr: 'Stage · 10 semaines', en: 'Internship · 10 weeks' },
    workplace: { fr: 'Saint-Étienne', en: 'Saint-Étienne' },
    start: '2024-04',
    end: '2024-06',
    summary: {
      fr: 'Agence web 360° spécialisée en e-commerce.',
      en: 'Full-service web agency specialising in e-commerce.',
    },
    missions: [
      {
        fr: 'Intégrer des sites e-commerce Shopify à partir de maquettes Figma',
        en: 'Build Shopify e-commerce sites from Figma designs',
      },
      { fr: 'Garantir une expérience fluide sur mobile', en: 'Ensure a smooth mobile experience' },
      {
        fr: 'Travailler avec les développeurs et chef·fes de projet',
        en: 'Work alongside developers and project managers',
      },
    ],
    achievements: [
      { fr: 'Pyrenex', en: 'Pyrenex' },
      { fr: 'La Boutique des Saucissons', en: 'La Boutique des Saucissons' },
      { fr: 'Béal Planet', en: 'Béal Planet' },
      { fr: 'Laboratoire Garancia', en: 'Laboratoire Garancia' },
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'SCSS', 'Swiper', 'Figma'],
  },
]
