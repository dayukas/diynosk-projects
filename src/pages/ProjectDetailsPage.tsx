import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Edit3,
  ExternalLink,
  Play,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { isValidLiveUrl } from '../data/projects';
import { useProjects, SaveProjectPayload } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from '../components/ProjectVisual';
import { AddEditProjectModal } from '../components/AddEditProjectModal';
import { LiveProductPreview, LIVE_WEB_APPS } from '../components/LiveProductPreview';
import {
  formatBytes,
  formatShortDate,
  getAssetExtensionLabel,
  useGitHubRelease,
} from '../hooks/useGitHubReleases';
import { Reveal } from '../components/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { NotFoundPage } from './NotFoundPage';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    projects,
    getProjectBySlug,
    openVisitProject,
    user,
    customProjectSlugs,
    saveProject,
    deleteProject,
  } = useProjects();
  const { t, lang, translateCategory, translateStatus, translateLinkType, localizeProject } =
    useLanguage();

  const [editOpen, setEditOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [livePreviewOpen, setLivePreviewOpen] = useState(false);

  const project = slug ? getProjectBySlug(slug) : undefined;
  const liveRelease = useGitHubRelease(project?.slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const localized = localizeProject(project);
  const displayVersion = liveRelease?.tag ?? project.version;
  const hasLiveWebApp = Boolean(LIVE_WEB_APPS[project.slug]);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = index > 0 ? localizeProject(projects[index - 1]) : null;
  const nextProject =
    index >= 0 && index < projects.length - 1 ? localizeProject(projects[index + 1]) : null;
  const isCustomCloud = customProjectSlugs.has(project.slug);
  const isGithubRelease = project.linkType === 'github-release';
  const hasLiveUrl = !project.isPlaceholderUrl && isValidLiveUrl(project.projectUrl);
  const hasSecondaryUrl =
    project.secondaryUrl && isValidLiveUrl(project.secondaryUrl);
  const isAr = lang === 'ar';

  const handleSave = async (payload: SaveProjectPayload) => {
    await saveProject({ ...payload, slug: project.slug });
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteProject(project.slug);
      navigate('/projects');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.details.backToProjects}</span>
        </Link>

        {user && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-ink bg-surface border border-hairline hover:border-accent rounded-lg transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{t.details.editProject}</span>
            </button>

            {isCustomCloud && !confirmDelete && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 dark:text-red-300 bg-surface border border-hairline hover:border-red-700 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.details.deleteProject}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {confirmDelete && (
        <div className="mb-8 p-4 bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-800/50 rounded-xl flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-red-700 dark:text-red-200">{t.details.confirmDeletePrompt}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={deleting}
              onClick={handleDelete}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-red-700 hover:bg-red-800 rounded-lg cursor-pointer"
            >
              {deleting ? t.details.deleting : t.details.confirmDelete}
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-3.5 py-1.5 text-xs font-medium text-muted hover:text-ink cursor-pointer"
            >
              {t.details.cancel}
            </button>
          </div>
        </div>
      )}

      {/* Header Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-hairline">
        <Reveal immediate variant="up" className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span>{translateCategory(project.category)}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                project.status === 'Live' || project.status === 'Available'
                  ? 'text-accent-soft font-medium'
                  : ''
              }
            >
              {translateStatus(project.status)}
            </span>
            {displayVersion && (
              <>
                <span aria-hidden="true">·</span>
                <span dir="ltr" className="font-mono text-ink/85 tabular-nums">
                  {displayVersion}
                </span>
              </>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink">
            {localized.name}
          </h1>

          <p className="text-lg text-ink/90 leading-relaxed">{localized.overview}</p>

          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {localized.description}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            {hasLiveUrl ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-shimmer inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-[background-color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                {isGithubRelease ? (
                  <Download className="w-4 h-4 shrink-0" />
                ) : (
                  <ExternalLink className="w-4 h-4 shrink-0" />
                )}
                <span>{localized.ctaLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openVisitProject(project)}
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.projects.visitProject}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </button>
            )}

            {hasSecondaryUrl && (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-ink bg-surface border border-hairline hover:border-accent/60 rounded-full transition-colors whitespace-nowrap"
              >
                <span>{localized.secondaryLabel || 'Open Web App'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}

            {hasLiveUrl ? (
              <span className="text-xs text-muted">
                {translateLinkType(project.linkType)}
              </span>
            ) : (
              <span className="text-xs font-mono text-muted">
                {t.details.placeholderUrlTag}
              </span>
            )}
          </div>
        </Reveal>

        <Reveal immediate delay={120} variant="scale" className="lg:col-span-6">
          <figure className="rounded-2xl overflow-hidden border border-hairline bg-black">
            <ProjectVisual
              preset={project.visualPreset}
              imageSrc={project.imageSrc}
              alt={localized.name}
              imageFit={project.imageFit}
              bgClass={project.imageBgClass}
              aspectClass="aspect-[16/10]"
              hoverScale={false}
            />
            {project.isVisualPreview && (
              <figcaption className="px-5 py-2.5 text-xs text-muted border-t border-hairline">
                {t.projects.visualPreviewDisclaimer}
              </figcaption>
            )}
          </figure>
        </Reveal>
      </div>

      {/* Live GitHub Release Direct Downloads (Vesper / HyperClick) */}
      {liveRelease && (
        <section className="py-10 border-b border-hairline">
          <Reveal variant="up">
            <SpotlightCard className="rounded-2xl">
              <div className="relative z-10 p-6 sm:p-8 bg-surface border border-hairline rounded-2xl space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-accent-soft">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {liveRelease.isLiveFetched
                        ? isAr
                          ? 'محدّث مباشرة من GitHub Releases'
                          : 'Live from GitHub Releases'
                        : isAr
                          ? 'أحدث إصدار رسمي على GitHub'
                          : 'Latest GitHub Release'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="text-2xl font-bold tracking-tight text-ink">
                      {isAr ? `الإصدار ${liveRelease.tag}` : `Release ${liveRelease.tag}`}
                    </h2>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {formatShortDate(liveRelease.publishedAt, lang)} ·{' '}
                      {liveRelease.totalDownloads}{' '}
                      {isAr
                        ? 'تحميلات'
                        : liveRelease.totalDownloads === 1
                          ? 'download'
                          : 'downloads'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                  <a
                    href={liveRelease.issuesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted hover:text-ink transition-colors"
                  >
                    <span>{isAr ? 'الإبلاغ عن مشكلة' : 'Report Issue'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                  <a
                    href={liveRelease.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent-soft hover:text-ink transition-colors"
                  >
                    <span>{isAr ? 'كل الإصدارات' : 'All releases'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {liveRelease.assets.map((asset, idx) => {
                  const ext = getAssetExtensionLabel(asset.name);
                  const size = formatBytes(asset.size);
                  const isPrimary = idx === 0;
                  return (
                    <a
                      key={asset.name}
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border transition-colors ${
                        isPrimary
                          ? 'bg-accent hover:bg-accent-hover border-accent text-white'
                          : 'bg-obsidian hover:bg-surface-elevated border-hairline text-ink'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Download className="w-4 h-4 shrink-0" />
                        <div className="min-w-0">
                          <p dir="ltr" className="text-sm font-medium truncate">
                            {asset.name}
                          </p>
                          <p
                            className={`font-mono text-[11px] tabular-nums ${
                              isPrimary ? 'text-white/80' : 'text-muted'
                            }`}
                          >
                            {size} · {ext.toUpperCase()} · {asset.downloadCount}{' '}
                            {isAr ? 'تحميل' : 'dl'}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-80 rtl:-scale-x-100" />
                    </a>
                  );
                })}
              </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      )}

      {/* Optional Embedded Live Web App */}
      {hasLiveWebApp && (
        <section className="py-12 border-b border-hairline space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                {isAr ? 'التجربة المباشرة' : 'Try Live App'}
              </h2>
              <p className="text-sm text-muted mt-1">
                {isAr
                  ? `متصل مباشرة بـ ${LIVE_WEB_APPS[project.slug].hostLabel}`
                  : `Connected directly to ${LIVE_WEB_APPS[project.slug].hostLabel}`}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLivePreviewOpen((v) => !v)}
                className={`inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                  livePreviewOpen
                    ? 'bg-surface border-hairline text-ink hover:bg-surface-elevated'
                    : 'bg-accent hover:bg-accent-hover border-accent text-white'
                }`}
              >
                {livePreviewOpen ? (
                  <>
                    <X className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إغلاق المعاينة' : 'Close Preview'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تشغيل التطبيق هنا' : 'Launch Live Preview'}</span>
                  </>
                )}
              </button>
              <a
                href={LIVE_WEB_APPS[project.slug].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-ink bg-surface border border-hairline hover:border-accent/60 rounded-full transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'فتح بنافذة كاملة' : 'Open Fullscreen'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </a>
            </div>
          </div>

          {livePreviewOpen && (
            <div className="stage-enter h-[640px] rounded-2xl overflow-hidden border border-hairline bg-black shadow-2xl">
              <LiveProductPreview slug={project.slug} />
            </div>
          )}
        </section>
      )}

      {/* Features & Technologies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14 border-b border-hairline">
        <section className="lg:col-span-7 space-y-5">
          <Reveal variant="up">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {t.details.featuresTitle}
            </h2>
          </Reveal>
          <ul className="space-y-3">
            {localized.features.map((feat, idx) => (
              <li key={`${idx}-${feat}`}>
                <Reveal variant="up" delay={idx * 55}>
                  <div className="flex items-start gap-3 p-4 bg-surface border border-hairline rounded-xl text-sm text-ink">
                    <Check className="w-4 h-4 text-accent-soft mt-0.5 shrink-0" />
                    <span className="leading-relaxed">{feat}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <Reveal variant="up" delay={100} className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {t.details.technologiesTitle}
            </h2>
            {localized.technologies.length > 0 ? (
              <ul className="divide-y divide-hairline border-y border-hairline">
                {localized.technologies.map((tech, idx) => (
                  <li key={`${idx}-${tech}`} className="py-3 text-sm text-ink">
                    {tech}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-3 text-sm text-muted border-y border-hairline leading-relaxed">
                {t.details.noTechListed}
              </p>
            )}
          </div>

          <div className="space-y-2 p-5 bg-surface border border-hairline rounded-xl">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-ink">{t.details.directLinkTitle}</p>
              {hasLiveUrl && (
                <span className="text-[11px] text-muted">
                  {translateLinkType(project.linkType)}
                </span>
              )}
            </div>
            {hasLiveUrl ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="block font-mono text-xs text-accent-soft hover:text-ink underline-offset-4 hover:underline break-all text-left"
              >
                {project.projectUrl}
              </a>
            ) : (
              <p dir="ltr" className="font-mono text-xs text-accent-soft break-all text-left">
                {project.projectUrl}
              </p>
            )}
            {project.isPlaceholderUrl && (
              <p className="text-xs text-muted pt-1">
                {t.details.directLinkNotePrefix}{' '}
                <code dir="ltr" className="text-ink">
                  src/data/projects.ts
                </code>{' '}
                {t.details.directLinkNoteSuffix}
              </p>
            )}
          </div>
        </Reveal>
      </div>

      {/* Screenshots / Visuals */}
      {localized.screenshots.length > 0 && (
        <section className="py-14 border-b border-hairline space-y-6">
          <Reveal variant="up">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {project.isVisualPreview ? t.details.screenshotsTitle : t.details.galleryTitle}
            </h2>
          </Reveal>
          <div
            className={
              localized.screenshots.length === 1
                ? 'grid grid-cols-1 max-w-5xl'
                : 'grid grid-cols-1 md:grid-cols-2 gap-6'
            }
          >
            {localized.screenshots.map((shot, idx) => (
              <Reveal key={shot.id} variant="scale" delay={idx * 90}>
                <figure className="bg-surface border border-hairline rounded-2xl overflow-hidden">
                  <ProjectVisual
                    preset={shot.preset}
                    imageSrc={shot.imageSrc}
                    alt={shot.caption}
                    imageFit={shot.imageFit}
                    bgClass={shot.imageBgClass}
                    aspectClass={
                      shot.imageFit === 'contain' ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[16/10]'
                    }
                    hoverScale={false}
                  />
                  <figcaption className="px-5 py-3 text-xs text-muted border-t border-hairline">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label={t.details.adjacentLabel}
        className="pt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
      >
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="flex items-center gap-3 p-4 bg-surface border border-hairline hover:border-accent/60 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-muted rtl:rotate-180" />
            <div>
              <p className="text-xs text-muted">{t.details.previous}</p>
              <p className="text-sm font-medium text-ink">{prevProject.name}</p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="flex items-center justify-end gap-3 p-4 bg-surface border border-hairline hover:border-accent/60 rounded-xl transition-colors text-end"
          >
            <div>
              <p className="text-xs text-muted">{t.details.next}</p>
              <p className="text-sm font-medium text-ink">{nextProject.name}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted rtl:rotate-180" />
          </Link>
        )}
      </nav>

      <AddEditProjectModal
        isOpen={editOpen}
        editingProject={project}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};
