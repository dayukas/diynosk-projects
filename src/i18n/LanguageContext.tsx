import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DiynoskProject,
  ProjectCategory,
  ProjectLinkType,
  ProjectStatus,
  ProjectVisualPreset,
} from '../data/projects';
import {
  ARABIC_PROJECT_TRANSLATIONS,
  Language,
  TranslationDictionary,
  TRANSLATIONS,
} from './translations';

const STORAGE_KEY = 'diynosk_lang';

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'en';
}

interface LanguageContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: TranslationDictionary;
  translateCategory: (cat: ProjectCategory) => string;
  translateStatus: (status: ProjectStatus) => string;
  translateLinkType: (linkType: ProjectLinkType) => string;
  translateVisualLabel: (preset: ProjectVisualPreset) => string;
  localizeProject: (project: DiynoskProject) => DiynoskProject;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(readStoredLanguage);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, dir, t.metaTitle]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const translateCategory = useCallback(
    (cat: ProjectCategory) => t.categories[cat] || cat,
    [t]
  );

  const translateStatus = useCallback(
    (status: ProjectStatus) => t.statuses[status] || status,
    [t]
  );

  const translateLinkType = useCallback(
    (linkType: ProjectLinkType) => t.linkTypes[linkType] || linkType,
    [t]
  );

  const translateVisualLabel = useCallback(
    (preset: ProjectVisualPreset) => t.visualPresets[preset] || preset,
    [t]
  );

  const localizeProject = useCallback(
    (project: DiynoskProject): DiynoskProject => {
      if (lang !== 'ar') return project;
      const ar = ARABIC_PROJECT_TRANSLATIONS[project.slug];
      if (!ar) return project;
      return {
        ...project,
        name: ar.name,
        shortDescription: ar.shortDescription,
        overview: ar.overview,
        description: ar.description,
        features: ar.features,
        technologies: ar.technologies,
        ctaLabel: ar.ctaLabel || project.ctaLabel,
        secondaryLabel: ar.secondaryLabel || project.secondaryLabel,
        isVisualPreview: project.isVisualPreview,
        linkType: project.linkType,
        screenshots: project.screenshots.map((shot) => ({
          ...shot,
          caption: ar.screenshotCaptions[shot.id] || shot.caption,
          isVisualPreview: shot.isVisualPreview,
        })),
      };
    },
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      isRtl,
      setLang,
      toggleLang,
      t,
      translateCategory,
      translateStatus,
      translateLinkType,
      translateVisualLabel,
      localizeProject,
    }),
    [
      lang,
      dir,
      isRtl,
      setLang,
      toggleLang,
      t,
      translateCategory,
      translateStatus,
      translateLinkType,
      translateVisualLabel,
      localizeProject,
    ]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
