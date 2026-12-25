import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, ExternalLink } from 'lucide-react';
import { DiynoskProject, isValidLiveUrl } from '../data/projects';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from './ProjectVisual';
import { SpotlightCard } from './SpotlightCard';
import { useGitHubRelease } from '../hooks/useGitHubReleases';

interface OfficialProjectCardProps {
  project: DiynoskProject;
  variant?: 'default' | 'featured-lead' | 'horizontal';
}

export const OfficialProjectCard: React.FC<OfficialProjectCardProps> = ({
  project,
  variant = 'default',
}) => {
  const { openVisitProject } = useProjects();
  const { t, translateCategory, translateStatus, localizeProject } = useLanguage();
  const liveRelease = useGitHubRelease(project.slug);
  const localized = localizeProject(project);
  const displayVersion = liveRelease?.tag ?? project.version;
  const isLead = variant === 'featured-lead';
  const isHorizontal = variant === 'horizontal';
  const isGithubRelease = project.linkType === 'github-release';
  const hasLiveUrl = !project.isPlaceholderUrl && isValidLiveUrl(project.projectUrl);
  const hasSecondaryUrl =
    project.secondaryUrl && isValidLiveUrl(project.secondaryUrl);
  const featureHighlights = localized.features.slice(
    0,
    isHorizontal ? 4 : isLead ? 4 : 3
  );
  const isActiveLive = project.status === 'Live' || project.status === 'Available';

  return (
    <SpotlightCard className="h-full rounded-2xl">
      <article
        className={`group relative z-10 h-full bg-surface border border-hairline hover:border-accent/55 rounded-2xl overflow-hidden transition-[border-color,transform] duration-300 ease-out hover:-translate-y-0.5 ${
          isHorizontal ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
        }`}
      >
      <Link
        to={`/projects/${project.slug}`}
        className={`block overflow-hidden bg-black focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent ${
          isHorizontal ? 'lg:col-span-7 flex items-center' : ''
        }`}
      >
        <ProjectVisual
          preset={project.visualPreset}
          imageSrc={project.imageSrc}
          alt={localized.name}
          imageFit={project.imageFit}
          bgClass={project.imageBgClass}
          aspectClass="aspect-[16/10]"
        />
      </Link>

      <div
        className={`flex-1 p-6 flex flex-col gap-3 ${
          isHorizontal
            ? 'lg:col-span-5 sm:p-8 sm:gap-4 justify-center border-t lg:border-t-0 lg:border-s border-hairline'
            : isLead
            ? 'sm:p-8 sm:gap-4'
            : ''
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <span>{translateCategory(project.category)}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            {isActiveLive && (
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-accent-soft"
              />
            )}
            <span className={isActiveLive ? 'text-accent-soft font-medium' : 'text-muted'}>
              {translateStatus(project.status)}
            </span>
          </span>
          {displayVersion && (
            <>
              <span aria-hidden="true">·</span>
              <span dir="ltr" className="font-mono text-[11px] text-ink/80 tabular-nums">
                {displayVersion}
              </span>
            </>
          )}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="text-start focus-visible:outline-2 focus-visible:outline-accent rounded"
        >
          <h3
            className={`font-semibold tracking-tight text-ink group-hover:text-accent-soft transition-colors ${
              isHorizontal || isLead ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {localized.name}
          </h3>
          <p
            className={`text-sm text-muted leading-relaxed mt-2 ${
              isHorizontal || isLead ? 'sm:text-base line-clamp-3' : 'line-clamp-2'
            }`}
          >
            {localized.shortDescription}
          </p>
          {isLead && localized.overview && localized.overview !== localized.shortDescription && (
            <p className="text-sm text-muted/85 leading-relaxed mt-3 max-w-[62ch]">
              {localized.overview}
            </p>
          )}
        </Link>

        {localized.technologies.length > 0 && (
          <p
            dir="ltr"
            className="text-[11px] font-mono tracking-wide text-subtle"
          >
            {localized.technologies.join(' · ')}
          </p>
        )}

        {featureHighlights.length > 0 && (
          <ul
            className={`pt-1 ${
              isLead ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-1.5'
            }`}
          >
            {featureHighlights.map((feat, idx) => (
              <li
                key={`${idx}-${feat}`}
                className="flex items-start gap-2 text-xs text-muted leading-relaxed"
              >
                <Check className="w-3.5 h-3.5 text-accent-soft mt-0.5 shrink-0" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-4 mt-auto border-t border-hairline flex flex-wrap items-center justify-between gap-2.5">
          <Link
            to={`/projects/${project.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent-soft transition-colors whitespace-nowrap"
          >
            <span>{t.projects.viewDetails}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {hasSecondaryUrl && (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-ink bg-surface-elevated hover:border-accent/60 border border-hairline rounded-full transition-colors whitespace-nowrap"
              >
                <span>{localized.secondaryLabel || 'Web App'}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            )}

            {hasLiveUrl ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                  isGithubRelease
                    ? 'text-white bg-accent hover:bg-accent-hover border border-accent'
                    : 'text-ink bg-surface-elevated hover:bg-accent hover:text-white border border-hairline hover:border-accent'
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
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium text-ink bg-surface-elevated hover:bg-hairline border border-hairline rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.projects.visitProject}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
      </article>
    </SpotlightCard>
  );
};
