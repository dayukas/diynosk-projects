import { DiynoskProject } from '../data/projects';

export type ProjectFilterTab = 'all' | 'web' | 'desktop' | 'entertainment' | 'ai';

export interface ProjectSearchFields {
  name: string;
  categoryLabel: string;
  shortDescription: string;
  linkTypeLabel: string;
  features: string[];
  technologies: string[];
  version?: string;
}

export function matchesProjectFilter(
  project: DiynoskProject,
  tab: ProjectFilterTab
): boolean {
  if (project.isUpcoming) return false;
  switch (tab) {
    case 'all':
      return true;
    case 'web':
      return project.linkType === 'website' || Boolean(project.secondaryUrl);
    case 'desktop':
      return project.linkType === 'github-release';
    case 'entertainment':
      return (
        project.category === 'Music Application' ||
        project.category === 'Anime Streaming Platform' ||
        project.category === 'Movies & Series Streaming Platform'
      );
    case 'ai':
      return project.category === 'Artificial Intelligence Platform';
    default:
      return true;
  }
}

export function filterProjectsList(
  projects: DiynoskProject[],
  tab: ProjectFilterTab,
  query: string,
  getLocalizedFields: (project: DiynoskProject) => ProjectSearchFields
): DiynoskProject[] {
  const q = query.trim().toLowerCase();
  return projects.filter((project) => {
    if (!matchesProjectFilter(project, tab)) return false;
    if (!q) return true;
    const loc = getLocalizedFields(project);
    const haystack = [
      project.name,
      loc.name,
      project.category,
      loc.categoryLabel,
      project.shortDescription,
      loc.shortDescription,
      loc.version ?? project.version ?? '',
      loc.linkTypeLabel,
      ...project.technologies,
      ...loc.technologies,
      ...project.features,
      ...loc.features,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export type SupportTopicId = 'bug' | 'feature' | 'desktop' | 'community';

export interface SupportRecommendation {
  topic: SupportTopicId;
  primaryTarget: 'discord' | 'vesper-issues' | 'hyperclick-issues';
  url: string;
}

export function resolveSupportRecommendation(
  topic: SupportTopicId,
  productSlug: 'vesper' | 'hyperclick' | 'animds' | 'diynosk' | 'diynosk-ai',
  urls: {
    discord: string;
    vesperIssues: string;
    hyperclickIssues: string;
    vesperReleases: string;
    hyperclickReleases: string;
  }
): SupportRecommendation {
  if (topic === 'bug' || topic === 'desktop') {
    if (productSlug === 'vesper') {
      return {
        topic,
        primaryTarget: 'vesper-issues',
        url: topic === 'desktop' ? urls.vesperReleases : urls.vesperIssues,
      };
    }
    if (productSlug === 'hyperclick') {
      return {
        topic,
        primaryTarget: 'hyperclick-issues',
        url: topic === 'desktop' ? urls.hyperclickReleases : urls.hyperclickIssues,
      };
    }
  }
  return {
    topic,
    primaryTarget: 'discord',
    url: urls.discord,
  };
}
