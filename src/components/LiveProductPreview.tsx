import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Loader2,
  Lock,
  RotateCw,
  ShieldCheck,
} from 'lucide-react';
import {
  formatBytes,
  formatShortDate,
  getAssetExtensionLabel,
  useGitHubRelease,
} from '../hooks/useGitHubReleases';
import { useLanguage } from '../i18n/LanguageContext';

interface LiveProductPreviewProps {
  slug: string;
  onInteract?: () => void;
}

interface LiveWebAppConfig {
  url: string;
  hostLabel: string;
  title: string;
  /** True for streaming apps (Diynosk / Animds) where watching & sign-in must stay disabled in preview. */
  previewOnlyNoWatch: boolean;
}

export const LIVE_WEB_APPS: Record<string, LiveWebAppConfig> = {
  vesper: {
    url: 'https://vesper.ds-yukas.workers.dev/',
    hostLabel: 'vesper.ds-yukas.workers.dev',
    title: 'Vesper Live Web App',
    previewOnlyNoWatch: false,
  },
  animds: {
    url: 'https://animds.ai.studio/',
    hostLabel: 'animds.ai.studio',
    title: 'Animds Live Preview',
    previewOnlyNoWatch: true,
  },
  diynosk: {
    url: 'https://diynosk.ai.studio/',
    hostLabel: 'diynosk.ai.studio',
    title: 'Diynosk Live Preview',
    previewOnlyNoWatch: true,
  },
  'diynosk-ai': {
    url: 'https://diynosk-1.ai.studio/',
    hostLabel: 'diynosk-1.ai.studio',
    title: 'Diynosk AI Live Studio',
    previewOnlyNoWatch: false,
  },
};

