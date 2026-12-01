import type { Project } from './types'

const courseProject = { fr: 'Projet de cours', en: 'Course project' } as const
const groupCourseProject = { fr: 'Projet de cours · en groupe', en: 'Course project · team' } as const
const axomeInternship = { fr: 'Stage · Axome', en: 'Internship · Axome' } as const

export const projects: ReadonlyArray<Project> = [
  {
    name: { fr: 'CRM pour agences de voyage', en: 'CRM for travel agencies' },
    context: { fr: 'Stage · Beetrip', en: 'Internship · Beetrip' },
    description: {
      fr: 'Développement full-stack Node.js et Next.js en microservices.',
      en: 'Full-stack Node.js and Next.js development as microservices.',
    },
    highlights: [
      {
        fr: 'Architecture en microservices testés et dockerisés',
        en: 'Tested, dockerised microservice architecture',
      },
      {
        fr: 'Pipelines CI/CD GitLab et GitHub Actions, Kubernetes',
        en: 'GitLab and GitHub Actions CI/CD pipelines, Kubernetes',
      },
      { fr: 'Développement d’API et intégration en React', en: 'API development and React integration' },
    ],
    stack: ['TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'TypeORM', 'Jest', 'Docker', 'Next.js', 'MUI', 'Axios'],
    url: 'https://beetrip.pro',
  },
  {
    name: { fr: 'SaaS d’acquisition de tickets Jira par IA', en: 'AI-powered Jira ticket intake SaaS' },
    context: { fr: 'Projet de fin d’année · BUT 3 MMI', en: 'Final-year project · BUT 3 MMI' },
    description: {
      fr: 'Solution IA pour les entreprises et les agences : un chatbot généré à partir d’un formulaire collecte le besoin et envoie les données sur Jira.',
      en: 'AI solution for companies and agencies: a chatbot generated from a form gathers the request and sends it to Jira.',
    },
    highlights: [{ fr: 'Back-end Symfony, front-end Next.js', en: 'Symfony back end, Next.js front end' }],
    stack: ['Next.js', 'React 19', 'Tailwind CSS', 'shadcn/ui', 'TypeScript', 'Symfony', 'Docker'],
    url: 'https://ticks.maoudin.com',
    repository: 'https://github.com/grintzdel/ticks-app',
  },
  {
    name: { fr: 'Machine learning en PHP', en: 'Machine learning in PHP' },
    context: courseProject,
    description: {
      fr: 'Reconnaissance d’images de chiffres par IA.',
      en: 'AI recognition of images of handwritten digits.',
    },
    highlights: [
      { fr: 'Environnement testable avec PHPUnit, en TDD', en: 'Test-driven with PHPUnit' },
      { fr: 'Hébergé sur VPS avec Coolify et Docker', en: 'Self-hosted on a VPS with Coolify and Docker' },
    ],
    stack: ['PHP', 'Symfony', 'Rubix ML', 'Docker'],
    url: 'https://sae501.maoudin.com',
    repository: 'https://github.com/grintzdel/SAE501_ia',
  },
  {
    name: { fr: 'Application de gestion de matériel', en: 'Equipment management app' },
    context: courseProject,
    description: {
      fr: 'Application pour gérer le matériel d’une université.',
      en: 'Application for managing a university’s equipment.',
    },
    highlights: [
      { fr: 'Mini-framework MVC inspiré de Symfony', en: 'Home-made MVC micro-framework inspired by Symfony' },
    ],
    stack: ['PHP', 'MariaDB', 'SCSS', 'GSAP', 'Docker'],
    repository: 'https://github.com/grintzdel/gestion_materiel',
  },
  {
    name: { fr: 'Béal Planet', en: 'Béal Planet' },
    context: axomeInternship,
    description: {
      fr: 'Développement du site Béal Planet avec Shopify.',
      en: 'Built the Béal Planet store on Shopify.',
    },
    highlights: [
      { fr: 'Thème Shopify « Impact » personnalisé', en: 'Customised Shopify “Impact” theme' },
      { fr: 'Site réalisé à 98 % par mes soins', en: '98% of the site built by me' },
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'SCSS', 'Swiper'],
    url: 'https://beal-planet.com',
  },
  {
    name: { fr: 'Laboratoire Garancia', en: 'Laboratoire Garancia' },
    context: axomeInternship,
    description: {
      fr: 'Refonte visuelle du site Shopify existant de Garancia.',
      en: 'Visual redesign of Garancia’s existing Shopify store.',
    },
    highlights: [
      {
        fr: 'Intégration de la page d’accueil et de la page collection produits',
        en: 'Built the home page and the product collection page',
      },
      {
        fr: 'Correction des décalages de mise en page (CLS) des carrousels',
        en: 'Fixed carousel layout shifts (CLS)',
      },
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'SCSS', 'Swiper', 'API Shopify'],
    url: 'https://garancia-beauty.com',
  },
  {
    name: { fr: 'Le Château de Mons', en: 'Le Château de Mons' },
    context: groupCourseProject,
    description: {
      fr: 'Site vitrine et guide audio sur WordPress.',
      en: 'Showcase site and audio guide on WordPress.',
    },
    highlights: [
      {
        fr: 'Blog et guide audio sous WordPress, application mobile en React Native',
        en: 'WordPress blog and audio guide, React Native mobile app',
      },
    ],
    stack: ['WordPress', 'PHP', 'SCSS', 'React Native', 'Expo', 'Docker'],
    repository: 'https://gitlab.com/mathistlln43/wp-mons',
  },
  {
    name: { fr: 'Interface média MMI', en: 'Interface MMI media site' },
    context: groupCourseProject,
    description: { fr: 'Refonte du site « Interface MMI ».', en: 'Redesign of the “Interface MMI” website.' },
    highlights: [{ fr: 'Création de plugins WordPress personnalisés', en: 'Custom WordPress plugins' }],
    stack: ['WordPress', 'PHP', 'SCSS', 'Docker'],
    repository: 'https://gitlab.com/interface-mmi/interface',
  },
]
