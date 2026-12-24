import React from 'react';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { OfficialProjectCard } from '../components/OfficialProjectCard';
import { Reveal } from '../components/Reveal';

export const UpcomingPage: React.FC = () => {
  const { projects, loadingCloud, cloudError } = useProjects();
  const { t } = useLanguage();

  const upcomingProjects = projects.filter((p) => p.isUpcoming);

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
      <Reveal immediate variant="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-violet-soft mb-3">{t.upcoming.kicker}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              {t.upcoming.title}
            </h1>
            <p className="text-base text-muted leading-relaxed mt-3">
              {t.upcoming.subtitle}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="pt-12">
        {loadingCloud && (
          <p className="text-xs text-muted mb-4">{t.projects.loadingProjects}</p>
        )}
        {!loadingCloud && cloudError && (
          <p className="text-xs text-muted mb-4">{t.projects.loadError}</p>
        )}
        {upcomingProjects.length === 0 ? (
          <Reveal variant="scale">
            <div className="py-16 text-center bg-surface border border-hairline rounded-2xl px-6">
              <h2 className="text-xl font-semibold text-ink">{t.upcoming.emptyTitle}</h2>
              <p className="text-sm text-muted mt-2">{t.upcoming.emptySubtitle}</p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingProjects.map((project, idx) => (
              <Reveal key={project.slug} variant="up" delay={(idx % 3) * 85} className="h-full">
                <OfficialProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
