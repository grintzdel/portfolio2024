import type { Project } from './types'

const openSource = { fr: 'Projet open source', en: 'Open-source project' } as const

export const projects: ReadonlyArray<Project> = [
  {
    name: { fr: 'CAO paramétrique en Rust', en: 'Parametric CAD in Rust' },
    context: openSource,
    description: {
      fr: 'Logiciel de conception 3D dans l’esprit de SolidWorks et Fusion 360, écrit entièrement en Rust, modulaire et multiplateforme.',
      en: 'A 3D design program in the manner of SolidWorks and Fusion 360, written entirely in Rust, modular and cross-platform.',
    },
    highlights: [
      {
        fr: 'Esquisses cotées avec solveur de contraintes, extrusions et révolutions',
        en: 'Dimensioned sketches with a constraint solver, extrusions and revolutions',
      },
      {
        fr: 'Historique d’opérations avec retour à n’importe quelle étape',
        en: 'Operation history with a return to any step',
      },
      {
        fr: 'Domaines esquisse et solide découplés de l’interface',
        en: 'Sketch and solid domains decoupled from the UI',
      },
    ],
    stack: ['Rust', 'wgpu', 'egui', 'WGSL'],
    repository: 'https://github.com/larissa-3d/project_cad',
  },
  {
    name: { fr: 'Spool', en: 'Spool' },
    context: openSource,
    description: {
      fr: 'Boîte de réception de webhooks locale en Go : capture, historique, rejeu, et diagnostic de l’échec d’une vérification de signature.',
      en: 'Local webhook inbox in Go: capture, history, replay, and a diagnosis of why a signature check fails.',
    },
    highlights: [
      {
        fr: 'Corps stocké à l’octet près pour distinguer expéditeur, secret ou application',
        en: 'Body stored byte for byte to tell the sender, the secret or the app apart',
      },
      {
        fr: 'Un seul binaire avec historique SQLite, CLI et interface web',
        en: 'A single binary with SQLite history, a CLI and a web UI',
      },
    ],
    stack: ['Go', 'SQLite', 'TypeScript', 'HMAC', 'Stripe'],
    repository: 'https://github.com/grintzdel/spool',
  },
  {
    name: { fr: 'Typika', en: 'Typika' },
    context: openSource,
    description: {
      fr: 'Modèles de code exécutables pour apprendre l’architecture logicielle, SOLID et les design patterns, directement dans le navigateur.',
      en: 'Runnable code templates to learn software architecture, SOLID and design patterns, right in the browser.',
    },
    highlights: [
      {
        fr: '16 concepts et 44 modèles, chacun avec sa version « avant » le pattern',
        en: '16 concepts and 44 templates, each with its “before” version',
      },
      {
        fr: 'Visite guidée, exercices et tests exécutés dans le navigateur',
        en: 'Guided tour, exercises and tests run in the browser',
      },
      {
        fr: 'Variantes en TypeScript, JavaScript, Go et Kotlin',
        en: 'Variants in TypeScript, JavaScript, Go and Kotlin',
      },
    ],
    stack: ['TypeScript', 'CodeMirror', 'Go', 'Kotlin', 'Docker'],
    repository: 'https://github.com/typika-app/typika',
  },
  {
    name: { fr: 'Apps in Drive', en: 'Apps in Drive' },
    context: openSource,
    description: {
      fr: 'Lancer de grosses applications macOS dont les fichiers restent sur un stockage cloud (S3, R2, iCloud Drive) : seule la partie lue est téléchargée.',
      en: 'Run large macOS apps whose files stay on cloud storage (S3, R2, iCloud Drive): only the part that is read gets downloaded.',
    },
    highlights: [
      {
        fr: 'Images sparsebundle découpées en bandes de 8 Mo, préchargées en parallèle au lancement',
        en: 'Sparsebundle images split into 8 MB bands, prefetched in parallel at launch',
      },
      {
        fr: 'App Mac en Swift pilotant un moteur en ligne de commande, clés dans le trousseau',
        en: 'Swift Mac app driving a command-line engine, keys kept in the keychain',
      },
    ],
    stack: ['Swift', 'Shell', 'rclone', 'Cloudflare R2'],
    repository: 'https://github.com/grintzdel/apps-in-drive',
  },
  {
    name: { fr: 'Mac Cloud Phone', en: 'Mac Cloud Phone' },
    context: openSource,
    description: {
      fr: 'Jouer depuis un iPhone à un jeu Android lancé dans BlueStacks Air sur le Mac, en WebRTC via Tailscale.',
      en: 'Play an Android game running in BlueStacks Air on the Mac from an iPhone, over WebRTC and Tailscale.',
    },
    highlights: [
      {
        fr: 'Pont Go qui diffuse la vidéo H.264 et le son Opus vers Safari',
        en: 'Go bridge streaming H.264 video and Opus audio to Safari',
      },
      {
        fr: 'Multi-touch via un DataChannel WebRTC, capture audio Core Audio en Swift',
        en: 'Multi-touch over a WebRTC DataChannel, Core Audio capture in Swift',
      },
    ],
    stack: ['Go', 'Swift', 'TypeScript', 'WebRTC', 'Tailscale'],
    repository: 'https://github.com/grintzdel/mac-cloud-phone',
  },
  {
    name: { fr: 'Ruche connectée', en: 'Connected beehive' },
    context: { fr: 'Projet de terminale · en binôme', en: 'High-school project · pair' },
    description: {
      fr: 'Ruche connectée sur ESP32 dont les capteurs envoient leurs données par LoRa.',
      en: 'ESP32 connected beehive whose sensors send their data over LoRa.',
    },
    highlights: [
      {
        fr: 'Capteurs, publication MQTT via Mosquitto et transmission LoRa',
        en: 'Sensors, MQTT publishing through Mosquitto and LoRa transmission',
      },
    ],
    stack: ['C++', 'ESP32', 'LoRa', 'MQTT'],
    repository: 'https://github.com/grintzdel/ruche_connectee_esp32',
  },
]
