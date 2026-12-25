import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';
import { ScrollProgressBar } from './ScrollProgressBar';
import { useSlidingIndicator } from './SlidingTabs';

export const SiteHeader: React.FC = () => {
  const { t, lang } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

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

  const activeNavKey =
    pathname === '/'
      ? '/'
      : pathname.startsWith('/projects')
        ? '/projects'
        : pathname.startsWith('/about')
          ? '/about'
          : pathname.startsWith('/contact')
            ? '/contact'
            : null;

  const navIndicator = useSlidingIndicator(navRef, activeNavKey, [lang]);

  const isHome = pathname === '/';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-obsidian/82 backdrop-blur-xl border-hairline'
          : 'bg-obsidian/70 backdrop-blur-md border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Clean Single-Word Brand Lockup */}
        <Link
          to="/"
          dir="ltr"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-lg py-1"
        >
          <img
            src="/assets/diynosk_logo_transparent.png"
            alt="Diynosk"
            className="w-7 h-7 object-contain drop-shadow-[0_2px_10px_rgba(208,24,64,0.38)] transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-[15px] font-bold tracking-[0.04em] text-ink">
            DIYNOSK
          </span>
        </Link>

        {/* Zone 2: Quiet Unboxed Navigation Links with Smooth Sliding Active Indicator */}
        <nav
          ref={navRef}
          aria-label={t.nav.primaryLabel}
          className="relative hidden md:flex items-center gap-8"
        >
          {navIndicator.ready && (
            <span
              aria-hidden="true"
              style={{
                left: 0,
                bottom: -1,
                width: `${navIndicator.width}px`,
                transform: `translate3d(${navIndicator.x}px, 0, 0)`,
                transition:
                  'transform 280ms cubic-bezier(0.16, 1, 0.3, 1), width 260ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="pointer-events-none absolute h-[2px] rounded-full bg-gradient-to-r from-[#D01840] via-[#F06078] to-[#D01840]"
            />
          )}
          {navItems.map((item) => {
            const isTabActive = activeNavKey === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                data-tab-active={isTabActive ? 'true' : undefined}
                className={({ isActive }) =>
                  `relative py-1.5 text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded ${
                    isActive || isTabActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Minimal Utility Controls (no competing crimson pill on homepage) */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>

          {!isHome && (
            <>
              <span
                aria-hidden="true"
                className="hidden sm:block h-4 w-px bg-hairline mx-1"
              />
              <Link
                to="/projects"
                className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-medium text-ink bg-surface/80 hover:bg-surface-elevated border border-hairline hover:border-hairline-strong rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{t.nav.exploreProjects}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-muted rtl:-scale-x-100" />
              </Link>
            </>
          )}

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
          className="md:hidden border-t border-hairline bg-obsidian/98 backdrop-blur-xl px-6 py-4 flex flex-col gap-1.5"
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
                    ? 'text-accent-soft bg-surface border border-hairline'
                    : 'text-muted hover:text-ink hover:bg-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/projects"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 h-10 px-4 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors"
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
