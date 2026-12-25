import { useState } from 'react';
import { ArrowDownRight, BarChart3 } from 'lucide-react';
import { HERO_LAB_IMAGE } from '../data/seedProjects';
import type { LabMetricsSummary } from '../utils/projectLogic';

interface HeroSectionProps {
  metrics: LabMetricsSummary;
}

export function HeroSection({ metrics }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="pt-12 pb-10 sm:pt-16 sm:pb-14 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-blue-600 tracking-tight mb-4">
                Team Diynosk · Applied Data Science &amp; Machine Learning
              </p>
              <h1
                className="font-display font-bold text-slate-900 tracking-tight leading-[1.08] mb-5 max-w-xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', textWrap: 'balance' }}
              >
                Empirical ML research, shared without friction.
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-lg mb-8">
                A joint engineering notebook and benchmark archive by two brothers building computer vision pipelines, retrieval systems, and probabilistic forecasting models.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#benchmarks"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                <BarChart3 className="w-4 h-4 text-slate-500" aria-hidden="true" />
                Compare Benchmarks
              </a>
            </div>
          </div>

          {/* Right visual column */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] lg:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
              {!imgFailed ? (
                <img
                  src={HERO_LAB_IMAGE}
                  alt="Diynosk sunlit data science desk showing regression analysis curves and field notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                  <BarChart3 className="w-8 h-8 text-blue-600 mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-800">Diynosk Research Workstation</p>
                  <p className="text-xs text-slate-500 mt-1">Reproducible Experiments &amp; Notebooks</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-500 mb-1">Published Experiments</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
              {metrics.publishedCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Median Inference Latency</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
              {metrics.medianLatencyMs}
              <span className="text-xs font-normal text-slate-500 ml-1">ms</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Research Domains</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
              {metrics.activeDomains}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Community Stars</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-900">
              {metrics.totalStars}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
