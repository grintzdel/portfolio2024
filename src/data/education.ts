import type { Certificate, Education } from './types'

export const education: ReadonlyArray<Education> = [
  {
    degree: 'Mastère Lead Développeur Full-Stack',
    school: 'EEMI',
    location: 'Lyon',
    url: 'https://www.eemi.com/formations/mastere-lead-developpeur-full-stack/',
    description: 'Formation technique et managériale : conception et mise en œuvre d’applications.',
    start: '2025-09',
  },
  {
    degree: 'BUT Métiers du Multimédia et de l’Internet',
    school: 'Université Clermont Auvergne',
    location: 'Le Puy-en-Velay',
    url: 'https://uca.fr',
    description: 'Parcours Développement web et dispositifs interactifs.',
    start: '2022-09',
    end: '2025-09',
  },
  {
    degree: 'Baccalauréat STI2D',
    school: 'Lycée Beauregard',
    location: 'Montbrison',
    url: 'https://beauregard.ent.auvergnerhonealpes.fr/',
    description: 'Spécialité Systèmes d’Information et Numérique.',
    start: '2019-09',
    end: '2022-07',
  },
]

export const certificates: ReadonlyArray<Certificate> = [
  {
    name: 'Clean Architecture en TDD avec Next.js et NestJS',
    issuer: 'Ancyr Academy',
    year: 2025,
    url: 'https://ancyracademy.fr/clean-architecture',
  },
  {
    name: 'Impress everyone with a 3D particle scene with Blender and Three.js',
    issuer: 'Awwwards Academy',
    year: 2024,
    url: 'https://www.awwwards.com/academy/course/impress-everyone-with-a-3d-particle-scene-starting-from-bad-models',
  },
  {
    name: 'Building an immersive creative website from scratch without frameworks',
    issuer: 'Awwwards Academy',
    year: 2023,
    url: 'https://www.awwwards.com/academy/course/building-an-immersive-creative-website-from-scratch-without-frameworks',
  },
]
