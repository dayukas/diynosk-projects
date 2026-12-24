import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, ExternalLink } from 'lucide-react';
import { DiynoskProject, isValidLiveUrl } from '../data/projects';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from './ProjectVisual';

interface OfficialProjectCardProps {
  project: DiynoskProject;
  variant?: 'default' | 'featured-lead';
}

export const OfficialProjectCard: React.FC<OfficialProjectCardProps> = ({
  project,
  variant = 'default',
}) => {
  const { openVisitProject } = useProjects();
  const { t, translateCategory, translateStatus, translateLinkType, localizeProject } =
    useLanguage();
  const localized = localizeProject(project);
  const isLead = variant === 'featured-lead';
  const isGithubRelease = project.linkType === 'github-release';
  const hasLiveUrl = !project.isPlaceholderUrl && isValidLiveUrl(project.projectUrl);
  const featureHighlights = localized.features.slice(0, isLead ? 4 : 3);

  return (
    <article
      className={`group flex flex-col bg-surface border border-hairline hover:border-[#E7381C]/50 rounded-2xl overflow-hidden transition-colors duration-200 ${
        isLead ? 'h-full' : ''
      }`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`block overflow-hidden focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E7381C] ${
          isLead ? 'flex-1 min-h-[260px]' : ''
        }`}
      >
        <ProjectVisual
          preset={project.visualPreset}
          imageSrc={project.imageSrc}
          alt={localized.name}
          imageFit={project.imageFit}
          bgClass={project.imageBgClass}
          aspectClass={isLead ? 'aspect-[4/3] lg:h-full lg:aspect-auto' : 'aspect-[4/3]'}
        />
      </Link>

      <div className="px-6 py-1.5 bg-obsidian/60 border-b border-hairline flex items-center justify-between gap-2 text-[11px] text-subtle">
        <span>
          {project.mediaKind === 'screenshot'
            ? t.projects.officialScreenshotLabel
            : project.mediaKind === 'brand'
            ? t.projects.officialBrandLabel
            : t.projects.visualPreviewLabel}
        </span>
        {!project.isPlaceholderUrl && (
          <span className="text-muted">{translateLinkType(project.linkType)}</span>
        )}
      </div>

      <div className="p-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <span>{translateCategory(project.category)}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              project.status === 'In Development' || project.status === 'Planned'
                ? 'text-violet-soft'
                : 'text-muted'
            }
          >
            {translateStatus(project.status)}
          </span>
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="text-start focus-visible:outline-2 focus-visible:outline-[#E7381C] rounded"
        >
          <h3
            className={`font-semibold tracking-tight text-ink group-hover:text-violet-soft transition-colors ${
              isLead ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {localized.name}
          </h3>
          <p
            className={`text-sm text-muted leading-relaxed mt-2 ${
              isLead ? 'line-clamp-3' : 'line-clamp-2'
            }`}
          >
            {localized.shortDescription}
          </p>
        </Link>

        {featureHighlights.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {featureHighlights.map((feat, idx) => (
              <li
                key={`${idx}-${feat}`}
                className="flex items-start gap-2 text-xs text-muted leading-relaxed"
              >
                <Check className="w-3.5 h-3.5 text-violet-soft mt-0.5 shrink-0" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-4 mt-auto border-t border-hairline flex items-center justify-between gap-3">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-violet-soft transition-colors whitespace-nowrap"
          >
            <span>{t.projects.viewDetails}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>

          {hasLiveUrl ? (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                isGithubRelease
                  ? 'text-white bg-[#E7381C] hover:bg-[#C82C13] border border-[#E7381C]'
                  : 'text-ink bg-surface-elevated hover:bg-[#E7381C] hover:text-white border border-hairline hover:border-[#E7381C]'
              }`}
            >
              {isGithubRelease ? (
                <Download className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{localized.ctaLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openVisitProject(project)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-ink bg-surface-elevated hover:bg-hairline border border-hairline rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.projects.visitProject}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
