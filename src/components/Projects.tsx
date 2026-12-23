import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FolderGit2,
  HardDrive,
  Smartphone,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../config/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="border-b border-zinc-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Apps Showcase &amp; Download Center
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Applications
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Explore my Flutter and full-stack applications. Compiled Android release APKs
            are distributed via GitHub Releases.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900"
            >
              {/* Visual Header: Cover image or branded icon showcase */}
              <div
                className={`relative flex h-44 items-center justify-center overflow-hidden border-b border-zinc-800 bg-gradient-to-br ${project.accentFrom} ${project.accentTo} bg-zinc-950`}
              >
                {project.screenshotUrl ? (
                  <>
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent"
                    />
                  </>
                ) : (
                  project.iconUrl && (
                    <div className="flex flex-col items-center gap-3">
                      <img
                        src={project.iconUrl}
                        alt={`${project.title} icon`}
                        loading="lazy"
                        className="h-24 w-24 rounded-3xl border border-white/10 bg-white/95 object-contain p-1 shadow-2xl transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  )
                )}

                {/* Version pill */}
                <span className="absolute right-3 top-3 rounded-full border border-zinc-700/80 bg-zinc-950/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur">
                  v{project.apk.version}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3">
                  {project.iconUrl && (
                    <img
                      src={project.iconUrl}
                      alt={`${project.title} logo`}
                      loading="lazy"
                      className="h-10 w-10 shrink-0 rounded-xl border border-zinc-700/80 bg-white object-cover shadow"
                    />
                  )}
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-500">
                      Android APK &bull; {project.apk.fileSize}
                    </p>
                  </div>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Download Status Bar */}
                <div className="mt-5 rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-3">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <HardDrive className="h-3.5 w-3.5 text-zinc-500" />
                      {project.apk.fileSize}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                      {project.apk.releaseDate}
                    </span>
                  </div>

                  {project.apk.downloadUrl ? (
                    <a
                      href={project.apk.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition hover:brightness-110"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download APK (v{project.apk.version})
                    </a>
                  ) : (
                    <div
                      title={project.apk.statusNote}
                      className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-700 bg-zinc-900/60 px-3 py-2 text-xs font-medium text-zinc-400"
                    >
                      <Clock className="h-3.5 w-3.5 text-amber-400" />
                      APK Coming Soon
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-cyan-500/50 hover:text-white"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-cyan-400" />
                      Source
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  ) : (
                    <span
                      title={project.githubPlaceholderNote}
                      className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-dashed border-zinc-700 bg-zinc-950/50 px-3 py-2 text-xs font-medium text-zinc-500"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      Private
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Application Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {selectedProject.iconUrl && (
                  <img
                    src={selectedProject.iconUrl}
                    alt={`${selectedProject.title} icon`}
                    className="h-14 w-14 shrink-0 rounded-2xl border border-zinc-700 bg-white object-cover shadow"
                  />
                )}
                <div>
                  <h3 id="project-modal-title" className="text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close application details"
                className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedProject.screenshotUrl && (
              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-800">
                <img
                  src={selectedProject.screenshotUrl}
                  alt={`${selectedProject.title} screenshot`}
                  className="max-h-56 w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              {selectedProject.longDescription}
            </p>

            {/* Key Features */}
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Key Features
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Release Download Info */}
            <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
                <Smartphone className="h-4 w-4 text-cyan-400" />
                Android Release
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2.5">
                  <p className="text-[11px] text-zinc-500">Version</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                    v{selectedProject.apk.version}
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2.5">
                  <p className="text-[11px] text-zinc-500">File Size</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                    {selectedProject.apk.fileSize}
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2.5">
                  <p className="text-[11px] text-zinc-500">Build Date</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                    {selectedProject.apk.releaseDate}
                  </p>
                </div>
              </div>

              {selectedProject.apk.downloadUrl ? (
                <a
                  href={selectedProject.apk.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  Download Android APK
                </a>
              ) : (
                <p className="mt-3 text-center text-xs text-amber-300/90">
                  {selectedProject.apk.statusNote}
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-cyan-500/50 hover:text-white"
                >
                  <FolderGit2 className="h-4 w-4 text-cyan-400" />
                  View Source on GitHub
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
