import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export const SiteFooter: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-hairline bg-obsidian">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-hairline">
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              dir="ltr"
              className="inline-block font-display text-lg font-bold tracking-tight text-ink"
            >
              {t.brand.name}
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              {t.brand.tagline}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium text-ink">{t.footer.navigation}</p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-ink transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-ink transition-colors">
                  {t.footer.ourProjects}
                </Link>
              </li>
              <li>
                <Link to="/upcoming" className="hover:text-ink transition-colors">
                  {t.nav.upcoming}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ink transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ink transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>


        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} <span dir="ltr">{t.brand.name}</span>.{' '}
            {t.brand.copyrightSuffix}
          </p>
          <p>{t.brand.footerSummary}</p>
        </div>
      </div>
    </footer>
  );
};
