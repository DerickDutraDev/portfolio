import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function useCursor(cursorRef: React.RefObject<HTMLDivElement | null>) {
  const target = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const current = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) {
      cursor.style.display = 'none'
      document.documentElement.classList.remove('custom-cursor-active')
      return
    }

    document.documentElement.classList.add('custom-cursor-active')

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }

    window.addEventListener('mousemove', onMove, { passive: true })

    const tickerFn = () => {
      current.current.x += (target.current.x - current.current.x) * 0.15
      current.current.y += (target.current.y - current.current.y) * 0.15

      gsap.set(cursor, {
        x: current.current.x - 12,
        y: current.current.y - 12,
      })
    }
    gsap.ticker.add(tickerFn)

    const onEnter = () => gsap.to(cursor, { opacity: 0.5, duration: 0.2 })
    const onLeave = () => gsap.to(cursor, { opacity: 0, duration: 0.2 })

    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.ticker.remove(tickerFn)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [cursorRef])

  return { target, current }
}
