import { useEffect, useRef } from 'react'

interface Point3D {
  x: number
  y: number
  z: number
}

interface ProjectedPoint {
  x: number
  y: number
  z: number
  scale: number
}

const FOV = 520

/**
 * Interactive 3D wireframe lattice + floating depth nodes rendered on Canvas 2D.
 * Rotates continuously, tilts with mouse movement, and advances in 3D space as the user scrolls.
 */
export function Ambient3DField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Generate a 3D geodesic-like node sphere (Fibonacci lattice)
    const NODE_COUNT = width < 640 ? 34 : 58
    const sphereNodes: Point3D[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    const baseRadius = Math.min(width, height) * (width < 640 ? 0.34 : 0.38)

    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      sphereNodes.push({
        x: Math.cos(theta) * radiusAtY * baseRadius,
        y: y * baseRadius,
        z: Math.sin(theta) * radiusAtY * baseRadius,
      })
    }

    // Generate an outer wireframe icosahedral/ring constellation
    const RING_POINTS = 28
    const ringNodes: Point3D[] = []
    const ringRadius = baseRadius * 1.48
    for (let i = 0; i < RING_POINTS; i++) {
      const angle = (i / RING_POINTS) * Math.PI * 2
      ringNodes.push({
        x: Math.cos(angle) * ringRadius,
        y: Math.sin(angle * 2) * 38,
        z: Math.sin(angle) * ringRadius,
      })
    }

    let mouseX = 0
    let mouseY = 0
    let targetMouseX = 0
    let targetMouseY = 0
    let scrollProgress = 0
    let targetScroll = 0
    let autoAngle = 0
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 2
      targetMouseY = (e.clientY / height - 0.5) * 2
    }

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      targetScroll = window.scrollY / maxScroll
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const rotateAndProject = (
      p: Point3D,
      rotX: number,
      rotY: number,
      rotZ: number,
      cx: number,
      cy: number
    ): ProjectedPoint => {
      // Rotate Y
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      let x = p.x * cosY - p.z * sinY
      let z = p.z * cosY + p.x * sinY
      let y = p.y

      // Rotate X
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const y2 = y * cosX - z * sinX
      z = z * cosX + y * sinX
      y = y2

      // Rotate Z
      const cosZ = Math.cos(rotZ)
      const sinZ = Math.sin(rotZ)
      const x3 = x * cosZ - y * sinZ
      y = y * cosZ + x * sinZ
      x = x3

      const scale = FOV / (FOV + z + 380)
      return {
        x: cx + x * scale,
        y: cy + y * scale,
        z,
        scale,
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const isDark = document.documentElement.classList.contains('dark')
      mouseX += (targetMouseX - mouseX) * 0.05
      mouseY += (targetMouseY - mouseY) * 0.05
      scrollProgress += (targetScroll - scrollProgress) * 0.08

      if (!reducedMotion) {
        autoAngle += 0.0028
      }

      // 3D rotation driven by time + scroll + mouse
      const rotY = autoAngle + scrollProgress * Math.PI * 2.1 + mouseX * 0.42
      const rotX = 0.28 + scrollProgress * 1.15 - mouseY * 0.28
      const rotZ = scrollProgress * 0.45

      // Drift the 3D center horizontally as the user scrolls
      const cx = width * (width < 640 ? 0.5 : 0.56 + Math.sin(scrollProgress * Math.PI * 2) * 0.12)
      const cy = height * (0.5 + Math.cos(scrollProgress * Math.PI * 1.5) * 0.06)

      const projectedSphere = sphereNodes.map((n) =>
        rotateAndProject(n, rotX, rotY, rotZ, cx, cy)
      )
      const projectedRing = ringNodes.map((n) =>
        rotateAndProject(n, rotX * 0.65 + 0.55, -rotY * 0.75, -rotZ, cx, cy)
      )

      // Draw subtle outer orbital ring segments
      ctx.lineWidth = 1
      for (let i = 0; i < projectedRing.length; i++) {
        const a = projectedRing[i]
        const b = projectedRing[(i + 1) % projectedRing.length]
        const depthAlpha = Math.max(0.03, Math.min(0.24, (a.scale - 0.4) * 0.38))
        ctx.strokeStyle = isDark
          ? `rgba(139, 92, 246, ${depthAlpha})`
          : `rgba(99, 102, 241, ${depthAlpha * 0.85})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      // Draw connecting geodesic edges
      const maxEdgeDist = width < 640 ? 115 : 145
      for (let i = 0; i < projectedSphere.length; i++) {
        const a = projectedSphere[i]
        for (let j = i + 1; j < projectedSphere.length; j++) {
          const b = projectedSphere[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxEdgeDist) {
            const proximity = 1 - dist / maxEdgeDist
            const depthBoost = Math.max(0.15, (a.scale + b.scale) * 0.55)
            const alpha = proximity * depthBoost * (isDark ? 0.2 : 0.14)
            ctx.strokeStyle =
              (i + j) % 3 === 0
                ? `rgba(139, 92, 246, ${alpha})`
                : `rgba(59, 130, 246, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // Draw glowing depth nodes
      for (let i = 0; i < projectedSphere.length; i++) {
        const p = projectedSphere[i]
        const radius = Math.max(1.1, p.scale * 2.9)
        const alpha = Math.max(0.12, Math.min(0.85, p.scale * (isDark ? 0.72 : 0.52)))
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(167, 139, 250, ${alpha})`
            : `rgba(96, 165, 250, ${alpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] opacity-75 dark:opacity-90"
    />
  )
}
