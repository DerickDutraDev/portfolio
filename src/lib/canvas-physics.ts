export interface Dot {
  x: number
  y: number
  bx: number
  by: number
  vx: number
  vy: number
}

export interface PhysicsConfig {
  spacing: number
  maxDist: number
  repulseStrength: number
  springStrength: number
  damping: number
  dotRadius: number
}

export const DEFAULT_PHYSICS: PhysicsConfig = {
  spacing: 40,
  maxDist: 120,
  repulseStrength: 0.8,
  springStrength: 0.03,
  damping: 0.9,
  dotRadius: 1.5,
}

export function buildDots(w: number, h: number, spacing: number): Dot[] {
  const dots: Dot[] = []
  for (let x = 0; x < w + spacing; x += spacing) {
    for (let y = 0; y < h + spacing; y += spacing) {
      dots.push({ x, y, bx: x, by: y, vx: 0, vy: 0 })
    }
  }
  return dots
}

export function applyRepulsion(
  dot: Dot,
  mouseX: number,
  mouseY: number,
  cfg: PhysicsConfig,
): void {
  const dx = mouseX - dot.x
  const dy = mouseY - dot.y
  const dist = Math.sqrt(dx * dx + dy * dy)

  if (dist < cfg.maxDist && dist > 0) {
    const force = (cfg.maxDist - dist) / cfg.maxDist
    const angle = Math.atan2(dy, dx)
    dot.vx -= Math.cos(angle) * force * cfg.repulseStrength
    dot.vy -= Math.sin(angle) * force * cfg.repulseStrength
  }
}

export function applySpring(dot: Dot, cfg: PhysicsConfig): void {
  dot.vx += (dot.bx - dot.x) * cfg.springStrength
  dot.vy += (dot.by - dot.y) * cfg.springStrength
  dot.vx *= cfg.damping
  dot.vy *= cfg.damping
  dot.x += dot.vx
  dot.y += dot.vy
}

export function drawDot(
  ctx: CanvasRenderingContext2D,
  dot: Dot,
  radius: number,
  color: string,
): void {
  ctx.beginPath()
  ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}
