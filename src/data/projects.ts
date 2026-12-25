/**
 * Centralized Project Registry for DIYNOSK OFFICIAL.
 *
 * All five official Diynosk products live here with their exact confirmed names,
 * descriptions, features, and live URLs. To add future products, append an entry
 * below or add it through the Upcoming Projects page once signed in.
 */

export type ProjectCategory =
  | 'Music Application'
  | 'Desktop Automation Software'
  | 'Anime Streaming Platform'
  | 'Movies & Series Streaming Platform'
  | 'Artificial Intelligence Platform'
  | 'Web Platform';

export type ProjectStatus = 'Live' | 'Available' | 'In Development' | 'Planned';

export type ProjectLinkType = 'website' | 'github-release';

export type ProjectVisualPreset =
  | 'ai'
  | 'music'
  | 'anime'
  | 'movies'
  | 'autoclicker'
  | 'blueprint-grid'
  | 'blueprint-wave'
  | 'blueprint-nodes';

export type ProjectMediaKind = 'screenshot' | 'brand' | 'preview';

export interface ProjectScreenshot {
  id: string;
  caption: string;
  preset: ProjectVisualPreset;
  imageSrc?: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
  /** True when the image is an illustrative visual preview rather than a live screenshot. */
  isVisualPreview: boolean;
}

export interface DiynoskProject {
  /** URL slug used for /projects/:slug routing and Firestore document IDs. */
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  isUpcoming: boolean;
  shortDescription: string;
  overview: string;
  description: string;
  features: string[];
  /** Only list confirmed technologies; leave empty if not publicly specified. */
  technologies: string[];
  visualPreset: ProjectVisualPreset;
  imageSrc?: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
  mediaKind?: ProjectMediaKind;
  /** Explicit flag so illustrative artwork is never presented as an actual screenshot. */
  isVisualPreview: boolean;
  screenshots: ProjectScreenshot[];
  projectUrl: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  version?: string;
  linkType: ProjectLinkType;
  ctaLabel: string;
  isPlaceholderUrl: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Artificial Intelligence Platform',
  'Music Application',
  'Anime Streaming Platform',
  'Movies & Series Streaming Platform',
  'Desktop Automation Software',
  'Web Platform',
];

export const PROJECT_STATUSES: ProjectStatus[] = [
  'Live',
  'Available',
  'In Development',
  'Planned',
];

export const VISUAL_PRESET_OPTIONS: {
  id: ProjectVisualPreset;
  label: string;
  src?: string;
}[] = [
  {
    id: 'music',
    label: 'Vesper Brand Cover',
    src: '/assets/covers/vesper-cover.png',
  },
  {
    id: 'autoclicker',
    label: 'HyperClick Brand Cover',
    src: '/assets/covers/hyperclick-cover.png',
  },
  {
    id: 'anime',
    label: 'Animds Brand Cover',
    src: '/assets/covers/animds-cover.png',
  },
  {
    id: 'movies',
    label: 'Diynosk Brand Cover',
    src: '/assets/covers/diynosk-cover.png',
  },
  {
    id: 'ai',
    label: 'Diynosk AI Brand Cover',
    src: '/assets/covers/diynosk-ai-cover.png',
  },
  { id: 'blueprint-grid', label: 'Abstract Grid Plate' },
  { id: 'blueprint-wave', label: 'Abstract Signal Plate' },
  { id: 'blueprint-nodes', label: 'Abstract Node Plate' },
];

