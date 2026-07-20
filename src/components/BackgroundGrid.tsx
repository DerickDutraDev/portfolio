import { useEffect, useRef } from 'react'
import {
  type Dot,
  DEFAULT_PHYSICS,
  buildDots,
  applyRepulsion,
  applySpring,
  drawDot,
} from '../lib/canvas-physics'

interface BackgroundGridProps {
  className?: string
  dotColor?: string
}

export default function BackgroundGrid({
  className = 'background-grid',
  dotColor = 'rgba(23, 18, 25, 0.15)',
}: BackgroundGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const mouse = { x: -9999, y: -9999 }
    const cfg = DEFAULT_PHYSICS
    let dots: Dot[] = []
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = buildDots(w, h, cfg.spacing)
    }

    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }

    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    const animate = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        applyRepulsion(d, mouse.x, mouse.y, cfg)
        applySpring(d, cfg)
        drawDot(ctx, d, cfg.dotRadius, dotColor)
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(animId)
    }
  }, [dotColor])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
