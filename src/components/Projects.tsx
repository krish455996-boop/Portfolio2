import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Info, X } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import { GithubIcon } from './BrandIcons'
import { Scroll3DSection } from './Scroll3DSection'
import { SectionHeading } from './SectionHeading'
import { Tilt3DCard } from './Tilt3DCard'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <Scroll3DSection id="projects" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Project Concepts"
          title="Ideas exploring AI and modern software."
          description="Selected project concepts currently in planning and exploration. Hover cards to explore in 3D, or open a concept brief for focus areas."
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <Tilt3DCard maxTilt={8} className="rounded-3xl">
                <div
                  className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Artwork */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060710]">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.tagline}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span
                      style={{ transform: 'translateZ(30px)' }}
                      className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase text-slate-300 backdrop-blur-md"
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{ transform: 'translateZ(30px)' }}
                      className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] font-medium text-blue-200 backdrop-blur-md"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                      {project.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div
                    className="flex flex-1 flex-col p-6 sm:p-7"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div style={{ transform: 'translateZ(20px)' }}>
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                          {project.tagline}
                        </p>
                      </div>
                      <button
                        id={`project-details-${project.id}`}
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View concept overview for ${project.title}`}
                        style={{ transform: 'translateZ(28px)' }}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-blue-400"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>

                    <p
                      style={{ transform: 'translateZ(12px)' }}
                      className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <ul
                      style={{ transform: 'translateZ(20px)' }}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-slate-200/80 bg-white/55 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {/* Honest Link Actions */}
                    <div
                      style={{ transform: 'translateZ(22px)' }}
                      className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-5 dark:border-white/10"
                    >
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-500/40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span
                          title="Repository link will be added once published"
                          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-white/15 dark:text-slate-500"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>GitHub · Soon</span>
                        </span>
                      )}

                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span
                          title="Live demo URL not configured yet"
                          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-white/15 dark:text-slate-500"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo · Soon</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-blue-600 transition-colors hover:text-violet-600 dark:text-blue-400 dark:hover:text-violet-400"
                      >
                        <Info className="h-3.5 w-3.5" />
                        <span>Concept Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Concept Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotateX: 10, y: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-nav relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border shadow-2xl"
            >
              <button
                id="project-modal-close"
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close concept details"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/80"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#060710]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                  Status: {selectedProject.status}
                </span>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {selectedProject.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                    Concept Focus Areas
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200/90">
                  This project is currently documented as a <strong>concept</strong>. GitHub repository and live demo links will be enabled once development is published.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Scroll3DSection>
  )
}
