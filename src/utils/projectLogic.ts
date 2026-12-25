import type { DsProject, ProjectCategory, ProjectFormInput, SortOption } from '../types/project';

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'Computer Vision',
  'NLP & LLMs',
  'Time Series',
  'Tabular ML',
  'Reinforcement Learning',
];

// Synchronized verbatim with firebase-blueprint.json
export const PROJECT_VALIDATION_LIMITS = {
  idPattern: /^[a-zA-Z0-9_-]+$/,
  title: { min: 3, max: 120 },
  summary: { min: 10, max: 360 },
  authorName: { min: 2, max: 60 },
  authorHandle: { min: 2, max: 40 },
  datasetName: { min: 2, max: 100 },
  datasetSize: { min: 2, max: 40 },
  framework: { min: 2, max: 40 },
  metricLabel: { min: 2, max: 40 },
  metricValue: { min: 1, max: 24 },
  latencyMs: { min: 0, max: 100000 },
  architecture: { min: 2, max: 80 },
  methodology: { min: 10, max: 2000 },
  codeSnippet: { min: 5, max: 2500 },
  urlMax: 240,
} as const;

export type ProjectValidationErrors = Partial<Record<keyof ProjectFormInput, string>>;

export function isValidSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.length > PROJECT_VALIDATION_LIMITS.urlMax) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateProjectInput(input: ProjectFormInput): ProjectValidationErrors {
  const errors: ProjectValidationErrors = {};
  const checkLength = (
    field: keyof ProjectFormInput,
    value: string,
    bounds: { min: number; max: number },
    label: string,
  ) => {
    const len = value.trim().length;
    if (len < bounds.min) {
      errors[field] = `${label} must be at least ${bounds.min} characters.`;
    } else if (len > bounds.max) {
      errors[field] = `${label} cannot exceed ${bounds.max} characters.`;
    }
  };

  checkLength('title', input.title, PROJECT_VALIDATION_LIMITS.title, 'Title');
  checkLength('summary', input.summary, PROJECT_VALIDATION_LIMITS.summary, 'Summary');
  checkLength('authorName', input.authorName, PROJECT_VALIDATION_LIMITS.authorName, 'Author name');
  checkLength('authorHandle', input.authorHandle, PROJECT_VALIDATION_LIMITS.authorHandle, 'Author handle');
  checkLength('datasetName', input.datasetName, PROJECT_VALIDATION_LIMITS.datasetName, 'Dataset name');
  checkLength('datasetSize', input.datasetSize, PROJECT_VALIDATION_LIMITS.datasetSize, 'Dataset size');
  checkLength('framework', input.framework, PROJECT_VALIDATION_LIMITS.framework, 'Framework');
  checkLength('metricLabel', input.metricLabel, PROJECT_VALIDATION_LIMITS.metricLabel, 'Metric label');
  checkLength('metricValue', input.metricValue, PROJECT_VALIDATION_LIMITS.metricValue, 'Metric value');
  checkLength('architecture', input.architecture, PROJECT_VALIDATION_LIMITS.architecture, 'Architecture');
  checkLength('methodology', input.methodology, PROJECT_VALIDATION_LIMITS.methodology, 'Methodology');
  checkLength('codeSnippet', input.codeSnippet, PROJECT_VALIDATION_LIMITS.codeSnippet, 'Code snippet');

  if (!PROJECT_CATEGORIES.includes(input.category)) {
    errors.category = 'Select a valid Data Science domain.';
  }

  const latency = Number(input.latencyMs);
  if (
    input.latencyMs.trim() === '' ||
    Number.isNaN(latency) ||
    latency < PROJECT_VALIDATION_LIMITS.latencyMs.min ||
    latency > PROJECT_VALIDATION_LIMITS.latencyMs.max
  ) {
    errors.latencyMs = `Latency must be between ${PROJECT_VALIDATION_LIMITS.latencyMs.min} and ${PROJECT_VALIDATION_LIMITS.latencyMs.max} ms.`;
  }

  if (!isValidSafeUrl(input.repoUrl)) {
    errors.repoUrl = 'Repository URL must start with https:// or http:// and be under 240 chars.';
  }
  if (!isValidSafeUrl(input.notebookUrl)) {
    errors.notebookUrl = 'Notebook URL must start with https:// or http:// and be under 240 chars.';
  }

  return errors;
}

