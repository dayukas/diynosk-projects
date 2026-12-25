interface FooterProps {
  onOpenPublish: () => void;
}

export function Footer({ onOpenPublish }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-slate-900">diynosk</p>
          <p className="text-xs text-slate-500 mt-1">
            © 2026 Team Diynosk · Applied Data Science &amp; ML Research
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
          <a href="#projects" className="hover:text-slate-900 hover:underline underline-offset-4">
            Projects
          </a>
          <a href="#benchmarks" className="hover:text-slate-900 hover:underline underline-offset-4">
            Benchmarks
          </a>
          <a href="#team" className="hover:text-slate-900 hover:underline underline-offset-4">
            Team
          </a>
          <button
            type="button"
            onClick={onOpenPublish}
            className="text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 cursor-pointer"
          >
            Publish Experiment
          </button>
        </div>
      </div>
    </footer>
  );
}
