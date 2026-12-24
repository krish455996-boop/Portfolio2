import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { Scroll3DSection } from './Scroll3DSection'
import { SectionHeading } from './SectionHeading'
import { Tilt3DCard } from './Tilt3DCard'

export function Education() {
  return (
    <Scroll3DSection id="education" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation."
          description="Currently pursuing an undergraduate degree in Information Technology with a focus on core computer science and modern software engineering."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Tilt3DCard maxTilt={5} className="rounded-3xl">
            <div
              className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-10"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Subtle top ambient accent line */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
              />

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-5">
                  <div
                    style={{ transform: 'translateZ(28px)' }}
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 dark:text-blue-400"
                  >
                    <GraduationCap className="h-7 w-7" />
                  </div>

                  <div style={{ transform: 'translateZ(18px)' }}>
                    <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {PROFILE.degree}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-blue-600 dark:text-blue-400">
                      {PROFILE.college}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                        Current Academic Year: {PROFILE.academicYear}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  style={{ transform: 'translateZ(24px)' }}
                  className="glass-pill inline-flex w-fit shrink-0 items-center rounded-full px-4 py-1.5 font-mono text-xs font-medium text-blue-700 dark:text-blue-300"
                >
                  In Progress · {PROFILE.academicYear}
                </span>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>
      </div>
    </Scroll3DSection>
  )
}
