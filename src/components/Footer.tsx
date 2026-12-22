import { ArrowUp, Code2 } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">
            {PORTFOLIO_CONFIG.personal.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            &copy; {year} {PORTFOLIO_CONFIG.personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PORTFOLIO_CONFIG.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-cyan-500/50 hover:text-white"
          >
            <Code2 className="h-4 w-4" />
          </a>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-cyan-500/50 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 text-cyan-400" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
