import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';

export const SiteFooter: React.FC = () => {
  const { projects } = useProjects();
  const { t, localizeProject } = useLanguage();
  const liveProducts = projects.filter((p) => !p.isUpcoming).slice(0, 6);

  return (
    <footer className="relative border-t border-hairline bg-obsidian overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
      >
        <div className="hero-beam h-full w-1/4 bg-gradient-to-r from-transparent via-[#D01840]/60 to-transparent" />
      </div>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-hairline">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              dir="ltr"
              className="inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              <img
                src="/assets/diynosk_logo_transparent.png"
                alt="Diynosk Official Logo"
                className="w-7 h-7 object-contain"
              />
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                {t.brand.name}
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              {t.brand.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium">
              <a
                href={SITE_CONFIG.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent-soft hover:text-ink transition-colors"
              >
                <span>Discord</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted hover:text-ink transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3.5">
            <p className="text-xs font-mono tracking-[0.14em] uppercase text-ink">
              {t.footer.navigation}
            </p>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <Link to="/" className="hover:text-accent-soft transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-accent-soft transition-colors">
                  {t.footer.ourProjects}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent-soft transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent-soft transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Products Quick Links */}
          <div className="md:col-span-4 space-y-3.5">
            <p className="text-xs font-mono tracking-[0.14em] uppercase text-ink">
              {t.footer.productsHeading}
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-muted">
              {liveProducts.map((proj) => {
                const loc = localizeProject(proj);
                return (
                  <li key={proj.slug}>
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="hover:text-accent-soft transition-colors"
                    >
                      {loc.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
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
