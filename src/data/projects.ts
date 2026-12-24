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
    label: 'Vesper App Screenshot',
    src: '/src/assets/images/official_vesper_player.png',
  },
  {
    id: 'autoclicker',
    label: 'HyperClick App Screenshot',
    src: '/src/assets/images/official_hyperclick_app.png',
  },
  {
    id: 'anime',
    label: 'Animds Platform Cover',
    src: '/src/assets/images/animds_platform_cover_1798148379621.jpg',
  },
  {
    id: 'movies',
    label: 'Diynosk Official Banner',
    src: '/src/assets/images/official_diynosk_og.jpg',
  },
  {
    id: 'ai',
    label: 'Diynosk AI Platform Cover',
    src: '/src/assets/images/diynosk_ai_platform_cover_1798148378343.jpg',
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
      'A lightweight music application built with Rust, focused on speed, efficiency, and smooth performance.',
    overview:
      'Vesper delivers a responsive listening experience while keeping resource usage lightweight through its Rust-powered architecture.',
    description:
      'Vesper is a lightweight music application built with Rust, focused on speed, efficiency, and smooth performance. Its Rust-powered architecture helps deliver a responsive experience while keeping resource usage lightweight.',
    features: [
      'Built with Rust.',
      'Lightweight architecture.',
      'Fast and responsive performance.',
      'Smooth user experience.',
    ],
    technologies: ['Rust'],
    visualPreset: 'music',
    imageSrc: '/src/assets/images/official_vesper_player.png',
    imageFit: 'cover',
    imageBgClass: 'bg-[#09090B]',
    mediaKind: 'screenshot',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'vesper-preview-1',
        caption: 'Vesper music player — synced lyrics view',
        preset: 'music',
        imageSrc: '/src/assets/images/official_vesper_player.png',
        imageFit: 'cover',
        imageBgClass: 'bg-[#09090B]',
        isVisualPreview: false,
      },
      {
        id: 'vesper-preview-2',
        caption: 'Vesper official artwork from repository',
        preset: 'music',
        imageSrc: '/src/assets/images/official_vesper_hero.jpg',
        imageFit: 'cover',
        imageBgClass: 'bg-[#09090B]',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://github.com/dayukas/vesper/releases',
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
      'A high-speed AutoClicker designed for fast, precise automated clicking with customizable speed and intervals.',
    overview:
      'HyperClick lets desktop users customize clicking speed and configure clicking intervals to fit their exact automation workflow.',
    description:
      'HyperClick is a high-speed AutoClicker designed for fast and precise automated clicking. It allows users to customize clicking speed and configure clicking intervals according to their specific needs.',
    features: [
      'High-speed automatic clicking.',
      'Customizable clicking speed.',
      'Configurable click intervals.',
      'Flexible automation settings.',
      'Desktop software.',
    ],
    technologies: [],
    visualPreset: 'autoclicker',
    imageSrc: '/src/assets/images/official_hyperclick_app.png',
    imageFit: 'contain',
    imageBgClass: 'bg-[#0A0D12]',
    mediaKind: 'screenshot',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'hyperclick-preview-1',
        caption: 'HyperClick v0.8.4 desktop application interface',
        preset: 'autoclicker',
        imageSrc: '/src/assets/images/official_hyperclick_app.png',
        imageFit: 'contain',
        imageBgClass: 'bg-[#0A0D12]',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://github.com/dayukas/hyperclick/releases',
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
      'A dedicated, ad-free anime discovery and streaming platform with a clean and organized browsing experience.',
    overview:
      'Animds gives anime enthusiasts one organized destination to explore titles and episodes through a clean, accessible interface.',
    description:
      'Animds is a dedicated anime discovery and streaming platform designed for anime enthusiasts. It provides an organized destination to explore anime titles and episodes through a clean and accessible interface.',
    features: [
      'Dedicated anime platform.',
      'Anime and episode discovery.',
      'Organized browsing experience.',
      'Ad-free experience.',
    ],
    technologies: [],
    visualPreset: 'anime',
    imageSrc: '/src/assets/images/official_diynosk_og.jpg',
    imageFit: 'cover',
    imageBgClass: 'bg-[#070709]',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'animds-preview-1',
        caption: 'Animds official brand banner',
        preset: 'anime',
        imageSrc: '/src/assets/images/official_diynosk_og.jpg',
        imageFit: 'cover',
        imageBgClass: 'bg-[#070709]',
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
      'An ad-free entertainment platform uniting movies, television series, and anime in one organized destination.',
    overview:
      'Diynosk brings movies, TV series, and anime together in one convenient, advertisement-free browsing experience.',
    description:
      'Diynosk is an entertainment platform dedicated to movies, television series, and anime. It brings different types of entertainment together in one organized destination, offering users a convenient browsing experience without advertisements.',
    features: [
      'Movies.',
      'TV Series.',
      'Anime.',
      'Organized content discovery.',
      'Ad-free experience.',
    ],
    technologies: [],
    visualPreset: 'movies',
    imageSrc: '/src/assets/images/official_diynosk_og.jpg',
    imageFit: 'cover',
    imageBgClass: 'bg-[#09090B]',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'diynosk-preview-1',
        caption: 'Diynosk official banner from diynosk.ai.studio',
        preset: 'movies',
        imageSrc: '/src/assets/images/official_diynosk_og.jpg',
        imageFit: 'cover',
        imageBgClass: 'bg-[#09090B]',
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
      'An intelligent AI platform bringing assistance, productivity, creativity, and Offline Mode together in one unified experience.',
    overview:
      'Diynosk AI offers a flexible, modern interface for interacting with artificial intelligence—including Offline Mode.',
    description:
      'Diynosk AI is an intelligent AI platform designed to bring advanced assistance, productivity, and creativity together in one unified experience. It includes capabilities such as Offline Mode and other AI-powered features, providing a flexible environment for interacting with artificial intelligence.',
    features: [
      'Offline Mode.',
      'AI-powered assistance.',
      'Multiple intelligent capabilities.',
      'Modern unified interface.',
    ],
    technologies: [],
    visualPreset: 'ai',
    imageSrc: '/src/assets/images/official_diynosk_og.jpg',
    imageFit: 'cover',
    imageBgClass: 'bg-[#0A0A0A]',
    mediaKind: 'brand',
    isVisualPreview: false,
    screenshots: [
      {
        id: 'diynosk-ai-preview-1',
        caption: 'Diynosk AI official brand banner',
        preset: 'ai',
        imageSrc: '/src/assets/images/official_diynosk_og.jpg',
        imageFit: 'cover',
        imageBgClass: 'bg-[#0A0A0A]',
        isVisualPreview: false,
      },
    ],
    projectUrl: 'https://diynosk-1.ai.studio/',
    linkType: 'website',
    ctaLabel: 'Explore Diynosk AI',
    isPlaceholderUrl: false,
  },
  {
    slug: 'upcoming-slot-1',
    name: 'Upcoming Project Slot',
    category: 'Web Platform',
    status: 'In Development',
    featured: false,
    isUpcoming: true,
    shortDescription:
      'Editable slot reserved for a future Diynosk release. Update title, description, features, and official link anytime.',
    overview:
      'No future project name has been announced yet. Replace this entry once details are ready.',
    description:
      'This editable card allows the Diynosk team to introduce future products without redesigning the website. Edit it directly in src/data/projects.ts or sign in to add and update entries.',
    features: [
      'Editable project name and description.',
      'Configurable status and official URL.',
      'Dedicated detail page ready automatically.',
    ],
    technologies: [],
    visualPreset: 'blueprint-nodes',
    isVisualPreview: true,
    screenshots: [
      {
        id: 'upcoming-1',
        caption: 'Abstract placeholder visual',
        preset: 'blueprint-nodes',
        isVisualPreview: true,
      },
    ],
    projectUrl: 'https://REPLACE_WITH_PROJECT_URL',
    linkType: 'website',
    ctaLabel: 'View Details',
    isPlaceholderUrl: true,
  },
  {
    slug: 'upcoming-slot-2',
    name: 'Upcoming Project Slot 02',
    category: 'Web Platform',
    status: 'Planned',
    featured: false,
    isUpcoming: true,
    shortDescription:
      'Editable slot reserved for another upcoming Diynosk product in planning.',
    overview:
      'No future project name has been announced yet. Replace this entry once details are ready.',
    description:
      'Designed so the Diynosk ecosystem catalog scales naturally as new applications and platforms enter development.',
    features: [
      'Centralized project configuration.',
      'Supports website or GitHub release links.',
      'Full EN / AR bilingual support.',
    ],
    technologies: [],
    visualPreset: 'blueprint-wave',
    isVisualPreview: true,
    screenshots: [
      {
        id: 'upcoming-2',
        caption: 'Abstract placeholder visual',
        preset: 'blueprint-wave',
        isVisualPreview: true,
      },
    ],
    projectUrl: 'https://REPLACE_WITH_PROJECT_URL',
    linkType: 'website',
    ctaLabel: 'View Details',
    isPlaceholderUrl: true,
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
