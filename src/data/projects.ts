import type { Project } from './types'

export const projects: ReadonlyArray<Project> = [
  {
    name: 'Ticks',
    context: 'Projet de fin d’année · BUT 3 MMI',
    description:
      'SaaS d’acquisition de tickets Jira par IA : un chatbot généré à partir d’un formulaire collecte le besoin et crée les tickets.',
    highlights: ['Back-end Symfony, front-end Next.js', 'Pensé pour les entreprises et les agences'],
    stack: ['Next.js', 'React 19', 'Tailwind CSS', 'shadcn/ui', 'Symfony', 'Docker'],
    url: 'https://ticks.maoudin.com',
    repository: 'https://github.com/grintzdel/ticks-app',
  },
  {
    name: 'CRM pour agences de voyage',
    context: 'Stage · Beetrip',
    description: 'Plateforme en microservices testés et dockerisés, du back-end Fastify au front-end Next.js.',
    highlights: ['Pipelines CI/CD GitLab et GitHub Actions, Kubernetes', 'Développement d’API et intégration React'],
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'TypeORM', 'Next.js', 'MUI', 'Docker'],
    url: 'https://beetrip.pro',
  },
  {
    name: 'Reconnaissance de chiffres',
    context: 'Projet de cours',
    description: 'Machine learning en PHP : reconnaissance d’images de chiffres manuscrits.',
    highlights: ['Développé en TDD avec PHPUnit', 'Auto-hébergé sur VPS avec Coolify et Docker'],
    stack: ['PHP', 'Symfony', 'Rubix ML', 'Docker'],
    url: 'https://sae501.maoudin.com',
    repository: 'https://github.com/grintzdel/SAE501_ia',
  },
  {
    name: 'Béal Planet',
    context: 'Stage · Axome',
    description: 'Site e-commerce Shopify construit sur un thème Impact entièrement personnalisé.',
    highlights: ['Réalisé quasi intégralement en autonomie'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'SCSS', 'Swiper'],
    url: 'https://beal-planet.com',
  },
  {
    name: 'Laboratoire Garancia',
    context: 'Stage · Axome',
    description: 'Refonte visuelle du site Shopify existant : page d’accueil et pages collections.',
    highlights: ['Correction des décalages de mise en page (CLS) des carrousels'],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'SCSS', 'API Shopify'],
    url: 'https://garancia-beauty.com',
  },
  {
    name: 'Gestion de matériel',
    context: 'Projet de cours',
    description: 'Application de gestion du matériel d’une université, sur un mini-framework MVC maison.',
    highlights: ['Framework MVC inspiré de Symfony, écrit from scratch'],
    stack: ['PHP', 'MariaDB', 'SCSS', 'GSAP', 'Docker'],
    repository: 'https://github.com/grintzdel/gestion_materiel',
  },
]
