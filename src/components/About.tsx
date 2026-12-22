import { CheckCircle2, GraduationCap } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function About() {
  const { education, aboutParagraphs, interests } = PORTFOLIO_CONFIG.personal;

  return (
    <section id="about" className="border-b border-zinc-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering software with clarity &amp; purpose
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-zinc-400 lg:col-span-7">
            {aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="inline-flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-sm text-zinc-200">
              <GraduationCap className="h-4 w-4 text-cyan-400" />
              <span>{education}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              Core Interests
            </h3>
            <ul className="mt-4 space-y-3">
              {interests.map((interest) => (
                <li key={interest} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
