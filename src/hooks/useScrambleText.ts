import { useEffect, useRef, useState, useCallback } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&'

interface ScrambleState {
  display: string
  isAnimating: boolean
}

export function useScrambleText(
  words: string[],
  intervalMs = 3000,
  scrambleSpeed = 30
) {
  const [state, setState] = useState<ScrambleState>({
    display: words[0] || '',
    isAnimating: false,
  })

  const wordIndex = useRef(0)
  const timeoutRef = useRef<number | null>(null)
  const intervalRef = useRef<number | null>(null)

  const scramble = useCallback(
    (targetWord: string, onDone: () => void) => {
      let iteration = 0
      const maxIterations = targetWord.length * 3

      setState((prev) => ({ ...prev, isAnimating: true }))

      intervalRef.current = window.setInterval(() => {
        iteration++

        const display = targetWord
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (iteration > maxIterations - targetWord.length + i) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')

        setState({ display, isAnimating: true })

        if (iteration >= maxIterations) {
          if (intervalRef.current !== null) window.clearInterval(intervalRef.current)
          setState({ display: targetWord, isAnimating: false })
          onDone()
        }
      }, scrambleSpeed)
    },
    [scrambleSpeed]
  )

  useEffect(() => {
    const cycleToNext = () => {
      wordIndex.current = (wordIndex.current + 1) % words.length

      scramble(words[wordIndex.current], () => {
        timeoutRef.current = window.setTimeout(cycleToNext, intervalMs)
      })
    }

    timeoutRef.current = window.setTimeout(cycleToNext, intervalMs)

    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current)
    }
  }, [words, intervalMs, scramble])

  return state
}
