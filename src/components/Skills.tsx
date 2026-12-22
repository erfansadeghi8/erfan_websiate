import { Code2, Cpu, GitBranch, Globe, Layers, Smartphone, Terminal } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

const SKILL_ICONS: Record<string, typeof Code2> = {
  Flutter: Smartphone,
  Dart: Code2,
  'Node.js': Terminal,
  React: Globe,
  JavaScript: Cpu,
  Git: GitBranch,
  GitHub: Layers,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-zinc-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Skills &amp; Stack
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technologies I work with
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_CONFIG.skills.map((skill) => {
            const Icon = SKILL_ICONS[skill.name] ?? Code2;
            return (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 transition duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900"
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${skill.accent} text-zinc-950 shadow-md`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">{skill.level}</p>

                <span className="mt-3 inline-block rounded-md border border-zinc-800 bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  {skill.category}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
