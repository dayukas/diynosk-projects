import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { DiynoskProject } from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { LiveProductPreview } from './LiveProductPreview';
import { useGitHubReleases } from '../hooks/useGitHubReleases';
import { SlidingTabs, useSlidingIndicator } from './SlidingTabs';

const INTERACTIVE_SLUGS = new Set([
  'vesper',
  'hyperclick',
  'animds',
  'diynosk',
  'diynosk-ai',
]);

interface HeroShowcaseProps {
  projects: DiynoskProject[];
}

const ROTATE_MS = 6500;

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ projects }) => {
  const { t, dir, localizeProject } = useLanguage();
  const { releases } = useGitHubReleases();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'brand' | 'app'>('app');
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [cycleSeed, setCycleSeed] = useState(0);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabGlider = useSlidingIndicator(tablistRef, projects[activeIndex % Math.max(projects.length, 1)]?.slug, [
    projects.length,
    dir,
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  const safeIndex = projects.length > 0 ? activeIndex % projects.length : 0;
  const activeProject = projects[safeIndex];
  const paused = isHovered || isManuallyPaused || reducedMotion || projects.length <= 1;

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
      setCycleSeed((s) => s + 1);
    }, ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [paused, projects.length, safeIndex, cycleSeed]);

  if (!activeProject) return null;

  const getVersion = (proj: DiynoskProject) => {
    if (proj.slug === 'vesper') return releases.vesper.tag;
    if (proj.slug === 'hyperclick') return releases.hyperclick.tag;
    return proj.version;
  };

  const localized = localizeProject(activeProject);
  const liveVersion = getVersion(activeProject);
  const primaryShot = activeProject.screenshots[0];
  const hasInteractive = INTERACTIVE_SLUGS.has(activeProject.slug);
  const hasAppShot = Boolean(primaryShot?.imageSrc && !primaryShot.isVisualPreview);
  const hasCover = Boolean(activeProject.imageSrc);

  const effectiveMode: 'brand' | 'app' =
    viewMode === 'app' && (hasInteractive || hasAppShot)
      ? 'app'
      : hasCover
        ? 'brand'
        : hasInteractive || hasAppShot
          ? 'app'
          : 'brand';

  const handlePreviewInteract = () => {
    setIsManuallyPaused(true);
  };

  const mainSrc =
    effectiveMode === 'app' ? primaryShot?.imageSrc : activeProject.imageSrc;
  const mainFit =
    effectiveMode === 'app'
      ? primaryShot?.imageFit ?? 'cover'
      : activeProject.imageFit ?? 'cover';
  const mainBg =
    effectiveMode === 'app'
      ? primaryShot?.imageBgClass ?? 'bg-[#070709]'
      : activeProject.imageBgClass ?? 'bg-black';
  const mainAlt =
    effectiveMode === 'app'
      ? localized.screenshots[0]?.caption ?? `${localized.name} live interface`
      : `${localized.name} official cover`;

  const sideMode: 'brand' | 'app' = effectiveMode === 'app' ? 'brand' : 'app';
  const sideSrc =
    sideMode === 'app' ? primaryShot?.imageSrc : activeProject.imageSrc;
  const sideFit =
    sideMode === 'app'
      ? primaryShot?.imageFit ?? 'cover'
      : activeProject.imageFit ?? 'cover';
  const sideBg =
    sideMode === 'app'
      ? primaryShot?.imageBgClass ?? 'bg-[#070709]'
      : activeProject.imageBgClass ?? 'bg-black';

  const selectIndex = (idx: number) => {
    setActiveIndex(idx);
    setCycleSeed((s) => s + 1);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const forwardKey = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backKey = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === forwardKey) {
      e.preventDefault();
      selectIndex((idx + 1) % projects.length);
    } else if (e.key === backKey) {
      e.preventDefault();
      selectIndex((idx - 1 + projects.length) % projects.length);
    }
  };

  const markFailed = (src?: string) => {
    if (!src) return;
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  const categoryLabel = t.categories[activeProject.category] ?? activeProject.category;
  const statusLabel = t.statuses[activeProject.status] ?? activeProject.status;

  return (
    <div
      className="relative rounded-2xl border border-hairline bg-surface/85 dark:bg-[#060608]/90 backdrop-blur-md overflow-hidden shadow-[0_24px_80px_-24px_rgba(0,0,0,0.45)] dark:shadow-[0_32px_96px_-28px_rgba(208,24,64,0.22)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHovered(false);
        }
      }}
    >
      {/* Subtle traveling hairline light beam along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden z-20"
      >
        <div className="hero-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#F06078]/85 to-transparent" />
      </div>

      {/* Stage Control Bar: Interactive 5-Product Switcher + View Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center justify-between gap-0 sm:gap-2 border-b border-hairline px-3 sm:px-4 bg-obsidian/45 dark:bg-black/55">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label={t.home.heroDockLabel}
          className="relative flex flex-wrap sm:flex-nowrap items-center gap-x-1 gap-y-0.5 sm:overflow-x-auto no-scrollbar min-w-0 sm:flex-1 border-b border-hairline/70 sm:border-b-0 py-1.5 sm:py-1.5"
        >
          {tabGlider.ready && (
            <span
              aria-hidden="true"
              style={{
                left: 0,
                top: 0,
                width: `${tabGlider.width}px`,
                height: `${tabGlider.height}px`,
                transform: `translate3d(${tabGlider.x}px, ${tabGlider.y}px, 0)`,
                transition:
                  'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), width 280ms cubic-bezier(0.16, 1, 0.3, 1), height 280ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="pointer-events-none absolute rounded-lg bg-surface dark:bg-white/[0.08] border border-hairline-strong/80 shadow-xs"
            />
          )}
          {projects.map((proj, idx) => {
            const loc = localizeProject(proj);
            const projVersion = getVersion(proj);
            const active = idx === safeIndex;
            return (
              <button
                key={proj.slug}
                type="button"
                role="tab"
                data-tab-active={active ? 'true' : undefined}
                aria-selected={active}
                aria-controls={`hero-stage-panel-${proj.slug}`}
                onClick={() => selectIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative z-10 h-9 sm:h-9 px-3 sm:px-3.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span>{loc.name}</span>
                  {projVersion && (
                    <span className="hidden xl:inline font-mono text-[10px] text-subtle tabular-nums">
                      {projVersion}
                    </span>
                  )}
                </span>
                {/* Active hairline + synchronized auto-advance progress sweep */}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-0 h-[2px] bg-hairline-strong/35 rounded-full overflow-hidden"
                  >
                    {reducedMotion ? (
                      <span className="block h-full w-full bg-accent" />
                    ) : (
                      <span
                        key={`${proj.slug}-${cycleSeed}`}
                        className={`block h-full w-full bg-gradient-to-r from-[#B01235] via-[#D01840] to-[#F06078] stage-progress ${
                          paused ? 'is-paused' : ''
                        }`}
                      />
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Controls: Live UI / Cover Sliding Toggle + Step Controls + Pause */}
        <div className="flex items-center justify-between sm:justify-end gap-1.5 shrink-0 py-1.5">
          {(hasInteractive || hasAppShot) && hasCover && (
            <SlidingTabs
              value={effectiveMode}
              onChange={(mode) => setViewMode(mode)}
              ariaLabel={t.home.stageSwapHint}
              variant="surface"
              size="sm"
              deps={[dir]}
              items={[
                { id: 'app', label: t.home.stageAppLabel },
                { id: 'brand', label: t.home.stageBrandLabel },
              ]}
            />
          )}

          {projects.length > 1 && (
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                aria-label={dir === 'rtl' ? 'Next showcase item' : 'Previous showcase item'}
                onClick={() => selectIndex((safeIndex - 1 + projects.length) % projects.length)}
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-hairline text-muted hover:text-ink hover:bg-surface-elevated transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label={dir === 'rtl' ? 'Previous showcase item' : 'Next showcase item'}
                onClick={() => selectIndex((safeIndex + 1) % projects.length)}
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-hairline text-muted hover:text-ink hover:bg-surface-elevated transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
          )}

          {!reducedMotion && (
            <button
              type="button"
              aria-label={isManuallyPaused ? t.home.stagePlayAria : t.home.stagePauseAria}
              onClick={() => setIsManuallyPaused((p) => !p)}
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-hairline text-muted hover:text-ink hover:bg-surface-elevated transition-colors cursor-pointer"
            >
              {isManuallyPaused ? (
                <Play className="w-3 h-3" />
              ) : (
                <Pause className="w-3 h-3" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Stage Body */}
      <div
        id={`hero-stage-panel-${activeProject.slug}`}
        role="tabpanel"
        key={`${activeProject.slug}-${effectiveMode}`}
        className="stage-enter grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Dominant Real Product Visual / Embedded Live App */}
        <div
          className={`lg:col-span-9 relative overflow-hidden border-b lg:border-b-0 lg:border-e border-hairline ${
            effectiveMode === 'app' && hasInteractive
              ? activeProject.slug === 'hyperclick'
                ? 'min-h-[420px] lg:h-[560px] bg-[#060609]'
                : 'h-[470px] lg:h-[560px] bg-black'
              : `aspect-[16/10] lg:aspect-auto lg:h-[560px] ${
                  effectiveMode === 'app' && mainFit === 'contain' ? mainBg : 'bg-black'
                }`
          }`}
        >
          {effectiveMode === 'app' && hasInteractive ? (
            <LiveProductPreview
              slug={activeProject.slug}
              onInteract={handlePreviewInteract}
            />
          ) : mainSrc && !failedSrcs[mainSrc] ? (
            <img
              src={mainSrc}
              alt={mainAlt}
              referrerPolicy="no-referrer"
              onError={() => markFailed(mainSrc)}
              className={`w-full h-full transition-transform duration-700 ease-out hover:scale-[1.015] ${
                effectiveMode === 'app'
                  ? mainFit === 'contain'
                    ? 'object-contain p-4'
                    : 'object-contain bg-black'
                  : mainFit === 'contain'
                    ? 'object-contain p-4'
                    : 'object-cover object-center'
              }`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-sm font-mono text-muted">
              {localized.name}
            </div>
          )}
        </div>

        {/* Right Editorial Rail: Flush 16:10 Cover/UI + Info + Actions */}
        <div className="lg:col-span-3 flex flex-col lg:h-[560px] bg-surface dark:bg-[#08080B]">
          {/* Desktop complementary preview (edge-to-edge exact 16:10 ratio, click to swap) */}
          {sideSrc && !failedSrcs[sideSrc] && (
            <button
              type="button"
              onClick={() => setViewMode(sideMode)}
              title={t.home.stageSwapHint}
              className={`group hidden lg:block relative w-full aspect-[16/10] shrink-0 overflow-hidden border-b border-hairline cursor-pointer ${
                sideMode === 'brand' ? 'bg-black' : sideBg
              }`}
            >
              <img
                src={sideSrc}
                alt={
                  sideMode === 'brand'
                    ? `${localized.name} official cover`
                    : `${localized.name} live interface`
                }
                referrerPolicy="no-referrer"
                onError={() => markFailed(sideSrc)}
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  sideFit === 'contain' ? 'object-contain p-2' : 'object-cover object-center'
                }`}
              />
              <span className="absolute bottom-2.5 end-2.5 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] font-mono text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                {sideMode === 'brand' ? t.home.stageBrandLabel : t.home.stageAppLabel}
              </span>
            </button>
          )}

          <div key={activeProject.slug} className="rail-swap flex-1 min-h-0 flex flex-col justify-between px-5 py-4">
            <div className="space-y-1.5 text-start min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.05em] text-muted uppercase min-w-0">
                <span className="truncate">{categoryLabel}</span>
                <span aria-hidden="true" className="shrink-0 text-subtle">
                  ·
                </span>
                <span className="shrink-0 text-accent-soft">{statusLabel}</span>
                {liveVersion && (
                  <>
                    <span aria-hidden="true" className="shrink-0 text-subtle">
                      ·
                    </span>
                    <span dir="ltr" className="shrink-0 tabular-nums">
                      {liveVersion}
                    </span>
                  </>
                )}
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                {localized.name}
              </h2>

              <p className="text-[13px] text-muted leading-relaxed line-clamp-3">
                {localized.shortDescription}
              </p>
            </div>

            <div className="pt-3.5 mt-4 lg:mt-0 flex flex-wrap items-center gap-4 border-t border-hairline">
              <Link
                to={`/projects/${activeProject.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent-soft transition-colors whitespace-nowrap"
              >
                <span>{t.home.stageViewDetails}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>

              {!activeProject.isPlaceholderUrl && (
                <a
                  href={activeProject.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap"
                >
                  <span>{localized.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
