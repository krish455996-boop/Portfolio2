import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Cpu, Download, Mail, MapPin, Terminal } from 'lucide-react'
import { PROFILE, SKILL_CATEGORIES } from '../data/portfolio'
import { Tilt3DCard } from './Tilt3DCard'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
}

type ConsoleTab = 'whoami' | 'stack' | 'focus'

const CONSOLE_TABS: { id: ConsoleTab; cmd: string; output: string }[] = [
  {
    id: 'whoami',
    cmd: 'whoami',
    output: `${PROFILE.name} — ${PROFILE.degree} (${PROFILE.academicYear}) @ ${PROFILE.college}`,
  },
  {
    id: 'stack',
    cmd: 'cat stack.json',
    output: SKILL_CATEGORIES.map((c) => `${c.category}: [${c.skills.join(', ')}]`).join(' · '),
  },
  {
    id: 'focus',
    cmd: 'echo $FOCUS',
    output: 'Full-Stack Web Apps · Application Development · Artificial Intelligence Concepts',
  },
]

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeTab, setActiveTab] = useState<ConsoleTab>('whoami')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Scroll-linked 3D parallax & rotation for hero visual
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const visualRotateY = useTransform(scrollYProgress, [0, 1], [0, 26])
  const visualRotateX = useTransform(scrollYProgress, [0, 1], [0, -14])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 42])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  const currentConsole = CONSOLE_TABS.find((t) => t.id === activeTab) ?? CONSOLE_TABS[0]

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{ perspective: '1300px' }}
      className="relative flex min-h-screen items-center overflow-x-clip pt-28 pb-20 sm:pt-32 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Copy Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ y: copyY, opacity: copyOpacity }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <motion.div
            variants={itemVariants}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span>{PROFILE.location}</span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <span>{PROFILE.academicYear} IT Student</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 text-[2.1rem] leading-[1.1] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            {PROFILE.heroGreeting}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600 bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent sm:text-3xl dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400"
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              id="hero-view-projects-btn"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/35"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              id="hero-contact-btn"
              href="#contact"
              className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-800 hover:-translate-y-0.5 hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>

            {PROFILE.resumeUrl && (
              <a
                id="hero-resume-btn"
                href={PROFILE.resumeUrl}
                download
                className="glass-card inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-slate-700 hover:-translate-y-0.5 dark:text-slate-300"
              >
                <Download className="h-4 w-4" />
                <span>Resume</span>
              </a>
            )}
          </motion.div>

          {/* Interactive Technical Terminal Strip */}
          <motion.div
            variants={itemVariants}
            className="glass-card mt-9 max-w-xl overflow-hidden rounded-2xl border"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-3.5 py-2 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-blue-500" />
                <span>harikrishnan@dev:~</span>
              </div>
              <div className="flex items-center gap-1">
                {CONSOLE_TABS.map((tab) => {
                  const active = tab.id === activeTab
                  return (
                    <button
                      key={tab.id}
                      id={`hero-terminal-tab-${tab.id}`}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                        active
                          ? 'bg-blue-500/15 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300'
                          : 'text-slate-500 hover:text-slate-800 dark:text-slate-500 dark:hover:text-slate-200'
                      }`}
                    >
                      {tab.id}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="px-4 py-3 font-mono text-xs leading-relaxed">
              <p className="text-slate-500 dark:text-slate-400">
                <span className="text-emerald-500">$</span> {currentConsole.cmd}
              </p>
              <motion.p
                key={currentConsole.id}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-1 text-slate-800 dark:text-slate-200"
              >
                {currentConsole.output}
                <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-[2px] animate-pulse bg-blue-500" />
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual Column — Interactive 3D Orbital Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            y: visualY,
            rotateY: visualRotateY,
            rotateX: visualRotateX,
            scale: visualScale,
            transformStyle: 'preserve-3d',
          }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[440px]">
            {/* Ambient halo */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-gradient-to-tr from-blue-500/30 via-indigo-500/20 to-violet-500/35 blur-3xl"
            />

            {/* Orbiting 3D tilted wireframe ring 1 */}
            <motion.div
              aria-hidden="true"
              animate={{ rotateZ: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'rotateX(70deg) rotateY(-12deg)' }}
              className="pointer-events-none absolute -inset-7 hidden rounded-full border border-blue-400/25 sm:block"
            >
              <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400 shadow-[0_0_16px_rgba(96,165,250,0.9)]" />
            </motion.div>

            {/* Orbiting 3D tilted wireframe ring 2 */}
            <motion.div
              aria-hidden="true"
              animate={{ rotateZ: -360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'rotateX(68deg) rotateY(20deg)' }}
              className="pointer-events-none absolute -inset-12 hidden rounded-full border border-dashed border-violet-400/25 sm:block"
            >
              <span className="absolute right-0 top-1/2 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
            </motion.div>

            {/* Interactive 3D tilt frame */}
            <Tilt3DCard maxTilt={14} className="rounded-[2rem]">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card relative overflow-hidden rounded-[2rem] p-2.5"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="overflow-hidden rounded-[1.5rem] bg-[#04050a]">
                  <img
                    src={PROFILE.heroVisual}
                    alt="Abstract 3D liquid glass sculpture illuminated by electric blue and purple light"
                    className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Floating 3D depth corner badge */}
                <div
                  style={{ transform: 'translateZ(36px)' }}
                  className="pointer-events-none absolute right-5 bottom-5 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider uppercase text-blue-200 backdrop-blur-md"
                >
                  <Cpu className="h-3 w-3 text-blue-400" />
                  <span>Full Stack · AI</span>
                </div>
              </motion.div>
            </Tilt3DCard>

            {/* Floating orbital glass chips (desktop/tablet) */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-pill pointer-events-none absolute -top-4 -left-4 hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-blue-600 shadow-lg sm:flex dark:text-blue-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              React + TS
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ y: [0, 9, 0], x: [0, -4, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              className="glass-pill pointer-events-none absolute -right-5 top-10 hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-violet-600 shadow-lg sm:flex dark:text-violet-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Node.js
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="glass-pill pointer-events-none absolute -bottom-4 left-8 hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-indigo-600 shadow-lg sm:flex dark:text-indigo-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              Java · Python
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
