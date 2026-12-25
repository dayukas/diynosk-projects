export type ProjectCategory =
  | 'Computer Vision'
  | 'NLP & LLMs'
  | 'Time Series'
  | 'Tabular ML'
  | 'Reinforcement Learning';

export type ProjectStatus = 'published' | 'archived';

export type SortOption = 'newest' | 'stars' | 'latency';

export interface DsProject {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  authorId: string;
  authorName: string;
  authorHandle: string;
  datasetName: string;
  datasetSize: string;
  framework: string;
  metricLabel: string;
  metricValue: string;
  latencyMs: number;
  architecture: string;
  methodology: string;
  codeSnippet: string;
  repoUrl?: string;
  notebookUrl?: string;
  starsCount: number;
  status: ProjectStatus;
  createdAtMs: number;
  updatedAtMs: number;
  imageUrl?: string;
  curvePoints?: number[];
  isSeed?: boolean;
}

export interface ProjectFormInput {
  title: string;
  summary: string;
  category: ProjectCategory;
  authorName: string;
  authorHandle: string;
  datasetName: string;
  datasetSize: string;
  framework: string;
  metricLabel: string;
  metricValue: string;
  latencyMs: string;
  architecture: string;
  methodology: string;
  codeSnippet: string;
  repoUrl: string;
  notebookUrl: string;
}

export interface TeamMemberProfile {
  uid: string;
  displayName: string;
  role: string;
  specialty: string;
  bio: string;
  avatarUrl?: string;
  handle?: string;
  updatedAtMs?: number;
}
