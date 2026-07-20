import { useRef } from 'react'
import { useCursor } from '../hooks/useCursor'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  useCursor(cursorRef)

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '24px',
        height: '24px',
        borderRadius: '9999px',
        border: '1.5px solid rgb(255, 250, 255)',
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 9999,
        willChange: 'transform',
      }}
      aria-hidden="true"
    />
  )
}
