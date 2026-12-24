import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { OfficialProjectCard } from '../components/OfficialProjectCard';
import { Reveal } from '../components/Reveal';

export const ProjectsPage: React.FC = () => {
  const { projects, user, loadingCloud, cloudError, saveProject } = useProjects();
  const { t, translateCategory, translateLinkType, localizeProject } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (p.isUpcoming) return false;
      if (q) {
        const loc = localizeProject(p);
        const hay = [
          p.name,
          loc.name,
          p.category,
          translateCategory(p.category),
          p.shortDescription,
          loc.shortDescription,
          translateLinkType(p.linkType),
          ...p.features,
          ...loc.features,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, searchQuery, localizeProject, translateCategory, translateLinkType]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
      <Reveal immediate variant="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-violet-soft mb-3">{t.projects.kicker}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              {t.projects.title}
            </h1>
            <p className="text-base text-muted leading-relaxed mt-3">
              {t.projects.subtitle}
            </p>
          </div>


        </div>
      </Reveal>

      {/* Search */}
      <Reveal immediate delay={90} variant="up">
        <div className="pb-8 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 text-sm bg-surface border border-hairline rounded-lg text-ink placeholder:text-subtle focus:outline-none focus:border-[#E7381C]"
            />
          </div>

          {loadingCloud && (
            <p className="text-xs text-muted">{t.projects.loadingProjects}</p>
          )}
          {!loadingCloud && cloudError && (
            <p className="text-xs text-muted">{t.projects.loadError}</p>
          )}
        </div>
      </Reveal>

      {/* Gallery Grid */}
      <div className="pt-10">
        {filtered.length === 0 ? (
          <Reveal variant="scale">
            <div className="py-16 text-center bg-surface border border-hairline rounded-2xl px-6">
              <h2 className="text-xl font-semibold text-ink">{t.projects.emptyTitle}</h2>
              <p className="text-sm text-muted mt-2 mb-5">{t.projects.emptySubtitle}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 text-sm font-medium text-ink bg-surface-elevated border border-hairline hover:border-hairline-strong rounded-lg transition-colors cursor-pointer"
              >
                {t.projects.resetFilters}
              </button>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} variant="up" delay={(idx % 3) * 80} className="h-full">
                <OfficialProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
