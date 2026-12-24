import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { NAV_LINKS } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = NAV_LINKS.map((l) => l.id)

/**
 * Technical floating HUD rail on wide desktop screens showing live scroll depth
 * and the active section coordinate without overlapping bottom-right CTAs.
 */
export function TechScrollHUD() {
  const activeId = useActiveSection(SECTION_IDS)
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  })
  const [depthPct, setDepthPct] = useState(0)

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      setDepthPct(Math.round(Math.max(0, Math.min(1, latest)) * 100))
    })
    return unsubscribe
  }, [smoothProgress])

  const activeIndex = Math.max(0, SECTION_IDS.indexOf(activeId))
  const padIndex = String(activeIndex + 1).padStart(2, '0')
  const padDepth = String(depthPct).padStart(3, '0')

  return (
    <aside
      aria-label="Scroll telemetry"
      className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 font-mono text-[9px] tracking-[0.18em] uppercase xl:flex"
    >
      <span
        className="text-slate-500 dark:text-slate-400"
        style={{ writingMode: 'vertical-rl' }}
      >
        SEC.{padIndex} · {activeId}
      </span>

      {/* Slim vertical depth rail */}
      <div className="h-20 w-[2px] overflow-hidden rounded-full bg-slate-300/60 dark:bg-white/15">
        <motion.div
          style={{ scaleY: smoothProgress }}
          className="h-full w-full origin-top bg-gradient-to-b from-blue-500 to-violet-500"
        />
      </div>

      <span className="text-blue-600 dark:text-blue-400">
        {padDepth}%
      </span>
    </aside>
  )
}
