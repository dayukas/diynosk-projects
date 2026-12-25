import { useEffect, useState } from 'react';

export interface GitHubReleaseAsset {
  name: string;
  url: string;
  size: number;
  downloadCount: number;
}

export interface GitHubReleaseInfo {
  slug: 'vesper' | 'hyperclick';
  repo: string;
  releasesUrl: string;
  issuesUrl: string;
  tag: string;
  publishedAt: string;
  totalDownloads: number;
  assets: GitHubReleaseAsset[];
  isLiveFetched: boolean;
}

const CACHE_KEY = 'diynosk_gh_releases_v2';
const CACHE_TTL_MS = 15 * 60 * 1000;

const REPO_MAP: Record<'vesper' | 'hyperclick', string> = {
  vesper: 'dayukas/vesper',
  hyperclick: 'dayukas/hyperclick',
};

/**
 * Verified baseline snapshot from GitHub Releases API (2026-12-24 / 2026-12-16).
 * Used immediately before the live fetch resolves and as an offline/rate-limit fallback.
 */
export const BASELINE_RELEASES: Record<'vesper' | 'hyperclick', GitHubReleaseInfo> = {
  vesper: {
    slug: 'vesper',
    repo: 'dayukas/vesper',
    releasesUrl: 'https://github.com/dayukas/vesper/releases',
    issuesUrl: 'https://github.com/dayukas/vesper/issues',
    tag: 'v0.1.9',
    publishedAt: '2026-12-24T23:24:36Z',
    totalDownloads: 3,
    assets: [
      {
        name: 'Vesper_0.1.9_x64-setup.exe',
        url: 'https://github.com/dayukas/vesper/releases/download/v0.1.9/Vesper_0.1.9_x64-setup.exe',
        size: 46137344,
        downloadCount: 2,
      },
      {
        name: 'Vesper_0.1.9_x64_en-US.msi',
        url: 'https://github.com/dayukas/vesper/releases/download/v0.1.9/Vesper_0.1.9_x64_en-US.msi',
        size: 46661632,
        downloadCount: 1,
      },
    ],
    isLiveFetched: false,
  },
  hyperclick: {
    slug: 'hyperclick',
    repo: 'dayukas/hyperclick',
    releasesUrl: 'https://github.com/dayukas/hyperclick/releases',
    issuesUrl: 'https://github.com/dayukas/hyperclick/issues',
    tag: 'v0.8.4',
    publishedAt: '2026-12-16T21:00:25Z',
    totalDownloads: 5,
    assets: [
      {
        name: 'hyperclick.exe',
        url: 'https://github.com/dayukas/hyperclick/releases/download/v0.8.4/hyperclick.exe',
        size: 8912896,
        downloadCount: 5,
      },
      {
        name: 'hyperclick-v0.8.4-x86_64-pc-windows-msvc.zip',
        url: 'https://github.com/dayukas/hyperclick/releases/download/v0.8.4/hyperclick-v0.8.4-x86_64-pc-windows-msvc.zip',
        size: 4089446,
        downloadCount: 0,
      },
    ],
    isLiveFetched: false,
  },
};

type ReleasesMap = Record<'vesper' | 'hyperclick', GitHubReleaseInfo>;

interface CachedPayload {
  fetchedAt: number;
  data: ReleasesMap;
}

let memoryCache: CachedPayload | null = null;
let inflightPromise: Promise<ReleasesMap> | null = null;

function readSessionCache(): CachedPayload | null {
  if (memoryCache && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
    return memoryCache;
  }
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (
      parsed &&
      typeof parsed.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS &&
      parsed.data?.vesper &&
      parsed.data?.hyperclick
    ) {
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function writeSessionCache(data: ReleasesMap) {
  const payload: CachedPayload = { fetchedAt: Date.now(), data };
  memoryCache = payload;
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota/privacy errors
  }
}

function isInstallerAsset(name: string): boolean {
  const lower = name.toLowerCase();
  if (lower.endsWith('.sig') || lower === 'latest.json' || lower.endsWith('.sha256')) {
    return false;
  }
  return (
    lower.endsWith('.exe') ||
    lower.endsWith('.msi') ||
    lower.endsWith('.zip') ||
    lower.endsWith('.dmg') ||
    lower.endsWith('.appimage')
  );
}

interface RawGitHubAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
  download_count?: number;
}

