import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20 space-y-20">
      {/* Intro */}
      <section className="max-w-3xl space-y-6">
        <Reveal immediate delay={30} variant="up">
          <p className="text-xs font-mono text-violet-soft">{t.about.kicker}</p>
        </Reveal>
        <Reveal immediate delay={90} variant="up">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink">
            {t.about.title}
          </h1>
        </Reveal>
        <div className="space-y-4">
          {t.about.paragraphs.map((paragraph, idx) => (
            <Reveal key={idx} immediate delay={150 + idx * 70} variant="up">
              <p
                className={
                  idx === 0
                    ? 'text-base sm:text-lg text-ink/90 leading-relaxed'
                    : 'text-base text-muted leading-relaxed'
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12 border-t border-hairline">
        <Reveal variant="up" delay={0} className="h-full">
          <div className="h-full p-7 bg-surface border border-hairline rounded-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {t.about.visionTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {t.about.visionBody}
            </p>
          </div>
        </Reveal>
        <Reveal variant="up" delay={110} className="h-full">
          <div className="h-full p-7 bg-surface border border-hairline rounded-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {t.about.missionTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {t.about.missionBody}
            </p>
          </div>
        </Reveal>
      </section>

      {/* What We Do */}
      <section className="pt-12 border-t border-hairline space-y-8">
        <Reveal variant="up">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
            {t.about.whatWeDoTitle}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.about.areas.map((area, idx) => (
            <Reveal key={area.index} variant="up" delay={idx * 90} className="h-full">
              <div className="h-full p-6 bg-surface border border-hairline rounded-2xl space-y-3">
                <p className="font-mono text-xs text-violet-soft tabular-nums">{area.index}.</p>
                <h3 className="text-xl font-semibold text-ink">{area.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{area.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing Banner */}
      <Reveal variant="scale">
        <section className="p-8 sm:p-12 bg-surface border border-hairline rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {t.about.closingHeadline}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {t.about.closingBody}
            </p>
            <p className="text-sm font-semibold text-violet-soft pt-1">
              {t.about.closingTagline}
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] rounded-lg transition-colors whitespace-nowrap self-start md:self-center"
          >
            <span>{t.home.exploreCta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </section>
      </Reveal>
    </div>
  );
};
