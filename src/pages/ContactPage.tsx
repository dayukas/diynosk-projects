import React, { useState } from 'react';
import { Check, ExternalLink, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.contact.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.contact.errEmail);
      return;
    }
    if (message.trim().length < 10) {
      setError(t.contact.errMessage);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
      <Reveal immediate variant="up">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono text-violet-soft mb-3">{t.contact.kicker}</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink">
            {t.contact.title}
          </h1>
          <p className="text-base text-muted leading-relaxed mt-3">
            {t.contact.subtitlePrefix}{' '}
            <code dir="ltr" className="font-mono text-ink">
              src/data/siteConfig.ts
            </code>
            .
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Editable Channels */}
        <Reveal immediate delay={90} variant="up" className="lg:col-span-5 space-y-6">
          <div className="p-6 bg-surface border border-hairline rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink">
              <Mail className="w-4 h-4 text-violet-soft" />
              <span>{t.contact.directEmail}</span>
            </div>
            {SITE_CONFIG.contactEmailIsPlaceholder ? (
              <p dir="ltr" className="font-mono text-sm text-muted break-all text-start">
                {SITE_CONFIG.contactEmail}
              </p>
            ) : (
              <a
                dir="ltr"
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-mono text-sm text-violet-soft hover:underline break-all"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            )}
            <p className="text-xs text-muted pt-1">{t.contact.emailEditableNote}</p>
          </div>

          <div className="bg-surface border border-hairline rounded-2xl divide-y divide-hairline">
            {SITE_CONFIG.socialLinks.map((social) => {
              const loc = t.contact.socials[social.id] || {
                label: social.label,
                handle: social.handle,
              };
              return (
                <div
                  key={social.id}
                  className="px-6 py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{loc.label}</p>
                    <p className="text-xs text-muted">{loc.handle}</p>
                  </div>
                  {social.isPlaceholder ? (
                    <span className="font-mono text-xs text-subtle">
                      {t.contact.placeholderBadge}
                    </span>
                  ) : (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-violet-soft hover:text-ink transition-colors"
                    >
                      <span>{t.contact.openLink}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Contact Form */}
        <Reveal immediate delay={160} variant="scale" className="lg:col-span-7">
          <div className="p-6 sm:p-8 bg-surface border border-hairline rounded-2xl">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#E7381C]/20 border border-[#E7381C]/40 flex items-center justify-center text-violet-soft">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-semibold text-ink">{t.contact.sentTitle}</h2>
                <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                  {t.contact.sentBodyPrefix}{' '}
                  <code dir="ltr" className="text-ink">
                    src/data/siteConfig.ts
                  </code>{' '}
                  {t.contact.sentBodySuffix}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 text-sm font-medium text-ink bg-surface-elevated border border-hairline hover:border-hairline-strong rounded-lg cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h2 className="text-xl font-semibold text-ink">{t.contact.formTitle}</h2>

                {error && (
                  <div className="px-4 py-3 text-sm text-red-700 dark:text-red-200 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800/50 rounded-lg">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="c-name" className="block text-xs font-medium text-ink mb-1.5">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink placeholder:text-subtle focus:outline-none focus:border-[#E7381C]"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium text-ink mb-1.5">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink placeholder:text-subtle focus:outline-none focus:border-[#E7381C]"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-medium text-ink mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-obsidian border border-hairline rounded-lg text-ink placeholder:text-subtle focus:outline-none focus:border-[#E7381C]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-medium text-white bg-[#E7381C] hover:bg-[#C82C13] rounded-lg transition-colors cursor-pointer"
                >
                  {t.contact.sendButton}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
};