const HyperClickReleasePanel: React.FC<{ onInteract?: () => void }> = ({
  onInteract,
}) => {
  const { lang } = useLanguage();
  const release = useGitHubRelease('hyperclick');

  if (!release) return null;

  const isAr = lang === 'ar';
  const published = formatShortDate(release.publishedAt, lang);

  return (
    <div
      className="w-full h-full bg-[#060609] grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
      onMouseDown={onInteract}
      onClick={onInteract}
    >
      {/* Real Desktop App Screenshot */}
      <div className="sm:col-span-5 relative flex items-center justify-center p-5 bg-[#090A0F] border-b sm:border-b-0 sm:border-e border-white/[0.08] overflow-hidden min-h-[220px]">
        <img
          src="/assets/screenshots/hyperclick-app.png"
          alt="HyperClick Windows Desktop App"
          className="max-h-[460px] w-auto object-contain rounded-lg shadow-[0_18px_48px_rgba(0,0,0,0.75)]"
        />
      </div>

      {/* Live GitHub Release Downloads */}
      <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-8 gap-5 text-white">
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F06078]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F06078]" />
              {isAr ? 'تطبيق ويندوز أصلي · GitHub' : 'Native Windows · GitHub Releases'}
            </span>
            <span
              dir="ltr"
              className="font-mono text-[11px] text-white/60 tabular-nums"
            >
              {release.repo}
            </span>
          </div>

          <div className="flex items-baseline gap-3 flex-wrap">
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              HyperClick
            </h3>
            <span
              dir="ltr"
              className="font-mono text-sm font-semibold text-[#F06078] tabular-nums"
            >
              {release.tag}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/55 font-mono tabular-nums">
            {published && <span>{published}</span>}
            <span>
              {release.totalDownloads}{' '}
              {isAr ? 'تحميلات' : release.totalDownloads === 1 ? 'download' : 'downloads'}
            </span>
            <span>Rust · x64</span>
          </div>

          <p className="text-sm text-white/65 leading-relaxed max-w-[46ch]">
            {isAr
              ? 'ملفات تحميل مباشرة وموقّعة من أحدث إصدار على GitHub — لا توجد نسخة ويب لأن التطبيق يعمل محلياً بسرعة عالية على نظام Windows.'
              : 'Direct installers pulled live from the latest GitHub Release. HyperClick is a native Windows Rust executable for ultra-low-latency clicking.'}
          </p>
        </div>

        <div className="space-y-3">
          {release.assets.map((asset, idx) => {
            const ext = getAssetExtensionLabel(asset.name);
            const size = formatBytes(asset.size);
            const isPrimary = idx === 0;
            return (
              <a
                key={asset.name}
                href={asset.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-colors ${
                  isPrimary
                    ? 'bg-[#D01840] hover:bg-[#B01235] border-[#D01840] text-white'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-white/90'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Download className="w-4 h-4 shrink-0" />
                  <span dir="ltr" className="text-xs sm:text-[13px] font-medium truncate">
                    {asset.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 font-mono text-[11px] tabular-nums opacity-85">
                  {size && <span>{size}</span>}
                  <span className="uppercase">{ext}</span>
                </div>
              </a>
            );
          })}

          <div className="pt-2 flex items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-white/50">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F06078]" />
              {release.isLiveFetched
                ? isAr
                  ? 'محدّث مباشرة من GitHub API'
                  : 'Synced live from GitHub API'
                : isAr
                  ? 'إصدار رسمي موثّق'
                  : 'Verified GitHub release'}
            </span>
            <a
              href={release.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'ملاحظات الإصدار' : 'Release notes'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LiveProductPreview: React.FC<LiveProductPreviewProps> = ({
  slug,
  onInteract,
}) => {
  const { lang } = useLanguage();
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [showWatchNotice, setShowWatchNotice] = useState(false);

  const webApp = LIVE_WEB_APPS[slug];

  useEffect(() => {
    setLoaded(false);
    setShowWatchNotice(false);
    if (!webApp) return;
    const fallbackTimer = window.setTimeout(() => setLoaded(true), 6000);
    return () => window.clearTimeout(fallbackTimer);
  }, [slug, reloadKey, webApp]);

  if (slug === 'hyperclick') {
    return <HyperClickReleasePanel onInteract={onInteract} />;
  }

  if (!webApp) return null;

  const isAr = lang === 'ar';
  const lockWatchAndSignIn = webApp.previewOnlyNoWatch;

  return (
    <div
      className="w-full h-full flex flex-col bg-[#050507] text-white overflow-hidden"
      onMouseEnter={onInteract}
      onMouseDown={onInteract}
    >
      {/* Minimal Live App Chrome */}
      <div className="h-9 shrink-0 px-3 flex items-center justify-between gap-2 bg-[#0A0A0E] border-b border-white/[0.08]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#D01840] shrink-0 shadow-[0_0_8px_rgba(208,24,64,0.8)]"
          />
          <a
            href={webApp.url}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-mono text-[11px] text-white/75 hover:text-white truncate transition-colors"
          >
            {webApp.hostLabel}
          </a>
          <span className="hidden sm:inline-flex items-center gap-1 ps-2 ms-1 border-s border-white/10 font-mono text-[10px] text-white/45 whitespace-nowrap shrink-0">
            <Lock className="w-2.5 h-2.5 text-[#F06078]/80" />
            <span>
              {lockWatchAndSignIn
                ? isAr
                  ? 'معاينة فقط · بدون مشاهدة أو تسجيل'
                  : 'Preview only · No streaming / sign-in'
                : isAr
                  ? 'معاينة · تسجيل الدخول معطّل'
                  : 'Preview · Sign-in disabled'}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onInteract?.();
              setLoaded(false);
              setReloadKey((k) => k + 1);
            }}
            aria-label={isAr ? 'إعادة تحميل التطبيق' : 'Reload live app'}
            title={isAr ? 'إعادة تحميل' : 'Reload'}
            className="inline-flex items-center justify-center w-6 h-6 rounded-md text-white/55 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
          </button>
          <a
            href={webApp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] hover:bg-[#D01840] text-[11px] font-medium text-white/85 hover:text-white transition-colors whitespace-nowrap"
          >
            <span>{isAr ? 'فتح' : 'Open'}</span>
            <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
          </a>
        </div>
      </div>

      {/* Real Embedded Live App (Sign-in popups & form submissions strictly sandboxed out) */}
      <div className="relative flex-1 min-h-0 bg-black">
        {!loaded && (
          <div
            aria-live="polite"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-[#050507] text-white/65 pointer-events-none"
          >
            <Loader2 className="w-5 h-5 text-[#F06078] animate-spin" />
            <span className="font-mono text-[11px]">
              {isAr
                ? `جارٍ فتح ${webApp.hostLabel}...`
                : `Connecting to ${webApp.hostLabel}...`}
            </span>
          </div>
        )}

        <iframe
          key={`${slug}-${reloadKey}`}
          src={webApp.url}
          title={webApp.title}
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin"
          allow={lockWatchAndSignIn ? '' : 'clipboard-write'}
          referrerPolicy="no-referrer"
          loading="eager"
          className={`w-full h-full border-0 transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${lockWatchAndSignIn ? 'pointer-events-none select-none' : ''}`}
        />

        {/* For Diynosk & Animds: prevent watching & sign-in inside the embedded preview */}
        {lockWatchAndSignIn && loaded && (
          <div
            role="presentation"
            onClick={() => {
              onInteract?.();
              setShowWatchNotice(true);
            }}
            className="absolute inset-0 z-10 flex flex-col justify-end items-center p-4 bg-gradient-to-t from-black/75 via-transparent to-transparent cursor-pointer"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-black/85 backdrop-blur-md border border-white/15 shadow-2xl">
              <Lock className="w-3.5 h-3.5 text-[#F06078] shrink-0" />
              <span className="text-xs text-white/85">
                {showWatchNotice
                  ? isAr
                    ? 'المشاهدة وتسجيل الدخول متاحان على الموقع الرسمي فقط.'
                    : 'Watching & sign-in are disabled in preview. Open the official site.'
                  : isAr
                    ? 'معاينة للواجهة فقط — افتح الموقع الرسمي للمشاهدة'
                    : 'Preview only — open the official site to watch'}
              </span>
              <a
                href={webApp.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D01840] hover:bg-[#B01235] text-[11px] font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'فتح الموقع' : 'Open site'}</span>
                <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