export const INITIAL_PROJECTS: DiynoskProject[] = [
  {
    slug: 'vesper',
    name: 'Vesper',
    category: 'Music Application',
    status: 'Available',
    featured: true,
    isUpcoming: false,
    shortDescription:
      'Obsidian-dark music player for web and Windows desktop with synced lyrics, equalizer, offline mode, and playlist import.',
    overview:
      'Built for speed and low resource usage, Vesper combines a lightweight desktop app with a clean web player featuring Discover Weekly mixes, synced lyrics, collaborative listening, and signed auto-updates.',
    description:
      'Vesper is an obsidian-dark music player available on the web and as a native Windows x64 desktop app powered by Tauri v2 and Rust. Create playlists or import from Spotify and CSV, listen offline, follow synced lyrics, tune playback with the built-in equalizer, and share listening sessions with friends.',
    features: [
      'Web player & Windows x64 desktop installers (.exe / .msi).',
      'Spotify & CSV playlist import with Discover Weekly mixes.',
      'Synced lyrics view, equalizer, queue, and mini player.',
      'Offline Mode & Listen Together with friends.',
      'Signed automatic desktop updates via GitHub Releases.',
    ],
    technologies: ['TypeScript', 'Tauri v2', 'Rust'],
    visualPreset: 'music',
    imageSrc: '/assets/covers/vesper-cover.png',
    imageFit: 'cover',
    imageBgClass: 'bg-black',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'vesper-shot-home',
        caption: 'Vesper live home library & Discover Weekly mixes',
        preset: 'music',
        imageSrc: '/assets/screenshots/vesper-home.png',
        imageFit: 'cover',
        imageBgClass: 'bg-black',
        isVisualPreview: false,
      },
      {
        id: 'vesper-shot-lyrics',
        caption: 'Vesper fullscreen synced lyrics player',
        preset: 'music',
        imageSrc: '/assets/screenshots/vesper-lyrics.png',
        imageFit: 'cover',
        imageBgClass: 'bg-black',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://github.com/dayukas/vesper/releases',
    secondaryUrl: 'https://vesper.ds-yukas.workers.dev/',
    secondaryLabel: 'Open Web App',
    version: 'v0.1.9',
    linkType: 'github-release',
    ctaLabel: 'Download Vesper',
    isPlaceholderUrl: false,
  },
  {
    slug: 'hyperclick',
    name: 'HyperClick',
    category: 'Desktop Automation Software',
    status: 'Available',
    featured: false,
    isUpcoming: false,
    shortDescription:
      'Fast Rust desktop auto-clicker for Windows with custom CPS profiles up to 3,000 CPS, hotkey binding, and failsafe controls.',
    overview:
      'Engineered in Rust for precision and responsiveness, HyperClick lets you bind any key or side mouse button, switch between Hold and Toggle modes, configure timing randomization, and click inside background windows.',
    description:
      'HyperClick is a native Windows desktop auto-clicker written in Rust. Balance raw speed up to 3,000 CPS with natural human-like timing randomization and button hold duration. Includes Stop-on-Esc and top-left corner failsafes, Cursor / Fixed / Multi positions, Frosted and Normal dark themes, and tray minimize.',
    features: [
      'Windows x64 native .exe & .zip release.',
      'Customizable click speed profiles up to 3,000 CPS.',
      'Bind any key or side mouse button with Hold or Toggle mode.',
      'Stop on Esc, top-left failsafe & optional click sound.',
      'Cursor, Fixed, or Multi position plus background window clicking.',
      'Frosted & Normal dark themes with minimize-to-tray.',
    ],
    technologies: ['Rust'],
    visualPreset: 'autoclicker',
    imageSrc: '/assets/covers/hyperclick-cover.png',
    imageFit: 'cover',
    imageBgClass: 'bg-black',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'hyperclick-shot-app',
        caption: 'HyperClick v0.8.4 Windows desktop interface',
        preset: 'autoclicker',
        imageSrc: '/assets/screenshots/hyperclick-app.png',
        imageFit: 'contain',
        imageBgClass: 'bg-[#080A0E]',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://github.com/dayukas/hyperclick/releases',
    version: 'v0.8.4',
    linkType: 'github-release',
    ctaLabel: 'Download HyperClick',
    isPlaceholderUrl: false,
  },
  {
    slug: 'animds',
    name: 'Animds',
    category: 'Anime Streaming Platform',
    status: 'Live',
    featured: true,
    isUpcoming: false,
    shortDescription:
      'Arabic-first, ad-free anime streaming and discovery platform with a weekly airing schedule, favorites, and episode progress tracking.',
    overview:
      'Built for anime fans with a clean RTL dark interface, Animds gathers trending series, anime movies, latest subtitled episodes, and your weekly schedule in one fast destination.',
    description:
      'Animds is a dedicated Arabic-first anime streaming and discovery platform. Browse the full library and anime movies, track the weekly airing schedule, monitor the latest episode releases, save favorites, follow your watch progress, and install the app directly to your device—completely ad-free.',
    features: [
      'Arabic RTL interface tailored for subtitled anime.',
      'Latest episodes feed & trending hero spotlight.',
      'Dedicated library, anime movies & weekly airing schedule.',
      'Favorites list & episode progress tracking.',
      'Installable app support & clean ad-free browsing.',
    ],
    technologies: [],
    visualPreset: 'anime',
    imageSrc: '/assets/covers/animds-cover.png',
    imageFit: 'cover',
    imageBgClass: 'bg-black',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'animds-shot-home',
        caption: 'Animds live Arabic homepage — trending anime & latest episodes',
        preset: 'anime',
        imageSrc: '/assets/screenshots/animds-home.png',
        imageFit: 'cover',
        imageBgClass: 'bg-black',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://animds.ai.studio/',
    linkType: 'website',
    ctaLabel: 'Visit Animds',
    isPlaceholderUrl: false,
  },
  {
    slug: 'diynosk',
    name: 'Diynosk',
    category: 'Movies & Series Streaming Platform',
    status: 'Live',
    featured: false,
    isUpcoming: false,
    shortDescription:
      'Ad-free dark cinema hub for discovering and watching movies, TV series, and anime with trailers, library sync, and episode tracking.',
    overview:
      'Diynosk unites movies, television series, and anime inside a sleek crimson-and-black interface with trending TMDB discovery, smart filtered search, trailers, and cross-device library sync.',
    description:
      'Diynosk is an ad-free entertainment platform bringing movies, TV series, and anime together in one organized home. Explore weekly trending titles with ratings and trailers, use voice or filtered search across categories, save favorites to your personal library, track watched episodes, and sync seamlessly across devices.',
    features: [
      'Unified catalog for movies, TV series & anime.',
      'Weekly trending carousel with ratings & instant trailers.',
      'Personal library, favorites & episode progress tracking.',
      'Cross-device sync when signed in.',
      'Voice search & smart category filtering.',
      'Ad-free dark cinema interface.',
    ],
    technologies: [],
    visualPreset: 'movies',
    imageSrc: '/assets/covers/diynosk-cover.png',
    imageFit: 'cover',
    imageBgClass: 'bg-black',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'diynosk-shot-home',
        caption: 'Diynosk live homepage — trending movies, series & anime',
        preset: 'movies',
        imageSrc: '/assets/screenshots/diynosk-home.png',
        imageFit: 'cover',
        imageBgClass: 'bg-black',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://diynosk.ai.studio/',
    linkType: 'website',
    ctaLabel: 'Visit Diynosk',
    isPlaceholderUrl: false,
  },
  {
    slug: 'diynosk-ai',
    name: 'Diynosk AI',
    category: 'Artificial Intelligence Platform',
    status: 'Live',
    featured: true,
    isUpcoming: false,
    shortDescription:
      'Pure-black AI studio workspace for custom assistants, Agents, Plugins, Images, Code, live collaborative Spaces, and Offline Mode.',
    overview:
      'Build, configure, teach, and chat with custom AI assistants in a clean workspace supporting every language, voice chat, and multimodal files—including images, PDFs, audio, video, and code.',
    description:
      'Diynosk AI brings chat, image generation, coding tools, configurable plugins, custom Agents, and live collaborative Spaces into one minimalist pure-black studio. Work in Guest mode or link with Google, switch models on demand, install the desktop/web app, and stay productive with Offline Mode.',
    features: [
      'Custom AI assistants, Agents, Plugins & Code workspace.',
      'Multimodal understanding: images, PDFs, audio, video & code.',
      'Image creation, voice chat & all-language support.',
      'Collaborative Spaces to share chats live.',
      'Offline Mode & downloadable app experience.',
      'Clean pure-black workspace with Guest or Google sign-in.',
    ],
    technologies: [],
    visualPreset: 'ai',
    imageSrc: '/assets/covers/diynosk-ai-cover.png',
    imageFit: 'cover',
    imageBgClass: 'bg-black',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'diynosk-ai-shot-workspace',
        caption: 'Diynosk AI live workspace — Plugins, Agents, Cods & Spaces',
        preset: 'ai',
        imageSrc: '/assets/screenshots/diynosk-ai-workspace.png',
        imageFit: 'cover',
        imageBgClass: 'bg-black',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://diynosk-1.ai.studio/',
    linkType: 'website',
    ctaLabel: 'Explore Diynosk AI',
    isPlaceholderUrl: false,
  },
];

export function isValidLiveUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes('REPLACE_WITH_')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isGithubReleaseUrl(url: string): boolean {
  return /^https:\/\/github\.com\/[^/]+\/[^/]+\/releases/i.test(url.trim());
}

export function slugifyProjectName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}