export interface ProjectFilterCriteria {
  category: ProjectCategory | 'All';
  query: string;
  authorHandle: string | 'All';
  sortBy: SortOption;
}

export function filterAndSortProjects(
  projects: DsProject[],
  criteria: ProjectFilterCriteria,
): DsProject[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    if (project.status === 'archived') return false;
    if (criteria.category !== 'All' && project.category !== criteria.category) {
      return false;
    }
    if (criteria.authorHandle !== 'All' && project.authorHandle !== criteria.authorHandle) {
      return false;
    }
    if (!normalizedQuery) return true;

    const haystack = [
      project.title,
      project.summary,
      project.category,
      project.framework,
      project.datasetName,
      project.architecture,
      project.authorName,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (criteria.sortBy === 'stars') {
      return b.starsCount - a.starsCount || b.createdAtMs - a.createdAtMs;
    }
    if (criteria.sortBy === 'latency') {
      return a.latencyMs - b.latencyMs || b.starsCount - a.starsCount;
    }
    return b.createdAtMs - a.createdAtMs;
  });
}

export interface LabMetricsSummary {
  publishedCount: number;
  medianLatencyMs: number;
  activeDomains: number;
  totalStars: number;
}

export function computeLabMetrics(projects: DsProject[]): LabMetricsSummary {
  const active = projects.filter((p) => p.status !== 'archived');
  if (active.length === 0) {
    return {
      publishedCount: 0,
      medianLatencyMs: 0,
      activeDomains: 0,
      totalStars: 0,
    };
  }

  const sortedLatencies = active.map((p) => p.latencyMs).sort((a, b) => a - b);
  const mid = Math.floor(sortedLatencies.length / 2);
  const medianLatencyMs =
    sortedLatencies.length % 2 === 0
      ? Math.round((sortedLatencies[mid - 1] + sortedLatencies[mid]) / 2)
      : Math.round(sortedLatencies[mid]);

  const domains = new Set(active.map((p) => p.category));
  const totalStars = active.reduce((sum, p) => sum + p.starsCount, 0);

  return {
    publishedCount: active.length,
    medianLatencyMs,
    activeDomains: domains.size,
    totalStars,
  };
}

export interface ComparisonRow {
  dimension: string;
  valueA: string;
  valueB: string;
  highlight?: 'A' | 'B' | 'tie';
}

export function buildComparisonRows(a: DsProject, b: DsProject): ComparisonRow[] {
  const latencyWinner: 'A' | 'B' | 'tie' =
    a.latencyMs === b.latencyMs ? 'tie' : a.latencyMs < b.latencyMs ? 'A' : 'B';
  const starsWinner: 'A' | 'B' | 'tie' =
    a.starsCount === b.starsCount ? 'tie' : a.starsCount > b.starsCount ? 'A' : 'B';

  return [
    { dimension: 'Domain', valueA: a.category, valueB: b.category },
    { dimension: 'Architecture', valueA: a.architecture, valueB: b.architecture },
    { dimension: 'Framework', valueA: a.framework, valueB: b.framework },
    { dimension: 'Dataset', valueA: `${a.datasetName} (${a.datasetSize})`, valueB: `${b.datasetName} (${b.datasetSize})` },
    { dimension: 'Primary Metric', valueA: `${a.metricLabel}: ${a.metricValue}`, valueB: `${b.metricLabel}: ${b.metricValue}` },
    { dimension: 'Inference Latency', valueA: `${a.latencyMs} ms`, valueB: `${b.latencyMs} ms`, highlight: latencyWinner },
    { dimension: 'Community Stars', valueA: String(a.starsCount), valueB: String(b.starsCount), highlight: starsWinner },
    { dimension: 'Lead Researcher', valueA: a.authorName, valueB: b.authorName },
  ];
}
