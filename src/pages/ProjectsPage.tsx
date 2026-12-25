import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { useGitHubReleases } from '../hooks/useGitHubReleases';
import { OfficialProjectCard } from '../components/OfficialProjectCard';
import { Reveal } from '../components/Reveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { SlidingTabs } from '../components/SlidingTabs';
import {
  filterProjectsList,
  matchesProjectFilter,
  ProjectFilterTab,
} from '../utils/catalogFilters';

export const ProjectsPage: React.FC = () => {
  const { projects, loadingCloud, cloudError } = useProjects();
  const { t, lang, translateCategory, translateLinkType, localizeProject } =
    useLanguage();
  const { releases } = useGitHubReleases();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<ProjectFilterTab>('all');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isAr = lang === 'ar';

  const filterTabs: { id: ProjectFilterTab; label: string }[] = [
    { id: 'all', label: isAr ? 'الكل' : 'All' },
    { id: 'web', label: isAr ? 'تطبيقات الويب' : 'Web Apps' },
    { id: 'desktop', label: isAr ? 'سطح المكتب' : 'Desktop' },
    { id: 'entertainment', label: isAr ? 'موسيقى وبث' : 'Music & Streaming' },
    { id: 'ai', label: isAr ? 'ذكاء اصطناعي' : 'AI' },
  ];

  const activeCatalog = useMemo(
    () => projects.filter((p) => !p.isUpcoming),
    [projects]
  );

  const tabCounts = useMemo(() => {
    const counts: Record<ProjectFilterTab, number> = {
      all: activeCatalog.length,
      web: 0,
      desktop: 0,
      entertainment: 0,
      ai: 0,
    };
    for (const proj of activeCatalog) {
      if (matchesProjectFilter(proj, 'web')) counts.web += 1;
      if (matchesProjectFilter(proj, 'desktop')) counts.desktop += 1;
      if (matchesProjectFilter(proj, 'entertainment')) counts.entertainment += 1;
      if (matchesProjectFilter(proj, 'ai')) counts.ai += 1;
    }
    return counts;
  }, [activeCatalog]);

  const filtered = useMemo(
    () =>
      filterProjectsList(projects, activeTab, searchQuery, (p) => {
        const loc = localizeProject(p);
        return {
          name: loc.name,
          categoryLabel: translateCategory(p.category),
          shortDescription: loc.shortDescription,
          linkTypeLabel: translateLinkType(p.linkType),
          features: [...p.features, ...loc.features],
          technologies: loc.technologies,
          version: p.version,
        };
      }),
    [projects, activeTab, searchQuery, localizeProject, translateCategory, translateLinkType]
  );

  // Spotlight hero card + 2x2 grid when showing all 5 unfiltered projects
  const useSpotlightLayout =
    activeTab === 'all' && !searchQuery.trim() && filtered.length === 5;

  return (
    <div className="bg-obsidian">
      {/* Animated Header Stage */}
      <section className="relative overflow-hidden border-b border-hairline">
        <div
          aria-hidden="true"
          className="hero-grid-bg hero-grid-animated pointer-events-none absolute"
        />
        <div
          aria-hidden="true"
          className="hero-aura pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[420px] max-w-[140vw] rounded-full dark:bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.20),transparent_70%)] bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.08),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
        >
          <div className="hero-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#D01840]/75 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-12 lg:pt-18 lg:pb-14 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p
                className="hero-in text-xs font-mono tracking-[0.14em] uppercase text-accent-soft"
                style={{ animationDelay: '30ms' }}
              >
                {t.projects.kicker}
              </p>
              <h1
                className="hero-in text-4xl sm:text-5xl font-bold tracking-tight text-ink"
                style={{ animationDelay: '100ms' }}
              >
                {t.projects.title}
              </h1>
              <p
                className="hero-in text-base text-muted leading-relaxed"
                style={{ animationDelay: '170ms' }}
              >
                {t.projects.subtitle}
              </p>
            </div>

            {/* Live Compact Counters */}
            <div
              className="hero-in flex flex-wrap items-center gap-8 border-t lg:border-t-0 lg:border-s border-hairline pt-5 lg:pt-0 lg:ps-8 shrink-0"
              style={{ animationDelay: '230ms' }}
            >
              <div>
                <p className="font-display text-2xl font-bold text-ink tabular-nums">
                  <AnimatedNumber value={activeCatalog.length} />
                </p>
                <p className="text-xs text-muted">
                  {isAr ? 'منتجات رسمية' : 'Official Products'}
                </p>
              </div>
              <div>
                <p dir="ltr" className="font-display text-2xl font-bold text-ink tabular-nums text-start">
                  {releases.vesper.tag}
                </p>
                <a
                  href={releases.vesper.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-accent-soft hover:text-ink transition-colors"
                >
                  <span>Vesper GitHub</span>
                  <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                </a>
              </div>
              <div>
                <p dir="ltr" className="font-display text-2xl font-bold text-ink tabular-nums text-start">
                  {releases.hyperclick.tag}
                </p>
                <a
                  href={releases.hyperclick.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-accent-soft hover:text-ink transition-colors"
                >
                  <span>HyperClick GitHub</span>
                  <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          </div>

          {/* Filter Toolbar: Animated Sliding Segmented Tabs + Quick Search */}
          <div
            className="hero-in flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2"
            style={{ animationDelay: '290ms' }}
          >
            <SlidingTabs
              value={activeTab}
              onChange={setActiveTab}
              ariaLabel={isAr ? 'تصفية المشاريع' : 'Filter projects'}
              variant="accent"
              deps={[lang]}
              items={filterTabs.map((tab) => ({
                id: tab.id,
                label: tab.label,
                count: tabCounts[tab.id],
              }))}
            />

            <div className="relative w-full md:w-80 shrink-0">
              <Search className="w-4 h-4 text-muted absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                className="w-full ps-10 pe-9 py-2.5 text-sm bg-surface/90 border border-hairline rounded-xl text-ink placeholder:text-subtle focus:outline-none focus:border-accent transition-colors"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.projects.resetFilters}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="hidden sm:inline-block absolute end-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-subtle border border-hairline rounded"
                >
                  /
                </kbd>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        {loadingCloud && projects.length === 0 && (
          <p className="text-xs text-muted pb-6">{t.projects.loadingProjects}</p>
        )}
        {!loadingCloud && cloudError && (
          <p className="text-xs text-muted pb-6">{t.projects.loadError}</p>
        )}

        {/* Gallery Grid */}
        {filtered.length === 0 ? (
          <Reveal immediate variant="scale">
            <div className="py-16 text-center bg-surface border border-hairline rounded-2xl px-6">
              <h2 className="text-xl font-semibold text-ink">{t.projects.emptyTitle}</h2>
              <p className="text-sm text-muted mt-2 mb-5">{t.projects.emptySubtitle}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className="px-5 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-full transition-colors cursor-pointer"
              >
                {t.projects.resetFilters}
              </button>
            </div>
          </Reveal>
        ) : useSpotlightLayout ? (
          <div className="space-y-7">
            <Reveal variant="up" immediate>
              <OfficialProjectCard project={filtered[0]} variant="horizontal" />
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filtered.slice(1).map((project, idx) => (
                <Reveal
                  key={project.slug}
                  variant="up"
                  delay={(idx % 2) * 90}
                  className="h-full"
                >
                  <OfficialProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div
            key={`${activeTab}-${searchQuery}`}
            className="stage-enter grid grid-cols-1 md:grid-cols-2 gap-7"
          >
            {filtered.map((project, idx) => (
              <Reveal
                key={project.slug}
                immediate={idx < 2}
                variant="up"
                delay={(idx % 2) * 80}
                className="h-full"
              >
                <OfficialProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
