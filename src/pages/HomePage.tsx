import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { OfficialProjectCard } from '../components/OfficialProjectCard';
import { HeroShowcase } from '../components/HeroShowcase';
import { Reveal } from '../components/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { PillarMotionArt, PillarKind } from '../components/PillarMotionArt';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { useGitHubReleases } from '../hooks/useGitHubReleases';

const PILLAR_KINDS: PillarKind[] = ['ai', 'software', 'entertainment'];

export const HomePage: React.FC = () => {
  const { projects } = useProjects();
  const { t, lang, localizeProject } = useLanguage();
  const { releases } = useGitHubReleases();
  const spotlightRef = useRef<HTMLDivElement>(null);

  const activeProjects = projects.filter((p) => !p.isUpcoming);
  const featuredProjects = activeProjects.filter((p) => p.featured);
  const showcaseProjects =
    featuredProjects.length >= 3 ? featuredProjects.slice(0, 3) : activeProjects.slice(0, 3);
  const totalDownloads = releases.vesper.totalDownloads + releases.hyperclick.totalDownloads;

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const el = spotlightRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.setProperty('--hx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--hy', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="bg-obsidian">
      {/* Hero Section — Statement Over Real Product Stage */}
      <section
        onPointerMove={handleHeroPointerMove}
        className="relative overflow-hidden border-b border-hairline"
      >
        {/* Subtle animated architectural grid fading smoothly to edges */}
        <div
          aria-hidden="true"
          className="hero-grid-bg hero-grid-animated pointer-events-none absolute"
        />

        {/* Cursor-reactive crimson atmospheric glow */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="hero-spotlight pointer-events-none absolute inset-0"
        />

        {/* Slow-breathing ambient crimson spotlight behind the product stage */}
        <div
          aria-hidden="true"
          className="hero-aura pointer-events-none absolute left-1/2 top-[18%] -translate-x-1/2 w-[1080px] h-[580px] max-w-[145vw] rounded-full dark:bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.26),rgba(208,24,64,0.06)_44%,transparent_72%)] bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.11),rgba(208,24,64,0.03)_44%,transparent_72%)]"
        />

        {/* Architectural horizontal & vertical laser streaks across the hero grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="hero-meteor-h absolute top-[22%] inset-x-0 h-px w-48 bg-gradient-to-r from-transparent via-[#F06078]/70 to-transparent"
            style={{ animationDelay: '0.4s' }}
          />
          <div
            className="hero-meteor-h absolute top-[62%] inset-x-0 h-px w-64 bg-gradient-to-r from-transparent via-[#D01840]/60 to-transparent"
            style={{ animationDelay: '3.6s' }}
          />
          <div
            className="hero-meteor-v hidden lg:block absolute left-[18%] inset-y-0 w-px h-40 bg-gradient-to-b from-transparent via-[#F06078]/55 to-transparent"
            style={{ animationDelay: '1.8s' }}
          />
          <div
            className="hero-meteor-v hidden lg:block absolute right-[18%] inset-y-0 w-px h-40 bg-gradient-to-b from-transparent via-[#D01840]/55 to-transparent"
            style={{ animationDelay: '5.1s' }}
          />
        </div>

        {/* Traveling horizon laser hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
        >
          <div className="hero-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#D01840]/80 to-transparent" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 pt-7 pb-14 lg:pt-8 lg:pb-16">
          {/* Centered Statement Header */}
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <h1
              className="hero-in text-[clamp(2.35rem,4.5vw,3.8rem)] font-bold leading-[1.06] tracking-[-0.032em] text-ink"
              style={{ animationDelay: '40ms' }}
            >
              <span className="block">{t.home.heroHeadlineLead}</span>
              <span className="block mt-1 text-crimson-flow pb-0.5">
                {t.home.heroHeadlineAccent}
              </span>
            </h1>

            <p
              className="hero-in mt-3.5 text-[15px] sm:text-[17px] text-muted leading-relaxed max-w-[60ch] text-balance"
              style={{ animationDelay: '130ms' }}
            >
              {t.home.heroDescription}
            </p>

            {/* Single dominant primary CTA with shimmer flare + quiet secondary link */}
            <div
              className="hero-in mt-5 flex items-center justify-center gap-6"
              style={{ animationDelay: '210ms' }}
            >
              <Link
                to="/projects"
                className="cta-shimmer group inline-flex items-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-[background-color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap shadow-[0_10px_30px_-8px_rgba(208,24,64,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{t.home.exploreCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-1.5 h-11 text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded"
              >
                <span>{t.nav.about}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Interactive Real Product Stage with Ambient Orbital Conic Glow */}
          <div className="hero-in relative mt-8" style={{ animationDelay: '300ms' }}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[26px] opacity-35 dark:opacity-55 blur-2xl overflow-hidden"
            >
              <div className="hero-ring-spin absolute -inset-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(208,24,64,0.45)_60deg,transparent_140deg,rgba(240,96,120,0.35)_220deg,transparent_360deg)]" />
            </div>
            <HeroShowcase projects={activeProjects} />
          </div>

          {/* Grounded 4-Column Ecosystem Summary with Animated Counters */}
          <Reveal immediate delay={360} variant="up">
            <div className="mt-12 pt-8 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
              {t.home.ecosystemStrip.map((item, idx) => {
                const value =
                  idx === 3
                    ? `${releases.vesper.tag} · ${releases.hyperclick.tag}`
                    : item.value;
                return (
                  <div key={idx} className="space-y-1">
                    <p
                      dir={idx === 3 ? 'ltr' : undefined}
                      className={`font-display text-lg sm:text-xl font-bold tracking-tight text-ink tabular-nums ${
                        idx === 3 ? 'text-start' : ''
                      }`}
                    >
                      {idx === 0 ? (
                        <AnimatedNumber value={activeProjects.length} />
                      ) : (
                        value
                      )}
                    </p>
                    <p className="text-xs sm:text-sm text-muted">
                      {idx === 3 && totalDownloads > 0
                        ? lang === 'ar'
                          ? `${item.label} · ${totalDownloads} تحميلات`
                          : `${item.label} · ${totalDownloads} downloads`
                        : item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Smooth Ecosystem Index Ticker */}
      <div
        aria-label={t.home.heroDockLabel}
        className="anim-marquee-wrap overflow-hidden border-b border-hairline bg-surface/40 py-3.5"
      >
        <div className="anim-marquee flex items-center gap-8 whitespace-nowrap w-max">
          {[...activeProjects, ...activeProjects, ...activeProjects].map((proj, i) => {
            const loc = localizeProject(proj);
            const cat = t.categories[proj.category] ?? proj.category;
            return (
              <Link
                key={`${proj.slug}-${i}`}
                to={`/projects/${proj.slug}`}
                className="inline-flex items-center gap-2.5 text-xs text-muted hover:text-ink transition-colors"
              >
                <span className="font-display font-semibold text-ink">{loc.name}</span>
                <span aria-hidden="true" className="text-subtle">·</span>
                <span>{cat}</span>
                {proj.version && (
                  <>
                    <span aria-hidden="true" className="text-subtle">·</span>
                    <span dir="ltr" className="font-mono text-[11px] text-accent-soft tabular-nums">
                      {proj.slug === 'vesper'
                        ? releases.vesper.tag
                        : proj.slug === 'hyperclick'
                          ? releases.hyperclick.tag
                          : proj.version}
                    </span>
                  </>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <Reveal variant="up">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                {t.home.featuredTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted mt-2 max-w-[60ch]">
                {t.home.featuredSubtitle}
              </p>
            </div>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft hover:text-ink transition-colors whitespace-nowrap"
            >
              <span>{t.home.viewAllProjects}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {showcaseProjects[0] && (
            <Reveal variant="scale" delay={60} className="lg:col-span-7">
              <OfficialProjectCard project={showcaseProjects[0]} variant="featured-lead" />
            </Reveal>
          )}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {showcaseProjects.slice(1, 3).map((proj, idx) => (
              <Reveal key={proj.slug} variant="up" delay={140 + idx * 90}>
                <OfficialProjectCard project={proj} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Diynosk — Asymmetric Animated Bento Section */}
      <section className="relative border-y border-hairline bg-surface/45 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
        >
          <div className="hero-beam h-full w-1/4 bg-gradient-to-r from-transparent via-[#F06078]/65 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <Reveal variant="start" className="lg:col-span-5 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                {t.home.aboutTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {t.about.closingTagline}
              </p>
            </Reveal>
            <Reveal variant="up" delay={90} className="lg:col-span-7 space-y-4">
              <p className="text-lg sm:text-xl text-ink leading-relaxed font-medium">
                {t.home.aboutLead}
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[65ch]">
                {t.home.aboutBody}
              </p>
              <div>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft hover:text-ink transition-colors"
                >
                  <span>{t.home.learnMoreAbout}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Asymmetric Bento Pillar Showcase with Custom Motion Graphics */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {t.about.areas.map((area, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-12';
              const kind = PILLAR_KINDS[idx] ?? 'ai';
              return (
                <Reveal
                  key={area.index}
                  variant="up"
                  delay={idx * 90}
                  className={spanClass}
                >
                  <SpotlightCard className="h-full rounded-2xl">
                    <div
                      className={`relative z-10 h-full p-6 sm:p-7 bg-obsidian border border-hairline rounded-2xl flex flex-col justify-between gap-5 ${
                        idx === 2 ? 'md:flex-row md:items-center md:gap-10' : ''
                      }`}
                    >
                      <div className={idx === 2 ? 'md:max-w-md space-y-2' : 'space-y-2'}>
                        <p className="font-mono text-xs text-accent-soft tabular-nums">
                          {area.index}.
                        </p>
                        <h3 className="text-xl font-semibold text-ink">{area.title}</h3>
                        <p className="text-sm text-muted leading-relaxed">{area.body}</p>
                      </div>
                      <div
                        className={`rounded-xl border border-hairline/80 bg-surface/75 px-4 py-2 text-ink ${
                          idx === 2 ? 'md:flex-1 md:max-w-sm' : ''
                        }`}
                      >
                        <PillarMotionArt kind={kind} />
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
