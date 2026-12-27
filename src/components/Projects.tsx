import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';
import { Tilt3DCard } from './Tilt3DCard';

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
              03. Featured Projects
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
              Selected engineering work
            </h2>
            <p className="mt-3 text-[15px] text-zinc-400">
              Systems spanning financial recovery workflows, productivity applications,
              IoT telemetry monitoring, and cardiac signal research.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0D0D12] border border-white/[0.08] w-fit"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(category)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#050505]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectCategory"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col ${
                  filter === 'All' && project.id === 'twiggy' ? 'md:col-span-2' : ''
                }`}
              >
                <Tilt3DCard
                  maxTilt={filter === 'All' && project.id === 'twiggy' ? 3 : 5}
                  className="flex flex-col flex-1 rounded-2xl bg-[#0B0B0F] border border-white/[0.08] hover:border-violet-400/35 transition-colors duration-200 overflow-hidden"
                >
                {/* Visual preview area */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect case study for ${project.title}`}
                  className="text-left w-full h-56 sm:h-60 border-b border-white/[0.07] focus-visible:outline-offset-[-2px]"
                >
                  <ProjectVisual id={project.id} />
                </button>

                {/* Text body */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 text-xs text-zinc-500">
                    <span>
                      {project.category} <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono tabular-nums">{project.period}</span>
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl sm:text-[22px] font-semibold text-white tracking-tight group-hover:text-violet-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] font-medium text-zinc-400">
                    {project.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>

                  {/* Unboxed inline technology stack metadata */}
                  <p className="mt-5 text-xs text-zinc-500 leading-relaxed">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-white/[0.06] translate-y-0">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white hover:text-violet-300 transition-colors whitespace-nowrap"
                    >
                      View Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-4">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200 transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
                </Tilt3DCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Accessible Case Study Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-[#0B0B0F] border border-white/12 overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 p-6 border-b border-white/[0.08]">
                <div>
                  <p className="text-xs text-violet-300 font-medium">
                    {selectedProject.category} · {selectedProject.period}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-1 font-display text-2xl font-semibold text-white tracking-tight"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-6 space-y-6">
                <div className="rounded-xl overflow-hidden border border-white/[0.08] h-52 sm:h-56">
                  <ProjectVisual id={selectedProject.id} />
                </div>

                <div>
                  <h4 className="text-xs font-medium text-zinc-400 mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-zinc-400 mb-3">
                    Engineering Approach & Key Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.approach.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="font-mono text-xs text-violet-300 mt-1 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-zinc-500">
                    {selectedProject.stack.join(' · ')}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-100 bg-white/[0.06] border border-white/12 rounded-md hover:border-violet-400/50 transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-violet-300" />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#050505] bg-white rounded-md hover:bg-violet-100 transition-colors whitespace-nowrap"
                    >
                      <Github className="w-3.5 h-3.5" />
                      View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
