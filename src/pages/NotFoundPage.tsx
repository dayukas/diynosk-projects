import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 sm:py-32 flex flex-col items-start justify-center">
      <p className="font-mono text-xs text-violet-soft mb-4">{t.notFound.kicker}</p>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-ink">
        {t.notFound.title}
      </h1>
      <p className="text-base text-muted leading-relaxed mt-4 max-w-md">{t.notFound.body}</p>
      <div className="flex flex-wrap items-center gap-3 mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.notFound.returnHome}</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-ink bg-surface border border-hairline hover:border-hairline-strong rounded-lg transition-colors"
        >
          {t.notFound.browseProjects}
        </Link>
      </div>
    </div>
  );
};
