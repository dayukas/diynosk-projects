import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';
import { ScrollProgressBar } from './ScrollProgressBar';

export const SiteHeader: React.FC = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.projects, to: '/projects' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-obsidian/80 backdrop-blur-xl border-hairline shadow-[0_8px_30px_-18px_rgba(0,0,0,0.45)] dark:shadow-[0_10px_36px_-18px_rgba(0,0,0,0.85)]'
          : 'bg-obsidian/95 backdrop-blur-md border-hairline/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo Lockup without background */}
        <Link
          to="/"
          dir="ltr"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7381C] rounded-lg py-1"
        >
          <img
            src="/assets/diynosk_logo_transparent.png"
            alt="Diynosk Official Logo"
            className="w-8 h-8 object-contain drop-shadow-[0_2px_8px_rgba(231,56,28,0.35)] transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-base font-bold tracking-tight text-ink">
              DIYNOSK
            </span>
            <span className="hidden sm:inline font-mono text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
              OFFICIAL
            </span>
          </span>
        </Link>

        {/* Zone 2: Precision Centered Nav Links */}
        <nav
          aria-label={t.nav.primaryLabel}
          className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-surface/60 border border-hairline/70"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7381C] ${
                  isActive
                    ? 'text-ink bg-surface-elevated shadow-xs'
                    : 'text-muted hover:text-ink hover:bg-surface-elevated/60'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-[#E7381C] transition-all duration-200 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Cohesive Utility Controls + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:block h-5 w-px bg-hairline mx-0.5"
          />

          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] rounded-lg shadow-[0_6px_18px_-8px_rgba(231,56,28,0.8)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7381C]"
          >
            <span>{t.nav.exploreProjects}</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-90 shrink-0 rtl:-scale-x-100" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 text-ink bg-surface border border-hairline hover:bg-surface-elevated rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label={t.nav.mobileLabel}
          className="md:hidden border-t border-hairline bg-obsidian/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-1.5 shadow-lg"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-ink bg-surface-elevated border border-hairline'
                    : 'text-muted hover:text-ink hover:bg-surface-elevated/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/projects"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 h-10 px-4 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] rounded-lg transition-colors"
          >
            <span>{t.nav.exploreProjects}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 rtl:-scale-x-100" />
          </Link>
        </nav>
      )}

      <ScrollProgressBar />
    </header>
  );
};
