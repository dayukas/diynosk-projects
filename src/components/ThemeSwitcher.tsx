import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

export const ThemeSwitcher: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const label = isDark ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="group relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-hairline text-muted hover:text-ink hover:border-hairline-strong hover:bg-surface-elevated transition-all duration-200 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7381C]"
    >
      <Sun
        className={`w-4 h-4 transition-all duration-200 ${
          isDark
            ? 'scale-100 rotate-0 opacity-100 text-ink/85 group-hover:text-violet-soft'
            : 'scale-0 -rotate-90 opacity-0 absolute'
        }`}
      />
      <Moon
        className={`w-4 h-4 transition-all duration-200 ${
          isDark
            ? 'scale-0 rotate-90 opacity-0 absolute'
            : 'scale-100 rotate-0 opacity-100 text-ink/85 group-hover:text-violet-soft'
        }`}
      />
    </button>
  );
};
