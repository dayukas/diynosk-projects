import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

const LANGUAGE_OPTIONS: { code: Language; short: string; nativeLabel: string }[] = [
  { code: 'en', short: 'EN', nativeLabel: 'English' },
  { code: 'ar', short: 'AR', nativeLabel: 'العربية' },
];

export const LanguageSwitcher: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const current = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) || LANGUAGE_OPTIONS[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.nav.switchLanguage}
        className={`inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-surface border text-xs font-medium transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7381C] ${
          open
            ? 'border-violet-accent text-ink bg-surface-elevated'
            : 'border-hairline text-ink/90 hover:border-hairline-strong hover:bg-surface-elevated'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-muted shrink-0" />
        <span dir="ltr" className="font-mono font-medium tracking-tight">
          {current.short}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-muted transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t.nav.switchLanguage}
          className="absolute end-0 mt-2 w-40 p-1 rounded-xl bg-surface border border-hairline shadow-lg shadow-black/15 dark:shadow-black/50 z-50"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const active = option.code === lang;
            return (
              <button
                key={option.code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLang(option.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-elevated text-violet-soft font-medium'
                    : 'text-ink/85 hover:bg-surface-elevated hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] uppercase text-muted w-5 text-start"
                  >
                    {option.short}
                  </span>
                  <span>{option.nativeLabel}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-violet-soft shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
