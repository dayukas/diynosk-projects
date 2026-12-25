import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Github, MessageSquare, Radio } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useProjects } from '../context/ProjectsContext';
import { useGitHubReleases } from '../hooks/useGitHubReleases';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from '../components/Reveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { SlidingTabs } from '../components/SlidingTabs';
import {
  resolveSupportRecommendation,
  SupportTopicId,
} from '../utils/catalogFilters';

type ProductSlug = 'vesper' | 'hyperclick' | 'animds' | 'diynosk' | 'diynosk-ai';

export const ContactPage: React.FC = () => {
  const { projects } = useProjects();
  const { releases } = useGitHubReleases();
  const { t, lang, localizeProject } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState<SupportTopicId>('bug');
  const [productSlug, setProductSlug] = useState<ProductSlug>('vesper');

  const isAr = lang === 'ar';
  const liveProducts = projects.filter((p) => !p.isUpcoming);

  const copyDiscord = async () => {
    const text = SITE_CONFIG.discordInviteUrl;
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok && typeof document !== 'undefined') {
      try {
        const el = document.createElement('textarea');
        el.value = text;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        document.body.appendChild(el);
        el.select();
        ok = document.execCommand('copy');
        document.body.removeChild(el);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const getProductSupportUrl = (slug: string) => {
    if (slug === 'vesper') return releases.vesper.issuesUrl;
    if (slug === 'hyperclick') return releases.hyperclick.issuesUrl;
    return SITE_CONFIG.discordInviteUrl;
  };

  const getProductVersion = (slug: string, fallback?: string) => {
    if (slug === 'vesper') return releases.vesper.tag;
    if (slug === 'hyperclick') return releases.hyperclick.tag;
    return fallback;
  };

  const topics: { id: SupportTopicId; label: string }[] = [
    { id: 'bug', label: isAr ? 'الإبلاغ عن مشكلة' : 'Bug Report' },
    { id: 'desktop', label: isAr ? 'تثبيت سطح المكتب' : 'Desktop Install' },
    { id: 'feature', label: isAr ? 'اقتراح ميزة' : 'Feature Idea' },
    { id: 'community', label: isAr ? 'دردشة المجتمع' : 'Community Chat' },
  ];

  const recommendation = resolveSupportRecommendation(topic, productSlug, {
    discord: SITE_CONFIG.discordInviteUrl,
    vesperIssues: releases.vesper.issuesUrl,
    hyperclickIssues: releases.hyperclick.issuesUrl,
    vesperReleases: releases.vesper.releasesUrl,
    hyperclickReleases: releases.hyperclick.releasesUrl,
  });

  const recLabel =
    recommendation.primaryTarget === 'discord'
      ? isAr
        ? 'تواصل مباشرة عبر Discord الرسمي'
        : 'Continue on Official Discord'
      : topic === 'desktop'
        ? isAr
          ? 'افتح صفحة التحميلات على GitHub'
          : 'Open GitHub Releases'
        : isAr
          ? 'افتح تذكرة مشكلة على GitHub'
          : 'Open GitHub Issue';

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
          className="hero-aura pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[420px] max-w-[140vw] rounded-full dark:bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.22),transparent_70%)] bg-[radial-gradient(ellipse_at_center,rgba(208,24,64,0.08),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
        >
          <div className="hero-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#D01840]/75 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-12 lg:pt-20 lg:pb-14">
          <div className="max-w-2xl">
            <p
              className="hero-in text-xs font-mono tracking-[0.14em] uppercase text-accent-soft mb-3"
              style={{ animationDelay: '30ms' }}
            >
              {t.contact.kicker}
            </p>
            <h1
              className="hero-in text-4xl sm:text-5xl font-bold tracking-tight text-ink"
              style={{ animationDelay: '95ms' }}
            >
              {t.contact.title}
            </h1>
            <p
              className="hero-in text-base text-muted leading-relaxed mt-3"
              style={{ animationDelay: '160ms' }}
            >
              {t.contact.subtitlePrefix}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-14 lg:py-16 space-y-16">
        {/* Primary Real Channels: Discord + GitHub */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SITE_CONFIG.socialLinks.map((social, idx) => {
            const isDiscord = social.id === 'discord';
            return (
              <Reveal
                key={social.id}
                immediate
                delay={60 + idx * 80}
                variant="up"
                className="h-full"
              >
                <SpotlightCard className="h-full rounded-2xl">
                  <div
                    className={`relative z-10 h-full p-7 sm:p-8 rounded-2xl border flex flex-col justify-between gap-6 overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-0.5 ${
                      isDiscord
                        ? 'bg-surface border-accent/45 shadow-[0_24px_64px_-32px_rgba(208,24,64,0.45)]'
                        : 'bg-surface border-hairline hover:border-accent/50'
                    }`}
                  >
                    {isDiscord && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
                      >
                        <div className="hero-beam h-full w-1/2 bg-gradient-to-r from-transparent via-[#F06078]/85 to-transparent" />
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                            isDiscord
                              ? 'bg-accent/15 border-accent/35 text-accent-soft'
                              : 'bg-obsidian border-hairline text-ink'
                          }`}
                        >
                          {isDiscord ? (
                            <MessageSquare className="w-5 h-5" />
                          ) : (
                            <Github className="w-5 h-5" />
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-soft">
                          <Radio className="w-3 h-3" />
                          <span>{isAr ? 'قناة رسمية نشطة' : 'Official channel'}</span>
                        </span>
                      </div>

                      <div>
                        <h2 className="text-2xl font-bold tracking-tight text-ink">
                          {social.label}
                        </h2>
                        <p dir="ltr" className="font-mono text-xs text-muted mt-1 text-start">
                          {social.handle}
                        </p>
                      </div>

                      <p className="text-sm text-muted leading-relaxed">
                        {social.description[lang]}
                      </p>

                      {!isDiscord && (
                        <p dir="ltr" className="font-mono text-[11px] text-subtle tabular-nums text-start">
                          Vesper {releases.vesper.tag} · HyperClick {releases.hyperclick.tag}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-hairline">
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-full transition-colors whitespace-nowrap ${
                          isDiscord
                            ? 'cta-shimmer bg-accent hover:bg-accent-hover text-white'
                            : 'bg-obsidian hover:bg-surface-elevated border border-hairline text-ink'
                        }`}
                      >
                        <span>
                          {isDiscord
                            ? isAr
                              ? 'انضم إلى Discord'
                              : 'Join Discord'
                            : isAr
                              ? 'افتح GitHub'
                              : 'Open GitHub'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                      </a>

                      {isDiscord && (
                        <button
                          type="button"
                          onClick={copyDiscord}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-muted hover:text-ink bg-obsidian hover:bg-surface-elevated border border-hairline rounded-full transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-accent-soft" />
                              <span>{isAr ? 'تم النسخ' : 'Invite copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{isAr ? 'نسخ الدعوة' : 'Copy invite'}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Real Support Triage */}
        <Reveal variant="up">
          <SpotlightCard className="rounded-2xl">
            <section className="relative z-10 p-7 sm:p-8 bg-surface border border-hairline rounded-2xl space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-bold tracking-tight text-ink">
                  {isAr ? 'الوصول السريع للدعم' : 'Direct Support Router'}
                </h2>
                <p className="text-sm text-muted">
                  {isAr
                    ? 'اختر الموضوع والمنتج للانتقال مباشرة إلى القناة الأنسب.'
                    : 'Choose a topic and product to jump directly to the exact official tracker or community room.'}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-muted">
                      {isAr ? 'الموضوع' : 'Topic'}
                    </p>
                    <SlidingTabs
                      value={topic}
                      onChange={setTopic}
                      ariaLabel={isAr ? 'الموضوع' : 'Topic'}
                      variant="accent"
                      deps={[lang]}
                      className="bg-obsidian/90"
                      items={topics.map((item) => ({
                        id: item.id,
                        label: item.label,
                      }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-mono uppercase tracking-wider text-muted">
                      {isAr ? 'المنتج' : 'Product'}
                    </p>
                    <SlidingTabs
                      value={productSlug}
                      onChange={(slug) => setProductSlug(slug as ProductSlug)}
                      ariaLabel={isAr ? 'المنتج' : 'Product'}
                      variant="surface"
                      deps={[lang, liveProducts.length]}
                      className="bg-obsidian/90"
                      items={liveProducts.map((proj) => ({
                        id: proj.slug as ProductSlug,
                        label: localizeProject(proj).name,
                      }))}
                    />
                  </div>
                </div>

                <div
                  key={`${topic}-${productSlug}`}
                  className="stage-enter lg:col-span-5 p-5 rounded-xl bg-obsidian border border-hairline space-y-3"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent-soft">
                    {isAr ? 'الوجهة المقترحة' : 'Recommended destination'}
                  </p>
                  <p dir="ltr" className="font-mono text-xs text-muted break-all text-start">
                    {recommendation.url}
                  </p>
                  <a
                    href={recommendation.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>{recLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>
            </section>
          </SpotlightCard>
        </Reveal>

        {/* Direct Product Destinations & Issue Trackers */}
        <section className="pt-8 border-t border-hairline space-y-6">
          <Reveal variant="up">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  {isAr ? 'الدعم والروابط المباشرة للمنتجات' : 'Product Links & Support'}
                </h2>
                <p className="text-sm text-muted mt-1.5">
                  {isAr
                    ? 'افتح أي منتج مباشرة أو أبلغ عن مشكلة عبر GitHub Issues أو Discord.'
                    : 'Open any live product directly, or report bugs on GitHub Issues and Discord.'}
                </p>
              </div>
              <Link
                to="/projects"
                className="text-sm font-medium text-accent-soft hover:text-ink transition-colors"
              >
                {t.home.viewAllProjects}
              </Link>
            </div>
          </Reveal>

          <SpotlightCard className="rounded-2xl">
            <div className="relative z-10 bg-surface border border-hairline rounded-2xl divide-y divide-hairline overflow-hidden">
              {liveProducts.map((proj) => {
                const loc = localizeProject(proj);
                const isGithub = proj.linkType === 'github-release';
                const version = getProductVersion(proj.slug, proj.version);
                const supportUrl = getProductSupportUrl(proj.slug);
                return (
                  <div
                    key={proj.slug}
                    className="group/row px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-obsidian/55 transition-colors"
                  >
                    <div className="min-w-0 space-y-0.5 transition-transform duration-200 group-hover/row:translate-x-1 rtl:group-hover/row:-translate-x-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/projects/${proj.slug}`}
                          className="text-base font-semibold text-ink hover:text-accent-soft transition-colors"
                        >
                          {loc.name}
                        </Link>
                        {version && (
                          <span dir="ltr" className="font-mono text-[11px] text-accent-soft tabular-nums">
                            {version}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted truncate">
                        {t.categories[proj.category] ?? proj.category}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs font-medium">
                      <a
                        href={supportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-ink transition-colors whitespace-nowrap"
                      >
                        <span>
                          {isGithub
                            ? 'GitHub Issues'
                            : isAr
                              ? 'دعم Discord'
                              : 'Discord support'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      </a>
                      <a
                        href={proj.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-obsidian hover:bg-accent hover:text-white border border-hairline hover:border-accent text-ink transition-colors whitespace-nowrap"
                      >
                        <span>{loc.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </section>
      </div>
    </div>
  );
};
