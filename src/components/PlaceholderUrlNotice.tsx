import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Link2, X } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';

export const PlaceholderUrlNotice: React.FC = () => {
  const { placeholderProjectModal, closePlaceholderModal } = useProjects();
  const { t, localizeProject } = useLanguage();

  useEffect(() => {
    if (!placeholderProjectModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePlaceholderModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [placeholderProjectModal, closePlaceholderModal]);

  if (!placeholderProjectModal) return null;
  const localized = localizeProject(placeholderProjectModal);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-url-title"
      onClick={closePlaceholderModal}
    >
      <div
        className="w-full max-w-md bg-surface border border-hairline rounded-2xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Link2 className="w-5 h-5 text-accent-soft" />
            <h2 id="placeholder-url-title" className="text-lg font-semibold text-ink">
              {t.placeholderModal.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label={t.placeholderModal.closeAria}
            onClick={closePlaceholderModal}
            className="p-1.5 text-muted hover:text-ink hover:bg-surface-elevated rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-muted leading-relaxed">
          {t.placeholderModal.bodyPrefix}{' '}
          <strong className="text-ink">{localized.name}</strong>{' '}
          {t.placeholderModal.bodySuffix}
        </p>

        <div
          dir="ltr"
          className="px-3.5 py-2.5 bg-obsidian border border-hairline rounded-lg font-mono text-xs text-accent-soft break-all text-left"
        >
          {placeholderProjectModal.projectUrl}
        </div>

        <p className="text-xs text-muted leading-relaxed">
          {t.placeholderModal.hintPrefix}{' '}
          <code dir="ltr" className="text-ink font-mono">
            projectUrl
          </code>{' '}
          {t.placeholderModal.hintMiddle}{' '}
          <code dir="ltr" className="text-ink font-mono">
            src/data/projects.ts
          </code>{' '}
          {t.placeholderModal.hintSuffix}
        </p>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Link
            to={`/projects/${placeholderProjectModal.slug}`}
            onClick={closePlaceholderModal}
            className="px-4 py-2 text-sm font-medium text-ink bg-surface-elevated hover:bg-hairline rounded-lg transition-colors"
          >
            {t.projects.viewDetails}
          </Link>
          <button
            type="button"
            onClick={closePlaceholderModal}
            className="px-5 py-2 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors cursor-pointer"
          >
            {t.placeholderModal.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
};
