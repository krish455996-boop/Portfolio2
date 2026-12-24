import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    return media.matches && !reduced.matches
  })
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const ringX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.4 })
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.4 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => setEnabled(media.matches && !reduced.matches)
    media.addEventListener('change', handleChange)
    reduced.addEventListener('change', handleChange)

    return () => {
      media.removeEventListener('change', handleChange)
      reduced.removeEventListener('change', handleChange)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest(
        'a, button, input, textarea, [role="button"], [data-cursor="interactive"]'
      )
      setHovering(Boolean(interactive))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [enabled, visible, cursorX, cursorY])

  if (!enabled || !visible) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Trailing glass ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 46 : 30,
          height: hovering ? 46 : 30,
          opacity: hovering ? 0.85 : 0.45,
          borderColor: hovering ? 'rgba(139, 92, 246, 0.7)' : 'rgba(96, 165, 250, 0.55)',
          backgroundColor: hovering ? 'rgba(59, 130, 246, 0.08)' : 'rgba(59, 130, 246, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px]"
      />
      {/* Crisp center dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovering ? 0.65 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
      />
    </div>
  )
}
