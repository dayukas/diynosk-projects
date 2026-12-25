import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let readable = error.message || '';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        readable = `${parsed.operationType ? `[${parsed.operationType}] ` : ''}${parsed.error}`;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      let lang: 'en' | 'ar' = 'en';
      try {
        if (window.localStorage.getItem('diynosk_lang') === 'ar') lang = 'ar';
      } catch {
        // Fallback to EN
      }
      const copy = TRANSLATIONS[lang].errorBoundary;

      return (
        <div
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className="min-h-screen bg-obsidian text-ink flex items-center justify-center p-6"
        >
          <div className="max-w-lg w-full bg-surface border border-hairline rounded-2xl p-8">
            <p className="text-xs font-mono text-muted mb-2">{copy.kicker}</p>
            <h1 className="text-2xl font-semibold tracking-tight mb-3">{copy.title}</h1>
            <p className="text-sm text-muted leading-relaxed mb-6 break-words">
              {this.state.message || copy.fallback}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-5 py-2 text-sm font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors cursor-pointer"
            >
              {copy.reload}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
