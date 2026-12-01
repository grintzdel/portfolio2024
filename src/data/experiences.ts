import type { Experience } from './types'

export const experiences: ReadonlyArray<Experience> = [
  {
    company: 'Boonty',
    url: 'https://boonty.io',
    position: 'Développeur Full-Stack NestJS & Next.js',
    contract: 'Alternance',
    workplace: 'À distance',
    start: '2025-09',
    summary: 'Startup qui transforme chaque paiement en récompense instantanée pour fidéliser les clients.',
    missions: [
      'Analyser l’architecture existante',
      'Développer des API REST NestJS en Clean Architecture et DDD',
      'Développer le front-end Next.js (TanStack Query, Axios, Redux) en architecture hexagonale',
    ],
    achievements: [
      'Module d’analytics pour les magasins à destination des modérateurs : statistiques, comparaisons, graphiques et tableaux',
    ],
    stack: ['TypeScript', 'NestJS', 'Next.js', 'React', 'Drizzle', 'Neon', 'Vitest', 'Clean Architecture', 'DDD'],
  },
  {
    company: 'Beetrip',
    url: 'https://beetrip.pro',
    position: 'Développeur Full-Stack Node.js & Next.js',
    contract: 'Stage · 16 semaines',
    workplace: 'À distance',
    start: '2025-04',
    end: '2025-08',
    summary: 'CRM en ligne pour les agences de voyage, construit en microservices.',
    missions: [
      'Prendre en main la stack, les outils et l’architecture',
      'Développer des API REST en microservices Node.js (Fastify)',
      'Développer le front-end Next.js avec MUI et Axios',
    ],
    achievements: [
      'API d’emailing avec un broker Kafka',
      'Éditeur WYSIWYG en React avec TipTap et son API',
      'API et interface d’administration pour personnaliser la marque de chaque agence',
      'Page de maintenance',
    ],
    stack: ['TypeScript', 'Node.js', 'Fastify', 'Next.js', 'React', 'MUI', 'PostgreSQL', 'Kafka', 'Jest', 'Docker'],
  },
  {
    company: 'Axome',
    url: 'https://axome.com',
    position: 'Intégrateur Shopify',
    contract: 'Stage · 10 semaines',
    workplace: 'Saint-Étienne',
    start: '2024-04',
    end: '2024-06',
    summary: 'Agence web 360° spécialisée en e-commerce.',
    missions: [
      'Intégrer des sites e-commerce Shopify à partir de maquettes Figma',
      'Garantir une expérience fluide sur mobile',
      'Travailler avec les développeurs et chef·fes de projet',
    ],
    achievements: ['Pyrenex', 'La Boutique des Saucissons', 'Béal Planet', 'Laboratoire Garancia'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'SCSS', 'Swiper', 'Figma'],
  },
]
