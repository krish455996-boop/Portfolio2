import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface Scroll3DSectionProps {
  children: ReactNode
  id?: string
  className?: string
}

/**
 * Scroll-linked 3D perspective section wrapper.
 * As each section enters the viewport, it smoothly tilts up in 3D space (rotateX)
 * and glides forward in Z/Y depth, creating continuous scroll-driven 3D motion.
 */
export function Scroll3DSection({
  children,
  id,
  className = '',
}: Scroll3DSectionProps) {
  const ref = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.28'],
  })

  const rotateX = useTransform(scrollYProgress, [0, 1], [10, 0])
  const y = useTransform(scrollYProgress, [0, 1], [48, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.955, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.32, 1], [0.25, 0.85, 1])

  return (
    <section
      id={id}
      ref={ref}
      style={{ perspective: '1300px' }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformOrigin: 'top center',
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  )
}
