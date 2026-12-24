import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useProjects } from '../context/ProjectsContext';
import { useLanguage } from '../i18n/LanguageContext';
import { OfficialProjectCard } from '../components/OfficialProjectCard';
import { Reveal } from '../components/Reveal';

export const HomePage: React.FC = () => {
  const { projects } = useProjects();
  const { t } = useLanguage();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroParallaxY, setHeroParallaxY] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const clamped = Math.min(48, Math.max(0, window.scrollY * 0.08));
      setHeroParallaxY(clamped);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeProjects = projects.filter((p) => !p.isUpcoming);
  const featuredProjects = activeProjects.filter((p) => p.featured);
  const showcaseProjects =
    featuredProjects.length >= 3 ? featuredProjects.slice(0, 3) : activeProjects.slice(0, 3);
  const upcomingProjects = projects.filter((p) => p.isUpcoming).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <Reveal immediate delay={40} variant="up">
              <p dir="ltr" className="text-xs font-mono tracking-wide text-violet-soft self-start">
                {t.brand.name}
              </p>
            </Reveal>
            <Reveal immediate delay={110} variant="up">
              <h1 className="text-[clamp(2.35rem,4.8vw,4.1rem)] font-bold leading-[1.1] tracking-tight text-ink">
                {t.home.heroHeadline}
              </h1>
            </Reveal>
            <Reveal immediate delay={180} variant="up">
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[50ch]">
                {t.home.heroDescription}
              </p>
            </Reveal>
            <Reveal immediate delay={250} variant="up">
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7381C]"
                >
                  <span>{t.home.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <Link
                  to="/upcoming"
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-ink bg-surface border border-hairline hover:border-hairline-strong rounded-lg transition-colors whitespace-nowrap"
                >
                  {t.home.upcomingCta}
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal immediate delay={140} variant="scale" duration={800} className="h-full">
              <div className="w-full h-full min-h-[280px] aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden border border-hairline bg-surface-elevated">
                {heroImgFailed ? (
                  <div className="w-full h-full flex items-center justify-center p-8 text-sm font-mono text-muted">
                    {t.brand.name}
                  </div>
                ) : (
                  <img
                    src={SITE_CONFIG.heroImage}
                    alt={t.home.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    style={{
                      transform: `translate3d(0, ${heroParallaxY}px, 0) scale(1.06)`,
                    }}
                    className="w-full h-full object-cover will-change-transform"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-hairline">
        <Reveal variant="up">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                {t.home.featuredTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted mt-2">
                {t.home.featuredSubtitle}
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-soft hover:text-ink transition-colors whitespace-nowrap"
            >
              <span>{t.home.viewAllProjects}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {showcaseProjects[0] && (
            <Reveal variant="scale" delay={80} className="lg:col-span-7 h-full">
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

      {/* Short About Diynosk */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="start" className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              {t.home.aboutTitle}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={110} className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg text-ink leading-relaxed">
              {t.home.aboutLead}
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-[65ch]">
              {t.home.aboutBody}
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-soft hover:text-ink transition-colors"
              >
                <span>{t.home.learnMoreAbout}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Upcoming Projects Highlight */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-hairline">
        <Reveal variant="up">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                {t.home.upcomingTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted mt-2">
                {t.home.upcomingSubtitle}
              </p>
            </div>
            <Link
              to="/upcoming"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-soft hover:text-ink transition-colors whitespace-nowrap"
            >
              <span>{t.home.exploreUpcoming}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingProjects.map((proj, idx) => (
            <Reveal key={proj.slug} variant="up" delay={idx * 85} className="h-full">
              <OfficialProjectCard project={proj} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
