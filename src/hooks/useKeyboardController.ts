import { useEffect } from 'react'
import { useController } from '../context/ControllerContext'

const KEY_MAP: Record<string, string> = {
  w: 'dpad-up',
  s: 'dpad-down',
  a: 'dpad-left',
  d: 'dpad-right',
  ArrowUp: 'btn-triangle',
  ArrowDown: 'btn-cross',
  ArrowLeft: 'btn-square',
  ArrowRight: 'btn-circle',
  q: 'btn-l1',
  e: 'btn-r1',
  Tab: 'btn-l2',
  r: 'btn-r2',
  z: 'btn-left-stick',
  c: 'btn-right-stick',
}

export function useKeyboardController() {
  const { onClick } = useController()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const zoneId = KEY_MAP[e.key]
      if (zoneId) {
        e.preventDefault()
        onClick(zoneId)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClick])
}
