import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useProjects } from '../context/ProjectsContext';
import { useGitHubReleases } from '../hooks/useGitHubReleases';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { PillarMotionArt, PillarKind } from '../components/PillarMotionArt';
import { AnimatedNumber } from '../components/AnimatedNumber';

const PILLAR_KINDS: PillarKind[] = ['ai', 'software', 'entertainment'];

export const AboutPage: React.FC = () => {
  const { projects } = useProjects();
  const { releases } = useGitHubReleases();
  const { t, lang, localizeProject } = useLanguage();
  const isAr = lang === 'ar';
  const liveProducts = projects.filter((p) => !p.isUpcoming);
  const totalDownloads = releases.vesper.totalDownloads + releases.hyperclick.totalDownloads;

  const getVersion = (slug: string, fallback?: string) => {
    if (slug === 'vesper') return releases.vesper.tag;
    if (slug === 'hyperclick') return releases.hyperclick.tag;
    return fallback;
  };

  return (
    <div className="bg-obsidian">
      {/* Animated Header Stage */}
      <section className="relative overflow-hidden border-b border-hairline">
        <div
          aria-hidden="true"
          className="hero-grid-bg hero-grid-animated pointer-events-none absolute"
        />
        <div
          aria-hidden="true"
          className="hero-aura pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[920px] h-[440px] max-w-[140vw] rounded-full dark:bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.22),transparent_70%)] bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.09),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
        >
          <div className="hero-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#D01840]/75 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-14 lg:pt-20 lg:pb-16 space-y-12">
          <div className="max-w-3xl space-y-6">
            <p
              className="hero-in text-xs font-mono tracking-[0.14em] uppercase text-accent-soft"
              style={{ animationDelay: '30ms' }}
            >
              {t.about.kicker}
            </p>
            <h1
              className="hero-in text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink"
              style={{ animationDelay: '90ms' }}
            >
              {t.about.title}
            </h1>
            <div className="space-y-4">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`hero-in leading-relaxed ${
                    idx === 0
                      ? 'text-base sm:text-lg text-ink/90'
                      : 'text-base text-muted'
                  }`}
                  style={{ animationDelay: `${160 + idx * 70}ms` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Grounded Studio Metrics */}
          <div
            className="hero-in pt-8 border-t border-hairline grid grid-cols-2 sm:grid-cols-4 gap-6"
            style={{ animationDelay: '340ms' }}
          >
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
                <AnimatedNumber value={liveProducts.length} />
              </p>
              <p className="text-xs sm:text-sm text-muted">
                {isAr ? 'منتجات رسمية منشورة' : 'Shipped Products'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
                <AnimatedNumber value={SITE_CONFIG.team.length} />
              </p>
              <p className="text-xs sm:text-sm text-muted">
                {isAr ? 'فريق التطوير المستقل' : 'Core Builders'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
                <AnimatedNumber value={4} />
              </p>
              <p className="text-xs sm:text-sm text-muted">
                {isAr ? 'منصات ويب متاحة الآن' : 'Live Web Platforms'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
                <AnimatedNumber value={totalDownloads} />
              </p>
              <p className="text-xs sm:text-sm text-muted">
                {isAr ? 'تحميلات أحدث إصدار GitHub' : 'Latest Release Downloads'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-20">
        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal variant="up" delay={0} className="h-full">
            <SpotlightCard className="h-full rounded-2xl">
              <div className="relative z-10 h-full p-7 sm:p-8 bg-surface border border-hairline rounded-2xl space-y-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50">
                <p className="font-mono text-xs text-accent-soft">01.</p>
                <h2 className="text-2xl font-semibold tracking-tight text-ink">
                  {t.about.visionTitle}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {t.about.visionBody}
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
          <Reveal variant="up" delay={110} className="h-full">
            <SpotlightCard className="h-full rounded-2xl">
              <div className="relative z-10 h-full p-7 sm:p-8 bg-surface border border-hairline rounded-2xl space-y-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50">
                <p className="font-mono text-xs text-accent-soft">02.</p>
                <h2 className="text-2xl font-semibold tracking-tight text-ink">
                  {t.about.missionTitle}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {t.about.missionBody}
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* What We Do — Animated Asymmetric Bento Grid */}
        <section className="pt-12 border-t border-hairline space-y-8">
          <Reveal variant="up">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              {t.about.whatWeDoTitle}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {t.about.areas.map((area, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-12';
              const kind = PILLAR_KINDS[idx] ?? 'ai';
              return (
                <Reveal key={area.index} variant="up" delay={idx * 90} className={spanClass}>
                  <SpotlightCard className="h-full rounded-2xl">
                    <div
                      className={`relative z-10 h-full p-6 sm:p-7 bg-surface border border-hairline rounded-2xl flex flex-col justify-between gap-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 ${
                        idx === 2 ? 'md:flex-row md:items-center md:gap-10' : ''
                      }`}
                    >
                      <div className={idx === 2 ? 'md:max-w-md space-y-2.5' : 'space-y-2.5'}>
                        <p className="font-mono text-xs text-accent-soft tabular-nums">
                          {area.index}.
                        </p>
                        <h3 className="text-xl font-semibold text-ink">{area.title}</h3>
                        <p className="text-sm text-muted leading-relaxed">{area.body}</p>
                      </div>
                      <div
                        className={`rounded-xl border border-hairline/80 bg-obsidian px-4 py-2 text-ink ${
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
        </section>

        {/* Team & Live Ecosystem Directory */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-hairline">
          <Reveal variant="up" className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {isAr ? 'الفريق' : 'The Team'}
            </h2>
            <div className="space-y-3">
              {SITE_CONFIG.team.map((member) => (
                <SpotlightCard key={member.name} className="rounded-2xl">
                  <div className="relative z-10 p-5 bg-surface border border-hairline rounded-2xl flex items-center justify-between gap-4 transition-[border-color] duration-200 hover:border-accent/50">
                    <div>
                      <p dir="ltr" className="font-display text-lg font-bold text-ink text-start">
                        {member.name}
                      </p>
                      <p className="text-xs text-muted mt-0.5">{member.role[lang]}</p>
                    </div>
                    {member.profileUrl && (
                      <a
                        href={member.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-xs font-medium text-accent-soft hover:text-ink transition-colors whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={SITE_CONFIG.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent-soft hover:text-ink font-medium transition-colors"
              >
                <span>Discord</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted hover:text-ink font-medium transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </a>
            </div>
          </Reveal>

          <Reveal variant="up" delay={90} className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {isAr ? 'المنتجات المتاحة حالياً' : 'Live Ecosystem'}
            </h2>
            <SpotlightCard className="rounded-2xl">
              <div className="relative z-10 bg-surface border border-hairline rounded-2xl divide-y divide-hairline overflow-hidden">
                {liveProducts.map((proj) => {
                  const loc = localizeProject(proj);
                  const ver = getVersion(proj.slug, proj.version);
                  return (
                    <div
                      key={proj.slug}
                      className="group/row px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-obsidian/55 transition-colors"
                    >
                      <div className="min-w-0 transition-transform duration-200 group-hover/row:translate-x-1 rtl:group-hover/row:-translate-x-1">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/projects/${proj.slug}`}
                            className="text-sm font-semibold text-ink hover:text-accent-soft transition-colors"
                          >
                            {loc.name}
                          </Link>
                          {ver && (
                            <span dir="ltr" className="font-mono text-[11px] text-accent-soft tabular-nums">
                              {ver}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted truncate">
                          {t.categories[proj.category] ?? proj.category}
                        </p>
                      </div>
                      <a
                        href={proj.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{loc.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* Closing Banner */}
        <Reveal variant="scale">
          <SpotlightCard className="rounded-2xl">
            <section className="relative z-10 p-8 sm:p-12 bg-surface border border-hairline rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-8 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
              >
                <div className="hero-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#F06078]/80 to-transparent" />
              </div>
              <div className="max-w-2xl space-y-3">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  {t.about.closingHeadline}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {t.about.closingBody}
                </p>
                <p className="text-sm font-semibold text-crimson-flow pt-1">
                  {t.about.closingTagline}
                </p>
              </div>
              <Link
                to="/projects"
                className="cta-shimmer group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-[background-color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap self-start md:self-center shadow-[0_10px_28px_-8px_rgba(208,24,64,0.6)]"
              >
                <span>{t.home.exploreCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </section>
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
};
