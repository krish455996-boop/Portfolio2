import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio'
import { Scroll3DSection } from './Scroll3DSection'
import { SectionHeading } from './SectionHeading'
import { Tilt3DCard } from './Tilt3DCard'

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Layers' },
  ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.category })),
]

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeFilter)

  return (
    <Scroll3DSection id="skills" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Skills & Toolkit"
            title="Technologies I learn and work with."
            description="Filter by stack layer to inspect languages, frameworks, and tools in my current developer toolkit."
          />

          {/* Interactive Technical Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="glass-pill flex flex-wrap gap-1 rounded-2xl p-1.5"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = activeFilter === opt.id
              return (
                <button
                  key={opt.id}
                  id={`skills-filter-${opt.id}`}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={`relative cursor-pointer rounded-xl px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-500/15 to-violet-500/15 dark:from-blue-500/25 dark:to-violet-500/25"
                    />
                  )}
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((group, idx) => {
              const Icon = ICON_MAP[group.icon]
              return (
                <motion.article
                  key={group.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, rotateX: 14, y: 20 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -12 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ perspective: '900px' }}
                  className="h-full"
                >
                  <Tilt3DCard maxTilt={11} className="rounded-3xl">
                    <div
                      className="glass-card flex h-full flex-col rounded-3xl p-6"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div
                        style={{ transform: 'translateZ(26px)' }}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 shadow-inner dark:text-blue-400">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                            {group.category}
                          </h3>
                        </div>
                        <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                          {String(group.skills.length).padStart(2, '0')}
                        </span>
                      </div>

                      <p
                        style={{ transform: 'translateZ(14px)' }}
                        className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        {group.description}
                      </p>

                      <ul
                        style={{ transform: 'translateZ(22px)' }}
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-full border border-slate-200/80 bg-white/60 px-3 py-1 font-mono text-xs font-medium text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Tilt3DCard>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </Scroll3DSection>
  )
}
