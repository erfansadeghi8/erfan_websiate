import { ArrowRight, Briefcase, Code2, Mail, Send, User } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Hero() {
  const { name, role, heroDescription, profileImageUrl, githubUrl, linkedinUrl, telegramUrl, email } =
    PORTFOLIO_CONFIG.personal;

  const socialLinks = [
    { label: 'GitHub', href: githubUrl, icon: Code2, external: true },
    { label: 'LinkedIn', href: linkedinUrl, icon: Briefcase, external: true },
    { label: 'Telegram', href: telegramUrl, icon: Send, external: true },
    { label: 'Email', href: `mailto:${email}`, icon: Mail, external: false },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-800/70 bg-grid-pattern py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-4 sm:px-6 lg:flex-row lg:justify-between">
        <div className="max-w-2xl text-center lg:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            {role}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              {name}
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-cyan-500/50 hover:bg-zinc-900"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              Contact Me
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-400 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="relative shrink-0">
          <div className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border-2 border-cyan-500/30 bg-zinc-900/90 shadow-2xl shadow-cyan-950/30 ring-4 ring-cyan-500/10 sm:h-64 sm:w-64">
            {profileImageUrl ? (
              <img
                src={profileImageUrl}
                alt={`${name} profile`}
                className="h-full w-full object-cover object-[50%_38%]"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 px-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-zinc-700/80 bg-zinc-800/80 text-cyan-400">
                  <User className="h-10 w-10" />
                </div>
                <span className="font-mono text-xs text-zinc-400">
                  Profile Photo Placeholder
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
