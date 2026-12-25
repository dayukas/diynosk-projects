import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 sm:py-32 flex flex-col items-start justify-center">
      <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent-soft mb-4">{t.notFound.kicker}</p>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-ink">
        {t.notFound.title}
      </h1>
      <p className="text-base text-muted leading-relaxed mt-4 max-w-md">{t.notFound.body}</p>
      <div className="flex flex-wrap items-center gap-3 mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.notFound.returnHome}</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center px-6 py-2.5 text-sm font-medium text-ink bg-surface border border-hairline hover:border-accent/60 rounded-full transition-colors"
        >
          {t.notFound.browseProjects}
        </Link>
      </div>
    </div>
  );
};