interface RawGitHubRelease {
  tag_name?: string;
  html_url?: string;
  published_at?: string;
  assets?: RawGitHubAsset[];
}

async function fetchSingleRelease(
  slug: 'vesper' | 'hyperclick'
): Promise<GitHubReleaseInfo> {
  const repo = REPO_MAP[slug];
  const fallback = BASELINE_RELEASES[slug];
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return fallback;
    const json = (await res.json()) as RawGitHubRelease;
    const assets: GitHubReleaseAsset[] = Array.isArray(json.assets)
      ? json.assets
          .filter(
            (a): a is Required<Pick<RawGitHubAsset, 'name' | 'browser_download_url'>> & RawGitHubAsset =>
              Boolean(a.name && a.browser_download_url && isInstallerAsset(a.name))
          )
          .map((a) => ({
            name: a.name,
            url: a.browser_download_url,
            size: typeof a.size === 'number' ? a.size : 0,
            downloadCount: typeof a.download_count === 'number' ? a.download_count : 0,
          }))
          .sort((a, b) => {
            const rank = (n: string) => {
              const l = n.toLowerCase();
              if (l.endsWith('.exe')) return 0;
              if (l.endsWith('.msi')) return 1;
              if (l.endsWith('.zip')) return 2;
              return 3;
            };
            return rank(a.name) - rank(b.name);
          })
      : [];

    if (!json.tag_name) return fallback;

    const totalDownloads = assets.reduce((sum, a) => sum + a.downloadCount, 0);

    return {
      slug,
      repo,
      releasesUrl: json.html_url || fallback.releasesUrl,
      issuesUrl: `https://github.com/${repo}/issues`,
      tag: json.tag_name,
      publishedAt: json.published_at || fallback.publishedAt,
      totalDownloads,
      assets: assets.length > 0 ? assets : fallback.assets,
      isLiveFetched: true,
    };
  } catch {
    return fallback;
  }
}

async function loadAllReleases(): Promise<ReleasesMap> {
  const cached = readSessionCache();
  if (cached) return cached.data;

  if (!inflightPromise) {
    inflightPromise = Promise.all([
      fetchSingleRelease('vesper'),
      fetchSingleRelease('hyperclick'),
    ])
      .then(([vesper, hyperclick]) => {
        const result: ReleasesMap = { vesper, hyperclick };
        if (vesper.isLiveFetched || hyperclick.isLiveFetched) {
          writeSessionCache(result);
        }
        return result;
      })
      .finally(() => {
        inflightPromise = null;
      });
  }

  return inflightPromise;
}

export function useGitHubReleases(): {
  releases: ReleasesMap;
  loading: boolean;
} {
  const [releases, setReleases] = useState<ReleasesMap>(
    () => readSessionCache()?.data ?? BASELINE_RELEASES
  );
  const [loading, setLoading] = useState<boolean>(() => !readSessionCache());

  useEffect(() => {
    let active = true;
    loadAllReleases().then((data) => {
      if (!active) return;
      setReleases(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { releases, loading };
}

export function useGitHubRelease(slug?: string): GitHubReleaseInfo | null {
  const { releases } = useGitHubReleases();
  if (slug === 'vesper' || slug === 'hyperclick') {
    return releases[slug];
  }
  return null;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  if (bytes >= 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${bytes} B`;
}

export function formatShortDate(iso: string, lang: 'en' | 'ar'): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}

export function getAssetExtensionLabel(name: string): string {
  const match = name.toLowerCase().match(/\.(exe|msi|zip|dmg|appimage)$/);
  return match ? `.${match[1]}` : 'File';
}
