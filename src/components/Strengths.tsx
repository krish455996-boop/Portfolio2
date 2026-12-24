import { motion } from 'framer-motion'
import { BookOpen, Compass, Puzzle, Sparkles, Users, Zap } from 'lucide-react'
import { STRENGTHS, type StrengthItem } from '../data/portfolio'
import { Scroll3DSection } from './Scroll3DSection'
import { SectionHeading } from './SectionHeading'
import { Tilt3DCard } from './Tilt3DCard'

const ICON_MAP: Record<StrengthItem['icon'], typeof Puzzle> = {
  puzzle: Puzzle,
  sparkles: Sparkles,
  zap: Zap,
  users: Users,
  compass: Compass,
  book: BookOpen,
}

export function Strengths() {
  return (
    <Scroll3DSection id="strengths" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Strengths"
          title="How I approach learning and building."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STRENGTHS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <Tilt3DCard maxTilt={10} className="rounded-2xl">
                  <div
                    className="glass-card h-full rounded-2xl p-6"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      style={{ transform: 'translateZ(26px)' }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-violet-600 dark:text-violet-400"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3
                      style={{ transform: 'translateZ(18px)' }}
                      className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white"
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{ transform: 'translateZ(12px)' }}
                      className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      {item.description}
                    </p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Scroll3DSection>
  )
}
